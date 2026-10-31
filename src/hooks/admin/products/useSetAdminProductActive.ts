import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    setAdminProductActive,
    type SetAdminProductActiveParams,
} from "../../../actions/admin/products/setAdminProductActive";

export const useSetAdminProductActive =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation<
            void,
            Error,
            SetAdminProductActiveParams
        >({
            mutationFn:
                setAdminProductActive,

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
