import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    updateAdminOrderFulfillment,
} from "../../../actions/admin/orders/updateAdminOrderFulfillment";

export const useUpdateAdminOrderFulfillment =
    () => {
        const queryClient =
            useQueryClient();

        return useMutation({
            mutationFn:
                updateAdminOrderFulfillment,

            onSuccess:
                async (
                    _data,
                    variables
                ) => {
                    await Promise.all([
                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-order",
                                variables.orderId,
                            ],
                        }),

                        queryClient.invalidateQueries({
                            queryKey: [
                                "admin-orders",
                            ],
                        }),
                    ]);
                },
        });
    };