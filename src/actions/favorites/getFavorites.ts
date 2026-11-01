import { supabase } from "../../utils/client";

// Favoritos del cliente, del más reciente al más antiguo,
// con los datos del producto (single o sellado)
export const getFavorites = async (
    customerId: string
) => {
    const {
        data,
        error,
    } = await supabase
        .from("favorites")
        .select(`
            id,
            created_at,

            product:products!favorites_product_id_fkey (
                id,
                sku,
                type,
                language,
                condition,
                price,
                stock,
                active,

                card:cards!products_card_id_fkey (
                    id,
                    name,
                    number,
                    image_url,

                    set:sets!cards_set_id_fkey (
                        id,
                        name,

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

                        game:games!sets_game_id_fkey (
                            id,
                            name,
                            slug
                        )
                    )
                )
            )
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
