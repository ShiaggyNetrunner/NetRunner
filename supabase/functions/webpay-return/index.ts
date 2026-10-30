import { createClient } from "npm:@supabase/supabase-js@2";

// =====================================================
// TIPOS
// =====================================================

interface PaymentRecord {
    id: string;
    order_id: string;
    buy_order: string;
    session_id: string;
    amount: number | string;
    token: string | null;
    status: string;
}

interface TransbankCommitResponse {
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
// REDIRECCIÓN AL FRONTEND
// =====================================================

const redirectResponse = (
    url: string
) => {
    return new Response(
        null,
        {
            status: 303,

            headers: {
                Location: url,
            },
        }
    );
};

// =====================================================
// EDGE FUNCTION
// =====================================================

Deno.serve(async (req) => {
    // =====================================================
    // VARIABLES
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

    const frontendUrl =
        Deno.env.get(
            "FRONTEND_URL"
        ) ??
        "http://localhost:5173";

    try {
        // =====================================================
        // VALIDAR VARIABLES
        // =====================================================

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
        // LEER PARÁMETROS DEVUELTOS POR TRANSBANK
        // =====================================================

        let tokenWs:
            | string
            | null = null;

        let tbkToken:
            | string
            | null = null;

        let tbkBuyOrder:
            | string
            | null = null;

        let tbkSessionId:
            | string
            | null = null;

        if (
            req.method ===
            "POST"
        ) {
            const contentType =
                req.headers.get(
                    "content-type"
                ) ?? "";

            if (
                contentType.includes(
                    "application/x-www-form-urlencoded"
                ) ||
                contentType.includes(
                    "multipart/form-data"
                )
            ) {
                const formData =
                    await req.formData();

                tokenWs =
                    formData.get(
                        "token_ws"
                    )?.toString() ??
                    null;

                tbkToken =
                    formData.get(
                        "TBK_TOKEN"
                    )?.toString() ??
                    null;

                tbkBuyOrder =
                    formData.get(
                        "TBK_ORDEN_COMPRA"
                    )?.toString() ??
                    null;

                tbkSessionId =
                    formData.get(
                        "TBK_ID_SESION"
                    )?.toString() ??
                    null;
            }
        }

        // También soportamos parámetros query
        // para facilitar pruebas/debug.

        const requestUrl =
            new URL(
                req.url
            );

        tokenWs =
            tokenWs ??
            requestUrl.searchParams.get(
                "token_ws"
            );

        tbkToken =
            tbkToken ??
            requestUrl.searchParams.get(
                "TBK_TOKEN"
            );

        tbkBuyOrder =
            tbkBuyOrder ??
            requestUrl.searchParams.get(
                "TBK_ORDEN_COMPRA"
            );

        tbkSessionId =
            tbkSessionId ??
            requestUrl.searchParams.get(
                "TBK_ID_SESION"
            );

        // =====================================================
        // CASO 1
        // CANCELACIÓN / ABORTO
        // =====================================================

        /*
         * Cuando el usuario abandona o cancela Webpay,
         * Transbank puede devolver:
         *
         * TBK_TOKEN
         * TBK_ORDEN_COMPRA
         * TBK_ID_SESION
         */

        if (
            !tokenWs &&
            (
                tbkToken ||
                tbkBuyOrder ||
                tbkSessionId
            )
        ) {
            let paymentQuery =
                supabaseAdmin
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
                        status
                        `
                    );

            if (
                tbkBuyOrder &&
                tbkSessionId
            ) {
                paymentQuery =
                    paymentQuery
                        .eq(
                            "buy_order",
                            tbkBuyOrder
                        )
                        .eq(
                            "session_id",
                            tbkSessionId
                        );
            } else if (
                tbkToken
            ) {
                paymentQuery =
                    paymentQuery.eq(
                        "token",
                        tbkToken
                    );
            } else {
                // Sin el par completo ni el token no se puede
                // identificar el pago: no tocamos nada.
                return redirectResponse(
                    `${frontendUrl}/pago/cancelado`
                );
            }

            const {
                data:
                    cancelledPayment,
            } =
                await paymentQuery
                    .maybeSingle();

            if (
                cancelledPayment
            ) {
                const payment =
                    cancelledPayment as PaymentRecord;

                // =====================================================
                // SI YA ESTABA AUTORIZADO, NO CANCELAR
                // =====================================================

                if (
                    payment.status ===
                    "authorized"
                ) {
                    await supabaseAdmin.rpc(
                        "confirm_paid_order",
                        {
                            p_order_id:
                                payment.order_id,
                        }
                    );

                    return redirectResponse(
                        `${frontendUrl}/pago/exitoso?orderId=${encodeURIComponent(
                            payment.order_id
                        )}`
                    );
                }

                // =====================================================
                // SOLO SE CANCELAN PAGOS QUE NO LLEGARON AL COMMIT
                // =====================================================

                /*
                 * En commit_error, verification_failed o
                 * needs_review Transbank pudo haber cobrado:
                 * no devolvemos stock aquí, lo resuelve
                 * webpay-reconcile o una revisión manual.
                 */

                if (
                    payment.status !==
                        "initializing" &&
                    payment.status !==
                        "initialized"
                ) {
                    return redirectResponse(
                        `${frontendUrl}/pago/cancelado?orderId=${encodeURIComponent(
                            payment.order_id
                        )}`
                    );
                }

                // =====================================================
                // MARCAR PAGO CANCELADO
                // =====================================================

                const {
                    error:
                        cancelPaymentError,
                } =
                    await supabaseAdmin
                        .from(
                            "payments"
                        )
                        .update({
                            status:
                                "cancelled",

                            updated_at:
                                new Date().toISOString(),
                        })
                        .eq(
                            "id",
                            payment.id
                        )
                        .eq(
                            "status",
                            payment.status
                        );

                if (
                    cancelPaymentError
                ) {
                    throw cancelPaymentError;
                }

                // =====================================================
                // DEVOLVER STOCK
                // =====================================================

                const {
                    error:
                        restoreStockError,
                } =
                    await supabaseAdmin.rpc(
                        "cancel_order_and_restore_stock",
                        {
                            p_order_id:
                                payment.order_id,
                        }
                    );

                if (
                    restoreStockError
                ) {
                    throw restoreStockError;
                }

                return redirectResponse(
                    `${frontendUrl}/pago/cancelado?orderId=${encodeURIComponent(
                        payment.order_id
                    )}`
                );
            }

            // No encontramos el intento de pago.
            return redirectResponse(
                `${frontendUrl}/pago/cancelado`
            );
        }

        // =====================================================
        // DEBE EXISTIR TOKEN_WS PARA HACER COMMIT
        // =====================================================

        if (!tokenWs) {
            return redirectResponse(
                `${frontendUrl}/pago/error?reason=missing-token`
            );
        }

        // =====================================================
        // BUSCAR PAGO POR TOKEN
        // =====================================================

        const {
            data:
                paymentData,

            error:
                paymentError,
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
                    status
                    `
                )
                .eq(
                    "token",
                    tokenWs
                )
                .maybeSingle();

        if (
            paymentError
        ) {
            throw paymentError;
        }

        if (
            !paymentData
        ) {
            console.error(
                "Payment not found for token:",
                tokenWs
            );

            return redirectResponse(
                `${frontendUrl}/pago/error?reason=payment-not-found`
            );
        }

        const payment =
            paymentData as PaymentRecord;

        // =====================================================
        // IDEMPOTENCIA
        // =====================================================

        /*
         * Si por algún motivo Transbank o el navegador
         * vuelve a llamar esta URL, no queremos ejecutar
         * el pago dos veces.
         */

        if (
            payment.status ===
            "authorized"
        ) {
            const {
                error:
                    confirmAgainError,
            } =
                await supabaseAdmin.rpc(
                    "confirm_paid_order",
                    {
                        p_order_id:
                            payment.order_id,
                    }
                );

            if (
                confirmAgainError
            ) {
                throw confirmAgainError;
            }

            return redirectResponse(
                `${frontendUrl}/pago/exitoso?orderId=${encodeURIComponent(
                    payment.order_id
                )}`
            );
        }

        /*
         * Solo se hace commit de pagos recién iniciados.
         * expired, cancelled, rejected, failed, commit_error,
         * verification_failed y needs_review no se cobran:
         * si no hacemos commit, Transbank no captura el pago.
         */

        if (
            payment.status !==
            "initialized"
        ) {
            return redirectResponse(
                `${frontendUrl}/pago/error?orderId=${encodeURIComponent(
                    payment.order_id
                )}`
            );
        }

        // =====================================================
        // EL PEDIDO DEBE SEGUIR ESPERANDO EL PAGO
        // =====================================================

        /*
         * webpay-reconcile pudo haber cancelado el pedido
         * (y devuelto su stock) mientras el comprador
         * estaba en el formulario de Webpay.
         */

        const {
            data:
                orderData,

            error:
                orderError,
        } =
            await supabaseAdmin
                .from(
                    "orders"
                )
                .select(
                    "status"
                )
                .eq(
                    "id",
                    payment.order_id
                )
                .maybeSingle();

        if (
            orderError
        ) {
            throw orderError;
        }

        if (
            !orderData ||
            (
                orderData.status !==
                    "pending" &&
                orderData.status !==
                    "pending_payment"
            )
        ) {
            await supabaseAdmin
                .from(
                    "payments"
                )
                .update({
                    status:
                        "expired",

                    updated_at:
                        new Date().toISOString(),
                })
                .eq(
                    "id",
                    payment.id
                )
                .eq(
                    "status",
                    "initialized"
                );

            return redirectResponse(
                `${frontendUrl}/pago/error?reason=expired&orderId=${encodeURIComponent(
                    payment.order_id
                )}`
            );
        }

        // =====================================================
        // URL TRANSBANK
        // =====================================================

        const transbankBaseUrl =
            environment ===
            "production"
                ? "https://webpay3g.transbank.cl"
                : "https://webpay3gint.transbank.cl";

        // =====================================================
        // COMMIT TRANSBANK
        // =====================================================

        /*
         * El commit se realiza con PUT utilizando
         * el mismo token de la transacción.
         */

        const commitResponse =
            await fetch(
                `${transbankBaseUrl}/rswebpaytransaction/api/webpay/v1.2/transactions/${encodeURIComponent(
                    tokenWs
                )}`,
                {
                    method:
                        "PUT",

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

        const commitText =
            await commitResponse.text();

        let commitData:
            | TransbankCommitResponse
            | null = null;

        try {
            commitData =
                JSON.parse(
                    commitText
                );
        } catch {
            commitData =
                null;
        }

        // =====================================================
        // ERROR DE COMUNICACIÓN CON TRANSBANK
        // =====================================================

        /*
         * IMPORTANTE:
         *
         * Si el commit no responde correctamente,
         * NO devolvemos stock todavía.
         *
         * Podría existir una transacción autorizada
         * en Transbank y simplemente haberse producido
         * un problema de comunicación.
         */

        if (
            !commitResponse.ok ||
            !commitData
        ) {
            console.error(
                "Transbank commit error:",
                commitResponse.status,
                commitText
            );

            await supabaseAdmin
                .from(
                    "payments"
                )
                .update({
                    status:
                        "commit_error",

                    updated_at:
                        new Date().toISOString(),
                })
                .eq(
                    "id",
                    payment.id
                )
                // Un retorno duplicado no debe pisar un pago
                // que otra petición ya dejó autorizado.
                .eq(
                    "status",
                    "initialized"
                );

            return redirectResponse(
                `${frontendUrl}/pago/error?reason=commit-error&orderId=${encodeURIComponent(
                    payment.order_id
                )}`
            );
        }

        // =====================================================
        // DATOS DE RESPUESTA
        // =====================================================

        const responseCode =
            Number(
                commitData.response_code
            );

        const transbankAmount =
            Number(
                commitData.amount
            );

        const expectedAmount =
            Number(
                payment.amount
            );

        const isAuthorized =
            commitData.status ===
                "AUTHORIZED" &&
            responseCode === 0;

        // =====================================================
        // VALIDAR QUE TRANSBANK DEVUELVA NUESTRO PAGO
        // =====================================================

        const amountMatches =
            transbankAmount ===
            expectedAmount;

        const buyOrderMatches =
            commitData.buy_order ===
            payment.buy_order;

        const sessionMatches =
            commitData.session_id ===
            payment.session_id;

        // =====================================================
        // TRANSACCIÓN AUTORIZADA
        // =====================================================

        if (isAuthorized) {
            /*
             * Si Transbank dice AUTHORIZED pero los datos
             * no coinciden con nuestro intento de pago,
             * NO confirmamos ni cancelamos automáticamente.
             *
             * Es mejor dejarlo para revisión que devolver
             * stock de algo que pudo haberse pagado.
             */

            if (
                !amountMatches ||
                !buyOrderMatches ||
                !sessionMatches
            ) {
                console.error(
                    "Webpay verification mismatch",
                    {
                        payment,
                        commitData,
                    }
                );

                await supabaseAdmin
                    .from(
                        "payments"
                    )
                    .update({
                        status:
                            "verification_failed",

                        response_code:
                            responseCode,

                        authorization_code:
                            commitData.authorization_code ??
                            null,

                        payment_type_code:
                            commitData.payment_type_code ??
                            null,

                        installments_number:
                            commitData.installments_number ??
                            null,

                        card_last4:
                            commitData.card_detail
                                ?.card_number ??
                            null,

                        transaction_date:
                            commitData.transaction_date ??
                            null,

                        updated_at:
                            new Date().toISOString(),
                    })
                    .eq(
                        "id",
                        payment.id
                    );

                return redirectResponse(
                    `${frontendUrl}/pago/error?reason=verification&orderId=${encodeURIComponent(
                        payment.order_id
                    )}`
                );
            }

            // =====================================================
            // GUARDAR RESPUESTA AUTORIZADA
            // =====================================================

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
                            responseCode,

                        authorization_code:
                            commitData.authorization_code ??
                            null,

                        payment_type_code:
                            commitData.payment_type_code ??
                            null,

                        installments_number:
                            commitData.installments_number ??
                            null,

                        card_last4:
                            commitData.card_detail
                                ?.card_number ??
                            null,

                        transaction_date:
                            commitData.transaction_date ??
                            null,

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
            // CONFIRMAR PEDIDO
            // =====================================================

            const {
                error:
                    confirmOrderError,
            } =
                await supabaseAdmin.rpc(
                    "confirm_paid_order",
                    {
                        p_order_id:
                            payment.order_id,
                    }
                );

            if (
                confirmOrderError
            ) {
                /*
                 * Transbank ya cobró pero el pedido no se pudo
                 * confirmar: lo dejamos marcado para revisión
                 * manual (confirmar o reembolsar).
                 */

                console.error(
                    "Payment captured but order not confirmed:",
                    {
                        paymentId:
                            payment.id,

                        orderId:
                            payment.order_id,

                        error:
                            confirmOrderError,
                    }
                );

                await supabaseAdmin
                    .from(
                        "payments"
                    )
                    .update({
                        status:
                            "needs_review",

                        updated_at:
                            new Date().toISOString(),
                    })
                    .eq(
                        "id",
                        payment.id
                    );

                return redirectResponse(
                    `${frontendUrl}/pago/error?reason=needs-review&orderId=${encodeURIComponent(
                        payment.order_id
                    )}`
                );
            }

            // =====================================================
            // REDIRECCIÓN ÉXITO
            // =====================================================

            return redirectResponse(
                `${frontendUrl}/pago/exitoso?orderId=${encodeURIComponent(
                    payment.order_id
                )}`
            );
        }

        // =====================================================
        // TRANSACCIÓN RECHAZADA / FALLIDA
        // =====================================================

        const failedStatus =
            commitData.status
                ?.toLowerCase() ===
            "failed"
                ? "failed"
                : "rejected";

        const {
            error:
                failedPaymentError,
        } =
            await supabaseAdmin
                .from(
                    "payments"
                )
                .update({
                    status:
                        failedStatus,

                    response_code:
                        Number.isFinite(
                            responseCode
                        )
                            ? responseCode
                            : null,

                    authorization_code:
                        commitData.authorization_code ??
                        null,

                    payment_type_code:
                        commitData.payment_type_code ??
                        null,

                    installments_number:
                        commitData.installments_number ??
                        null,

                    card_last4:
                        commitData.card_detail
                            ?.card_number ??
                        null,

                    transaction_date:
                        commitData.transaction_date ??
                        null,

                    updated_at:
                        new Date().toISOString(),
                })
                .eq(
                    "id",
                    payment.id
                );

        if (
            failedPaymentError
        ) {
            throw failedPaymentError;
        }

        // =====================================================
        // DEVOLVER STOCK
        // =====================================================

        const {
            error:
                restoreStockError,
        } =
            await supabaseAdmin.rpc(
                "cancel_order_and_restore_stock",
                {
                    p_order_id:
                        payment.order_id,
                }
            );

        if (
            restoreStockError
        ) {
            throw restoreStockError;
        }

        // =====================================================
        // REDIRECCIÓN RECHAZADO
        // =====================================================

        return redirectResponse(
            `${frontendUrl}/pago/error?reason=rejected&orderId=${encodeURIComponent(
                payment.order_id
            )}`
        );
    } catch (error) {
        console.error(
            "webpay-return error:",
            error
        );

        return redirectResponse(
            `${frontendUrl}/pago/error?reason=server-error`
        );
    }
});