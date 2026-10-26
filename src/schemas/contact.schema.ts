import { z } from "zod";

export const contactSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Ingresa tu nombre"),

    email: z
        .string()
        .min(1, "El correo es obligatorio")
        .email("Ingresa un correo electrónico válido"),

    subject: z
        .string()
        .min(1, "Selecciona un motivo"),

    message: z
        .string()
        .trim()
        .min(10, "El mensaje debe tener al menos 10 caracteres")
        .max(1000, "El mensaje no puede superar los 1000 caracteres"),
});

export type ContactFormData =
    z.infer<typeof contactSchema>;
