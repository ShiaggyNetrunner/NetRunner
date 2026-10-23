import { supabase } from "../../../utils/client";

export const getAdminCustomerById =
    async (
        customerId: string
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
                email,
                phone,
                rut,
                created_at,

                addresses (
                    id,
                    recipient_name,
                    recipient_rut,
                    recipient_phone,
                    address_line1,
                    address_line2,
                    city,
                    state,
                    country,
                    postal_code,
                    shipping_region_code,
                    shipping_district_code,
                    is_default
                ),

                orders (
                    id,
                    total_amount,
                    status,
                    paid_at,
                    created_at,
                    shipping_amount,
                    shipping_provider,
                    shipping_service
                )
            `)
            .eq(
                "id",
                customerId
            )
            .single();

        if (error) {
            throw error;
        }

        return data;
    };