import { supabase } from "../../utils/client";

import type { ContactFormData } from "../../schemas/contact.schema";

// =====================================================
// FORMULARIOS PÚBLICOS (Contacto y Newsletter)
// Cualquier visitante puede insertar; solo los admins
// pueden leer (RLS). No se pide .select() de vuelta
// porque el visitante no tiene permiso de lectura.
// =====================================================

const UNIQUE_VIOLATION = "23505";

export const sendContactMessage = async (data: ContactFormData) => {
    const { error } = await supabase.from("contact_messages").insert({
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        subject: data.subject,
        message: data.message.trim(),
    });

    if (error) {
        throw error;
    }
};

// Devuelve false si el correo ya estaba suscrito
export const subscribeNewsletter = async (email: string) => {
    const { error } = await supabase.from("newsletter_subscribers").insert({
        email: email.trim().toLowerCase(),
    });

    if (error?.code === UNIQUE_VIOLATION) {
        return false;
    }

    if (error) {
        throw error;
    }

    return true;
};
