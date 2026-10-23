import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createAdminSealedProduct,
} from "../../../actions/admin/catalog/createAdminSealedProduct";

import {
    updateAdminSealedProduct,
} from "../../../actions/admin/catalog/updateAdminSealedProduct";

export const useCreateAdminSealedProduct =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                createAdminSealedProduct,

            onSuccess:
                async () => {
                    await Promise.all([
                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-sealed-products",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-product-catalog",
                            ],
                        }),
                    ]);
                },
        });
    };

export const useUpdateAdminSealedProduct =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                updateAdminSealedProduct,

            onSuccess:
                async () => {
                    await Promise.all([
                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-sealed-products",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-product-catalog",
                            ],
                        }),
                    ]);
                },
        });
    };