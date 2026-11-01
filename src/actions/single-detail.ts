import { supabase } from "../utils/client";

export const getSingleById = async (singleId: string) => {
    const { data: single, error } = await supabase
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

            card:cards!products_card_id_fkey (
                id,
                name,
                number,
                rarity,
                image_url,
                description,

                images:card_images!card_images_card_id_fkey (
                    id,
                    image_url,
                    alt_text,
                    sort_order
                ),

                set:sets!cards_set_id_fkey (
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
        .eq("id", singleId)
        .eq("type", "single")
        .eq("active", true)
        .maybeSingle();

    if (error) {
        console.error(
            "Error cargando single:",
            error
        );

        throw error;
    }

    if (!single) {
        throw new Error(
            "Carta no encontrada"
        );
    }

    if (single.card?.images) {
        single.card.images.sort(
            (a, b) =>
                a.sort_order - b.sort_order
        );
    }

    return single;
};