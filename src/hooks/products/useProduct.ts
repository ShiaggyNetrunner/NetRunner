import { useQuery } from "@tanstack/react-query";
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
    });

    return {
        product: data,
        isLoading,
        error,
    };
};