import { supabase } from "../../../utils/client";

// =====================================================
// MENSAJES DE CONTACTO Y SUSCRIPTORES (solo admins)
// =====================================================

export const getAdminContactMessages = async () => {
    const { data, error } = await supabase
        .from("contact_messages")
        .select(`
            id,
            name,
            email,
            subject,
            message,
            is_read,
            created_at
        `)
        .order("created_at", {
            ascending: false,
        });

    if (error) {
        throw error;
    }

    return data ?? [];
};

export const setAdminContactMessageRead = async ({
    id,
    isRead,
}: {
    id: string;
    isRead: boolean;
}) => {
    const { error } = await supabase
        .from("contact_messages")
        .update({
            is_read: isRead,
        })
        .eq("id", id);

    if (error) {
        throw error;
    }
};

export const deleteAdminContactMessage = async (id: string) => {
    const { error } = await supabase
        .from("contact_messages")
        .delete()
        .eq("id", id);

    if (error) {
        throw error;
    }
};

export const getAdminNewsletterSubscribers = async () => {
    const { data, error } = await supabase
        .from("newsletter_subscribers")
        .select(`
            id,
            email,
            created_at
        `)
        .order("created_at", {
            ascending: false,
        });

    if (error) {
        throw error;
    }

    return data ?? [];
};

export const deleteAdminNewsletterSubscriber = async (id: string) => {
    const { error } = await supabase
        .from("newsletter_subscribers")
        .delete()
        .eq("id", id);

    if (error) {
        throw error;
    }
};
