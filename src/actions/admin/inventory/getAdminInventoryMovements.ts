import { supabase } from "../../../utils/client";

export const getAdminInventoryMovements =
    async () => {
        const {
            data,
            error,
        } = await supabase
            .from(
                "inventory_movements"
            )
            .select(`
                id,
                product_id,
                movement_type,
                quantity_delta,
                previous_stock,
                new_stock,
                reason,
                created_at,

                product:products!inventory_movements_product_id_fkey (
                    id,
                    sku,
                    type,
                    language,

                    card:cards!products_card_id_fkey (
                        id,
                        name,
                        image_url
                    ),

                    sealed_product:sealed_products!products_sealed_product_id_fkey (
                        id,
                        name,
                        image_url
                    )
                )
            `)
            .order(
                "created_at",
                {
                    ascending:
                        false,
                }
            )
            .limit(
                100
            );

        if (error) {
            throw error;
        }

        return data ?? [];
    };