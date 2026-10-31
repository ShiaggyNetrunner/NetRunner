import { createClient } from "npm:@supabase/supabase-js@2";

import {
    applyFlowStatus,
    getFlowConfig,
    getFlowPaymentStatus,
    type PaymentRecord,
} from "../_shared/flow.ts";

// =====================================================
// CRON: PEDIDOS VENCIDOS
// Revisa los pedidos cuya reserva venció sin pago
// confirmado, consulta a Flow y confirma o cancela
// (devolviendo el stock).
// =====================================================

interface OrderRow {
    id: string;
    payment_expires_at: string | null;
}

interface PaymentRow extends PaymentRecord {
    provider: string;
}

/*
 * La reserva nominal es de 15 minutos; damos 5 de
 * gracia antes de liberar stock de un pago pendiente.
 */
const GRACE_PERIOD_MS = 5 * 60 * 1000;

// Estados locales que ya no pueden terminar en cobro.
const CLOSED_PAYMENT_STATUSES = [
    "cancelled",
    "rejected",
    "failed",
    "create_failed",
    "expired",
];

// =====================================================
// COMPARACIÓN EN TIEMPO CONSTANTE
// Compara los hashes para no filtrar el secreto por tiempo.
// =====================================================

const secretsMatch = async (
    received: string,
    expected: string
) => {
    const encoder = new TextEncoder();

    const [receivedHash, expectedHash] = await Promise.all([
        crypto.subtle.digest("SHA-256", encoder.encode(received)),
        crypto.subtle.digest("SHA-256", encoder.encode(expected)),
    ]);

    const a = new Uint8Array(receivedHash);
    const b = new Uint8Array(expectedHash);

    let diff = 0;

    for (let i = 0; i < a.length; i++) {
        diff |= a[i] ^ b[i];
    }

    return diff === 0;
};

Deno.serve(async (req) => {
    try {
        if (req.method !== "POST") {
            return Response.json(
                { error: "Method not allowed" },
                { status: 405 }
            );
        }

        // =====================================================
        // VARIABLES DE ENTORNO
        // =====================================================

        const supabaseUrl = Deno.env.get("SUPABASE_URL");

        const serviceRoleKey = Deno.env.get(
            "SUPABASE_SERVICE_ROLE_KEY"
        );

        // Mismo secreto que usaba webpay-reconcile (lo envía el cron).
        const reconcileSecret = Deno.env.get(
            "WEBPAY_RECONCILE_SECRET"
        );

        if (!supabaseUrl || !serviceRoleKey || !reconcileSecret) {
            throw new Error(
                "Missing server environment variables"
            );
        }

        // =====================================================
        // SEGURIDAD DEL CRON
        // =====================================================

        const receivedSecret = req.headers.get(
            "x-reconcile-secret"
        );

        if (
            !receivedSecret ||
            !(await secretsMatch(receivedSecret, reconcileSecret))
        ) {
            return Response.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const flowConfig = getFlowConfig();

        const supabaseAdmin = createClient(
            supabaseUrl,
            serviceRoleKey,
            {
                auth: {
                    persistSession: false,
                    autoRefreshToken: false,
                },
            }
        );

        // =====================================================
        // BUSCAR PEDIDOS VENCIDOS
        // =====================================================

        const { data: expiredOrders, error: ordersError } =
            await supabaseAdmin
                .from("orders")
                .select("id, payment_expires_at")
                .in("status", ["pending", "pending_payment"])
                .not("payment_expires_at", "is", null)
                .lte(
                    "payment_expires_at",
                    new Date().toISOString()
                )
                .order("payment_expires_at", { ascending: true })
                .limit(50);

        if (ordersError) {
            throw ordersError;
        }

        const summary = {
            checked: 0,
            confirmed: 0,
            cancelled: 0,
            deferred: 0,
            review: 0,
            errors: 0,
        };

        const results: Array<{
            orderId: string;
            action: string;
            detail?: string;
        }> = [];

        // Cancela el pedido y devuelve el stock.
        const cancelOrder = async (
            orderId: string,
            detail: string
        ) => {
            const { error } = await supabaseAdmin.rpc(
                "cancel_order_and_restore_stock",
                { p_order_id: orderId }
            );

            if (error) {
                throw error;
            }

            summary.cancelled += 1;

            results.push({ orderId, action: "cancelled", detail });
        };

        // Marca el pago como vencido y cancela el pedido.
        const expirePayment = async (
            payment: PaymentRow,
            detail: string
        ) => {
            const { error } = await supabaseAdmin
                .from("payments")
                .update({
                    status: "expired",
                    updated_at: new Date().toISOString(),
                })
                .eq("id", payment.id)
                .eq("status", payment.status);

            if (error) {
                throw error;
            }

            await cancelOrder(payment.order_id, detail);
        };

        // =====================================================
        // PROCESAR PEDIDOS
        // =====================================================

        for (const order of (expiredOrders ?? []) as OrderRow[]) {
            summary.checked += 1;

            try {
                // Último intento de pago del pedido.
                const { data: paymentData, error: paymentError } =
                    await supabaseAdmin
                        .from("payments")
                        .select(
                            `
                            id,
                            order_id,
                            provider,
                            buy_order,
                            amount,
                            token,
                            status
                            `
                        )
                        .eq("order_id", order.id)
                        .order("created_at", { ascending: false })
                        .limit(1)
                        .maybeSingle();

                if (paymentError) {
                    throw paymentError;
                }

                const payment = paymentData as PaymentRow | null;

                // =============================================
                // SIN INTENTO DE PAGO O YA CERRADO
                // =============================================

                if (!payment) {
                    await cancelOrder(order.id, "No payment record");

                    continue;
                }

                if (
                    CLOSED_PAYMENT_STATUSES.includes(payment.status)
                ) {
                    await cancelOrder(
                        order.id,
                        `Local payment status: ${payment.status}`
                    );

                    continue;
                }

                if (payment.status === "authorized") {
                    const { error: confirmError } =
                        await supabaseAdmin.rpc(
                            "confirm_paid_order",
                            { p_order_id: order.id }
                        );

                    if (confirmError) {
                        throw confirmError;
                    }

                    summary.confirmed += 1;

                    results.push({
                        orderId: order.id,
                        action: "confirmed",
                        detail: "Payment already authorized",
                    });

                    continue;
                }

                /*
                 * Pagos que quedaron en revisión: Flow pudo
                 * haber cobrado, no se toca el stock.
                 */
                if (
                    payment.status === "verification_failed" ||
                    payment.status === "needs_review"
                ) {
                    summary.review += 1;

                    results.push({
                        orderId: order.id,
                        action: "manual_review",
                        detail: `Local payment status: ${payment.status}`,
                    });

                    continue;
                }

                /*
                 * Sin token no hay transacción que consultar.
                 * Los intentos antiguos de Webpay (ambiente de
                 * pruebas, sin cobro real) también se vencen.
                 */
                if (
                    !payment.token ||
                    payment.provider !== "flow"
                ) {
                    await expirePayment(
                        payment,
                        payment.token
                            ? `Abandoned ${payment.provider} payment`
                            : "Payment expired without token"
                    );

                    continue;
                }

                // =============================================
                // CONSULTAR ESTADO REAL EN FLOW
                // =============================================

                let flowStatus;

                try {
                    flowStatus = await getFlowPaymentStatus(
                        flowConfig,
                        payment.token
                    );
                } catch (error) {
                    // No liberamos stock si no sabemos qué pasó.
                    console.error("Flow status error:", {
                        orderId: order.id,
                        error,
                    });

                    summary.deferred += 1;

                    results.push({
                        orderId: order.id,
                        action: "deferred",
                        detail: "Could not query Flow",
                    });

                    continue;
                }

                const outcome = await applyFlowStatus(
                    supabaseAdmin,
                    payment,
                    flowStatus
                );

                if (outcome === "paid") {
                    summary.confirmed += 1;

                    results.push({
                        orderId: order.id,
                        action: "confirmed",
                    });

                    continue;
                }

                if (outcome === "review") {
                    summary.review += 1;

                    results.push({
                        orderId: order.id,
                        action: "manual_review",
                    });

                    continue;
                }

                if (
                    outcome === "rejected" ||
                    outcome === "cancelled"
                ) {
                    summary.cancelled += 1;

                    results.push({
                        orderId: order.id,
                        action: "cancelled",
                        detail: `Flow: ${outcome}`,
                    });

                    continue;
                }

                // =============================================
                // TODAVÍA PENDIENTE EN FLOW
                // =============================================

                const expirationTime = order.payment_expires_at
                    ? new Date(order.payment_expires_at).getTime()
                    : 0;

                if (Date.now() - expirationTime < GRACE_PERIOD_MS) {
                    summary.deferred += 1;

                    results.push({
                        orderId: order.id,
                        action: "deferred",
                        detail: "Pending - grace period",
                    });

                    continue;
                }

                await expirePayment(
                    payment,
                    "Flow payment expired"
                );
            } catch (error) {
                summary.errors += 1;

                console.error(
                    "Error reconciling order:",
                    order.id,
                    error
                );

                results.push({
                    orderId: order.id,
                    action: "error",
                    detail:
                        error instanceof Error
                            ? error.message
                            : "Unknown error",
                });
            }
        }

        console.log("Flow reconciliation finished:", summary);

        return Response.json(
            { ok: true, summary, results },
            { status: 200 }
        );
    } catch (error) {
        console.error("flow-reconcile error:", error);

        return Response.json(
            {
                ok: false,
                error:
                    error instanceof Error
                        ? error.message
                        : "Unexpected server error",
            },
            { status: 500 }
        );
    }
});
