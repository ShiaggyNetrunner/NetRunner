import { supabase } from "../../utils/client";

type CheckoutItem = {
    [key: string]:
        | string
        | number;

    product_id: string;
    quantity: number;
};

interface CreateOrderParams {
    addressId: string;
    shippingOptionId: string;
    items: CheckoutItem[];
}

interface CreateOrderResponse {
    orderId: string;
}

export const createOrder = async ({
    addressId,
    shippingOptionId,
    items,
}: CreateOrderParams) => {
    const rpcItems =
        items.map(
            (item) => ({
                product_id:
                    item.product_id,

                quantity:
                    item.quantity,
            })
        );

    const {
        data,
        error,
    } =
        await supabase.functions.invoke<CreateOrderResponse>(
            "create-order",
            {
                body: {
                    addressId,
                    shippingOptionId,
                    items:
                        rpcItems,
                },
            }
        );

    if (error) {
        throw error;
    }

    if (
        !data?.orderId
    ) {
        throw new Error(
            "No se pudo obtener el ID del pedido."
        );
    }

    return data.orderId;
};