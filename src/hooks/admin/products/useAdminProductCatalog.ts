import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminProductCatalog,
} from "../../../actions/admin/products/getAdminProductCatalog";

export const useAdminProductCatalog =
    () => {
        return useQuery({
            queryKey: [
                "admin-product-catalog",
            ],

            queryFn:
                getAdminProductCatalog,

            staleTime:
                1000 *
                60 *
                5,
        });
    };