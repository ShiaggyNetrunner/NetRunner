import { useQuery } from "@tanstack/react-query";
import { getSingles } from "../../actions";

export const useSingles = () => {
    const {
        data,
        isLoading,
        error,
    } = useQuery({
        queryKey: ["singles"],
        queryFn: getSingles,
        staleTime: 1000 * 60 * 5,
    });

    return {
        singles: data ?? [],
        isLoading,
        error,
    };
};