import { z } from "zod";

export const addressSchema = z.object({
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

    city: z
        .string()
        .trim()
        .min(
            2,
            "Ingresa una comuna o ciudad"
        ),

    state: z
        .string()
        .trim()
        .min(
            2,
            "Ingresa una región"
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
});

export type AddressFormData =
    z.infer<typeof addressSchema>;