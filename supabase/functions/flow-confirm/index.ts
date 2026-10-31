import { createClient } from "npm:@supabase/supabase-js@2";

import {
    applyFlowStatus,
    findPaymentByToken,
    getFlowConfig,
    getFlowPaymentStatus,
    readFlowToken,
} from "../_shared/flow.ts";

// =====================================================
// urlConfirmation DE FLOW
// Flow avisa aquí (servidor a servidor) cuando el pago
// cambia de estado. Solo trae el token: el resultado
// real se consulta a Flow con payment/getStatus.
// =====================================================

Deno.serve(async (req) => {
    try {
        if (req.method !== "POST") {
            return new Response("Method not allowed", {
                status: 405,
            });
        }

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
            return new Response("Missing token", {
                status: 400,
            });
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

            return new Response("Payment not found", {
                status: 404,
            });
        }

        const flowStatus = await getFlowPaymentStatus(
            flowConfig,
            token
        );

        const outcome = await applyFlowStatus(
            supabaseAdmin,
            payment,
            flowStatus
        );

        console.log("Flow confirmation:", {
            orderId: payment.order_id,
            outcome,
        });

        return new Response("OK", { status: 200 });
    } catch (error) {
        console.error("flow-confirm error:", error);

        return new Response("Error", { status: 500 });
    }
});
