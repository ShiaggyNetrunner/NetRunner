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
        <section className="min-h-screen bg-[#080B0D] py-16 text-white">

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                <div className="mx-auto max-w-xl border border-white/10 bg-[#101416] p-8 text-center sm:p-10">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center border border-white/10 bg-[#080B0D]">

                        <Ban
                            size={38}
                            className="text-gray-400"
                        />
                    </div>

                    <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                        Webpay
                    </p>

                    <h1 className="mt-3 text-3xl font-black uppercase">
                        Pago cancelado
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                        Cancelaste el proceso de pago.
                        No se realizó ningún cobro.
                    </p>

                    <p className="mt-2 text-sm leading-7 text-gray-500">
                        Tus productos siguen en el carrito,
                        por lo que puedes intentar realizar
                        la compra nuevamente.
                    </p>

                    {orderId && (
                        <div className="mt-8 border border-white/10 bg-[#080B0D] p-5">

                            <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Pedido cancelado
                            </p>

                            <p className="mt-2 break-all text-xs text-gray-500">
                                {orderId}
                            </p>
                        </div>
                    )}

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">

                        <Link
                            to="/checkout"
                            className="inline-flex items-center justify-center bg-yellow-400 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                        >
                            Intentar nuevamente
                        </Link>

                        <Link
                            to="/carrito"
                            className="inline-flex items-center justify-center border border-white/10 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-gray-300 transition-colors hover:border-yellow-400 hover:text-yellow-400"
                        >
                            Volver al carrito
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};