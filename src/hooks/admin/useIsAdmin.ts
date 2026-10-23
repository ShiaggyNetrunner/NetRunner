import { useQuery } from "@tanstack/react-query";

import { checkIsAdmin } from "../../actions/admin/checkIsAdmin";

export const useIsAdmin = (
    userId?: string
) => {
    return useQuery({
        queryKey: [
            "is-admin",
            userId,
        ],

        queryFn:
            checkIsAdmin,

        enabled:
            Boolean(userId),

        staleTime:
            1000 *
            60 *
            5,
    });
};