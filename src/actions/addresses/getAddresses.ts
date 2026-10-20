import { supabase } from "../../utils/client";

export const getAddresses = async (
    customerId: string
) => {
    const {
        data,
        error,
    } = await supabase
        .from("addresses")
        .select("*")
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