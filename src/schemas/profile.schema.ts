import { z } from "zod";
import { isValidRut } from "../utils/rut";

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