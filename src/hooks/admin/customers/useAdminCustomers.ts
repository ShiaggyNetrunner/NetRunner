import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminCustomers,
} from "../../../actions/admin/customers/getAdminCustomers";

export const useAdminCustomers =
    () => {
        return useQuery({
            queryKey: [
                "admin-customers",
            ],

            queryFn:
                getAdminCustomers,

            staleTime:
                1000 *
                60,
        });
    };