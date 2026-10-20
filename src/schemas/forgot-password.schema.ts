import { z } from "zod";

export const forgotPasswordSchema = z.object({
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
});

export type ForgotPasswordFormData =
    z.infer<typeof forgotPasswordSchema>;