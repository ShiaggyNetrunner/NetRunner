import { supabase } from "../../utils/client";

import type {
    AddressFormData,
} from "../../schemas/address.schema";

interface UpdateAddressParams {
    addressId: string;
    data: AddressFormData;
}

export const updateAddress = async ({
    addressId,
    data,
}: UpdateAddressParams) => {
    const {
        data: address,
        error,
    } = await supabase
        .from("addresses")
        .update({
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
        .eq(
            "id",
            addressId
        )
        .select()
        .single();

    if (error) {
        throw error;
    }

    return address;
};  