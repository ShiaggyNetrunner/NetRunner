import { supabase } from "../../../utils/client";

export const getAdminOrders = async () => {
    const {
        data,
        error,
    } = await supabase
        .from("orders")
        .select(`
            id,
            created_at,
            total_amount,
            status,

            shipping_amount,
            shipping_provider,
            shipping_service,
            shipping_tracking_number,

            paid_at,

            customer:customers!orders_customer_id_fkey (
                id,
                full_name,
                email,
                rut,
                phone
            )
        `)
        .order(
            "created_at",
            {
                ascending: false,
            }
        );

    if (error) {
        throw error;
    }

    return data ?? [];
};