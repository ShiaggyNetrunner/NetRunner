import { supabase } from "../utils/client";
import { NotFoundError } from "../utils/errors";

export const getGameCatalog = async (
    gameSlug: string
) => {
    // =====================================================
    // JUEGO
    // =====================================================

    const {
        data: game,
        error: gameError,
    } = await supabase
        .from("games")
        .select(`
            id,
            name,
            slug
        `)
        .eq("slug", gameSlug)
        .maybeSingle();

    if (gameError) {
        console.error(
            "Error cargando juego:",
            gameError
        );

        throw gameError;
    }

    if (!game) {
        throw new NotFoundError(
            "Juego no encontrado"
        );
    }

    // =====================================================
    // EXPANSIONES, SINGLES Y SELLADOS
    // Los productos se filtran por juego con joins
    // (!inner), sin mandar listas de IDs en la URL.
    // =====================================================

    const [
        setsQuery,
        singlesQuery,
        productsQuery,
    ] = await Promise.all([
        supabase
            .from("sets")
            .select(`
                id,
                name,
                release_date
            `)
            .eq("game_id", game.id)
            .order("release_date", {
                ascending: false,
                nullsFirst: false,
            }),

        supabase
            .from("products")
            .select(`
                id,
                sku,
                language,
                condition,
                price,
                stock,
                created_at,

                card:cards!products_card_id_fkey!inner (
                    id,
                    name,
                    number,
                    image_url,

                    set:sets!cards_set_id_fkey!inner (
                        id,
                        name,
                        game_id
                    )
                )
            `)
            .eq("type", "single")
            .eq("active", true)
            .eq("card.set.game_id", game.id)
            .order("created_at", {
                ascending: false,
            }),

        supabase
            .from("products")
            .select(`
                id,
                sku,
                language,
                condition,
                price,
                stock,
                created_at,

                sealed_product:sealed_products!products_sealed_product_id_fkey!inner (
                    id,
                    name,
                    type,
                    image_url,

                    set:sets!sealed_products_set_id_fkey!inner (
                        id,
                        name,
                        game_id
                    )
                )
            `)
            .eq("type", "sealed")
            .eq("active", true)
            .eq("sealed_product.set.game_id", game.id)
            .order("created_at", {
                ascending: false,
            }),
    ]);

    for (const [label, query] of [
        ["expansiones", setsQuery],
        ["singles", singlesQuery],
        ["productos", productsQuery],
    ] as const) {
        if (query.error) {
            console.error(
                `Error cargando ${label}:`,
                query.error
            );

            throw query.error;
        }
    }

    // =====================================================
    // RESULTADO
    // =====================================================

    return {
        game,
        sets: setsQuery.data ?? [],
        singles: singlesQuery.data ?? [],
        products: productsQuery.data ?? [],
    };
};
