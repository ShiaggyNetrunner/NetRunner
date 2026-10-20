import { useQuery } from "@tanstack/react-query";

import { getOrderById } from "../../actions/orders/getOrderById";

export const useOrder = (
    orderId?: string,
    customerId?: string
) => {
    return useQuery({
        queryKey: [
            "order",
            orderId,
            customerId,
        ],

        queryFn: () =>
            getOrderById(
                orderId!,
                customerId!
            ),

        enabled:
            Boolean(
                orderId &&
                customerId
            ),

        staleTime:
            1000 * 60 * 3,
    });
};