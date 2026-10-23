import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminCards,
} from "../../../actions/admin/catalog/getAdminCards";

export const useAdminCards =
    () => {
        return useQuery({
            queryKey: [
                "admin-cards",
            ],

            queryFn:
                getAdminCards,

            staleTime:
                1000 *
                60,
        });
    };