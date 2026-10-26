import { supabase } from "../../utils/client";

interface RemoveFavoriteParams {
    customerId: string;
    productId: string;
}

export const removeFavorite = async ({
    customerId,
    productId,
}: RemoveFavoriteParams) => {
    const { error } =
        await supabase
            .from("favorites")
            .delete()
            .eq(
                "customer_id",
                customerId
            )
            .eq(
                "product_id",
                productId
            );

    if (error) {
        throw error;
    }
};
