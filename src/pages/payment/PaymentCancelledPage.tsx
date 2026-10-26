import {
    Ban,
} from "lucide-react";

import {
    Link,
    useSearchParams,
} from "react-router-dom";

export const PaymentCancelledPage = () => {
    const [
        searchParams,
    ] = useSearchParams();

    const orderId =
        searchParams.get(
            "orderId"
        );

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
            <div className="mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">

                <div className="er-pay-frame is-cyan nr-cut w-full max-w-xl">
                    <div className="nr-inner nr-cut flex flex-col items-center p-8 text-center sm:p-10">

                        <div className="er-pay-icon nr-cut-sm flex h-[72px] w-[72px] items-center justify-center">
                            <Ban size={36} />
                        </div>

                        <p className="nr-mono er-pay-accent mt-6 text-[11px] uppercase tracking-[0.35em]">
                            Webpay
                        </p>

                        <h1 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wider sm:text-[42px]">
                            Pago{" "}
                            <span
                                className="er-pay-glitch"
                                data-text="cancelado"
                            >
                                cancelado
                            </span>
                        </h1>

                        <p className="nr-mono mt-4 max-w-md text-[13px] leading-7 text-gray-400">
                            &gt; Cancelaste el proceso de pago.
                            No se realizó ningún cobro.
                            <span className="nr-blink er-pay-accent">_</span>
                        </p>

                        <p className="nr-mono mt-1.5 max-w-md text-[13px] leading-7 text-gray-500">
                            Tus productos siguen en el carrito,
                            por lo que puedes intentar realizar
                            la compra nuevamente.
                        </p>

                        {orderId && (
                            <div className="nr-cut-sm mt-7 w-full bg-[#07070d] p-5 text-left shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">

                                <p className="nr-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">
                                    // Pedido cancelado
                                </p>

                                <p className="nr-mono mt-1.5 break-all text-[13px] text-gray-400">
                                    {orderId}
                                </p>
                            </div>
                        )}

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">

                            <Link
                                to="/checkout"
                                className="er-pay-btn nr-cut-sm inline-flex items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Intentar nuevamente
                            </Link>

                            <Link
                                to="/carrito"
                                className="er-pay-ghost nr-cut-sm inline-flex"
                            >
                                <span className="nr-cut-sm inline-flex w-full items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest">
                                    Volver al carrito
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
