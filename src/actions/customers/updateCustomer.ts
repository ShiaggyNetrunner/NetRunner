import { supabase } from "../../utils/client";

import type {
    ProfileFormData,
} from "../../schemas/profile.schema";

interface UpdateCustomerParams {
    customerId: string;
    data: ProfileFormData;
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
                normalizeRut(
                    data.rut
                ),

            phone:
                normalizePhone(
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