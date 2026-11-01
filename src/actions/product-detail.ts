import { supabase } from "../utils/client";
import { isUuid, NotFoundError } from "../utils/errors";

export const getProductById = async (productId: string) => {
    if (!isUuid(productId)) {
        throw new NotFoundError("Producto no encontrado");
    }

    const { data: product, error } = await supabase
        .from("products")
        .select(`
            id,
            sku,
            type,
            language,
            price,
            stock,
            active,

            sealed_product:sealed_products!products_sealed_product_id_fkey (
                id,
                name,
                type,
                image_url,
                description,

                images:sealed_product_images!sealed_product_images_sealed_product_id_fkey (
                    id,
                    image_url,
                    alt_text,
                    sort_order
                ),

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
        .eq("id", productId)
        .eq("type", "sealed")
        .eq("active", true)
        .maybeSingle();

    if (error) {
        console.error(
            "Error cargando producto:",
            error
        );

        throw error;
    }

    if (!product) {
        throw new NotFoundError(
            "Producto no encontrado"
        );
    }

    if (product.sealed_product?.images) {
        product.sealed_product.images.sort(
            (a, b) =>
                a.sort_order - b.sort_order
        );
    }

    return product;
};