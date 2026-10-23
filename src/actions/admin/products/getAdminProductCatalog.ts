import { supabase } from "../../../utils/client";

export const getAdminProductCatalog =
    async () => {
        const [
            cardsResult,
            sealedResult,
        ] = await Promise.all([
            supabase
                .from("cards")
                .select(`
                    id,
                    name,
                    image_url
                `)
                .order(
                    "name",
                    {
                        ascending: true,
                    }
                ),

            supabase
                .from("sealed_products")
                .select(`
                    id,
                    name,
                    image_url
                `)
                .order(
                    "name",
                    {
                        ascending: true,
                    }
                ),
        ]);

        if (
            cardsResult.error
        ) {
            throw cardsResult.error;
        }

        if (
            sealedResult.error
        ) {
            throw sealedResult.error;
        }

        return {
            cards:
                cardsResult.data ??
                [],

            sealedProducts:
                sealedResult.data ??
                [],
        };
    };