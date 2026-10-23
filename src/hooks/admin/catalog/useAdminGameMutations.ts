import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createAdminGame,
} from "../../../actions/admin/catalog/createAdminGame";

import {
    updateAdminGame,
} from "../../../actions/admin/catalog/updateAdminGame";

export const useCreateAdminGame =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                createAdminGame,

            onSuccess:
                async () => {
                    await queryClient.invalidateQueries({
                        queryKey: [
                            "admin-games",
                        ],
                    });

                    await queryClient.invalidateQueries({
                        queryKey: [
                            "games",
                        ],
                    });
                },
        });
    };

export const useUpdateAdminGame =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                updateAdminGame,

            onSuccess:
                async () => {
                    await queryClient.invalidateQueries({
                        queryKey: [
                            "admin-games",
                        ],
                    });

                    await queryClient.invalidateQueries({
                        queryKey: [
                            "games",
                        ],
                    });
                },
        });
    };