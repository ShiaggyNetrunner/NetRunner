import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminOrderById,
} from "../../../actions/admin/orders/getAdminOrderById";

export const useAdminOrder = (
    orderId?: string
) => {
    return useQuery({
        queryKey: [
            "admin-order",
            orderId,
        ],

        queryFn: () =>
            getAdminOrderById(
                orderId!
            ),

        enabled:
            Boolean(
                orderId
            ),

        staleTime:
            1000 * 30,
    });
};