import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminDashboard,
} from "../../../actions/admin/dashboard/getAdminDashboard";

export const useAdminDashboard =
    () => {
        return useQuery({
            queryKey: [
                "admin-dashboard",
            ],

            queryFn:
                getAdminDashboard,

            staleTime:
                1000 *
                30,
        });
    };