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
    } = await supabase.rpc(
        "create_order_from_cart",
        {
            p_address_id:
                addressId,

            p_items:
                rpcItems,

            p_shipping_option_id:
                shippingOptionId,
        }
    );

    if (error) {
        throw error;
    }

    if (!data) {
        throw new Error(
            "No se pudo obtener el ID del pedido."
        );
    }

    return data;
};