import { supabase } from "../../../utils/client";

export const getAdminCustomers =
    async () => {
        const {
            data,
            error,
        } = await supabase
            .from("customers")
            .select(`
                id,
                user_id,
                full_name,
                email,
                phone,
                rut,
                created_at,

                orders (
                    id,
                    total_amount,
                    status,
                    paid_at,
                    created_at
                )
            `)
            .order(
                "created_at",
                {
                    ascending:
                        false,
                }
            );

        if (error) {
            throw error;
        }

        return data ?? [];
    };