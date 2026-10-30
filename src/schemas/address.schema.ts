import { z } from "zod";
import { isValidRut } from "../utils/rut";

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