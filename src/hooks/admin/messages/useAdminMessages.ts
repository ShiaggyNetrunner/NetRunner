import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    deleteAdminContactMessage,
    deleteAdminNewsletterSubscriber,
    getAdminContactMessages,
    getAdminNewsletterSubscribers,
    setAdminContactMessageRead,
} from "../../../actions/admin/messages/adminMessages";

// =====================================================
// MENSAJES DE CONTACTO
// =====================================================

export const useAdminContactMessages = () => {
    return useQuery({
        queryKey: ["admin-contact-messages"],

        queryFn: getAdminContactMessages,

        staleTime: 1000 * 30,
    });
};

export const useSetAdminContactMessageRead = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: setAdminContactMessageRead,

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["admin-contact-messages"],
            });
        },
    });
};

export const useDeleteAdminContactMessage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteAdminContactMessage,

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["admin-contact-messages"],
            });
        },
    });
};

// =====================================================
// SUSCRIPTORES
// =====================================================

export const useAdminNewsletterSubscribers = () => {
    return useQuery({
        queryKey: ["admin-newsletter-subscribers"],

        queryFn: getAdminNewsletterSubscribers,

        staleTime: 1000 * 30,
    });
};

export const useDeleteAdminNewsletterSubscriber = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteAdminNewsletterSubscriber,

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["admin-newsletter-subscribers"],
            });
        },
    });
};
