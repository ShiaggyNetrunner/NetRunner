import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createAdminSet,
} from "../../../actions/admin/catalog/createAdminSet";

import {
    updateAdminSet,
} from "../../../actions/admin/catalog/updateAdminSet";

export const useCreateAdminSet =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                createAdminSet,

            onSuccess:
                async () => {
                    await Promise.all([
                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-sets",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-product-catalog",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "latest-sets",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "games",
                            ],
                        }),
                    ]);
                },
        });
    };

export const useUpdateAdminSet =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                updateAdminSet,

            onSuccess:
                async () => {
                    await Promise.all([
                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-sets",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-product-catalog",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "latest-sets",
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "games",
                            ],
                        }),
                    ]);
                },
        });
    };