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

// =====================================================
// TIPOS
// =====================================================

interface CartItemInput {
    productId: string;
    quantity: number;
}

interface QuoteRequest {
    addressId: string;
    items: CartItemInput[];
}

interface ShippingOption {
    id: string;
    provider: string;
    service: string;
    price: number;
    estimatedDays: string | null;
}

interface ProductRow {
    id: string;
    weight_grams: number | null;
    length_cm: number | null;
    width_cm: number | null;
    height_cm: number | null;
}

// =====================================================
// HELPERS
// =====================================================

const jsonResponse = (
    body: unknown,
    status = 200
) => {
    return new Response(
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
};

const createOptionId = (
    provider: string,
    service: string
) => {
    return `${provider}-${service}`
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
        // VARIABLES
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

        const accessToken =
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
                accessToken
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

        const user =
            userData.user;

        // =================================================
        // BODY
        // =================================================

        const body =
            await req.json() as QuoteRequest;

        const {
            addressId,
            items,
        } = body;

        if (
            !addressId ||
            !Array.isArray(items) ||
            items.length === 0
        ) {
            return jsonResponse(
                {
                    error:
                        "Datos de cotización inválidos.",
                },
                400
            );
        }

        for (
            const item of items
        ) {
            if (
                !item.productId ||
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
                    user.id
                )
                .single();

        if (
            customerError ||
            !customer
        ) {
            return jsonResponse(
                {
                    error:
                        "No encontramos el cliente.",
                },
                404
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
                        "Dirección no encontrada.",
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
                        "La dirección no está preparada para cotizar envíos.",
                },
                400
            );
        }

        // =================================================
        // PRODUCTOS
        // =================================================

        const productIds = [
            ...new Set(
                items.map(
                    (
                        item
                    ) =>
                        item.productId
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
                        "Uno o más productos no existen o están inactivos.",
                },
                400
            );
        }

        const productMap =
            new Map<
                string,
                ProductRow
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
        // CALCULAR PAQUETE
        // =================================================

        let totalWeightGrams =
            0;

        let packageLength = 0;
        let packageWidth = 0;
        let packageHeight = 0;

        for (
            const item of items
        ) {
            const product =
                productMap.get(
                    item.productId
                );

            if (!product) {
                continue;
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
                !weight ||
                !length ||
                !width ||
                !height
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

            // Largo máximo del paquete.
            packageLength =
                Math.max(
                    packageLength,
                    length
                );

            // Ancho máximo del paquete.
            packageWidth =
                Math.max(
                    packageWidth,
                    width
                );

            // Por ahora apilamos
            // unidades en altura.
            packageHeight +=
                height *
                item.quantity;
        }

        // Chilenvíos trabaja el peso
        // del ejemplo en kilogramos.

        const totalWeightKg =
            Math.max(
                totalWeightGrams /
                    1000,
                0.1
            );

        // =================================================
        // REQUEST CHILENVÍOS
        // =================================================

        const chilenviosBody = {
            from: {
                state: "BI",
                district: 23,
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
        };

        const response =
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
                        JSON.stringify(
                            chilenviosBody
                        ),
                }
            );

        const rawData =
            await response.json();

        if (!response.ok) {
            console.error(
                "Error Chilenvíos:",
                {
                    status:
                        response.status,

                    request:
                        chilenviosBody,

                    response:
                        rawData,
                }
            );

            return jsonResponse(
                {
                    error:
                        "No pudimos obtener tarifas de envío.",

                    status:
                        response.status,

                    chilenvios:
                        rawData,

                    request:
                        chilenviosBody,
                },
                response.status
            );
        }

        if (
            !Array.isArray(
                rawData
            )
        ) {
            console.error(
                "Respuesta inesperada Chilenvíos:",
                rawData
            );

            return jsonResponse(
                {
                    error:
                        "Chilenvíos entregó una respuesta inválida.",
                },
                502
            );
        }

        // =================================================
        // NORMALIZAR TARIFAS
        // =================================================

        const options:
            ShippingOption[] =
            [];

        for (
            const item of rawData
        ) {
            const data =
                item?.data;

            if (
                !data ||
                data.error
            ) {
                continue;
            }

            const provider =
                String(
                    data.nameService ??
                        ""
                ).trim();

            const price =
                Number(
                    data.total
                );

            if (
                !provider ||
                !Number.isFinite(
                    price
                ) ||
                price <= 0
            ) {
                continue;
            }

            const service =
                String(
                    data.serviceDescription ??
                        data.promiseDay ??
                        "Envío"
                ).trim();

            const estimatedDays =
                data.promiseDay
                    ? String(
                          data.promiseDay
                      )
                    : null;

            options.push({
                id:
                    createOptionId(
                        provider,
                        service
                    ),

                provider,

                service,

                price,

                estimatedDays,
            });
        }

        // Envío de prueba para admins (ver _shared/testShipping.ts).
        if (
            await isAdminUser(
                supabase,
                user.id
            )
        ) {
            options.push(
                TEST_SHIPPING_OPTION
            );
        }

        if (
            options.length ===
            0
        ) {
            return jsonResponse(
                {
                    error:
                        "No hay servicios de envío disponibles para esta dirección.",
                },
                404
            );
        }

        // Ordenar más barato primero.

        options.sort(
            (
                a,
                b
            ) =>
                a.price -
                b.price
        );

        // =================================================
        // RESPUESTA
        // =================================================

        return jsonResponse({
            origin: {
                state: "BI",
                district: 23,
                name:
                    "Concepción",
            },

            package: {
                weightKg:
                    Number(
                        totalWeightKg.toFixed(
                            2
                        )
                    ),

                lengthCm:
                    packageLength,

                widthCm:
                    packageWidth,

                heightCm:
                    packageHeight,
            },

            options,
        });
    } catch (error) {
        console.error(
            "chilenvios-quote:",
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