import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createAdminSealedProduct,
    createSealedCommercialProduct,
} from "../../../actions/admin/catalog/createAdminSealedProduct";

// Listas que cambian cuando se crea un producto comercial
const productQueryKeys = [
    "admin-sealed-products",
    "admin-product-catalog",
    "admin-products",
    "admin-dashboard",
];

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
                    await Promise.all(
                        productQueryKeys.map((key) =>
                            queryClient.invalidateQueries({
                                queryKey: [key],
                            })
                        )
                    );
                },
        });
    };

// Para sellados que ya existen sin producto en la tienda
export const useCreateSealedCommercialProduct =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                createSealedCommercialProduct,

            onSuccess:
                async () => {
                    await Promise.all(
                        productQueryKeys.map((key) =>
                            queryClient.invalidateQueries({
                                queryKey: [key],
                            })
                        )
                    );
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