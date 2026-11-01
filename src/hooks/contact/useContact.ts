import { useMutation } from "@tanstack/react-query";

import {
    sendContactMessage,
    subscribeNewsletter,
    unsubscribeNewsletter,
} from "../../actions/contact/contact";

export const useSendContactMessage = () => {
    return useMutation({
        mutationFn: sendContactMessage,
    });
};

export const useSubscribeNewsletter = () => {
    return useMutation({
        mutationFn: subscribeNewsletter,
    });
};

export const useUnsubscribeNewsletter = () => {
    return useMutation({
        mutationFn: unsubscribeNewsletter,
    });
};
