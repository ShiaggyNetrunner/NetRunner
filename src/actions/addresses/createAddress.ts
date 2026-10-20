import { supabase } from "../../utils/client";

import type {
    AddressFormData,
} from "../../schemas/address.schema";

interface CreateAddressParams {
    customerId: string;
    data: AddressFormData;
}

export const createAddress = async ({
    customerId,
    data,
}: CreateAddressParams) => {
    const {
        data: address,
        error,
    } = await supabase
        .from("addresses")
        .insert({
            customer_id:
                customerId,

            address_line1:
                data.addressLine1.trim(),

            address_line2:
                data.addressLine2?.trim() ||
                null,

            city:
                data.city.trim(),

            state:
                data.state.trim(),

            country:
                data.country.trim(),

            postal_code:
                data.postalCode?.trim() ||
                null,
        })
        .select()
        .single();

    if (error) {
        throw error;
    }

    return address;
};