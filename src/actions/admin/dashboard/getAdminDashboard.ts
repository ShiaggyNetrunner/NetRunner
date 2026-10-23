import { supabase } from "../../../utils/client";

export const getAdminDashboard =
    async () => {
        const [
            ordersResult,
            customersResult,
            productsResult,
        ] = await Promise.all([
            supabase
                .from("orders")
                .select(`
                    id,
                    total_amount,
                    status,
                    paid_at,
                    created_at,
                    shipping_recipient_name,
                    shipping_provider,
                    shipping_service
                `)
                .order(
                    "created_at",
                    {
                        ascending:
                            false,
                    }
                ),

            supabase
                .from("customers")
                .select(`
                    id,
                    created_at
                `),

            supabase
                .from("products")
                .select(`
                    id,
                    sku,
                    type,
                    stock,
                    active,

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
                `)
                .order(
                    "stock",
                    {
                        ascending:
                            true,
                    }
                ),
        ]);

        if (
            ordersResult.error
        ) {
            throw ordersResult.error;
        }

        if (
            customersResult.error
        ) {
            throw customersResult.error;
        }

        if (
            productsResult.error
        ) {
            throw productsResult.error;
        }

        return {
            orders:
                ordersResult.data ??
                [],

            customers:
                customersResult.data ??
                [],

            products:
                productsResult.data ??
                [],
        };
    };