import { supabase } from "../utils/client";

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
        throw new Error(
            "Juego no encontrado"
        );
    }

    // =====================================================
    // EXPANSIONES
    // =====================================================

    const {
        data: sets,
        error: setsError,
    } = await supabase
        .from("sets")
        .select(`
            id,
            name
        `)
        .eq("game_id", game.id);

    if (setsError) {
        console.error(
            "Error cargando expansiones:",
            setsError
        );

        throw setsError;
    }

    const setIds =
        sets?.map((set) => set.id) ?? [];

    if (setIds.length === 0) {
        return {
            game,
            singles: [],
            products: [],
        };
    }

    // =====================================================
    // CARTAS
    // =====================================================

    const {
        data: cards,
        error: cardsError,
    } = await supabase
        .from("cards")
        .select("id")
        .in("set_id", setIds);

    if (cardsError) {
        console.error(
            "Error cargando cartas:",
            cardsError
        );

        throw cardsError;
    }

    // =====================================================
    // PRODUCTOS SELLADOS
    // =====================================================

    const {
        data: sealedProducts,
        error: sealedError,
    } = await supabase
        .from("sealed_products")
        .select("id")
        .in("set_id", setIds);

    if (sealedError) {
        console.error(
            "Error cargando productos sellados:",
            sealedError
        );

        throw sealedError;
    }

    const cardIds =
        cards?.map(
            (card) => card.id
        ) ?? [];

    const sealedIds =
        sealedProducts?.map(
            (sealed) => sealed.id
        ) ?? [];

    // =====================================================
    // SINGLES
    // =====================================================

    const singlesQuery =
        cardIds.length > 0
            ? await supabase
                .from("products")
                .select(`
                    id,
                    sku,
                    language,
                    price,
                    stock,
                    created_at,

                    card:cards!products_card_id_fkey (
                        id,
                        name,
                        number,
                        image_url,

                        set:sets!cards_set_id_fkey (
                            id,
                            name
                        )
                    )
                `)
                .eq("type", "single")
                .eq("active", true)
                .in("card_id", cardIds)
                .order("created_at", {
                    ascending: false,
                })
                .limit(20)
            : null;

    if (singlesQuery?.error) {
        console.error(
            "Error cargando singles:",
            singlesQuery.error
        );

        throw singlesQuery.error;
    }

    const singles =
        singlesQuery?.data ?? [];

    // =====================================================
    // PRODUCTOS
    // =====================================================

    const productsQuery =
        sealedIds.length > 0
            ? await supabase
                .from("products")
                .select(`
                    id,
                    sku,
                    language,
                    price,
                    stock,
                    created_at,

                    sealed_product:sealed_products!products_sealed_product_id_fkey (
                        id,
                        name,
                        type,
                        image_url,

                        set:sets!sealed_products_set_id_fkey (
                            id,
                            name
                        )
                    )
                `)
                .eq("type", "sealed")
                .eq("active", true)
                .in(
                    "sealed_product_id",
                    sealedIds
                )
                .order("created_at", {
                    ascending: false,
                })
                .limit(20)
            : null;

    if (productsQuery?.error) {
        console.error(
            "Error cargando productos:",
            productsQuery.error
        );

        throw productsQuery.error;
    }

    const products =
        productsQuery?.data ?? [];

    // =====================================================
    // RESULTADO
    // =====================================================

    return {
        game,
        singles,
        products,
    };
};