import { useQuery } from "@tanstack/react-query";
import { getGameCatalog } from "../../actions";

export const useGameCatalog = (
    gameSlug?: string
) => {
    const {
        data,
        isLoading,
        error,
    } = useQuery({
        queryKey: [
            "game-catalog",
            gameSlug,
        ],

        queryFn: () =>
            getGameCatalog(gameSlug!),

        enabled: Boolean(gameSlug),

        staleTime:
            1000 * 60 * 5,
    });

    return {
        game: data?.game,
        sets: data?.sets ?? [],
        singles: data?.singles ?? [],
        products: data?.products ?? [],
        isLoading,
        error,
    };
};