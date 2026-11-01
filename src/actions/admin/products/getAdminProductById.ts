import { supabase } from "../../../utils/client";

export const getAdminProductById =
    async (
        productId: string
    ) => {
        const {
            data,
            error,
        } = await supabase
            .from("products")
            .select(`
                id,
                sku,
                type,
                language,
                condition,
                price,
                stock,
                active,
                weight_grams,
                length_cm,
                width_cm,
                height_cm,
                created_at,

                card:cards!products_card_id_fkey (
                    id,
                    name,
                    number,
                    rarity,
                    image_url,

                    set:sets!cards_set_id_fkey (
                        id,
                        name,
                        code,

                        game:games!sets_game_id_fkey (
                            id,
                            name,
                            slug
                        )
                    )
                ),

                sealed_product:sealed_products!products_sealed_product_id_fkey (
                    id,
                    name,
                    type,
                    image_url,

                    set:sets!sealed_products_set_id_fkey (
                        id,
                        name,
                        code,

                        game:games!sets_game_id_fkey (
                            id,
                            name,
                            slug
                        )
                    )
                )
            `)
            .eq(
                "id",
                productId
            )
            .single();

        if (error) {
            throw error;
        }

        return data;
    };