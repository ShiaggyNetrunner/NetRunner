import {
    useQuery,
} from "@tanstack/react-query";

import { getAddresses } from "../../actions/addresses/getAddresses";

export const useAddresses = (
    customerId?: string
) => {
    return useQuery({
        queryKey: [
            "addresses",
            customerId,
        ],

        queryFn: () =>
            getAddresses(
                customerId!
            ),

        enabled:
            Boolean(
                customerId
            ),

        staleTime:
            1000 * 60 * 5,
    });
};