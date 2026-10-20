import { z } from "zod";

export const profileSchema = z.object({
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

    phone: z
        .string()
        .trim()
        .max(
            30,
            "El teléfono es demasiado largo"
        )
        .refine(
            (value) =>
                value === "" ||
                value.length >= 8,
            {
                message:
                    "Ingresa un teléfono válido",
            }
        ),
});

export type ProfileFormData =
    z.infer<typeof profileSchema>;