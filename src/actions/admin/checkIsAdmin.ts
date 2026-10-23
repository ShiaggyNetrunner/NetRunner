import { supabase } from "../../utils/client";

export const checkIsAdmin = async () => {
    const {
        data,
        error,
    } = await supabase.rpc(
        "is_admin"
    );

    if (error) {
        throw error;
    }

    return data === true;
};