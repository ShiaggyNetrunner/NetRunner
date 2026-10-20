import { supabase } from "../utils/client";

export const getSingles = async () => {
    const { data: singles, error } = await supabase
        .from("products")
        .select(`
            id,
            sku,
            type,
            language,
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
            )
        `)
        .eq("type", "single")
        .eq("active", true)
        .order("sku", { ascending: true });

    if (error) {
        console.error("Error cargando singles:", error);
        throw error;
    }

    console.log("Singles:", singles);

    return singles;
};