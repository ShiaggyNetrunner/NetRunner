import {
    useEffect,
    useRef,
} from "react";

import {
    CheckCircle2,
    PackageCheck,
} from "lucide-react";

import {
    Link,
    useSearchParams,
} from "react-router-dom";

import { useAuthStore } from "../../store/auth.store";
import { useCartStore } from "../../store/cart.store";

import { useCustomer } from "../../hooks/customers/useCustomer";
import { useOrder } from "../../hooks/orders/useOrder";

export const PaymentSuccessPage = () => {
    const [
        searchParams,
    ] = useSearchParams();

    const orderId =
        searchParams.get(
            "orderId"
        );

    const user =
        useAuthStore(
            (state) =>
                state.user
        );

    const {
        data: customer,
        isLoading:
            isCustomerLoading,
    } = useCustomer(
        user?.id
    );

    const {
        data: order,
        isLoading:
            isOrderLoading,
        isError,
    } = useOrder(
        orderId ?? undefined,
        customer?.id
    );

    const cartCleared =
        useRef(false);

    // =====================================================
    // VACIAR CARRITO SOLO SI EL PEDIDO ESTÁ CONFIRMADO
    // =====================================================

    useEffect(() => {
        if (
            cartCleared.current
        ) {
            return;
        }

        if (
            order?.status !==
            "confirmed"
        ) {
            return;
        }

        /*
         * Vaciar silenciosamente.
         *
         * No usamos clearCart() para evitar
         * el toast "Carrito vaciado".
         */
        useCartStore.setState({
            items: [],
        });

        cartCleared.current =
            true;
    }, [
        order?.status,
    ]);

    // =====================================================
    // CARGANDO
    // =====================================================

    if (
        isCustomerLoading ||
        isOrderLoading
    ) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Confirmando tu pago
                        <span className="nr-blink">_</span>
                    </p>

                    <div
                        aria-hidden="true"
                        className="mt-4 h-1 w-56 max-w-full overflow-hidden bg-[#00f0ff]/10"
                    >
                        <div className="er-pay-scan h-full w-2/5 bg-[#00f0ff] shadow-[0_0_12px_#00f0ff]" />
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // PEDIDO INVÁLIDO
    // =====================================================

    if (
        !orderId ||
        isError ||
        !order
    ) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">

                    <div className="er-pay-frame is-pink nr-cut w-full max-w-xl">
                        <div className="nr-inner nr-cut flex flex-col items-center p-8 text-center sm:p-10">

                            <p className="nr-mono er-pay-accent text-[11px] uppercase tracking-[0.35em]">
                                Error · Pedido
                            </p>

                            <h1 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wider sm:text-[42px]">
                                No pudimos verificar el{" "}
                                <span
                                    className="er-pay-glitch"
                                    data-text="pedido"
                                >
                                    pedido
                                </span>
                            </h1>

                            <p className="nr-mono mt-4 max-w-md text-[13px] leading-7 text-gray-400">
                                &gt; El pago pudo haberse procesado,
                                pero no encontramos información
                                suficiente para mostrar el pedido.
                                <span className="nr-blink er-pay-accent">_</span>
                            </p>

                            <Link
                                to="/mi-cuenta/pedidos"
                                className="er-pay-btn nr-cut-sm mt-7 inline-flex items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Ver mis pedidos
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // ESTADO NO CONFIRMADO
    // =====================================================

    if (
        order.status !==
        "confirmed"
    ) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">

                    <div className="er-pay-frame is-orange nr-cut w-full max-w-xl">
                        <div className="nr-inner nr-cut flex flex-col items-center p-8 text-center sm:p-10">

                            <div className="er-pay-icon nr-cut-sm flex h-[72px] w-[72px] items-center justify-center">
                                <PackageCheck size={36} />
                            </div>

                            <p className="nr-mono er-pay-accent mt-6 text-[11px] uppercase tracking-[0.35em]">
                                Webpay
                            </p>

                            <h1 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wider sm:text-[42px]">
                                Estamos{" "}
                                <span
                                    className="er-pay-glitch"
                                    data-text="verificando"
                                >
                                    verificando
                                </span>{" "}
                                tu pago
                            </h1>

                            <p className="nr-mono mt-4 max-w-md text-[13px] leading-7 text-gray-400">
                                &gt; El pedido todavía no aparece
                                como confirmado. Puedes revisar
                                su estado desde tu cuenta.
                                <span className="nr-blink er-pay-accent">_</span>
                            </p>

                            <Link
                                to={`/mi-cuenta/pedidos/${order.id}`}
                                className="er-pay-btn nr-cut-sm mt-7 inline-flex items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Ver pedido
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // ÉXITO
    // =====================================================

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
            <div className="mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">

                <div className="er-pay-frame is-yellow nr-cut w-full max-w-xl">
                    <div className="nr-inner nr-cut flex flex-col items-center p-8 text-center sm:p-10">

                        <div className="er-pay-icon nr-cut-sm flex h-[72px] w-[72px] items-center justify-center">
                            <CheckCircle2 size={36} />
                        </div>

                        <p className="nr-mono er-pay-accent mt-6 text-[11px] uppercase tracking-[0.35em]">
                            Pago aprobado
                        </p>

                        <h1 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wider sm:text-[42px]">
                            Compra{" "}
                            <span
                                className="er-pay-glitch"
                                data-text="confirmada"
                            >
                                confirmada
                            </span>
                        </h1>

                        <p className="nr-mono mt-4 max-w-md text-[13px] leading-7 text-gray-400">
                            &gt; Tu pago fue procesado correctamente
                            y tu pedido ya fue confirmado.
                            <span className="nr-blink er-pay-accent">_</span>
                        </p>

                        <div className="nr-cut-sm mt-7 w-full bg-[#07070d] p-5 text-left shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">

                            <p className="nr-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">
                                // Pedido
                            </p>

                            <p className="nr-mono mt-1.5 break-all text-[13px] text-[#00f0ff]">
                                {order.id}
                            </p>
                        </div>

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">

                            <Link
                                to={`/mi-cuenta/pedidos/${order.id}`}
                                className="er-pay-btn nr-cut-sm inline-flex items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Ver pedido
                            </Link>

                            <Link
                                to="/productos"
                                className="er-pay-ghost nr-cut-sm inline-flex"
                            >
                                <span className="nr-cut-sm inline-flex w-full items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest">
                                    Seguir comprando
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
