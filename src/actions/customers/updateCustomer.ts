import { supabase } from "../../utils/client";

import type {
    ProfileFormData,
} from "../../schemas/profile.schema";
import { formatRutForDb, formatPhoneForDb } from "../../utils/rut";

interface UpdateCustomerParams {
    customerId: string;
    data: ProfileFormData;
}

// =====================================================
// ACTUALIZAR CUSTOMER
// =====================================================

export const updateCustomer = async ({
    customerId,
    data,
}: UpdateCustomerParams) => {
    const {
        data: customer,
        error,
    } = await supabase
        .from("customers")
        .update({
            full_name:
                data.fullName.trim(),

            rut:
                formatRutForDb(
                    data.rut
                ),

            phone:
                formatPhoneForDb(
                    data.phone
                ),
        })
        .eq(
            "id",
            customerId
        )
        .select()
        .single();

    if (error) {
        throw error;
    }

    return customer;
};