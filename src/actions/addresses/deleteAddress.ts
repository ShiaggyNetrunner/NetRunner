import { supabase } from "../../utils/client";

export const deleteAddress = async (
    addressId: string
) => {
    const { error } =
        await supabase
            .from("addresses")
            .delete()
            .eq(
                "id",
                addressId
            );

    if (error) {
        throw error;
    }
};