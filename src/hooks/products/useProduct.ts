import { useQuery } from "@tanstack/react-query";
import { isNotFoundError, retryUnlessNotFound } from "../../utils/errors";
import { getProductById } from "../../actions";

export const useProduct = (productId?: string) => {
    const {
        data,
        isLoading,
        error,
    } = useQuery({
        queryKey: ["product", productId],
        queryFn: () => getProductById(productId!),
        enabled: Boolean(productId),
        staleTime: 1000 * 60 * 5,
        retry: retryUnlessNotFound,
    });

    return {
        product: data,
        isLoading,
        error,
        isNotFound: isNotFoundError(error),
    };
};