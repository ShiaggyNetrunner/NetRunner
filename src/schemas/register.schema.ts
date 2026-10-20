import { z } from "zod";

export const registerSchema = z
    .object({
        firstName: z
            .string()
            .trim()
            .min(
                2,
                "El nombre debe tener al menos 2 caracteres"
            ),

        lastName: z
            .string()
            .trim()
            .min(
                2,
                "El apellido debe tener al menos 2 caracteres"
            ),

        email: z
            .string()
            .trim()
            .min(
                1,
                "El correo es obligatorio"
            )
            .email(
                "Ingresa un correo electrónico válido"
            ),

        password: z
            .string()
            .min(
                8,
                "La contraseña debe tener al menos 8 caracteres"
            ),

        confirmPassword: z
            .string()
            .min(
                1,
                "Debes confirmar tu contraseña"
            ),
    })
    .refine(
        (data) =>
            data.password ===
            data.confirmPassword,
        {
            message:
                "Las contraseñas no coinciden",

            path: [
                "confirmPassword",
            ],
        }
    );

export type RegisterFormData =
    z.infer<typeof registerSchema>;