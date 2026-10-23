import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminProducts,
} from "../../../actions/admin/products/getAdminProducts";

export const useAdminProducts =
    () => {
        return useQuery({
            queryKey: [
                "admin-products",
            ],

            queryFn:
                getAdminProducts,

            staleTime:
                1000 *
                60,
        });
    };