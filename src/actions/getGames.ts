import { supabase } from "../utils/client";

// =====================================================
// JUEGOS PARA /juegos
// Cada juego trae sus sets (con imagen y sellados) para
// armar la portada y contar las expansiones.
// =====================================================

export const getGames = async () => {
    const { data, error } = await supabase
        .from("games")
        .select(`
            id,
            name,
            slug,
            image_url,

            sets:sets!sets_game_id_fkey (
                id,
                release_date,
                image_url,

                sealed_products:sealed_products!sealed_products_set_id_fkey (
                    image_url
                )
            )
        `)
        .order("name", {
            ascending: true,
        });

    if (error) {
        console.error(
            "Error cargando juegos:",
            error
        );

        throw error;
    }

    return (data ?? []).map((game) => {
        // Sets del más nuevo al más antiguo (sin fecha al final)
        const sets = [...game.sets].sort((a, b) =>
            (b.release_date ?? "").localeCompare(a.release_date ?? "")
        );

        // Portada: imagen del juego (admin); si no tiene, la
        // del set más nuevo que tenga una o la de un sellado
        const cover =
            game.image_url ??
            sets.find((set) => set.image_url)?.image_url ??
            sets
                .flatMap((set) => set.sealed_products)
                .find((sealed) => sealed.image_url)?.image_url ??
            null;

        return {
            id: game.id,
            name: game.name,
            slug: game.slug,
            setsCount: sets.length,
            cover,
        };
    });
};
