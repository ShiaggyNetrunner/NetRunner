import { supabase } from "../../utils/client";

export const getShippingOptions = async (
    addressId: string
) => {
    const {
        data,
        error,
    } = await supabase.rpc(
        "quote_shipping_mock",
        {
            p_address_id:
                addressId,
        }
    );

    if (error) {
        throw error;
    }

    return data;
};