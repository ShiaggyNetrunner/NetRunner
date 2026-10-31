import { supabase } from "../../utils/client";

interface FlowCreateResponse {
    url: string;
    orderId: string;
}

export const createFlowPayment = async (
    orderId: string
): Promise<FlowCreateResponse> => {
    const { data, error } =
        await supabase.functions.invoke<FlowCreateResponse>(
            "flow-create",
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
        !data?.url ||
        !data?.orderId
    ) {
        throw new Error(
            "Flow no entregó los datos necesarios para iniciar el pago."
        );
    }

    return data;
};
