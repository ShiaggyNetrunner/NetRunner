import { useQuery } from "@tanstack/react-query";

import { getShippingOptions } from "../../actions/shipping/getShippingOptions";

export const useShippingOptions = (
    addressId?: string
) => {
    return useQuery({
        queryKey: [
            "shipping-options",
            addressId,
        ],

        queryFn: () =>
            getShippingOptions(
                addressId!
            ),

        enabled:
            Boolean(
                addressId
            ),

        staleTime:
            1000 * 60 * 5,
    });
};