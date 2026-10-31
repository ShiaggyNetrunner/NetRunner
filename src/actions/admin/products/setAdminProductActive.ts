import { supabase } from "../../../utils/client";

export interface SetAdminProductActiveParams {
    id: string;
    active: boolean;
}

/*
 * Los productos no se borran: tienen historial de inventario
 * y pedidos. Desactivarlo lo saca de la tienda y create-order
 * rechaza comprarlo.
 */
export const setAdminProductActive =
    async ({
        id,
        active,
    }: SetAdminProductActiveParams) => {
        const { error } = await supabase
            .from("products")
            .update({
                active,
            })
            .eq(
                "id",
                id
            );

        if (error) {
            throw error;
        }
    };
