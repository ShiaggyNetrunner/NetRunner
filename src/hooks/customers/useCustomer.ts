import {
    useQuery,
} from "@tanstack/react-query";

import { getCustomer } from "../../actions/customers/getCustomer";

export const useCustomer = (
    userId?: string
) => {
    return useQuery({
        queryKey: [
            "customer",
            userId,
        ],

        queryFn: () =>
            getCustomer(
                userId!
            ),

        enabled:
            Boolean(userId),

        staleTime:
            1000 * 60 * 5,
    });
};