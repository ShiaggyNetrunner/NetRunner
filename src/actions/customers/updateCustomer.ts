import { supabase } from "../../utils/client";

import type {
    ProfileFormData,
} from "../../schemas/profile.schema";

interface UpdateCustomerParams {
    customerId: string;
    data: ProfileFormData;
}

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

            phone:
                data.phone.trim(),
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