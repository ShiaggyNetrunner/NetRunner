import { supabase } from "../../../utils/client";

export interface AdjustAdminStockParams {
    productId: string;
    quantityDelta: number;
    reason: string;
}

export const adjustAdminStock =
    async ({
        productId,
        quantityDelta,
        reason,
    }: AdjustAdminStockParams) => {
        const {
            data,
            error,
        } = await supabase.rpc(
            "admin_adjust_product_stock",
            {
                p_product_id:
                    productId,

                p_quantity_delta:
                    quantityDelta,

                p_reason:
                    reason.trim(),
            }
        );

        if (error) {
            throw error;
        }

        return data?.[0] ?? null;
    };