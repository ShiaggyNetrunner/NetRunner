import { supabase } from "../../utils/client";

export const setDefaultAddress = async (
    addressId: string
) => {
    const { error } =
        await supabase.rpc(
            "set_default_address",
            {
                p_address_id:
                    addressId,
            }
        );

    if (error) {
        throw error;
    }
};