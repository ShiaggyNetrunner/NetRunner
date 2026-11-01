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

// Un correo ya suscrito responde igual que uno nuevo, para no
// revelar a terceros quién está en la lista.
export const subscribeNewsletter = async (email: string) => {
    const { error } = await supabase.from("newsletter_subscribers").insert({
        email: email.trim().toLowerCase(),
    });

    if (error && error.code !== UNIQUE_VIOLATION) {
        throw error;
    }
};

// Baja del newsletter (RPC unsubscribe_newsletter, security definer):
// con el token del enlace personal o con el correo. Responde igual
// exista o no el correo, por la misma razón que arriba.
export const unsubscribeNewsletter = async ({
    token,
    email,
}: {
    token?: string | null;
    email?: string | null;
}) => {
    const { error } = await supabase.rpc("unsubscribe_newsletter", {
        p_token: token ?? undefined,
        p_email: email ? email.trim().toLowerCase() : undefined,
    });

    if (error) {
        throw error;
    }
};
