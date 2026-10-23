import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminGames,
} from "../../../actions/admin/catalog/getAdminGames";

export const useAdminGames =
    () => {
        return useQuery({
            queryKey: [
                "admin-games",
            ],

            queryFn:
                getAdminGames,

            staleTime:
                1000 *
                60,
        });
    };