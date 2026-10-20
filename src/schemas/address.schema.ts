import { z } from "zod";

// =====================================================
// NORMALIZAR RUT
// =====================================================

const normalizeRut = (
    rut: string
) => {
    return rut
        .replace(/\./g, "")
        .replace(/-/g, "")
        .replace(/\s/g, "")
        .toUpperCase();
};

// =====================================================
// VALIDAR RUT CHILENO
// =====================================================

const isValidRut = (
    rut: string
) => {
    const cleanRut =
        normalizeRut(rut);

    if (
        !/^\d{7,8}[0-9K]$/.test(
            cleanRut
        )
    ) {
        return false;
    }

    const body =
        cleanRut.slice(0, -1);

    const verifier =
        cleanRut.slice(-1);

    let sum = 0;
    let multiplier = 2;

    for (
        let i = body.length - 1;
        i >= 0;
        i--
    ) {
        sum +=
            Number(body[i]) *
            multiplier;

        multiplier =
            multiplier === 7
                ? 2
                : multiplier + 1;
    }

    const result =
        11 - (sum % 11);

    let expectedVerifier: string;

    if (result === 11) {
        expectedVerifier = "0";
    } else if (
        result === 10
    ) {
        expectedVerifier = "K";
    } else {
        expectedVerifier =
            result.toString();
    }

    return (
        verifier ===
        expectedVerifier
    );
};

// =====================================================
// ADDRESS SCHEMA
// =====================================================

export const addressSchema =
    z.object({
        useCustomerData:
            z.boolean(),

        // =================================================
        // DESTINATARIO
        // =================================================

        recipientName: z
            .string()
            .trim()
            .min(
                3,
                "Ingresa el nombre del destinatario"
            )
            .max(
                150,
                "El nombre es demasiado largo"
            ),

        recipientRut: z
            .string()
            .trim()
            .min(
                1,
                "Ingresa el RUT del destinatario"
            )
            .refine(
                isValidRut,
                {
                    message:
                        "Ingresa un RUT válido",
                }
            ),

        recipientPhone: z
            .string()
            .trim()
            .regex(
                /^9\d{8}$/,
                "Ingresa un celular válido, por ejemplo 912345678"
            ),

        // =================================================
        // DIRECCIÓN
        // =================================================

        addressLine1: z
            .string()
            .trim()
            .min(
                3,
                "Ingresa una dirección válida"
            ),

        addressLine2: z
            .string()
            .trim()
            .optional(),

        // Nombre visible de la comuna/localidad
        city: z
            .string()
            .trim()
            .min(
                2,
                "Selecciona una comuna o localidad"
            ),

        // Nombre visible de la región
        state: z
            .string()
            .trim()
            .min(
                2,
                "Selecciona una región"
            ),

        country: z
            .string()
            .trim()
            .min(
                2,
                "Ingresa un país"
            ),

        postalCode: z
            .string()
            .trim()
            .optional(),

        // =================================================
        // CÓDIGOS CHILENVÍOS
        // =================================================

        shippingRegionCode: z
            .string()
            .trim()
            .min(
                1,
                "Selecciona una región"
            )
            .max(
                2,
                "Código de región inválido"
            ),

        shippingDistrictCode: z
            .number()
            .int()
            .positive(
                "Selecciona una comuna o localidad"
            ),
    });

export type AddressFormData =
    z.infer<
        typeof addressSchema
    >;