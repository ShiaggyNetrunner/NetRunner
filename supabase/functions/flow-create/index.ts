import { createClient } from "npm:@supabase/supabase-js@2";

import {
    flowRequest,
    getFlowConfig,
} from "../_shared/flow.ts";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type",
};

const jsonResponse = (
    body: Record<string, unknown>,
    status: number
) =>
    new Response(JSON.stringify(body), {
        status,
        headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
        },
    });

interface CreatePaymentBody {
    orderId: string;
}

interface FlowCreateResponse {
    url?: string;
    token?: string;
    flowOrder?: number;
}

Deno.serve(async (req) => {
    if (req.method === "OPTIONS") {
        return new Response("ok", { headers: corsHeaders });
    }

    try {
        if (req.method !== "POST") {
            return jsonResponse(
                { error: "Method not allowed" },
                405
            );
        }

        // =====================================================
        // VARIABLES DE ENTORNO
        // =====================================================

        const supabaseUrl = Deno.env.get("SUPABASE_URL");

        const serviceRoleKey = Deno.env.get(
            "SUPABASE_SERVICE_ROLE_KEY"
        );

        if (!supabaseUrl || !serviceRoleKey) {
            throw new Error(
                "Missing server environment variables"
            );
        }

        const flowConfig = getFlowConfig();

        // =====================================================
        // AUTENTICACIÓN
        // =====================================================

        const authorization = req.headers.get("Authorization");

        if (!authorization) {
            return jsonResponse({ error: "Unauthorized" }, 401);
        }

        const accessToken = authorization.replace(
            "Bearer ",
            ""
        );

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

        const { data: userData, error: userError } =
            await supabaseAdmin.auth.getUser(accessToken);

        if (userError || !userData.user) {
            return jsonResponse(
                { error: "Invalid session" },
                401
            );
        }

        const user = userData.user;

        // Flow exige el correo del pagador.
        if (!user.email) {
            return jsonResponse(
                { error: "User email is required" },
                400
            );
        }

        // =====================================================
        // BODY
        // =====================================================

        const { orderId } =
            (await req.json()) as CreatePaymentBody;

        if (!orderId) {
            return jsonResponse(
                { error: "orderId is required" },
                400
            );
        }

        // =====================================================
        // CUSTOMER
        // =====================================================

        const { data: customer, error: customerError } =
            await supabaseAdmin
                .from("customers")
                .select("id")
                .eq("user_id", user.id)
                .single();

        if (customerError || !customer) {
            throw new Error("Customer not found");
        }

        // =====================================================
        // PEDIDO
        // =====================================================

        const { data: order, error: orderError } =
            await supabaseAdmin
                .from("orders")
                .select(
                    `
                    id,
                    customer_id,
                    total_amount,
                    status,
                    payment_expires_at
                    `
                )
                .eq("id", orderId)
                .eq("customer_id", customer.id)
                .single();

        if (orderError || !order) {
            return jsonResponse(
                { error: "Order not found" },
                404
            );
        }

        // Solo pedidos que todavía esperan pago y no vencieron
        // (flow-reconcile cancela los vencidos y devuelve su stock).
        const expiresAt =
            order.payment_expires_at !== null
                ? new Date(order.payment_expires_at).getTime()
                : null;

        const isExpired =
            expiresAt !== null && expiresAt <= Date.now();

        if (
            (order.status !== "pending" &&
                order.status !== "pending_payment") ||
            isExpired
        ) {
            return jsonResponse(
                { error: "Order is not available for payment" },
                409
            );
        }

        const amount = Math.round(Number(order.total_amount));

        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error("Invalid order amount");
        }

        // =====================================================
        // MARCAR PEDIDO COMO PENDIENTE DE PAGO
        // =====================================================

        const { error: pendingOrderError } =
            await supabaseAdmin
                .from("orders")
                .update({ status: "pending_payment" })
                .eq("id", order.id);

        if (pendingOrderError) {
            throw pendingOrderError;
        }

        // =====================================================
        // IDENTIFICADORES
        // =====================================================

        /*
         * commerceOrder (buy_order): único por intento de pago,
         * así un pedido puede reintentarse sin chocar en Flow.
         */
        const buyOrder = `NR${Date.now()
            .toString()
            .slice(-10)}${crypto
            .randomUUID()
            .replaceAll("-", "")
            .slice(0, 8)}`;

        const sessionId = `NR-${user.id.slice(0, 8)}-${crypto
            .randomUUID()
            .replaceAll("-", "")
            .slice(0, 12)}`;

        // =====================================================
        // REGISTRAR INTENTO DE PAGO
        // =====================================================

        const { data: payment, error: paymentError } =
            await supabaseAdmin
                .from("payments")
                .insert({
                    order_id: order.id,
                    provider: "flow",
                    buy_order: buyOrder,
                    session_id: sessionId,
                    amount,
                    status: "initializing",
                })
                .select("id")
                .single();

        if (paymentError || !payment) {
            throw (
                paymentError ??
                new Error("Could not create payment")
            );
        }

        // =====================================================
        // FLOW
        // =====================================================

        /*
         * El pago en Flow vence junto con la reserva del
         * pedido, para que nadie pague un pedido que
         * flow-reconcile ya canceló.
         */
        const timeoutSeconds =
            expiresAt !== null
                ? Math.max(
                      60,
                      Math.floor((expiresAt - Date.now()) / 1000)
                  )
                : null;

        let flowData: FlowCreateResponse;

        try {
            flowData = await flowRequest<FlowCreateResponse>(
                flowConfig,
                "POST",
                "/payment/create",
                {
                    commerceOrder: buyOrder,
                    subject: `Pedido NetRunner #${order.id
                        .slice(0, 8)
                        .toUpperCase()}`,
                    currency: "CLP",
                    amount,
                    email: user.email,
                    paymentMethod: 9,
                    urlConfirmation: `${supabaseUrl}/functions/v1/flow-confirm`,
                    urlReturn: `${supabaseUrl}/functions/v1/flow-return`,
                    ...(timeoutSeconds !== null
                        ? { timeout: timeoutSeconds }
                        : {}),
                }
            );
        } catch (error) {
            console.error("Flow create error:", error);

            flowData = {};
        }

        // =====================================================
        // ERROR FLOW
        // =====================================================

        if (!flowData.url || !flowData.token) {
            await supabaseAdmin
                .from("payments")
                .update({ status: "create_failed" })
                .eq("id", payment.id);

            return jsonResponse(
                { error: "Could not initialize Flow payment" },
                502
            );
        }

        // =====================================================
        // GUARDAR TOKEN
        // =====================================================

        const { error: paymentUpdateError } =
            await supabaseAdmin
                .from("payments")
                .update({
                    token: flowData.token,
                    status: "initialized",
                    updated_at: new Date().toISOString(),
                })
                .eq("id", payment.id);

        if (paymentUpdateError) {
            throw paymentUpdateError;
        }

        // =====================================================
        // RESPUESTA FRONTEND
        // =====================================================

        return jsonResponse(
            {
                url: `${flowData.url}?token=${flowData.token}`,
                orderId: order.id,
            },
            200
        );
    } catch (error) {
        console.error("flow-create error:", error);

        return jsonResponse(
            {
                error:
                    error instanceof Error
                        ? error.message
                        : "Unexpected server error",
            },
            500
        );
    }
});
