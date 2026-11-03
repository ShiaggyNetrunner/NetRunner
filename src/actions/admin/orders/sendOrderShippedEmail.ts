import { supabase } from "../../../utils/client";

// Respuesta de la Edge Function order-shipped-email
export type OrderShippedEmailResult =
    | { sent: true; to: string }
    | {
          sent: false;
          reason: "not_configured" | "no_email" | "not_shipped" | "no_tracking";
      };

export const sendOrderShippedEmail = async (orderId: string) => {
    const { data, error } =
        await supabase.functions.invoke<OrderShippedEmailResult>(
            "order-shipped-email",
            { body: { orderId } }
        );

    if (error) {
        throw error;
    }

    if (!data) {
        throw new Error("La función no respondió.");
    }

    return data;
};
