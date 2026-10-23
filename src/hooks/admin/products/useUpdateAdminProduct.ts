import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    updateAdminProduct,
    type UpdateAdminProductParams,
} from "../../../actions/admin/products/updateAdminProduct";

export const useUpdateAdminProduct =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation<
            Awaited<
                ReturnType<
                    typeof updateAdminProduct
                >
            >,
            Error,
            UpdateAdminProductParams
        >({
            mutationFn:
                updateAdminProduct,

            onSuccess:
                async (
                    _,
                    variables
                ) => {
                    await Promise.all([
                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-product",
                                variables.id,
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-products",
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