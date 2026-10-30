import { supabase } from "../../utils/client";

import type {
    AddressFormData,
} from "../../schemas/address.schema";
import { formatRutForDb, formatPhoneForDb } from "../../utils/rut";

interface CreateAddressParams {
    customerId: string;
    data: AddressFormData;
}

// =====================================================
// CREAR DIRECCIÓN
// =====================================================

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

            // =========================================
            // DESTINATARIO
            // =========================================

            recipient_name:
                data.recipientName.trim(),

            recipient_rut:
                formatRutForDb(
                    data.recipientRut
                ),

            recipient_phone:
                formatPhoneForDb(
                    data.recipientPhone
                ),

            // =========================================
            // DIRECCIÓN
            // =========================================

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

            // =========================================
            // CHILENVÍOS
            // =========================================

            shipping_region_code:
                data.shippingRegionCode,

            shipping_district_code:
                data.shippingDistrictCode,
        })
        .select()
        .single();

    if (error) {
        throw error;
    }

    return address;
};