import { createClient } from "npm:@supabase/supabase-js@2";

import { sendOrderShippedEmail } from "../_shared/order-shipped-email.ts";

// =====================================================
// CORREO "TU PEDIDO VA EN CAMINO"
// La llama el admin al marcar un pedido como Enviado
// (o con "Reenviar correo"). Solo responde a un admin
// con sesión: se comprueba con is_admin() usando el JWT
// del usuario. verify_jwt = false en config.toml porque
// la comprobación se hace aquí.
// =====================================================

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type",
};

const jsonResponse = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
        status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req) => {
    if (req.method === "OPTIONS") {
        return new Response("ok", { headers: corsHeaders });
    }

    if (req.method !== "POST") {
        return jsonResponse({ error: "Método no permitido." }, 405);
    }

    try {
        const supabaseUrl = Deno.env.get("SUPABASE_URL");
        // Llave pública: la antigua (anon) o la nueva (publishable)
        const anonKey =
            Deno.env.get("SUPABASE_ANON_KEY") ||
            Object.values(
                JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") ?? "{}")
            )[0] as string | undefined;
        const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

        if (!supabaseUrl || !anonKey || !serviceRoleKey) {
            throw new Error("Missing server environment variables");
        }

        // =================================================
        // SOLO ADMIN
        // =================================================

        const authorization = req.headers.get("Authorization");

        if (!authorization) {
            return jsonResponse({ error: "No autorizado." }, 401);
        }

        const supabaseUser = createClient(supabaseUrl, anonKey, {
            global: { headers: { Authorization: authorization } },
            auth: { persistSession: false, autoRefreshToken: false },
        });

        const { data: isAdmin, error: adminError } =
            await supabaseUser.rpc("is_admin");

        if (adminError || isAdmin !== true) {
            return jsonResponse({ error: "No autorizado." }, 403);
        }

        // =================================================
        // BODY
        // =================================================

        const { orderId } = (await req.json().catch(() => ({}))) as {
            orderId?: string;
        };

        if (!orderId || !UUID_PATTERN.test(orderId)) {
            return jsonResponse({ error: "Pedido inválido." }, 400);
        }

        // =================================================
        // ENVÍO
        // =================================================

        const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
            auth: { persistSession: false, autoRefreshToken: false },
        });

        const result = await sendOrderShippedEmail(supabaseAdmin, orderId);

        return jsonResponse(result);
    } catch (error) {
        console.error("order-shipped-email failed:", error);

        return jsonResponse({ error: "No se pudo enviar el correo." }, 500);
    }
});
