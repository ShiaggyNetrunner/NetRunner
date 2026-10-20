import {
    ArrowLeft,
    CalendarDays,
    ChevronRight,
    Clock3,
    Package,
    ShoppingBag,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAuthStore } from "../store/auth.store";

import { useCustomer } from "../hooks/customers/useCustomer";
import { useOrders } from "../hooks/orders/useOrders";

export const OrdersPage = () => {
    // =====================================================
    // AUTH
    // =====================================================

    const user = useAuthStore(
        (state) => state.user
    );

    // =====================================================
    // CUSTOMER
    // =====================================================

    const {
        data: customer,
        isLoading:
            isCustomerLoading,
    } = useCustomer(
        user?.id
    );

    // =====================================================
    // PEDIDOS
    // =====================================================

    const {
        data: orders = [],
        isLoading:
            isOrdersLoading,
        isError,
    } = useOrders(
        customer?.id
    );

    // =====================================================
    // FORMATO MONEDA
    // =====================================================

    const formatCurrency = (
        value:
            | number
            | string
            | null
    ) => {
        return Number(
            value ?? 0
        ).toLocaleString(
            "es-CL",
            {
                style:
                    "currency",

                currency:
                    "CLP",

                maximumFractionDigits: 0,
            }
        );
    };

    // =====================================================
    // FORMATO FECHA
    // =====================================================

    const formatDate = (
        value: string
    ) => {
        return new Date(
            value
        ).toLocaleDateString(
            "es-CL",
            {
                day: "2-digit",
                month: "long",
                year: "numeric",
            }
        );
    };

    // =====================================================
    // ESTADO
    // =====================================================

    const getStatusLabel = (
        status: string
    ) => {
        switch (
            status.toLowerCase()
        ) {
            case "pending":
                return "Pendiente";

            case "pending_payment":
                return "Pendiente de pago";

            case "confirmed":
                return "Confirmado";

            case "processing":
                return "En preparación";

            case "shipped":
                return "Enviado";

            case "delivered":
                return "Entregado";

            case "cancelled":
                return "Cancelado";

            default:
                return status;
        }
    };

    const getStatusClasses = (
        status: string
    ) => {
        switch (
            status.toLowerCase()
        ) {
            case "pending":
            case "pending_payment":
                return "border-orange-400/30 bg-orange-400/5 text-orange-300";

            case "confirmed":
                return "border-yellow-400/30 bg-yellow-400/5 text-yellow-400";

            case "processing":
                return "border-purple-400/30 bg-purple-400/5 text-purple-300";

            case "shipped":
                return "border-blue-400/30 bg-blue-400/5 text-blue-400";

            case "delivered":
                return "border-green-400/30 bg-green-400/5 text-green-400";

            case "cancelled":
                return "border-red-400/30 bg-red-400/5 text-red-400";

            default:
                return "border-white/10 bg-white/[0.02] text-gray-400";
        }
    };

    // =====================================================
    // TEXTO SECUNDARIO DEL ESTADO
    // =====================================================

    const getStatusDescription = (
        status: string
    ) => {
        switch (
            status.toLowerCase()
        ) {
            case "pending":
                return "Esperando iniciar el pago";

            case "pending_payment":
                return "Esperando confirmación de Webpay";

            case "confirmed":
                return "Pago confirmado";

            case "processing":
                return "Estamos preparando tu pedido";

            case "shipped":
                return "Tu pedido está en camino";

            case "delivered":
                return "Pedido entregado";

            case "cancelled":
                return "Pedido cancelado";

            default:
                return null;
        }
    };

    const isLoading =
        isCustomerLoading ||
        isOrdersLoading;

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <p className="text-sm text-gray-400">
                        Cargando pedidos...
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (
        isError ||
        !customer
    ) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <div className="border border-red-400/20 bg-[#101416] p-8">

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                            Error
                        </p>

                        <h1 className="mt-3 text-2xl font-black uppercase">
                            No pudimos cargar tus pedidos
                        </h1>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="min-h-screen bg-[#080B0D] py-12 text-white sm:py-16">

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/mi-cuenta"
                    className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft
                        size={16}
                    />

                    Volver a mi cuenta
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-white/10 pb-8">

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        Mi cuenta
                    </p>

                    <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                        Mis{" "}

                        <span className="text-yellow-400">
                            pedidos
                        </span>
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        Revisa tus compras,
                        el estado de cada pedido
                        y su información de
                        despacho.
                    </p>
                </div>

                {/* ================================= */}
                {/* PEDIDOS */}
                {/* ================================= */}

                {orders.length > 0 ? (
                    <div className="space-y-4">

                        {orders.map(
                            (
                                order
                            ) => {
                                const statusDescription =
                                    getStatusDescription(
                                        order.status
                                    );

                                return (
                                    <article
                                        key={
                                            order.id
                                        }
                                        className="border border-white/10 bg-[#101416] transition-colors hover:border-yellow-400/30"
                                    >
                                        <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">

                                            {/* ================================= */}
                                            {/* INFORMACIÓN */}
                                            {/* ================================= */}

                                            <div>

                                                <div className="mb-4 flex flex-wrap items-center gap-3">

                                                    <span
                                                        className={`border px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${getStatusClasses(
                                                            order.status
                                                        )}`}
                                                    >
                                                        {getStatusLabel(
                                                            order.status
                                                        )}
                                                    </span>

                                                    <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                                                        Pedido #
                                                        {order.id
                                                            .slice(
                                                                0,
                                                                8
                                                            )
                                                            .toUpperCase()}
                                                    </span>
                                                </div>

                                                {/* ================================= */}
                                                {/* FECHA + TOTAL */}
                                                {/* ================================= */}

                                                <div className="flex flex-wrap gap-x-8 gap-y-4">

                                                    <div className="flex items-center gap-2">

                                                        <CalendarDays
                                                            size={
                                                                16
                                                            }
                                                            className="text-gray-600"
                                                        />

                                                        <div>

                                                            <p className="text-[9px] font-bold uppercase tracking-wider text-gray-600">
                                                                Fecha
                                                            </p>

                                                            <p className="mt-1 text-sm font-bold text-gray-300">
                                                                {formatDate(
                                                                    order.created_at
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2">

                                                        <ShoppingBag
                                                            size={
                                                                16
                                                            }
                                                            className="text-gray-600"
                                                        />

                                                        <div>

                                                            <p className="text-[9px] font-bold uppercase tracking-wider text-gray-600">
                                                                Total
                                                            </p>

                                                            <p className="mt-1 text-sm font-black text-yellow-400">
                                                                {formatCurrency(
                                                                    order.total_amount
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {statusDescription && (
                                                        <div className="flex items-center gap-2">

                                                            <Clock3
                                                                size={
                                                                    16
                                                                }
                                                                className="text-gray-600"
                                                            />

                                                            <div>

                                                                <p className="text-[9px] font-bold uppercase tracking-wider text-gray-600">
                                                                    Estado
                                                                </p>

                                                                <p className="mt-1 text-sm font-medium text-gray-400">
                                                                    {
                                                                        statusDescription
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* ================================= */}
                                            {/* DETALLE */}
                                            {/* ================================= */}

                                            <Link
                                                to={`/mi-cuenta/pedidos/${order.id}`}
                                                className="flex items-center justify-center gap-2 border border-white/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-gray-300 transition-colors hover:border-yellow-400/40 hover:text-yellow-400"
                                            >
                                                Ver detalle

                                                <ChevronRight
                                                    size={
                                                        16
                                                    }
                                                />
                                            </Link>
                                        </div>
                                    </article>
                                );
                            }
                        )}
                    </div>
                ) : (
                    // =================================
                    // SIN PEDIDOS
                    // =================================

                    <div className="border border-white/10 bg-[#101416] px-6 py-16 text-center">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center border border-white/10 bg-[#080B0D]">

                            <Package
                                size={28}
                                className="text-yellow-400"
                            />
                        </div>

                        <h2 className="mt-5 text-xl font-black uppercase">
                            Todavía no tienes pedidos
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                            Cuando realices una compra,
                            podrás revisar aquí su estado
                            y todos sus detalles.
                        </p>

                        <Link
                            to="/productos"
                            className="mt-6 inline-flex bg-yellow-400 px-5 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                        >
                            Explorar productos
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};