import { createClient } from "npm:@supabase/supabase-js@2";

import {
    applyFlowStatus,
    findPaymentByToken,
    getFlowConfig,
    getFlowPaymentStatus,
    readFlowToken,
} from "../_shared/flow.ts";

// =====================================================
// urlReturn DE FLOW
// Flow devuelve aquí el navegador del comprador.
// Consultamos el estado y lo mandamos a la página de
// resultado del frontend.
// =====================================================

const redirectResponse = (url: string) =>
    new Response(null, {
        status: 303,
        headers: { Location: url },
    });

Deno.serve(async (req) => {
    const frontendUrl =
        Deno.env.get("FRONTEND_URL") ??
        "http://localhost:5173";

    try {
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

        const token = await readFlowToken(req);

        if (!token) {
            return redirectResponse(
                `${frontendUrl}/pago/error?reason=missing-token`
            );
        }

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

        const payment = await findPaymentByToken(
            supabaseAdmin,
            token
        );

        if (!payment) {
            console.error("Payment not found for token:", token);

            return redirectResponse(
                `${frontendUrl}/pago/error?reason=payment-not-found`
            );
        }

        const orderParam = `orderId=${encodeURIComponent(
            payment.order_id
        )}`;

        const flowStatus = await getFlowPaymentStatus(
            flowConfig,
            token
        );

        const outcome = await applyFlowStatus(
            supabaseAdmin,
            payment,
            flowStatus
        );

        switch (outcome) {
            /*
             * pending: Flow aún no confirma (algunos medios
             * tardan). La página de éxito muestra
             * "verificando" hasta que flow-confirm o
             * flow-reconcile lo resuelvan.
             */
            case "paid":
            case "pending":
                return redirectResponse(
                    `${frontendUrl}/pago/exitoso?${orderParam}`
                );

            case "cancelled":
                return redirectResponse(
                    `${frontendUrl}/pago/cancelado?${orderParam}`
                );

            case "rejected":
                return redirectResponse(
                    `${frontendUrl}/pago/error?reason=rejected&${orderParam}`
                );

            case "review":
                return redirectResponse(
                    `${frontendUrl}/pago/error?reason=needs-review&${orderParam}`
                );
        }
    } catch (error) {
        console.error("flow-return error:", error);

        return redirectResponse(
            `${frontendUrl}/pago/error?reason=server-error`
        );
    }
});
