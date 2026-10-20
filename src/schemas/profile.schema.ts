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
        let i =
            body.length - 1;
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
// PROFILE SCHEMA
// =====================================================

export const profileSchema =
    z.object({
        fullName: z
            .string()
            .trim()
            .min(
                3,
                "Ingresa tu nombre completo"
            )
            .max(
                150,
                "El nombre es demasiado largo"
            ),

        rut: z
            .string()
            .trim()
            .min(
                1,
                "Ingresa tu RUT"
            )
            .refine(
                isValidRut,
                {
                    message:
                        "Ingresa un RUT válido",
                }
            ),

        phone: z
            .string()
            .trim()
            .regex(
                /^9\d{8}$/,
                "Ingresa un celular válido, por ejemplo 912345678"
            ),
    });

export type ProfileFormData =
    z.infer<
        typeof profileSchema
    >;