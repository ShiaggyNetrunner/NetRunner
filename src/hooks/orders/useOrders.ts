import { useQuery } from "@tanstack/react-query";

import { getOrders } from "../../actions/orders/getOrders";

export const useOrders = (
    customerId?: string
) => {
    return useQuery({
        queryKey: [
            "orders",
            customerId,
        ],

        queryFn: () =>
            getOrders(
                customerId!
            ),

        enabled:
            Boolean(
                customerId
            ),

        staleTime:
            1000 * 60 * 3,
    });
};