import { supabase } from "../../utils/client";

interface WebpayCreateResponse {
    token: string;
    url: string;
    orderId: string;
}

export const createWebpayPayment = async (
    orderId: string
): Promise<WebpayCreateResponse> => {
    const { data, error } =
        await supabase.functions.invoke<WebpayCreateResponse>(
            "webpay-create",
            {
                body: {
                    orderId,
                },
            }
        );

    if (error) {
        throw error;
    }

    if (
        !data?.token ||
        !data?.url ||
        !data?.orderId
    ) {
        throw new Error(
            "Webpay no entregó los datos necesarios para iniciar el pago."
        );
    }

    return data;
};