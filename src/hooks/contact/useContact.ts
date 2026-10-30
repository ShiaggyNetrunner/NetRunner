import { useMutation } from "@tanstack/react-query";

import {
    sendContactMessage,
    subscribeNewsletter,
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
