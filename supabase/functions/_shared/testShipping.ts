import type { SupabaseClient } from "npm:@supabase/supabase-js@2";

// =====================================================
// ENVÍO DE PRUEBA (SOLO ADMINS)
// chilenvios-quote lo agrega a las opciones y create-order
// lo acepta solo si quien compra es admin. Sirve para
// probar pagos reales sin pagar un envío.
// Cuesta $1 porque create_order_from_cart_server
// rechaza envíos de $0.
// =====================================================

export const TEST_SHIPPING_OPTION = {
    id: "test-admin",
    provider: "Prueba",
    service: "Envío de prueba (solo admin)",
    price: 1,
    estimatedDays: null,
};

export const isAdminUser = async (
    supabaseAdmin: SupabaseClient,
    userId: string
) => {
    const { data, error } = await supabaseAdmin
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .in("role", ["admin", "super_admin"])
        .limit(1);

    if (error) {
        throw error;
    }

    return (data ?? []).length > 0;
};
