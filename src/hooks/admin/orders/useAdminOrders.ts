import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminOrders,
} from "../../../actions/admin/orders/getAdminOrders";

export const useAdminOrders = () => {
    return useQuery({
        queryKey: [
            "admin-orders",
        ],

        queryFn:
            getAdminOrders,

        staleTime:
            1000 * 30,
    });
};