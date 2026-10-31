import {
    createClient,
} from "https://esm.sh/@supabase/supabase-js@2";

import {
    isAdminUser,
    TEST_SHIPPING_OPTION,
} from "../_shared/testShipping.ts";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type",
};

interface CartItem {
    product_id: string;
    quantity: number;
}

interface RequestBody {
    addressId: string;
    shippingOptionId: string;
    items: CartItem[];
}

// =====================================================
// LÍMITES ANTI-ACAPARAMIENTO
// El stock se reserva al crear el pedido, antes de pagar.
// =====================================================

const MAX_QUANTITY_PER_PRODUCT = 10;

const MAX_PENDING_ORDERS = 2;

interface Product {
    id: string;
    weight_grams: number | null;
    length_cm: number | null;
    width_cm: number | null;
    height_cm: number | null;
}

const jsonResponse = (
    body: unknown,
    status = 200
) =>
    new Response(
        JSON.stringify(body),
        {
            status,

            headers: {
                ...corsHeaders,
                "Content-Type":
                    "application/json",
            },
        }
    );

// =====================================================
// CREAR ID DE OPCIÓN
// Debe ser idéntico a chilenvios-quote
// =====================================================

const createOptionId = (
    provider: string,
    service: string
) =>
    `${provider}-${service}`
        .toLowerCase()
        .normalize("NFD")
        .replace(
            /[\u0300-\u036f]/g,
            ""
        )
        .replace(
            /[^a-z0-9]+/g,
            "-"
        )
        .replace(
            /^-+|-+$/g,
            ""
        );

// =====================================================
// DÍAS ESTIMADOS
// =====================================================

const parseEstimatedDays = (
    value: unknown
): number | null => {
    if (!value) {
        return null;
    }

    const match =
        String(value).match(
            /\d+/
        );

    if (!match) {
        return null;
    }

    const days =
        Number(match[0]);

    return Number.isInteger(
        days
    )
        ? days
        : null;
};

// =====================================================
// EDGE FUNCTION
// =====================================================

Deno.serve(async (req) => {
    if (
        req.method === "OPTIONS"
    ) {
        return new Response(
            "ok",
            {
                headers:
                    corsHeaders,
            }
        );
    }

    if (
        req.method !== "POST"
    ) {
        return jsonResponse(
            {
                error:
                    "Método no permitido.",
            },
            405
        );
    }

    try {
        // =================================================
        // VARIABLES DE ENTORNO
        // =================================================

        const supabaseUrl =
            Deno.env.get(
                "SUPABASE_URL"
            );

        const serviceRoleKey =
            Deno.env.get(
                "SUPABASE_SERVICE_ROLE_KEY"
            );

        const chilenviosApiKey =
            Deno.env.get(
                "CHILENVIOS_API_KEY"
            );

        if (
            !supabaseUrl ||
            !serviceRoleKey ||
            !chilenviosApiKey
        ) {
            throw new Error(
                "Faltan variables de entorno."
            );
        }

        // =================================================
        // AUTENTICACIÓN
        // =================================================

        const authorization =
            req.headers.get(
                "Authorization"
            );

        if (!authorization) {
            return jsonResponse(
                {
                    error:
                        "No autorizado.",
                },
                401
            );
        }

        const token =
            authorization.replace(
                "Bearer ",
                ""
            );

        const supabase =
            createClient(
                supabaseUrl,
                serviceRoleKey
            );

        const {
            data: userData,
            error: userError,
        } =
            await supabase.auth.getUser(
                token
            );

        if (
            userError ||
            !userData.user
        ) {
            return jsonResponse(
                {
                    error:
                        "Sesión inválida.",
                },
                401
            );
        }

        // =================================================
        // BODY
        // =================================================

        const body =
            await req.json() as RequestBody;

        const {
            addressId,
            shippingOptionId,
            items,
        } = body;

        if (
            !addressId ||
            !shippingOptionId ||
            !Array.isArray(items) ||
            items.length === 0
        ) {
            return jsonResponse(
                {
                    error:
                        "Datos del pedido inválidos.",
                },
                400
            );
        }

        for (
            const item of items
        ) {
            if (
                !item.product_id ||
                !Number.isInteger(
                    item.quantity
                ) ||
                item.quantity < 1
            ) {
                return jsonResponse(
                    {
                        error:
                            "El carrito contiene datos inválidos.",
                    },
                    400
                );
            }
        }

        // =================================================
        // CUSTOMER
        // =================================================

        const {
            data: customer,
            error:
                customerError,
        } =
            await supabase
                .from(
                    "customers"
                )
                .select(
                    "id"
                )
                .eq(
                    "user_id",
                    userData.user.id
                )
                .single();

        if (
            customerError ||
            !customer
        ) {
            return jsonResponse(
                {
                    error:
                        "Cliente no encontrado.",
                },
                404
            );
        }

        // =================================================
        // LÍMITES
        // =================================================

        const quantityByProduct =
            new Map<
                string,
                number
            >();

        for (
            const item of items
        ) {
            quantityByProduct.set(
                item.product_id,
                (quantityByProduct.get(
                    item.product_id
                ) ?? 0) +
                    item.quantity
            );
        }

        for (
            const quantity of quantityByProduct.values()
        ) {
            if (
                quantity >
                MAX_QUANTITY_PER_PRODUCT
            ) {
                return jsonResponse(
                    {
                        error:
                            `Puedes comprar como máximo ${MAX_QUANTITY_PER_PRODUCT} unidades de cada producto.`,
                    },
                    400
                );
            }
        }

        const {
            count:
                pendingOrders,
            error:
                pendingOrdersError,
        } =
            await supabase
                .from(
                    "orders"
                )
                .select(
                    "id",
                    {
                        count:
                            "exact",
                        head:
                            true,
                    }
                )
                .eq(
                    "customer_id",
                    customer.id
                )
                .in(
                    "status",
                    [
                        "pending",
                        "pending_payment",
                    ]
                );

        if (
            pendingOrdersError
        ) {
            throw pendingOrdersError;
        }

        if (
            (pendingOrders ?? 0) >=
            MAX_PENDING_ORDERS
        ) {
            return jsonResponse(
                {
                    error:
                        "Tienes pedidos pendientes de pago. Págalos o espera a que expiren antes de crear otro.",
                },
                429
            );
        }

        // =================================================
        // DIRECCIÓN
        // =================================================

        const {
            data: address,
            error:
                addressError,
        } =
            await supabase
                .from(
                    "addresses"
                )
                .select(`
                    id,
                    customer_id,
                    shipping_region_code,
                    shipping_district_code
                `)
                .eq(
                    "id",
                    addressId
                )
                .eq(
                    "customer_id",
                    customer.id
                )
                .single();

        if (
            addressError ||
            !address
        ) {
            return jsonResponse(
                {
                    error:
                        "Dirección inválida.",
                },
                404
            );
        }

        if (
            !address
                .shipping_region_code ||
            !address
                .shipping_district_code
        ) {
            return jsonResponse(
                {
                    error:
                        "La dirección no está preparada para calcular el envío.",
                },
                400
            );
        }

        // =================================================
        // PRODUCTOS PARA CALCULAR EL PAQUETE
        // =================================================

        const productIds = [
            ...new Set(
                items.map(
                    (
                        item
                    ) =>
                        item.product_id
                )
            ),
        ];

        const {
            data: products,
            error:
                productsError,
        } =
            await supabase
                .from(
                    "products"
                )
                .select(`
                    id,
                    active,
                    weight_grams,
                    length_cm,
                    width_cm,
                    height_cm
                `)
                .in(
                    "id",
                    productIds
                )
                .eq(
                    "active",
                    true
                );

        if (
            productsError
        ) {
            throw productsError;
        }

        if (
            !products ||
            products.length !==
                productIds.length
        ) {
            return jsonResponse(
                {
                    error:
                        "Uno o más productos no están disponibles.",
                },
                400
            );
        }

        const productMap =
            new Map<
                string,
                Product
            >(
                products.map(
                    (
                        product
                    ) => [
                        product.id,
                        product,
                    ]
                )
            );

        // =================================================
        // PAQUETE
        // =================================================

        let totalWeightGrams =
            0;

        let packageLength =
            0;

        let packageWidth =
            0;

        let packageHeight =
            0;

        for (
            const item of items
        ) {
            const product =
                productMap.get(
                    item.product_id
                );

            if (!product) {
                return jsonResponse(
                    {
                        error:
                            "Producto inválido.",
                    },
                    400
                );
            }

            const weight =
                Number(
                    product
                        .weight_grams
                );

            const length =
                Number(
                    product
                        .length_cm
                );

            const width =
                Number(
                    product
                        .width_cm
                );

            const height =
                Number(
                    product
                        .height_cm
                );

            if (
                weight <= 0 ||
                length <= 0 ||
                width <= 0 ||
                height <= 0
            ) {
                return jsonResponse(
                    {
                        error:
                            "Uno o más productos no tienen peso o dimensiones configuradas.",
                        productId:
                            product.id,
                    },
                    400
                );
            }

            totalWeightGrams +=
                weight *
                item.quantity;

            packageLength =
                Math.max(
                    packageLength,
                    length
                );

            packageWidth =
                Math.max(
                    packageWidth,
                    width
                );

            packageHeight +=
                height *
                item.quantity;
        }

        const totalWeightKg =
            Math.max(
                totalWeightGrams /
                    1000,
                0.1
            );

        let selectedOption:
            | {
                  provider: string;
                  service: string;
                  amount: number;
                  estimatedDays:
                      number | null;
              }
            | null =
            null;

        // =================================================
        // ENVÍO DE PRUEBA (SOLO ADMIN)
        // =================================================

        if (
            shippingOptionId ===
            TEST_SHIPPING_OPTION.id
        ) {
            if (
                await isAdminUser(
                    supabase,
                    userData.user.id
                )
            ) {
                selectedOption = {
                    provider:
                        TEST_SHIPPING_OPTION.provider,
                    service:
                        TEST_SHIPPING_OPTION.service,
                    amount:
                        TEST_SHIPPING_OPTION.price,
                    estimatedDays: null,
                };
            }
        } else {
            // =================================================
            // VOLVER A COTIZAR CHILENVÍOS
            // =================================================

            const quoteResponse =
                await fetch(
                    "https://multicourier.p.rapidapi.com/pricing",
                    {
                        method:
                            "POST",

                        headers: {
                            "Content-Type":
                                "application/json",

                            "x-rapidapi-host":
                                "multicourier.p.rapidapi.com",

                            "x-rapidapi-key":
                                chilenviosApiKey,
                        },

                        body:
                            JSON.stringify({
                                from: {
                                    state:
                                        "BI",
                                    district:
                                        23,
                                },

                                to: {
                                    state:
                                        address
                                            .shipping_region_code,

                                    district:
                                        address
                                            .shipping_district_code,
                                },

                                datosProducto: {
                                    largo:
                                        packageLength.toString(),

                                    ancho:
                                        packageWidth.toString(),

                                    alto:
                                        packageHeight.toString(),

                                    pesoFisico:
                                        totalWeightKg.toFixed(
                                            2
                                        ),
                                },
                            }),
                    }
                );

            const rawQuote =
                await quoteResponse.json();

            if (
                !quoteResponse.ok
            ) {
                console.error(
                    "Error cotizando Chilenvíos:",
                    rawQuote
                );

                return jsonResponse(
                    {
                        error:
                            "No se pudo validar el envío.",
                    },
                    502
                );
            }

            if (
                !Array.isArray(
                    rawQuote
                )
            ) {
                return jsonResponse(
                    {
                        error:
                            "Chilenvíos entregó una respuesta inválida.",
                    },
                    502
                );
            }

            // =================================================
            // BUSCAR LA OPCIÓN ELEGIDA
            // =================================================

            for (
                const result of rawQuote
            ) {
                const quote =
                    result?.data;

                if (
                    !quote ||
                    quote.error
                ) {
                    continue;
                }

                const provider =
                    String(
                        quote.nameService ??
                            ""
                    ).trim();

                const amount =
                    Number(
                        quote.total
                    );

                if (
                    !provider ||
                    !Number.isFinite(
                        amount
                    ) ||
                    amount <= 0
                ) {
                    continue;
                }

                const service =
                    String(
                        quote.serviceDescription ??
                            quote.promiseDay ??
                            "Envío"
                    ).trim();

                const optionId =
                    createOptionId(
                        provider,
                        service
                    );

                if (
                    optionId !==
                    shippingOptionId
                ) {
                    continue;
                }

                selectedOption = {
                    provider,
                    service,
                    amount,

                    estimatedDays:
                        parseEstimatedDays(
                            quote.promiseDay
                        ),
                };

                break;
            }
        }

        if (
            !selectedOption
        ) {
            return jsonResponse(
                {
                    error:
                        "La opción de envío seleccionada ya no está disponible.",
                },
                409
            );
        }

        // =================================================
        // RPC PRIVADO Y ATÓMICO
        // =================================================

        const {
            data: orderId,
            error:
                orderError,
        } =
            await supabase.rpc(
                "create_order_from_cart_server",
                {
                    p_customer_id:
                        customer.id,

                    p_address_id:
                        addressId,

                    p_items:
                        items,

                    p_shipping_amount:
                        selectedOption.amount,

                    p_shipping_provider:
                        selectedOption.provider,

                    p_shipping_service:
                        selectedOption.service,

                    p_shipping_estimated_days:
                        selectedOption
                            .estimatedDays,
                }
            );

        if (
            orderError
        ) {
            console.error(
                "Error creando pedido:",
                orderError
            );

            throw orderError;
        }

        if (!orderId) {
            throw new Error(
                "No se pudo crear el pedido."
            );
        }

        // =================================================
        // RESULTADO
        // =================================================

        return jsonResponse({
            orderId,
        });
    } catch (error) {
        console.error(
            "create-order:",
            error
        );

        return jsonResponse(
            {
                error:
                    error instanceof
                    Error
                        ? error.message
                        : "Error inesperado.",
            },
            500
        );
    }
});