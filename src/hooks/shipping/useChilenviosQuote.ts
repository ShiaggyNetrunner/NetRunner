import {
    useQuery,
} from "@tanstack/react-query";

import {
    getChilenviosQuote,
    type ChilenviosQuoteItem,
} from "../../actions/shipping/getChilenviosQuote";

export const useChilenviosQuote =
    (
        addressId:
            string | undefined,

        items:
            ChilenviosQuoteItem[]
    ) => {
        return useQuery({
            queryKey: [
                "chilenvios-quote",
                addressId,
                items,
            ],

            queryFn: () =>
                getChilenviosQuote({
                    addressId:
                        addressId!,
                    items,
                }),

            enabled:
                Boolean(
                    addressId &&
                    items.length >
                        0
                ),

            staleTime:
                1000 *
                60 *
                5,
        });
    };