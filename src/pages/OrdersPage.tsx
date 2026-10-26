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

    const user = useAuthStore((state) => state.user);

    // =====================================================
    // CUSTOMER
    // =====================================================

    const { data: customer, isLoading: isCustomerLoading } = useCustomer(
        user?.id
    );

    // =====================================================
    // PEDIDOS
    // =====================================================

    const {
        data: orders = [],
        isLoading: isOrdersLoading,
        isError,
    } = useOrders(customer?.id);

    // =====================================================
    // FORMATO MONEDA
    // =====================================================

    const formatCurrency = (value: number | string | null) => {
        return Number(value ?? 0).toLocaleString("es-CL", {
            style: "currency",
            currency: "CLP",
            maximumFractionDigits: 0,
        });
    };

    // =====================================================
    // FORMATO FECHA
    // =====================================================

    const formatDate = (value: string) => {
        return new Date(value).toLocaleDateString("es-CL", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    // =====================================================
    // ESTADO
    // =====================================================

    const getStatusLabel = (status: string) => {
        switch (status.toLowerCase()) {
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

    // Mismos colores que en el panel de administración.
    const getStatusClasses = (status: string) => {
        switch (status.toLowerCase()) {
            case "pending":
            case "pending_payment":
                return "bg-[#ff9a1f]/10 text-[#ff9a1f] shadow-[inset_0_0_0_1px_rgba(255,154,31,0.5)]";

            case "confirmed":
                return "bg-[#00f0ff]/10 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)]";

            case "processing":
                return "bg-[#fcee0a]/10 text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]";

            case "shipped":
                return "bg-[#4d7cff]/10 text-[#7fa0ff] shadow-[inset_0_0_0_1px_rgba(77,124,255,0.5)]";

            case "delivered":
                return "bg-[#39ff88]/10 text-[#39ff88] shadow-[inset_0_0_0_1px_rgba(57,255,136,0.5)]";

            case "cancelled":
                return "bg-[#ff2a6d]/10 text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]";

            default:
                return "bg-white/5 text-gray-400 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]";
        }
    };

    // =====================================================
    // TEXTO SECUNDARIO DEL ESTADO
    // =====================================================

    const getStatusDescription = (status: string) => {
        switch (status.toLowerCase()) {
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

    const isLoading = isCustomerLoading || isOrdersLoading;

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando pedidos
                        <span className="nr-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (isError || !customer) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-od-frame is-pink nr-cut">
                        <div className="er-od-inner nr-cut p-8">
                            <p className="nr-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Error
                            </p>

                            <h1 className="mt-3 text-3xl font-bold uppercase tracking-wider text-[#ff2a6d]">
                                No pudimos cargar tus pedidos
                            </h1>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/mi-cuenta"
                    className="nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                >
                    <ArrowLeft size={16} />

                    Volver a mi cuenta
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-dashed border-[#00f0ff]/25 pb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Mi cuenta
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Mis{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="pedidos"
                        >
                            pedidos
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Revisa tus compras, el estado de cada pedido y su
                        información de despacho
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                {/* ================================= */}
                {/* PEDIDOS */}
                {/* ================================= */}

                {orders.length > 0 ? (
                    <div className="space-y-4">
                        {orders.map((order) => {
                            const statusDescription = getStatusDescription(
                                order.status
                            );

                            return (
                                <article
                                    key={order.id}
                                    className="er-od-frame er-od-card is-cyan nr-cut"
                                >
                                    <div className="er-od-inner nr-cut">
                                        <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
                                            {/* ================================= */}
                                            {/* INFORMACIÓN */}
                                            {/* ================================= */}

                                            <div>
                                                <div className="mb-4 flex flex-wrap items-center gap-3">
                                                    <span
                                                        className={`nr-cut-sm nr-mono px-3 py-1 text-[10px] uppercase tracking-widest ${getStatusClasses(
                                                            order.status
                                                        )}`}
                                                    >
                                                        {getStatusLabel(
                                                            order.status
                                                        )}
                                                    </span>

                                                    <span className="nr-mono text-sm text-[#fcee0a]">
                                                        #
                                                        {order.id
                                                            .slice(0, 8)
                                                            .toUpperCase()}
                                                    </span>
                                                </div>

                                                {/* ================================= */}
                                                {/* FECHA + TOTAL */}
                                                {/* ================================= */}

                                                <div className="flex flex-wrap gap-x-8 gap-y-4">
                                                    <div className="flex items-center gap-2">
                                                        <CalendarDays
                                                            size={16}
                                                            className="text-[#00f0ff]/60"
                                                        />

                                                        <div>
                                                            <p className="nr-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                                                Fecha
                                                            </p>

                                                            <p className="mt-1 text-lg font-semibold uppercase tracking-wide text-gray-200">
                                                                {formatDate(
                                                                    order.created_at
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        <ShoppingBag
                                                            size={16}
                                                            className="text-[#00f0ff]/60"
                                                        />

                                                        <div>
                                                            <p className="nr-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                                                Total
                                                            </p>

                                                            <p className="mt-1 text-2xl font-bold leading-none text-[#fcee0a]">
                                                                {formatCurrency(
                                                                    order.total_amount
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {statusDescription && (
                                                        <div className="flex items-center gap-2">
                                                            <Clock3
                                                                size={16}
                                                                className="text-[#00f0ff]/60"
                                                            />

                                                            <div>
                                                                <p className="nr-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                                                    Estado
                                                                </p>

                                                                <p className="nr-mono mt-1 text-sm text-gray-400">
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
                                                className="er-od-detail nr-cut-sm nr-mono flex items-center justify-center gap-2 px-5 py-3 text-xs uppercase tracking-widest"
                                            >
                                                Ver detalle
                                                <ChevronRight size={16} />
                                            </Link>
                                        </div>

                                        <div className="er-od-bar" />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    // =================================
                    // SIN PEDIDOS
                    // =================================

                    <div className="er-od-frame is-yellow nr-cut">
                        <div className="er-od-inner nr-cut px-6 py-16 text-center">
                            <div className="nr-cut-sm mx-auto flex h-16 w-16 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                                <Package size={28} className="text-[#fcee0a]" />
                            </div>

                            <h2 className="mt-5 text-3xl font-bold uppercase tracking-wider">
                                Todavía no tienes pedidos
                            </h2>

                            <p className="nr-mono mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                                &gt; Cuando realices una compra, podrás revisar
                                aquí su estado y todos sus detalles
                                <span className="nr-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            <Link
                                to="/productos"
                                className="er-od-btn nr-cut-sm mt-6 inline-flex px-5 py-3.5 text-lg font-bold uppercase tracking-widest"
                            >
                                Explorar productos
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};
