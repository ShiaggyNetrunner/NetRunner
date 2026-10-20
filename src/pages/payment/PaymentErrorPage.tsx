import {
    CircleX,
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
        "verification";

    return (
        <section className="min-h-screen bg-[#080B0D] py-16 text-white">

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                <div className="mx-auto max-w-xl border border-red-400/20 bg-[#101416] p-8 text-center sm:p-10">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center border border-red-400/20 bg-red-400/[0.03]">

                        <CircleX
                            size={40}
                            className="text-red-400"
                        />
                    </div>

                    <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-red-400">
                        Webpay
                    </p>

                    <h1 className="mt-3 text-3xl font-black uppercase">
                        No pudimos completar el pago
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                        {message}
                    </p>

                    {requiresOrderReview && (
                        <div className="mt-6 border border-yellow-400/20 bg-yellow-400/[0.03] p-4">

                            <p className="text-xs leading-6 text-yellow-200/70">
                                No vuelvas a pagar de inmediato.
                                Primero revisa el estado del pedido
                                para evitar un posible pago duplicado.
                            </p>
                        </div>
                    )}

                    {orderId && (
                        <div className="mt-8 border border-white/10 bg-[#080B0D] p-5">

                            <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Pedido
                            </p>

                            <p className="mt-2 break-all text-xs text-gray-500">
                                {orderId}
                            </p>
                        </div>
                    )}

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">

                        {requiresOrderReview &&
                        orderId ? (
                            <Link
                                to={`/mi-cuenta/pedidos/${orderId}`}
                                className="inline-flex items-center justify-center bg-yellow-400 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                            >
                                Revisar pedido
                            </Link>
                        ) : (
                            <Link
                                to="/checkout"
                                className="inline-flex items-center justify-center bg-yellow-400 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                            >
                                Intentar nuevamente
                            </Link>
                        )}

                        <Link
                            to="/mi-cuenta/pedidos"
                            className="inline-flex items-center justify-center border border-white/10 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-gray-300 transition-colors hover:border-yellow-400 hover:text-yellow-400"
                        >
                            Mis pedidos
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};