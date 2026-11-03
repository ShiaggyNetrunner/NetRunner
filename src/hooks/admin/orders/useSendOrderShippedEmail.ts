import { useMutation } from "@tanstack/react-query";

import { sendOrderShippedEmail } from "../../../actions/admin/orders/sendOrderShippedEmail";

export const useSendOrderShippedEmail = () =>
    useMutation({
        mutationFn: sendOrderShippedEmail,
    });
