import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    adjustAdminStock,
    type AdjustAdminStockParams,
} from "../../../actions/admin/inventory/adjustAdminStock";

export const useAdjustAdminStock =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation<
            Awaited<
                ReturnType<
                    typeof adjustAdminStock
                >
            >,
            Error,
            AdjustAdminStockParams
        >({
            mutationFn:
                adjustAdminStock,

            onSuccess:
                async (
                    _,
                    variables
                ) => {
                    await Promise.all([
                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-products",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-product",
                                variables.productId,
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-inventory-movements",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "products",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "singles",
                            ],
                        }),
                    ]);
                },
        });
    };