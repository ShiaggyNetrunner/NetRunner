import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createAdminCard,
    type CreateAdminCardParams,
} from "../../../actions/admin/catalog/createAdminCard";

import {
    updateAdminCard,
    type UpdateAdminCardParams,
} from "../../../actions/admin/catalog/updateAdminCard";

export const useCreateAdminCard =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation<
            Awaited<
                ReturnType<
                    typeof createAdminCard
                >
            >,
            Error,
            CreateAdminCardParams
        >({
            mutationFn:
                createAdminCard,

            onSuccess:
                async () => {
                    await Promise.all([
                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-cards",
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

export const useUpdateAdminCard =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation<
            Awaited<
                ReturnType<
                    typeof updateAdminCard
                >
            >,
            Error,
            UpdateAdminCardParams
        >({
            mutationFn:
                updateAdminCard,

            onSuccess:
                async () => {
                    await Promise.all([
                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-cards",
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