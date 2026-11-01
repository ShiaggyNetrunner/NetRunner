import { useQuery } from "@tanstack/react-query";
import { isNotFoundError, retryUnlessNotFound } from "../../utils/errors";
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

        retry: retryUnlessNotFound,
    });

    return {
        game: data?.game,
        sets: data?.sets ?? [],
        singles: data?.singles ?? [],
        products: data?.products ?? [],
        isLoading,
        error,
        isNotFound: isNotFoundError(error),
    };
};