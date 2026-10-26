import { supabase } from "../../utils/client";

interface AddFavoriteParams {
    customerId: string;
    productId: string;
}

export const addFavorite = async ({
    customerId,
    productId,
}: AddFavoriteParams) => {
    // upsert: si ya estaba en favoritos no falla
    const { error } =
        await supabase
            .from("favorites")
            .upsert(
                {
                    customer_id:
                        customerId,

                    product_id:
                        productId,
                },
                {
                    onConflict:
                        "customer_id,product_id",

                    ignoreDuplicates:
                        true,
                }
            );

    if (error) {
        throw error;
    }
};
