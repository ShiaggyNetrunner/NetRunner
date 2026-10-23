import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminSets,
} from "../../../actions/admin/catalog/getAdminSets";

export const useAdminSets =
    () => {
        return useQuery({
            queryKey: [
                "admin-sets",
            ],

            queryFn:
                getAdminSets,

            staleTime:
                1000 *
                60,
        });
    };