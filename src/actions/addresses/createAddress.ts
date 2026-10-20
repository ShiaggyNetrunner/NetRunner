import { supabase } from "../../utils/client";

import type {
    AddressFormData,
} from "../../schemas/address.schema";

interface CreateAddressParams {
    customerId: string;
    data: AddressFormData;
}

// =====================================================
// NORMALIZAR TELÉFONO
// =====================================================

const normalizePhone = (
    phone: string
) => {
    const digits =
        phone.replace(/\D/g, "");

    return `+56${digits}`;
};

// =====================================================
// NORMALIZAR RUT
// =====================================================

const normalizeRut = (
    rut: string
) => {
    const cleanRut = rut
        .replace(/\./g, "")
        .replace(/-/g, "")
        .replace(/\s/g, "")
        .toUpperCase();

    const body =
        cleanRut.slice(0, -1);

    const verifier =
        cleanRut.slice(-1);

    return `${body}-${verifier}`;
};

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
                normalizeRut(
                    data.recipientRut
                ),

            recipient_phone:
                normalizePhone(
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