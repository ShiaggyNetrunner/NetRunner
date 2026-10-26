import { useQuery } from "@tanstack/react-query";
import { getLatestSets } from "../../actions";

export const useLatestSets = (
    gameName: string,
    limit = 6
) => {
    const {
        data,
        isLoading,
        error,
    } = useQuery({
        queryKey: ["latest-sets", gameName, limit],
        queryFn: () => getLatestSets(gameName, limit),
        staleTime: 1000 * 60 * 5,
    });

    return {
        sets: data ?? [],
        isLoading,
        error,
    };
};
