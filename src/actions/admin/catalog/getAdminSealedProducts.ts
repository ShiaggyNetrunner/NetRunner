import { supabase } from "../../../utils/client";

export const getAdminSealedProducts =
    async () => {
        const {
            data,
            error,
        } = await supabase
            .from("sealed_products")
            .select(`
                id,
                set_id,
                name,
                type,
                image_url,
                description,

                products:products!products_sealed_product_id_fkey (
                    id,
                    sku,
                    price,
                    stock,
                    active
                ),

                images:sealed_product_images (
                    id,
                    image_url,
                    alt_text,
                    sort_order
                ),

                set:sets!sealed_products_set_id_fkey (
                    id,
                    game_id,
                    name,
                    code,

                    game:games!sets_game_id_fkey (
                        id,
                        name,
                        slug
                    )
                )
            `)
            .order(
                "name",
                {
                    ascending: true,
                }
            );

        if (error) {
            throw error;
        }

        return data ?? [];
    };
