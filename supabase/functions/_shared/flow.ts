import type { SupabaseClient } from "npm:@supabase/supabase-js@2";

import { sendOrderConfirmationOnce } from "./order-email.ts";

// =====================================================
// FLOW (flow.cl) — utilidades compartidas
// Usado por flow-create, flow-confirm, flow-return y flow-reconcile.
// =====================================================

/*
 * Estados de un pago en Flow (payment/getStatus):
 * 1 pendiente, 2 pagado, 3 rechazado, 4 anulado.
 */
export const FLOW_STATUS = {
    PENDING: 1,
    PAID: 2,
    REJECTED: 3,
    CANCELLED: 4,
} as const;

export interface FlowConfig {
    apiKey: string;
    secretKey: string;
    baseUrl: string;
}

export interface FlowPaymentStatus {
    flowOrder?: number;
    commerceOrder?: string;
    requestDate?: string;
    status?: number;
    amount?: number | string;
    payer?: string;

    paymentData?: {
        date?: string | null;
        media?: string | null;
        amount?: number | string | null;
    } | null;
}

export interface PaymentRecord {
    id: string;
    order_id: string;
    buy_order: string;
    amount: number | string;
    token: string | null;
    status: string;
}

/*
 * Resultado de aplicar el estado de Flow a nuestro pago:
 * - paid: pedido confirmado
 * - pending: Flow todavía no tiene resultado
 * - rejected / cancelled: pedido cancelado y stock devuelto
 * - review: Flow cobró pero algo no cuadra; revisión manual
 */
export type FlowOutcome =
    | "paid"
    | "pending"
    | "rejected"
    | "cancelled"
    | "review";

// =====================================================
// CONFIGURACIÓN
// =====================================================

export const getFlowConfig = (): FlowConfig => {
    const apiKey = Deno.env.get("FLOW_API_KEY");
    const secretKey = Deno.env.get("FLOW_SECRET_KEY");

    const environment =
        Deno.env.get("FLOW_ENVIRONMENT") ?? "sandbox";

    if (!apiKey || !secretKey) {
        throw new Error("Missing Flow environment variables");
    }

    return {
        apiKey,
        secretKey,
        baseUrl:
            environment === "production"
                ? "https://www.flow.cl/api"
                : "https://sandbox.flow.cl/api",
    };
};

// =====================================================
// FIRMA
// =====================================================

/*
 * Flow firma con HMAC-SHA256 (hex) sobre los parámetros
 * ordenados alfabéticamente, concatenados como
 * nombre + valor sin separadores.
 */
const sign = async (
    params: Record<string, string>,
    secretKey: string
) => {
    const toSign = Object.keys(params)
        .sort()
        .map((key) => `${key}${params[key]}`)
        .join("");

    const encoder = new TextEncoder();

    const key = await crypto.subtle.importKey(
        "raw",
        encoder.encode(secretKey),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"]
    );

    const signature = await crypto.subtle.sign(
        "HMAC",
        key,
        encoder.encode(toSign)
    );

    return Array.from(new Uint8Array(signature))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
};

// =====================================================
// LLAMADAS A LA API
// =====================================================

export const flowRequest = async <T>(
    config: FlowConfig,
    method: "GET" | "POST",
    path: string,
    params: Record<string, string | number>
): Promise<T> => {
    const stringParams: Record<string, string> = {
        apiKey: config.apiKey,
    };

    for (const [key, value] of Object.entries(params)) {
        stringParams[key] = String(value);
    }

    const signedParams = new URLSearchParams({
        ...stringParams,
        s: await sign(stringParams, config.secretKey),
    });

    const response =
        method === "GET"
            ? await fetch(
                  `${config.baseUrl}${path}?${signedParams}`
              )
            : await fetch(`${config.baseUrl}${path}`, {
                  method: "POST",
                  headers: {
                      "Content-Type":
                          "application/x-www-form-urlencoded",
                  },
                  body: signedParams,
              });

    const text = await response.text();

    if (!response.ok) {
        throw new Error(
            `Flow ${path} error ${response.status}: ${text}`
        );
    }

    return JSON.parse(text) as T;
};

export const getFlowPaymentStatus = (
    config: FlowConfig,
    token: string
) =>
    flowRequest<FlowPaymentStatus>(
        config,
        "GET",
        "/payment/getStatus",
        { token }
    );

// =====================================================
// TOKEN QUE ENVÍA FLOW (urlConfirmation y urlReturn)
// =====================================================

/*
 * Flow envía el token por POST (form-urlencoded).
 * También se acepta por query para pruebas.
 */
export const readFlowToken = async (req: Request) => {
    if (req.method === "POST") {
        const contentType =
            req.headers.get("content-type") ?? "";

        if (
            contentType.includes(
                "application/x-www-form-urlencoded"
            ) ||
            contentType.includes("multipart/form-data")
        ) {
            const formData = await req.formData();

            const token = formData.get("token")?.toString();

            if (token) {
                return token;
            }
        }
    }

    return new URL(req.url).searchParams.get("token");
};

export const findPaymentByToken = async (
    supabaseAdmin: SupabaseClient,
    token: string
) => {
    const { data, error } = await supabaseAdmin
        .from("payments")
        .select(
            `
            id,
            order_id,
            buy_order,
            amount,
            token,
            status
            `
        )
        .eq("provider", "flow")
        .eq("token", token)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data as PaymentRecord | null;
};

// =====================================================
// APLICAR EL ESTADO DE FLOW A NUESTRO PEDIDO
// =====================================================

/*
 * Es idempotente: Flow avisa por urlConfirmation, el
 * navegador vuelve por urlReturn y el cron reconcilia,
 * así que puede ejecutarse varias veces para el mismo pago.
 */
export const applyFlowStatus = async (
    supabaseAdmin: SupabaseClient,
    payment: PaymentRecord,
    flow: FlowPaymentStatus
): Promise<FlowOutcome> => {
    const now = new Date().toISOString();

    // =====================================================
    // YA ESTABA PAGADO
    // =====================================================

    if (payment.status === "authorized") {
        const { error } = await supabaseAdmin.rpc(
            "confirm_paid_order",
            { p_order_id: payment.order_id }
        );

        if (error) {
            return "review";
        }

        // Reintenta el correo si el primer envío falló.
        await sendOrderConfirmationOnce(supabaseAdmin, payment.order_id);

        return "paid";
    }

    // =====================================================
    // PAGADO EN FLOW
    // =====================================================

    if (flow.status === FLOW_STATUS.PAID) {
        const matches =
            flow.commerceOrder === payment.buy_order &&
            Number(flow.amount) === Number(payment.amount);

        if (!matches) {
            console.error("Flow verification mismatch", {
                payment,
                flow,
            });

            await supabaseAdmin
                .from("payments")
                .update({
                    status: "verification_failed",
                    updated_at: now,
                })
                .eq("id", payment.id);

            return "review";
        }

        const { error: paymentUpdateError } =
            await supabaseAdmin
                .from("payments")
                .update({
                    status: "authorized",
                    payment_type_code:
                        flow.paymentData?.media ?? null,
                    transaction_date:
                        flow.paymentData?.date ?? null,
                    updated_at: now,
                })
                .eq("id", payment.id);

        if (paymentUpdateError) {
            throw paymentUpdateError;
        }

        const { error: confirmError } =
            await supabaseAdmin.rpc("confirm_paid_order", {
                p_order_id: payment.order_id,
            });

        if (confirmError) {
            /*
             * Flow ya cobró pero el pedido no se pudo
             * confirmar (por ejemplo, ya estaba cancelado):
             * queda para revisión manual (confirmar o reembolsar).
             */
            console.error(
                "Payment captured but order not confirmed:",
                {
                    paymentId: payment.id,
                    orderId: payment.order_id,
                    error: confirmError,
                }
            );

            await supabaseAdmin
                .from("payments")
                .update({
                    status: "needs_review",
                    updated_at: now,
                })
                .eq("id", payment.id);

            return "review";
        }

        // Correo de confirmación con el detalle (Ley 19.496 art. 12 A).
        await sendOrderConfirmationOnce(supabaseAdmin, payment.order_id);

        return "paid";
    }

    // =====================================================
    // RECHAZADO O ANULADO EN FLOW
    // =====================================================

    if (
        flow.status === FLOW_STATUS.REJECTED ||
        flow.status === FLOW_STATUS.CANCELLED
    ) {
        const outcome =
            flow.status === FLOW_STATUS.REJECTED
                ? "rejected"
                : "cancelled";

        // Solo se cancelan pagos que seguían abiertos.
        if (
            payment.status === "initializing" ||
            payment.status === "initialized"
        ) {
            const { error: paymentUpdateError } =
                await supabaseAdmin
                    .from("payments")
                    .update({
                        status: outcome,
                        updated_at: now,
                    })
                    .eq("id", payment.id)
                    .eq("status", payment.status);

            if (paymentUpdateError) {
                throw paymentUpdateError;
            }

            const { error: restoreStockError } =
                await supabaseAdmin.rpc(
                    "cancel_order_and_restore_stock",
                    { p_order_id: payment.order_id }
                );

            if (restoreStockError) {
                throw restoreStockError;
            }
        }

        return outcome;
    }

    // =====================================================
    // PENDIENTE
    // =====================================================

    return "pending";
};
