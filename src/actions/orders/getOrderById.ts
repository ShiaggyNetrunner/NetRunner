import { supabase } from "../../utils/client";

export const getOrderById = async (
    orderId: string,
    customerId: string
) => {
    // =====================================================
    // PEDIDO
    // =====================================================

    const {
        data: order,
        error: orderError,
    } = await supabase
        .from("orders")
        .select(`
            id,
            created_at,
            customer_id,
            address_id,
            total_amount,
            status,

            shipping_amount,
            shipping_provider,
            shipping_service,
            shipping_estimated_days,
            shipping_tracking_number,

            shipping_recipient_name,
            shipping_recipient_rut,
            shipping_recipient_phone,

            shipping_address_line1,
            shipping_address_line2,
            shipping_city,
            shipping_state,
            shipping_country,
            shipping_postal_code,

            shipping_region_code,
            shipping_district_code,

            paid_at,
            payment_expires_at,

            address:addresses!orders_address_id_fkey (
                id,
                address_line1,
                address_line2,
                city,
                state,
                country,
                postal_code
            )
        `)
        .eq(
            "id",
            orderId
        )
        .eq(
            "customer_id",
            customerId
        )
        .single();

    if (orderError) {
        throw orderError;
    }

    // =====================================================
    // PRODUCTOS
    // =====================================================

    const {
        data: items,
        error: itemsError,
    } = await supabase
        .from("order_items")
        .select(`
            id,
            order_id,
            product_id,
            quantity,
            price,

            product:products!order_items_product_id_fkey (
                id,
                sku,
                type,
                language,
                condition,

                card:cards!products_card_id_fkey (
                    id,
                    name,
                    image_url
                ),

                sealed_product:sealed_products!products_sealed_product_id_fkey (
                    id,
                    name,
                    image_url
                )
            )
        `)
        .eq(
            "order_id",
            orderId
        );

    if (itemsError) {
        throw itemsError;
    }

    // =====================================================
    // ÚLTIMO INTENTO DE PAGO
    // =====================================================

    const {
        data: payment,
        error: paymentError,
    } = await supabase
        .from("payments")
        .select(`
            id,
            provider,
            buy_order,
            amount,
            status,
            response_code,
            authorization_code,
            payment_type_code,
            installments_number,
            card_last4,
            transaction_date,
            created_at
        `)
        .eq(
            "order_id",
            orderId
        )
        .order(
            "created_at",
            {
                ascending: false,
            }
        )
        .limit(1)
        .maybeSingle();

    if (paymentError) {
        throw paymentError;
    }

    return {
        ...order,

        items:
            items ?? [],

        payment:
            payment ?? null,
    };
};