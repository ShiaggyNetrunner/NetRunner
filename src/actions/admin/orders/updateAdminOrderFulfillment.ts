import { supabase } from "../../../utils/client";

interface UpdateAdminOrderFulfillmentParams {
    orderId: string;

    status:
        | "processing"
        | "shipped"
        | "delivered";

    trackingNumber?:
        | string
        | null;
}

export const updateAdminOrderFulfillment =
    async ({
        orderId,
        status,
        trackingNumber,
    }: UpdateAdminOrderFulfillmentParams) => {
        const normalizedTrackingNumber =
            trackingNumber
                ?.trim() ||
            undefined;

        const {
            error,
        } = await supabase.rpc(
            "admin_update_order_fulfillment",
            {
                p_order_id:
                    orderId,

                p_status:
                    status,

                p_tracking_number:
                    normalizedTrackingNumber,
            }
        );

        if (error) {
            throw error;
        }
    };