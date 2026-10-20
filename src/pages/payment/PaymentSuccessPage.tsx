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
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <div className="mx-auto max-w-xl border border-white/10 bg-[#101416] p-8 text-center">
                        <p className="text-sm text-gray-400">
                            Confirmando tu pago...
                        </p>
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
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <div className="mx-auto max-w-xl border border-red-400/20 bg-[#101416] p-8 text-center">

                        <h1 className="text-2xl font-black uppercase">
                            No pudimos verificar el pedido
                        </h1>

                        <p className="mt-4 text-sm leading-7 text-gray-500">
                            El pago pudo haberse procesado,
                            pero no encontramos información
                            suficiente para mostrar el pedido.
                        </p>

                        <Link
                            to="/mi-cuenta/pedidos"
                            className="mt-7 inline-flex bg-yellow-400 px-6 py-3 text-xs font-black uppercase tracking-wider text-black hover:bg-yellow-300"
                        >
                            Ver mis pedidos
                        </Link>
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
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <div className="mx-auto max-w-xl border border-yellow-400/20 bg-[#101416] p-8 text-center">

                        <PackageCheck
                            size={42}
                            className="mx-auto text-yellow-400"
                        />

                        <h1 className="mt-5 text-2xl font-black uppercase">
                            Estamos verificando tu pago
                        </h1>

                        <p className="mt-4 text-sm leading-7 text-gray-500">
                            El pedido todavía no aparece
                            como confirmado. Puedes revisar
                            su estado desde tu cuenta.
                        </p>

                        <Link
                            to={`/mi-cuenta/pedidos/${order.id}`}
                            className="mt-7 inline-flex bg-yellow-400 px-6 py-3 text-xs font-black uppercase tracking-wider text-black hover:bg-yellow-300"
                        >
                            Ver pedido
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // ÉXITO
    // =====================================================

    return (
        <section className="min-h-screen bg-[#080B0D] py-16 text-white">

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                <div className="mx-auto max-w-xl border border-yellow-400/20 bg-[#101416] p-8 text-center sm:p-10">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center border border-yellow-400/30 bg-yellow-400/[0.04]">

                        <CheckCircle2
                            size={40}
                            className="text-yellow-400"
                        />
                    </div>

                    <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                        Pago aprobado
                    </p>

                    <h1 className="mt-3 text-3xl font-black uppercase">
                        Compra confirmada
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                        Tu pago fue procesado correctamente
                        y tu pedido ya fue confirmado.
                    </p>

                    <div className="mt-8 border border-white/10 bg-[#080B0D] p-5">

                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Pedido
                        </p>

                        <p className="mt-2 break-all text-sm font-bold text-gray-300">
                            {order.id}
                        </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">

                        <Link
                            to={`/mi-cuenta/pedidos/${order.id}`}
                            className="inline-flex items-center justify-center bg-yellow-400 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                        >
                            Ver pedido
                        </Link>

                        <Link
                            to="/productos"
                            className="inline-flex items-center justify-center border border-white/10 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-gray-300 transition-colors hover:border-yellow-400 hover:text-yellow-400"
                        >
                            Seguir comprando
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};