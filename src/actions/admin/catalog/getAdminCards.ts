import { supabase } from "../../../utils/client";

export const getAdminCards =
    async () => {
        const {
            data,
            error,
        } = await supabase
            .from("cards")
            .select(`
                id,
                set_id,
                name,
                number,
                rarity,
                image_url,
                description,
                attributes,

                products:products!products_card_id_fkey (
                    id,
                    sku,
                    price,
                    stock,
                    active,
                    condition,
                    language
                ),

                images:card_images (
                    id,
                    image_url,
                    alt_text,
                    sort_order
                ),

                set:sets!cards_set_id_fkey (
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
