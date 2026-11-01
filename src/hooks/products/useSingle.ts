import { useQuery } from "@tanstack/react-query";
import { isNotFoundError, retryUnlessNotFound } from "../../utils/errors";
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
        retry: retryUnlessNotFound,
    });

    return {
        single: data,
        isLoading,
        error,
        isNotFound: isNotFoundError(error),
    };
};