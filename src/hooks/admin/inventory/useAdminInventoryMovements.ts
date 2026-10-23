import {
    useQuery,
} from "@tanstack/react-query";

import {
    getAdminInventoryMovements,
} from "../../../actions/admin/inventory/getAdminInventoryMovements";

export const useAdminInventoryMovements =
    () => {
        return useQuery({
            queryKey: [
                "admin-inventory-movements",
            ],

            queryFn:
                getAdminInventoryMovements,

            staleTime:
                1000 *
                30,
        });
    };