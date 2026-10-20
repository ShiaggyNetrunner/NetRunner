import { useQuery } from "@tanstack/react-query";
import { getSingleById } from "../../actions";

export const useSingle = (singleId?: string) => {
    const {
        data,
        isLoading,
        error,
    } = useQuery({
        queryKey: ["single", singleId],
        queryFn: () => getSingleById(singleId!),
        enabled: Boolean(singleId),
        staleTime: 1000 * 60 * 5,
    });

    return {
        single: data,
        isLoading,
        error,
    };
};