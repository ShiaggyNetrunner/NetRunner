import {
    useQuery,
} from "@tanstack/react-query";

import {
    getChilenviosRegions,
} from "../../actions/shipping/getChilenviosRegions";

export const useChilenviosRegions =
    () => {
        return useQuery({
            queryKey: [
                "chilenvios-regions",
            ],

            queryFn:
                getChilenviosRegions,

            staleTime:
                1000 *
                60 *
                60 *
                24,
        });
    };