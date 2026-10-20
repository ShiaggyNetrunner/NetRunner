import { supabase } from "../../utils/client";

export const getCustomer = async (
    userId: string
) => {
    const {
        data,
        error,
    } = await supabase
        .from("customers")
        .select(`
            id,
            user_id,
            full_name,
            rut,
            phone,
            email,
            created_at
        `)
        .eq(
            "user_id",
            userId
        )
        .single();

    if (error) {
        throw error;
    }

    return data;
};