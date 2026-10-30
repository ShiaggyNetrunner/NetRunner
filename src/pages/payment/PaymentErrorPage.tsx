import {
    CircleX,
    TriangleAlert,
} from "lucide-react";

import {
    Link,
    useSearchParams,
} from "react-router-dom";

const getErrorMessage = (
    reason: string | null
) => {
    switch (reason) {
        case "rejected":
            return "Transbank rechazó la transacción. Puedes intentar nuevamente con otro medio de pago.";

        case "commit-error":
            return "No pudimos verificar inmediatamente el resultado del pago. Revisa tus pedidos antes de intentar pagar nuevamente.";

        case "verification":
            return "La respuesta del pago no pudo ser verificada correctamente.";

        case "payment-not-found":
            return "No encontramos el intento de pago asociado a esta transacción.";

        case "missing-token":
            return "No recibimos la información necesaria para validar el pago.";

        case "expired":
            return "El tiempo para pagar este pedido expiró y no se realizó ningún cobro. Puedes volver a armar tu carrito.";

        case "needs-review":
            return "Recibimos tu pago, pero no pudimos confirmar el pedido automáticamente. Lo revisaremos y te contactaremos.";

        case "server-error":
            return "Ocurrió un problema interno mientras verificábamos la transacción.";

        default:
            return "No pudimos completar el proceso de pago.";
    }
};

export const PaymentErrorPage = () => {
    const [
        searchParams,
    ] = useSearchParams();

    const reason =
        searchParams.get(
            "reason"
        );

    const orderId =
        searchParams.get(
            "orderId"
        );

    const message =
        getErrorMessage(
            reason
        );

    const requiresOrderReview =
        reason ===
        "commit-error" ||
        reason ===
        "verification" ||
        reason ===
        "needs-review";

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
            <div className="mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">

                <div className="er-pay-frame is-pink nr-cut w-full max-w-xl">
                    <div className="nr-inner nr-cut flex flex-col items-center p-8 text-center sm:p-10">

                        <div className="er-pay-icon nr-cut-sm flex h-[72px] w-[72px] items-center justify-center">
                            <CircleX size={36} />
                        </div>

                        <p className="nr-mono er-pay-accent mt-6 text-[11px] uppercase tracking-[0.35em]">
                            Webpay
                        </p>

                        <h1 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wider sm:text-[42px]">
                            No pudimos completar el{" "}
                            <span
                                className="er-pay-glitch"
                                data-text="pago"
                            >
                                pago
                            </span>
                        </h1>

                        <p className="nr-mono mt-4 max-w-md text-[13px] leading-7 text-gray-400">
                            &gt; {message}
                            <span className="nr-blink er-pay-accent">_</span>
                        </p>

                        {requiresOrderReview && (
                            <div className="nr-cut-sm mt-6 flex w-full items-start gap-3 bg-[#ff9a1f]/[0.06] p-4 text-left shadow-[inset_0_0_0_1px_rgba(255,154,31,0.45)]">

                                <TriangleAlert
                                    size={18}
                                    className="mt-0.5 shrink-0 text-[#ff9a1f]"
                                />

                                <div className="nr-mono text-xs leading-6 text-[#ffc98a]">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#ff9a1f]">
                                        Atención
                                    </p>

                                    <p>
                                        No vuelvas a pagar de inmediato.
                                        Primero revisa el estado del pedido
                                        para evitar un posible pago duplicado.
                                    </p>
                                </div>
                            </div>
                        )}

                        {orderId && (
                            <div className="nr-cut-sm mt-7 w-full bg-[#07070d] p-5 text-left shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">

                                <p className="nr-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">
                                    // Pedido
                                </p>

                                <p className="nr-mono mt-1.5 break-all text-[13px] text-gray-400">
                                    {orderId}
                                </p>
                            </div>
                        )}

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">

                            {requiresOrderReview &&
                            orderId ? (
                                <Link
                                    to={`/mi-cuenta/pedidos/${orderId}`}
                                    className="er-pay-btn nr-cut-sm inline-flex items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest"
                                >
                                    Revisar pedido
                                </Link>
                            ) : (
                                <Link
                                    to="/checkout"
                                    className="er-pay-btn nr-cut-sm inline-flex items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest"
                                >
                                    Intentar nuevamente
                                </Link>
                            )}

                            <Link
                                to="/mi-cuenta/pedidos"
                                className="er-pay-ghost nr-cut-sm inline-flex"
                            >
                                <span className="nr-cut-sm inline-flex w-full items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest">
                                    Mis pedidos
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
