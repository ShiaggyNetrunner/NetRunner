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

// ==========================================
// ESTILOS CYBERPUNK: MIS PEDIDOS
// Autocontenido (clases er-od-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const ordersStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-od {
    font-family: 'Rajdhani', sans-serif;
}

.er-od-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-od-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 18px) 0,
        100% 18px,
        100% 100%,
        18px 100%,
        0 calc(100% - 18px)
    );
}

.er-od-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-od-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Título con glitch */
.er-od-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-od-skew 4s infinite steps(1);
}

.er-od-glitch::before,
.er-od-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-od-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-od-a 3s infinite steps(1);
}

.er-od-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-od-b 3.4s infinite steps(1);
}

@keyframes er-od-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-od-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-od-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-od-blink {
    animation: er-od-blink 1s infinite steps(1);
}

@keyframes er-od-blink {
    50% { opacity: 0; }
}

/* Marcos de neón: el borde es un degradado con 1px de padding */
.er-od-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--accent, #fcee0a) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--accent, #fcee0a) 100%
    );
    transition: background 0.2s;
}

.er-od-frame.is-yellow { --accent: #fcee0a; }
.er-od-frame.is-cyan   { --accent: #00f0ff; }
.er-od-frame.is-pink   { --accent: #ff2a6d; }

.er-od-inner {
    position: relative;
    height: 100%;
    background:
        repeating-linear-gradient(
            0deg,
            rgba(255, 255, 255, 0.015) 0px,
            rgba(255, 255, 255, 0.015) 1px,
            transparent 1px,
            transparent 3px
        ),
        #0d0d16;
    transition: box-shadow 0.2s;
}

/* Tarjeta de pedido: se enciende al pasar el mouse */
.er-od-card:hover {
    background: #fcee0a;
}

.er-od-card:hover .er-od-inner {
    box-shadow: inset 0 0 50px rgba(252, 238, 10, 0.08);
}

.er-od-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    width: 0;
    background: #fcee0a;
    box-shadow: 0 0 10px #fcee0a;
    transition: width 0.3s;
}

.er-od-card:hover .er-od-bar {
    width: 100%;
}

/* Botón de detalle */
.er-od-detail {
    color: #00f0ff;
    box-shadow: inset 0 0 0 1px rgba(0, 240, 255, 0.45);
    transition: background 0.15s, box-shadow 0.15s, color 0.15s;
}

.er-od-detail:hover {
    background: #fcee0a;
    color: #000;
    box-shadow: 0 0 22px rgba(252, 238, 10, 0.35);
}

/* Botón principal */
.er-od-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-od-btn:hover {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

@media (prefers-reduced-motion: reduce) {
    .er-od-glitch,
    .er-od-glitch::before,
    .er-od-glitch::after,
    .er-od-blink {
        animation: none;
    }

    .er-od-frame,
    .er-od-inner,
    .er-od-bar {
        transition: none;
    }
}
`;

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
            <section className="er-od min-h-screen bg-[#07070d] py-16 text-white">
                <style>{ordersStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="er-od-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando pedidos
                        <span className="er-od-blink">_</span>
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
            <section className="er-od min-h-screen bg-[#07070d] py-16 text-white">
                <style>{ordersStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-od-frame is-pink er-od-cut">
                        <div className="er-od-inner er-od-cut p-8">
                            <p className="er-od-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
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
        <section className="er-od min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <style>{ordersStyles}</style>

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/mi-cuenta"
                    className="er-od-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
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
                            className="er-od-hazard h-3 w-16"
                        />

                        <p className="er-od-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Mi cuenta
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Mis{" "}
                        <span
                            className="er-od-glitch text-[#fcee0a]"
                            data-text="pedidos"
                        >
                            pedidos
                        </span>
                    </h1>

                    <p className="er-od-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Revisa tus compras, el estado de cada pedido y su
                        información de despacho
                        <span className="er-od-blink text-[#fcee0a]">_</span>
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
                                    className="er-od-frame er-od-card is-cyan er-od-cut"
                                >
                                    <div className="er-od-inner er-od-cut">
                                        <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
                                            {/* ================================= */}
                                            {/* INFORMACIÓN */}
                                            {/* ================================= */}

                                            <div>
                                                <div className="mb-4 flex flex-wrap items-center gap-3">
                                                    <span
                                                        className={`er-od-cut-sm er-od-mono px-3 py-1 text-[10px] uppercase tracking-widest ${getStatusClasses(
                                                            order.status
                                                        )}`}
                                                    >
                                                        {getStatusLabel(
                                                            order.status
                                                        )}
                                                    </span>

                                                    <span className="er-od-mono text-sm text-[#fcee0a]">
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
                                                            <p className="er-od-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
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
                                                            <p className="er-od-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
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
                                                                <p className="er-od-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                                                    Estado
                                                                </p>

                                                                <p className="er-od-mono mt-1 text-sm text-gray-400">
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
                                                className="er-od-detail er-od-cut-sm er-od-mono flex items-center justify-center gap-2 px-5 py-3 text-xs uppercase tracking-widest"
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

                    <div className="er-od-frame is-yellow er-od-cut">
                        <div className="er-od-inner er-od-cut px-6 py-16 text-center">
                            <div className="er-od-cut-sm mx-auto flex h-16 w-16 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                                <Package size={28} className="text-[#fcee0a]" />
                            </div>

                            <h2 className="mt-5 text-3xl font-bold uppercase tracking-wider">
                                Todavía no tienes pedidos
                            </h2>

                            <p className="er-od-mono mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                                &gt; Cuando realices una compra, podrás revisar
                                aquí su estado y todos sus detalles
                                <span className="er-od-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            <Link
                                to="/productos"
                                className="er-od-btn er-od-cut-sm mt-6 inline-flex px-5 py-3.5 text-lg font-bold uppercase tracking-widest"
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
