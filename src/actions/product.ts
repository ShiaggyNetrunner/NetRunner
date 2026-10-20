import { supabase } from "../utils/client";

export const getProducts = async () => {
    const { data: products, error } = await supabase
        .from("products")
        .select(`
            id,
            sku,
            type,
            language,
            price,
            stock,
            active,
            created_at,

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
        `)
        .eq("type", "sealed")
        .eq("active", true)
        .order("created_at", {
            ascending: false,
        });

    if (error) {
        console.error(
            "Error cargando productos:",
            error
        );

        throw error;
    }

    return products;
};