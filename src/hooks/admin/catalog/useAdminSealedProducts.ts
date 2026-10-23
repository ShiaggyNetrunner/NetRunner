import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminSealedProducts,
} from "../../../actions/admin/catalog/getAdminSealedProducts";

export const useAdminSealedProducts =
    () => {
        return useQuery({
            queryKey: [
                "admin-sealed-products",
            ],

            queryFn:
                getAdminSealedProducts,

            staleTime:
                1000 *
                60,
        });
    };