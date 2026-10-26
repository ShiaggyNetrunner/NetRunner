import { useQuery } from "@tanstack/react-query";
import { getGames } from "../../actions";

export const useGames = () => {
    const {
        data,
        isLoading,
        error,
    } = useQuery({
        queryKey: ["games"],
        queryFn: getGames,
        staleTime: 1000 * 60 * 5,
    });

    return {
        games: data ?? [],
        isLoading,
        error,
    };
};
