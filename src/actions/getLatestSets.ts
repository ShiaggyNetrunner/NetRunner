import { supabase } from "../utils/client";

// =====================================================
// ÚLTIMAS EXPANSIONES DE UN JUEGO
// Ordenadas por fecha de lanzamiento (las sin fecha
// quedan al final). Trae los sellados de cada set para
// usar uno como portada.
// gameName es un patrón ilike (ej: "pok%mon").
// =====================================================

export const getLatestSets = async (
    gameName: string,
    limit: number
) => {
    const { data, error } = await supabase
        .from("sets")
        .select(`
            id,
            name,
            code,
            release_date,
            image_url,

            game:games!sets_game_id_fkey!inner (
                name
            ),

            sealed_products:sealed_products!sealed_products_set_id_fkey (
                type,
                image_url
            )
        `)
        .ilike("game.name", gameName)
        .order("release_date", {
            ascending: false,
            nullsFirst: false,
        })
        .limit(limit);

    if (error) {
        console.error(
            "Error cargando expansiones:",
            error
        );

        throw error;
    }

    return data ?? [];
};
