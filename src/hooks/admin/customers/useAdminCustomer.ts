import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminCustomerById,
} from "../../../actions/admin/customers/getAdminCustomerById";

export const useAdminCustomer =
    (
        customerId:
            string | undefined
    ) => {
        return useQuery({
            queryKey: [
                "admin-customer",
                customerId,
            ],

            queryFn:
                () =>
                    getAdminCustomerById(
                        customerId!
                    ),

            enabled:
                Boolean(
                    customerId
                ),
        });
    };