import { supabase } from "../../utils/client";

export const getOrders = async (
    customerId: string
) => {
    const {
        data,
        error,
    } = await supabase
        .from("orders")
        .select(`
            id,
            created_at,
            customer_id,
            address_id,
            total_amount,
            status
        `)
        .eq(
            "customer_id",
            customerId
        )
        .order(
            "created_at",
            {
                ascending: false,
            }
        );

    if (error) {
        throw error;
    }

    return data;
};