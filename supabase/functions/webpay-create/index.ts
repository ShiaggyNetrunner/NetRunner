import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type",
};

interface CreatePaymentBody {
    orderId: string;
}

Deno.serve(async (req) => {
    if (req.method === "OPTIONS") {
        return new Response(
            "ok",
            {
                headers: corsHeaders,
            }
        );
    }

    try {
        if (req.method !== "POST") {
            return new Response(
                JSON.stringify({
                    error:
                        "Method not allowed",
                }),
                {
                    status: 405,
                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        // =====================================================
        // VARIABLES DE ENTORNO
        // =====================================================

        const supabaseUrl =
            Deno.env.get(
                "SUPABASE_URL"
            );

        const serviceRoleKey =
            Deno.env.get(
                "SUPABASE_SERVICE_ROLE_KEY"
            );

        const commerceCode =
            Deno.env.get(
                "TRANSBANK_COMMERCE_CODE"
            );

        const apiKey =
            Deno.env.get(
                "TRANSBANK_API_KEY"
            );

        const environment =
            Deno.env.get(
                "TRANSBANK_ENVIRONMENT"
            ) ?? "integration";

        if (
            !supabaseUrl ||
            !serviceRoleKey ||
            !commerceCode ||
            !apiKey
        ) {
            throw new Error(
                "Missing server environment variables"
            );
        }

        // =====================================================
        // AUTENTICACIÓN
        // =====================================================

        const authorization =
            req.headers.get(
                "Authorization"
            );

        if (!authorization) {
            return new Response(
                JSON.stringify({
                    error:
                        "Unauthorized",
                }),
                {
                    status: 401,
                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        const accessToken =
            authorization.replace(
                "Bearer ",
                ""
            );

        const supabaseAdmin =
            createClient(
                supabaseUrl,
                serviceRoleKey,
                {
                    auth: {
                        persistSession:
                            false,
                        autoRefreshToken:
                            false,
                    },
                }
            );

        const {
            data: userData,
            error: userError,
        } =
            await supabaseAdmin.auth.getUser(
                accessToken
            );

        if (
            userError ||
            !userData.user
        ) {
            return new Response(
                JSON.stringify({
                    error:
                        "Invalid session",
                }),
                {
                    status: 401,
                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        const user =
            userData.user;

        // =====================================================
        // BODY
        // =====================================================

        const {
            orderId,
        } =
            (await req.json()) as CreatePaymentBody;

        if (!orderId) {
            return new Response(
                JSON.stringify({
                    error:
                        "orderId is required",
                }),
                {
                    status: 400,
                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        // =====================================================
        // CUSTOMER
        // =====================================================

        const {
            data: customer,
            error: customerError,
        } =
            await supabaseAdmin
                .from("customers")
                .select("id")
                .eq(
                    "user_id",
                    user.id
                )
                .single();

        if (
            customerError ||
            !customer
        ) {
            throw new Error(
                "Customer not found"
            );
        }

        // =====================================================
        // PEDIDO
        // =====================================================

        const {
            data: order,
            error: orderError,
        } =
            await supabaseAdmin
                .from("orders")
                .select(
                    `
                    id,
                    customer_id,
                    total_amount,
                    status,
                    payment_expires_at
                    `
                )
                .eq(
                    "id",
                    orderId
                )
                .eq(
                    "customer_id",
                    customer.id
                )
                .single();

        if (
            orderError ||
            !order
        ) {
            return new Response(
                JSON.stringify({
                    error:
                        "Order not found",
                }),
                {
                    status: 404,
                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        // Solo pedidos que todavía esperan pago y no vencieron
        // (webpay-reconcile cancela los vencidos y devuelve su stock).
        const isExpired =
            order.payment_expires_at !== null &&
            new Date(
                order.payment_expires_at
            ).getTime() <= Date.now();

        if (
            (
                order.status !==
                    "pending" &&
                order.status !==
                    "pending_payment"
            ) ||
            isExpired
        ) {
            return new Response(
                JSON.stringify({
                    error:
                        "Order is not available for payment",
                }),
                {
                    status: 409,
                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        const amount =
            Math.round(
                Number(
                    order.total_amount
                )
            );

        if (
            !Number.isFinite(
                amount
            ) ||
            amount <= 0
        ) {
            throw new Error(
                "Invalid order amount"
            );
        }

        // =====================================================
        // MARCAR PEDIDO COMO PENDIENTE DE PAGO
        // =====================================================

        const {
            error:
                pendingOrderError,
        } =
            await supabaseAdmin
                .from("orders")
                .update({
                    status:
                        "pending_payment",
                })
                .eq(
                    "id",
                    order.id
                );

        if (
            pendingOrderError
        ) {
            throw pendingOrderError;
        }

        // =====================================================
        // IDENTIFICADORES TRANSBANK
        // =====================================================

        /*
         * buy_order tiene máximo 26 caracteres.
         */

        const buyOrder =
            `NR${Date.now()
                .toString()
                .slice(
                    -10
                )}${crypto
                .randomUUID()
                .replaceAll(
                    "-",
                    ""
                )
                .slice(
                    0,
                    8
                )}`;

        /*
         * session_id tiene máximo 61 caracteres.
         */

        const sessionId =
            `NR-${user.id.slice(
                0,
                8
            )}-${crypto
                .randomUUID()
                .replaceAll(
                    "-",
                    ""
                )
                .slice(
                    0,
                    12
                )}`;

        // =====================================================
        // REGISTRAR INTENTO DE PAGO
        // =====================================================

        const {
            data: payment,
            error: paymentError,
        } =
            await supabaseAdmin
                .from("payments")
                .insert({
                    order_id:
                        order.id,

                    provider:
                        "transbank",

                    buy_order:
                        buyOrder,

                    session_id:
                        sessionId,

                    amount,

                    status:
                        "initializing",
                })
                .select("id")
                .single();

        if (
            paymentError ||
            !payment
        ) {
            throw (
                paymentError ??
                new Error(
                    "Could not create payment"
                )
            );
        }

        // =====================================================
        // TRANSBANK
        // =====================================================

        const transbankBaseUrl =
            environment ===
            "production"
                ? "https://webpay3g.transbank.cl"
                : "https://webpay3gint.transbank.cl";

        /*
         * Transbank regresará el navegador a esta función.
         *
         * La crearemos en el siguiente paso.
         */
        const returnUrl =
            `${supabaseUrl}/functions/v1/webpay-return`;

        const transbankResponse =
            await fetch(
                `${transbankBaseUrl}/rswebpaytransaction/api/webpay/v1.2/transactions`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Tbk-Api-Key-Id":
                            commerceCode,

                        "Tbk-Api-Key-Secret":
                            apiKey,
                    },

                    body:
                        JSON.stringify(
                            {
                                buy_order:
                                    buyOrder,

                                session_id:
                                    sessionId,

                                amount,

                                return_url:
                                    returnUrl,
                            }
                        ),
                }
            );

        const responseText =
            await transbankResponse.text();

        let transbankData:
            | {
                  token?: string;
                  url?: string;
              }
            | null = null;

        try {
            transbankData =
                JSON.parse(
                    responseText
                );
        } catch {
            transbankData =
                null;
        }

        // =====================================================
        // ERROR TRANSBANK
        // =====================================================

        if (
            !transbankResponse.ok ||
            !transbankData?.token ||
            !transbankData?.url
        ) {
            await supabaseAdmin
                .from("payments")
                .update({
                    status:
                        "create_failed",
                })
                .eq(
                    "id",
                    payment.id
                );

            console.error(
                "Transbank create error:",
                responseText
            );

            return new Response(
                JSON.stringify({
                    error:
                        "Could not initialize Webpay transaction",
                }),
                {
                    status: 502,
                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        // =====================================================
        // GUARDAR TOKEN
        // =====================================================

        const {
            error:
                paymentUpdateError,
        } =
            await supabaseAdmin
                .from("payments")
                .update({
                    token:
                        transbankData.token,

                    status:
                        "initialized",

                    updated_at:
                        new Date().toISOString(),
                })
                .eq(
                    "id",
                    payment.id
                );

        if (
            paymentUpdateError
        ) {
            throw paymentUpdateError;
        }

        // =====================================================
        // RESPUESTA FRONTEND
        // =====================================================

        return new Response(
            JSON.stringify({
                token:
                    transbankData.token,

                url:
                    transbankData.url,

                orderId:
                    order.id,
            }),
            {
                status: 200,
                headers: {
                    ...corsHeaders,

                    "Content-Type":
                        "application/json",
                },
            }
        );
    } catch (error) {
        console.error(
            "webpay-create error:",
            error
        );

        return new Response(
            JSON.stringify({
                error:
                    error instanceof
                    Error
                        ? error.message
                        : "Unexpected server error",
            }),
            {
                status: 500,
                headers: {
                    ...corsHeaders,

                    "Content-Type":
                        "application/json",
                },
            }
        );
    }
});