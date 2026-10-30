import { createClient } from "npm:@supabase/supabase-js@2";

// =====================================================
// TIPOS
// =====================================================

interface OrderRow {
    id: string;
    status: string;
    payment_expires_at: string | null;
}

interface PaymentRow {
    id: string;
    order_id: string;
    buy_order: string;
    session_id: string;
    amount: number | string;
    token: string | null;
    status: string;
    created_at: string;
}

interface TransbankStatusResponse {
    vci?: string;
    amount?: number;
    status?: string;
    buy_order?: string;
    session_id?: string;

    card_detail?: {
        card_number?: string;
    };

    accounting_date?: string;
    transaction_date?: string;
    authorization_code?: string;
    payment_type_code?: string;
    response_code?: number;
    installments_number?: number;
}

// =====================================================
// COMPARACIÓN EN TIEMPO CONSTANTE
// Compara los hashes para no filtrar el secreto por tiempo.
// =====================================================

const secretsMatch = async (
    received: string,
    expected: string
) => {
    const encoder =
        new TextEncoder();

    const [
        receivedHash,
        expectedHash,
    ] = await Promise.all([
        crypto.subtle.digest(
            "SHA-256",
            encoder.encode(
                received
            )
        ),
        crypto.subtle.digest(
            "SHA-256",
            encoder.encode(
                expected
            )
        ),
    ]);

    const a =
        new Uint8Array(
            receivedHash
        );

    const b =
        new Uint8Array(
            expectedHash
        );

    let diff = 0;

    for (
        let i = 0;
        i < a.length;
        i++
    ) {
        diff |= a[i] ^ b[i];
    }

    return diff === 0;
};

// =====================================================
// EDGE FUNCTION
// =====================================================

Deno.serve(async (req) => {
    try {
        // =====================================================
        // SOLO POST
        // =====================================================

        if (req.method !== "POST") {
            return Response.json(
                {
                    error:
                        "Method not allowed",
                },
                {
                    status: 405,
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

        const reconcileSecret =
            Deno.env.get(
                "WEBPAY_RECONCILE_SECRET"
            );

        if (
            !supabaseUrl ||
            !serviceRoleKey ||
            !commerceCode ||
            !apiKey ||
            !reconcileSecret
        ) {
            throw new Error(
                "Missing server environment variables"
            );
        }

        // =====================================================
        // SEGURIDAD DEL CRON
        // =====================================================

        const receivedSecret =
            req.headers.get(
                "x-reconcile-secret"
            );

        if (
            !receivedSecret ||
            !(await secretsMatch(
                receivedSecret,
                reconcileSecret
            ))
        ) {
            return Response.json(
                {
                    error:
                        "Unauthorized",
                },
                {
                    status: 401,
                }
            );
        }

        // =====================================================
        // SUPABASE ADMIN
        // =====================================================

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

        // =====================================================
        // TRANSBANK
        // =====================================================

        const transbankBaseUrl =
            environment ===
            "production"
                ? "https://webpay3g.transbank.cl"
                : "https://webpay3gint.transbank.cl";

        // =====================================================
        // BUSCAR PEDIDOS VENCIDOS
        // =====================================================

        const now =
            new Date();

        const {
            data: expiredOrders,
            error: ordersError,
        } =
            await supabaseAdmin
                .from("orders")
                .select(
                    `
                    id,
                    status,
                    payment_expires_at
                    `
                )
                .in(
                    "status",
                    [
                        "pending",
                        "pending_payment",
                    ]
                )
                .not(
                    "payment_expires_at",
                    "is",
                    null
                )
                .lte(
                    "payment_expires_at",
                    now.toISOString()
                )
                .order(
                    "payment_expires_at",
                    {
                        ascending: true,
                    }
                )
                .limit(50);

        if (ordersError) {
            throw ordersError;
        }

        const orders =
            (expiredOrders ??
                []) as OrderRow[];

        // =====================================================
        // RESUMEN
        // =====================================================

        const summary = {
            checked: 0,
            confirmed: 0,
            cancelled: 0,
            deferred: 0,
            review: 0,
            errors: 0,
        };

        const results: Array<{
            orderId: string;
            action: string;
            detail?: string;
        }> = [];

        // =====================================================
        // PROCESAR PEDIDOS
        // =====================================================

        for (
            const order of orders
        ) {
            summary.checked += 1;

            try {
                // =============================================
                // BUSCAR ÚLTIMO INTENTO DE PAGO
                // =============================================

                const {
                    data: paymentData,
                    error: paymentError,
                } =
                    await supabaseAdmin
                        .from(
                            "payments"
                        )
                        .select(
                            `
                            id,
                            order_id,
                            buy_order,
                            session_id,
                            amount,
                            token,
                            status,
                            created_at
                            `
                        )
                        .eq(
                            "order_id",
                            order.id
                        )
                        .order(
                            "created_at",
                            {
                                ascending:
                                    false,
                            }
                        )
                        .limit(1)
                        .maybeSingle();

                if (paymentError) {
                    throw paymentError;
                }

                const payment =
                    paymentData
                        ? (paymentData as PaymentRow)
                        : null;

                // =============================================
                // NO EXISTE PAGO
                // =============================================

                /*
                 * El pedido reservó stock pero nunca se
                 * alcanzó a crear una transacción Webpay.
                 *
                 * Podemos liberar el stock.
                 */

                if (!payment) {
                    const {
                        error:
                            cancelError,
                    } =
                        await supabaseAdmin.rpc(
                            "cancel_order_and_restore_stock",
                            {
                                p_order_id:
                                    order.id,
                            }
                        );

                    if (cancelError) {
                        throw cancelError;
                    }

                    summary.cancelled +=
                        1;

                    results.push({
                        orderId:
                            order.id,

                        action:
                            "cancelled",

                        detail:
                            "No payment record",
                    });

                    continue;
                }

                // =============================================
                // YA ESTABA AUTORIZADO
                // =============================================

                if (
                    payment.status ===
                    "authorized"
                ) {
                    const {
                        error:
                            confirmError,
                    } =
                        await supabaseAdmin.rpc(
                            "confirm_paid_order",
                            {
                                p_order_id:
                                    order.id,
                            }
                        );

                    if (confirmError) {
                        throw confirmError;
                    }

                    summary.confirmed +=
                        1;

                    results.push({
                        orderId:
                            order.id,

                        action:
                            "confirmed",

                        detail:
                            "Payment already authorized",
                    });

                    continue;
                }

                // =============================================
                // PAGO YA FALLIDO LOCALMENTE
                // =============================================

                if (
                    [
                        "cancelled",
                        "rejected",
                        "failed",
                        "create_failed",
                        "expired",
                        "reversed",
                        "nullified",
                    ].includes(
                        payment.status
                    )
                ) {
                    const {
                        error:
                            cancelError,
                    } =
                        await supabaseAdmin.rpc(
                            "cancel_order_and_restore_stock",
                            {
                                p_order_id:
                                    order.id,
                            }
                        );

                    if (cancelError) {
                        throw cancelError;
                    }

                    summary.cancelled +=
                        1;

                    results.push({
                        orderId:
                            order.id,

                        action:
                            "cancelled",

                        detail:
                            `Local payment status: ${payment.status}`,
                    });

                    continue;
                }

                // =============================================
                // NO TENEMOS TOKEN
                // =============================================

                /*
                 * Si webpay-create falló antes de recibir
                 * token, Transbank no tiene una transacción
                 * que podamos consultar.
                 */

                if (!payment.token) {
                    await supabaseAdmin
                        .from(
                            "payments"
                        )
                        .update({
                            status:
                                "expired",

                            updated_at:
                                new Date()
                                    .toISOString(),
                        })
                        .eq(
                            "id",
                            payment.id
                        );

                    const {
                        error:
                            cancelError,
                    } =
                        await supabaseAdmin.rpc(
                            "cancel_order_and_restore_stock",
                            {
                                p_order_id:
                                    order.id,
                            }
                        );

                    if (cancelError) {
                        throw cancelError;
                    }

                    summary.cancelled +=
                        1;

                    results.push({
                        orderId:
                            order.id,

                        action:
                            "cancelled",

                        detail:
                            "Payment expired without token",
                    });

                    continue;
                }

                // =============================================
                // CONSULTAR ESTADO REAL EN TRANSBANK
                // =============================================

                const statusResponse =
                    await fetch(
                        `${transbankBaseUrl}/rswebpaytransaction/api/webpay/v1.2/transactions/${encodeURIComponent(
                            payment.token
                        )}`,
                        {
                            method:
                                "GET",

                            headers: {
                                "Content-Type":
                                    "application/json",

                                "Tbk-Api-Key-Id":
                                    commerceCode,

                                "Tbk-Api-Key-Secret":
                                    apiKey,
                            },
                        }
                    );

                const statusText =
                    await statusResponse.text();

                let transbank:
                    | TransbankStatusResponse
                    | null = null;

                try {
                    transbank =
                        JSON.parse(
                            statusText
                        );
                } catch {
                    transbank =
                        null;
                }

                // =============================================
                // ERROR CONSULTANDO TRANSBANK
                // =============================================

                /*
                 * No liberamos stock si no sabemos
                 * qué ocurrió realmente con el pago.
                 */

                if (
                    !statusResponse.ok ||
                    !transbank
                ) {
                    console.error(
                        "Transbank status error:",
                        {
                            orderId:
                                order.id,

                            status:
                                statusResponse.status,

                            body:
                                statusText,
                        }
                    );

                    summary.deferred +=
                        1;

                    results.push({
                        orderId:
                            order.id,

                        action:
                            "deferred",

                        detail:
                            "Could not query Transbank",
                    });

                    continue;
                }

                const transbankStatus =
                    transbank.status?.toUpperCase() ??
                    "";

                const transbankAmount =
                    Number(
                        transbank.amount
                    );

                const expectedAmount =
                    Number(
                        payment.amount
                    );

                const amountMatches =
                    transbankAmount ===
                    expectedAmount;

                const buyOrderMatches =
                    transbank.buy_order ===
                    payment.buy_order;

                const sessionMatches =
                    transbank.session_id ===
                    payment.session_id;

                // =============================================
                // AUTORIZADO
                // =============================================

                if (
                    transbankStatus ===
                    "AUTHORIZED"
                ) {
                    /*
                     * No confirmamos un pago cuyo monto,
                     * orden o sesión no coincida.
                     */

                    if (
                        !amountMatches ||
                        !buyOrderMatches ||
                        !sessionMatches
                    ) {
                        await supabaseAdmin
                            .from(
                                "payments"
                            )
                            .update({
                                status:
                                    "verification_failed",

                                response_code:
                                    Number.isFinite(
                                        Number(
                                            transbank.response_code
                                        )
                                    )
                                        ? Number(
                                              transbank.response_code
                                          )
                                        : null,

                                authorization_code:
                                    transbank.authorization_code ??
                                    null,

                                payment_type_code:
                                    transbank.payment_type_code ??
                                    null,

                                installments_number:
                                    transbank.installments_number ??
                                    null,

                                card_last4:
                                    transbank.card_detail
                                        ?.card_number ??
                                    null,

                                transaction_date:
                                    transbank.transaction_date ??
                                    null,

                                updated_at:
                                    new Date()
                                        .toISOString(),
                            })
                            .eq(
                                "id",
                                payment.id
                            );

                        summary.review +=
                            1;

                        results.push({
                            orderId:
                                order.id,

                            action:
                                "manual_review",

                            detail:
                                "AUTHORIZED but verification mismatch",
                        });

                        continue;
                    }

                    // =========================================
                    // GUARDAR PAGO AUTORIZADO
                    // =========================================

                    const {
                        error:
                            paymentUpdateError,
                    } =
                        await supabaseAdmin
                            .from(
                                "payments"
                            )
                            .update({
                                status:
                                    "authorized",

                                response_code:
                                    Number.isFinite(
                                        Number(
                                            transbank.response_code
                                        )
                                    )
                                        ? Number(
                                              transbank.response_code
                                          )
                                        : null,

                                authorization_code:
                                    transbank.authorization_code ??
                                    null,

                                payment_type_code:
                                    transbank.payment_type_code ??
                                    null,

                                installments_number:
                                    transbank.installments_number ??
                                    null,

                                card_last4:
                                    transbank.card_detail
                                        ?.card_number ??
                                    null,

                                transaction_date:
                                    transbank.transaction_date ??
                                    null,

                                updated_at:
                                    new Date()
                                        .toISOString(),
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

                    // =========================================
                    // CONFIRMAR PEDIDO
                    // =========================================

                    const {
                        error:
                            confirmError,
                    } =
                        await supabaseAdmin.rpc(
                            "confirm_paid_order",
                            {
                                p_order_id:
                                    order.id,
                            }
                        );

                    if (confirmError) {
                        throw confirmError;
                    }

                    summary.confirmed +=
                        1;

                    results.push({
                        orderId:
                            order.id,

                        action:
                            "confirmed",

                        detail:
                            "AUTHORIZED by Transbank",
                    });

                    continue;
                }

                // =============================================
                // TRANSACCIÓN DEFINITIVAMENTE FALLIDA
                // =============================================

                if (
                    [
                        "FAILED",
                        "REVERSED",
                        "NULLIFIED",
                    ].includes(
                        transbankStatus
                    )
                ) {
                    const localStatus =
                        transbankStatus.toLowerCase();

                    const {
                        error:
                            paymentUpdateError,
                    } =
                        await supabaseAdmin
                            .from(
                                "payments"
                            )
                            .update({
                                status:
                                    localStatus,

                                response_code:
                                    Number.isFinite(
                                        Number(
                                            transbank.response_code
                                        )
                                    )
                                        ? Number(
                                              transbank.response_code
                                          )
                                        : null,

                                authorization_code:
                                    transbank.authorization_code ??
                                    null,

                                payment_type_code:
                                    transbank.payment_type_code ??
                                    null,

                                installments_number:
                                    transbank.installments_number ??
                                    null,

                                card_last4:
                                    transbank.card_detail
                                        ?.card_number ??
                                    null,

                                transaction_date:
                                    transbank.transaction_date ??
                                    null,

                                updated_at:
                                    new Date()
                                        .toISOString(),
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

                    const {
                        error:
                            cancelError,
                    } =
                        await supabaseAdmin.rpc(
                            "cancel_order_and_restore_stock",
                            {
                                p_order_id:
                                    order.id,
                            }
                        );

                    if (cancelError) {
                        throw cancelError;
                    }

                    summary.cancelled +=
                        1;

                    results.push({
                        orderId:
                            order.id,

                        action:
                            "cancelled",

                        detail:
                            `Transbank status: ${transbankStatus}`,
                    });

                    continue;
                }

                // =============================================
                // TODAVÍA INITIALIZED
                // =============================================

                if (
                    transbankStatus ===
                    "INITIALIZED"
                ) {
                    /*
                     * La reserva nominal es de 15 minutos.
                     *
                     * Le damos 5 minutos adicionales de
                     * gracia antes de liberar stock.
                     *
                     * Reserva efectiva máxima aproximada:
                     * 20 minutos.
                     */

                    const expirationTime =
                        order.payment_expires_at
                            ? new Date(
                                  order.payment_expires_at
                              ).getTime()
                            : 0;

                    const millisecondsExpired =
                        Date.now() -
                        expirationTime;

                    const gracePeriod =
                        5 *
                        60 *
                        1000;

                    if (
                        millisecondsExpired <
                        gracePeriod
                    ) {
                        summary.deferred +=
                            1;

                        results.push({
                            orderId:
                                order.id,

                            action:
                                "deferred",

                            detail:
                                "INITIALIZED - grace period",
                        });

                        continue;
                    }

                    // =========================================
                    // EXPIRÓ SIN AUTORIZACIÓN
                    // =========================================

                    const {
                        error:
                            paymentUpdateError,
                    } =
                        await supabaseAdmin
                            .from(
                                "payments"
                            )
                            .update({
                                status:
                                    "expired",

                                updated_at:
                                    new Date()
                                        .toISOString(),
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

                    const {
                        error:
                            cancelError,
                    } =
                        await supabaseAdmin.rpc(
                            "cancel_order_and_restore_stock",
                            {
                                p_order_id:
                                    order.id,
                            }
                        );

                    if (cancelError) {
                        throw cancelError;
                    }

                    summary.cancelled +=
                        1;

                    results.push({
                        orderId:
                            order.id,

                        action:
                            "cancelled",

                        detail:
                            "INITIALIZED transaction expired",
                    });

                    continue;
                }

                // =============================================
                // ESTADO NO ESPERADO
                // =============================================

                /*
                 * Ejemplo:
                 * CAPTURED
                 * PARTIALLY_NULLIFIED
                 *
                 * Como NetRunner está usando Webpay Plus
                 * normal y no captura diferida, no vamos a
                 * tomar una decisión destructiva automática.
                 */

                summary.review +=
                    1;

                results.push({
                    orderId:
                        order.id,

                    action:
                        "manual_review",

                    detail:
                        `Unhandled Transbank status: ${transbankStatus}`,
                });
            } catch (error) {
                summary.errors +=
                    1;

                console.error(
                    "Error reconciling order:",
                    order.id,
                    error
                );

                results.push({
                    orderId:
                        order.id,

                    action:
                        "error",

                    detail:
                        error instanceof
                        Error
                            ? error.message
                            : "Unknown error",
                });
            }
        }

        // =====================================================
        // RESPUESTA
        // =====================================================

        console.log(
            "Webpay reconciliation finished:",
            summary
        );

        return Response.json(
            {
                ok: true,
                summary,
                results,
            },
            {
                status: 200,
            }
        );
    } catch (error) {
        console.error(
            "webpay-reconcile error:",
            error
        );

        return Response.json(
            {
                ok: false,

                error:
                    error instanceof
                    Error
                        ? error.message
                        : "Unexpected server error",
            },
            {
                status: 500,
            }
        );
    }
});