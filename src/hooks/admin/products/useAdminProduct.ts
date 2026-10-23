import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminProductById,
} from "../../../actions/admin/products/getAdminProductById";

export const useAdminProduct =
    (
        productId:
            string | undefined
    ) => {
        return useQuery({
            queryKey: [
                "admin-product",
                productId,
            ],

            queryFn:
                () =>
                    getAdminProductById(
                        productId!
                    ),

            enabled:
                Boolean(
                    productId
                ),
        });
    };