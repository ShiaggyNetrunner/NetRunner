import {
    useQuery,
} from "@tanstack/react-query";

import {
    getChilenviosDistricts,
} from "../../actions/shipping/getChilenviosDistricts";

export const useChilenviosDistricts =
    (
        codeRegion?: string
    ) => {
        return useQuery({
            queryKey: [
                "chilenvios-districts",
                codeRegion,
            ],

            queryFn: () =>
                getChilenviosDistricts(
                    codeRegion!
                ),

            enabled:
                Boolean(
                    codeRegion
                ),

            staleTime:
                1000 *
                60 *
                60 *
                24,
        });
    };