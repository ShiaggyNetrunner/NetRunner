import type { ReactNode } from "react";

import {
    ArrowLeft,
    BadgeCheck,
    CalendarDays,
    Clock3,
    CreditCard,
    IdCard,
    MapPin,
    Package,
    Phone,
    ReceiptText,
    Truck,
    UserRound,
    type LucideIcon,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { useAuthStore } from "../store/auth.store";

import { useCustomer } from "../hooks/customers/useCustomer";
import { useOrder } from "../hooks/orders/useOrder";

// =====================================================
// FORMATEAR RUT
// =====================================================

const formatRut = (rut?: string | null) => {
    if (!rut) {
        return "";
    }

    const cleanRut = rut
        .replace(/\./g, "")
        .replace(/-/g, "")
        .replace(/\s/g, "")
        .toUpperCase();

    if (cleanRut.length < 2) {
        return cleanRut;
    }

    const body = cleanRut.slice(0, -1);

    const verifier = cleanRut.slice(-1);

    const formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return `${formattedBody}-${verifier}`;
};

// =====================================================
// COMPONENTES DE APOYO
// =====================================================

type Accent = "yellow" | "cyan" | "pink";

const accentText: Record<Accent, string> = {
    yellow: "text-[#fcee0a]",
    cyan: "text-[#00f0ff]",
    pink: "text-[#ff2a6d]",
};

const accentBorder: Record<Accent, string> = {
    yellow: "border-[#fcee0a]/20",
    cyan: "border-[#00f0ff]/20",
    pink: "border-[#ff2a6d]/20",
};

const Panel = ({
    title,
    icon: Icon,
    accent = "cyan",
    code,
    flush = false,
    children,
}: {
    title: string;
    icon: LucideIcon;
    accent?: Accent;
    code?: string;
    flush?: boolean;
    children: ReactNode;
}) => (
    <div className={`er-ox-frame nr-cut is-${accent}`}>
        <div className="nr-inner nr-cut">
            <div
                className={`flex items-center justify-between border-b ${accentBorder[accent]} px-6 py-4`}
            >
                <div className="flex items-center gap-3">
                    <Icon size={18} className={accentText[accent]} />

                    <h2 className="text-xl font-bold uppercase tracking-wider text-white">
                        {title}
                    </h2>
                </div>

                {code && (
                    <span className="nr-mono text-[9px] text-gray-600">
                        {code}
                    </span>
                )}
            </div>

            <div className={flush ? "" : "p-6"}>{children}</div>
        </div>
    </div>
);

const Label = ({ children }: { children: ReactNode }) => (
    <p className="nr-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
        {children}
    </p>
);

const Value = ({
    children,
    mono = false,
    className = "",
}: {
    children: ReactNode;
    mono?: boolean;
    className?: string;
}) => (
    <p
        className={`mt-1 ${
            mono
                ? "nr-mono text-sm text-gray-300"
                : "text-lg font-semibold tracking-wide text-gray-200"
        } ${className}`}
    >
        {children}
    </p>
);

export const OrderDetailPage = () => {
    const { orderId } = useParams();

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
    // PEDIDO
    // =====================================================

    const {
        data: order,
        isLoading: isOrderLoading,
        isError,
    } = useOrder(orderId, customer?.id);

    // =====================================================
    // MONEDA
    // =====================================================

    const formatCurrency = (value: number | string | null | undefined) => {
        return Number(value ?? 0).toLocaleString("es-CL", {
            style: "currency",
            currency: "CLP",
            maximumFractionDigits: 0,
        });
    };

    // =====================================================
    // FECHA
    // =====================================================

    const formatDate = (value: string) => {
        return new Date(value).toLocaleDateString("es-CL", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    const formatDateTime = (value: string) => {
        return new Date(value).toLocaleString("es-CL", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // =====================================================
    // ESTADO DEL PEDIDO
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

    // Mismos colores que en el panel de administración y en Mis pedidos.
    const getStatusClasses = (status: string) => {
        switch (status.toLowerCase()) {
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

            case "pending":
            case "pending_payment":
                return "bg-[#ff9a1f]/10 text-[#ff9a1f] shadow-[inset_0_0_0_1px_rgba(255,154,31,0.5)]";

            default:
                return "bg-white/5 text-gray-400 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]";
        }
    };

    // =====================================================
    // ESTADO DEL PAGO
    // =====================================================

    const getPaymentStatusLabel = (status: string) => {
        switch (status.toLowerCase()) {
            case "authorized":
                return "Pagado";

            case "initialized":
            case "initializing":
                return "Pendiente";

            case "cancelled":
                return "Cancelado";

            case "rejected":
                return "Rechazado";

            case "failed":
                return "Fallido";

            case "expired":
                return "Expirado";

            case "reversed":
                return "Reversado";

            case "nullified":
                return "Anulado";

            case "commit_error":
                return "En verificación";

            case "verification_failed":
                return "Requiere revisión";

            case "create_failed":
                return "No iniciado";

            default:
                return status;
        }
    };

    const getPaymentStatusClasses = (status: string) => {
        switch (status.toLowerCase()) {
            case "authorized":
                return "bg-[#39ff88]/10 text-[#39ff88] shadow-[inset_0_0_0_1px_rgba(57,255,136,0.5)]";

            case "cancelled":
            case "rejected":
            case "failed":
            case "expired":
            case "reversed":
            case "nullified":
                return "bg-[#ff2a6d]/10 text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]";

            default:
                return "bg-white/5 text-gray-400 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]";
        }
    };

    const backLink =
        "nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]";

    // =====================================================
    // CARGANDO
    // =====================================================

    const isLoading = isCustomerLoading || isOrderLoading;

    if (isLoading) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando pedido
                        <span className="nr-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // NO ENCONTRADO
    // =====================================================

    if (isError || !order) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-ox-frame is-pink nr-cut max-w-xl">
                        <div className="nr-inner nr-cut p-8">
                            <p className="nr-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Pedido no encontrado
                            </p>

                            <h1 className="mt-3 text-3xl font-bold uppercase tracking-wider text-[#ff2a6d]">
                                No pudimos encontrar este pedido
                            </h1>

                            <Link
                                to="/mi-cuenta/pedidos"
                                className="nr-mono mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#fcee0a] transition-colors hover:text-white"
                            >
                                <ArrowLeft size={16} />

                                Volver a mis pedidos
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // TOTALES
    // =====================================================

    const subtotal = order.items.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    );

    const shippingAmount = Number(order.shipping_amount ?? 0);

    const payment = order.payment;

    // =====================================================
    // SNAPSHOT DEL DESPACHO
    // =====================================================

    const hasShippingSnapshot = Boolean(order.shipping_address_line1);

    const shippingAddressLine1 = hasShippingSnapshot
        ? order.shipping_address_line1
        : (order.address?.address_line1 ?? null);

    const shippingAddressLine2 = hasShippingSnapshot
        ? order.shipping_address_line2
        : (order.address?.address_line2 ?? null);

    const shippingCity = hasShippingSnapshot
        ? order.shipping_city
        : (order.address?.city ?? null);

    const shippingState = hasShippingSnapshot
        ? order.shipping_state
        : (order.address?.state ?? null);

    const shippingCountry = hasShippingSnapshot
        ? order.shipping_country
        : (order.address?.country ?? null);

    const shippingPostalCode = hasShippingSnapshot
        ? order.shipping_postal_code
        : (order.address?.postal_code ?? null);

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link to="/mi-cuenta/pedidos" className={backLink}>
                    <ArrowLeft size={16} />

                    Volver a mis pedidos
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
                            Detalle del pedido
                        </p>
                    </div>

                    <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <h1 className="text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl">
                                Pedido{" "}
                                <span
                                    className="nr-glitch text-[#fcee0a]"
                                    data-text={`#${order.id
                                        .slice(0, 8)
                                        .toUpperCase()}`}
                                >
                                    #{order.id.slice(0, 8).toUpperCase()}
                                </span>
                            </h1>

                            <div className="mt-4 flex flex-wrap items-center gap-4">
                                <span className="nr-mono flex items-center gap-2 text-sm text-gray-400">
                                    <CalendarDays
                                        size={16}
                                        className="text-[#00f0ff]/70"
                                    />

                                    {formatDate(order.created_at)}
                                </span>

                                <span
                                    className={`nr-cut-sm nr-mono px-3 py-1 text-[10px] uppercase tracking-widest ${getStatusClasses(
                                        order.status
                                    )}`}
                                >
                                    {getStatusLabel(order.status)}
                                </span>

                                {order.paid_at && (
                                    <span className="nr-mono flex items-center gap-2 text-xs uppercase tracking-widest text-[#39ff88]">
                                        <BadgeCheck size={15} />

                                        Pagado {formatDate(order.paid_at)}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="md:text-right">
                            <p className="nr-mono text-[10px] uppercase tracking-[0.25em] text-gray-500">
                                Total
                            </p>

                            <p className="text-5xl font-bold leading-none text-[#fcee0a] sm:text-6xl">
                                {formatCurrency(order.total_amount)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* ================================= */}
                {/* CONTENIDO */}
                {/* ================================= */}

                <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
                    {/* ================================= */}
                    {/* COLUMNA IZQUIERDA */}
                    {/* ================================= */}

                    <div className="space-y-8">
                        {/* ================================= */}
                        {/* PRODUCTOS */}
                        {/* ================================= */}

                        <Panel
                            title="Productos"
                            icon={Package}
                            accent="yellow"
                            code="ITM.01"
                            flush
                        >
                            <div className="divide-y divide-white/5">
                                {order.items.map((item) => {
                                    const product = item.product;

                                    const isSingle = product?.type === "single";

                                    const name = isSingle
                                        ? product?.card?.name
                                        : product?.sealed_product?.name;

                                    const image = isSingle
                                        ? product?.card?.image_url
                                        : product?.sealed_product?.image_url;

                                    const itemTotal =
                                        Number(item.price) * item.quantity;

                                    return (
                                        <div
                                            key={item.id}
                                            className="flex gap-4 p-5 transition-colors hover:bg-[#fcee0a]/[0.03]"
                                        >
                                            <div className="nr-cut-sm flex h-24 w-24 shrink-0 items-center justify-center bg-[#07070d] p-2 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.25)]">
                                                {image ? (
                                                    <img
                                                        src={image}
                                                        alt={name ?? "Producto"}
                                                        className="h-full w-full object-contain"
                                                    />
                                                ) : (
                                                    <Package
                                                        size={24}
                                                        className="text-gray-700"
                                                    />
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p
                                                    className={`nr-mono text-[10px] uppercase tracking-[0.2em] ${
                                                        isSingle
                                                            ? "text-[#00f0ff]"
                                                            : "text-[#ff2a6d]"
                                                    }`}
                                                >
                                                    {isSingle
                                                        ? "Single"
                                                        : "Producto sellado"}
                                                </p>

                                                <h3 className="mt-1 text-xl font-semibold uppercase leading-6 tracking-wide text-gray-100">
                                                    {name ?? "Producto"}
                                                </h3>

                                                {product?.language && (
                                                    <p className="nr-mono mt-2 text-xs uppercase text-gray-500">
                                                        {product.language}
                                                    </p>
                                                )}

                                                <div className="mt-4 flex items-end justify-between gap-4">
                                                    <p className="nr-mono text-xs text-gray-500">
                                                        {item.quantity} ×{" "}
                                                        {formatCurrency(
                                                            item.price
                                                        )}
                                                    </p>

                                                    <p className="text-2xl font-bold leading-none text-[#fcee0a]">
                                                        {formatCurrency(
                                                            itemTotal
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </Panel>

                        {/* ================================= */}
                        {/* ENVÍO */}
                        {/* ================================= */}

                        <Panel
                            title="Información de envío"
                            icon={Truck}
                            accent="cyan"
                            code="SHP.02"
                        >
                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <Label>Empresa</Label>

                                    <Value className="uppercase text-[#00f0ff]">
                                        {order.shipping_provider ??
                                            "Sin información"}
                                    </Value>
                                </div>

                                <div>
                                    <Label>Servicio</Label>

                                    <Value>
                                        {order.shipping_service ??
                                            "Sin información"}
                                    </Value>
                                </div>

                                <div>
                                    <Label>Costo</Label>

                                    <Value className="font-bold text-[#fcee0a]">
                                        {formatCurrency(shippingAmount)}
                                    </Value>
                                </div>

                                <div>
                                    <Label>Entrega estimada</Label>

                                    <Value>
                                        {order.shipping_estimated_days
                                            ? `${order.shipping_estimated_days} ${
                                                  order.shipping_estimated_days ===
                                                  1
                                                      ? "día hábil"
                                                      : "días hábiles"
                                              }`
                                            : "Por definir"}
                                    </Value>
                                </div>
                            </div>

                            {order.shipping_tracking_number && (
                                <div className="mt-6 border-t border-dashed border-[#00f0ff]/25 pt-5">
                                    <Label>Número de seguimiento</Label>

                                    <p className="nr-mono mt-2 break-all text-lg text-[#fcee0a]">
                                        {order.shipping_tracking_number}
                                    </p>
                                </div>
                            )}
                        </Panel>

                        {/* ================================= */}
                        {/* PAGO */}
                        {/* ================================= */}

                        <Panel
                            title="Información de pago"
                            icon={CreditCard}
                            accent="pink"
                            code="PAY.03"
                        >
                            {payment ? (
                                <>
                                    <div className="flex flex-wrap items-start justify-between gap-4">
                                        <div>
                                            <Label>Método</Label>

                                            <Value className="capitalize">
                                                {payment.provider ===
                                                "transbank"
                                                    ? "Webpay Plus"
                                                    : payment.provider}
                                            </Value>
                                        </div>

                                        <span
                                            className={`nr-cut-sm nr-mono px-3 py-1 text-[10px] uppercase tracking-widest ${getPaymentStatusClasses(
                                                payment.status
                                            )}`}
                                        >
                                            {getPaymentStatusLabel(
                                                payment.status
                                            )}
                                        </span>
                                    </div>

                                    <div className="mt-6 grid gap-6 border-t border-dashed border-[#00f0ff]/25 pt-5 sm:grid-cols-2">
                                        <div>
                                            <Label>Monto</Label>

                                            <Value className="text-2xl font-bold text-[#fcee0a]">
                                                {formatCurrency(payment.amount)}
                                            </Value>
                                        </div>

                                        {payment.card_last4 && (
                                            <div>
                                                <Label>Tarjeta</Label>

                                                <Value mono>
                                                    •••• {payment.card_last4}
                                                </Value>
                                            </div>
                                        )}

                                        {payment.authorization_code && (
                                            <div>
                                                <Label>
                                                    Código de autorización
                                                </Label>

                                                <Value mono>
                                                    {payment.authorization_code}
                                                </Value>
                                            </div>
                                        )}

                                        {payment.payment_type_code && (
                                            <div>
                                                <Label>Tipo de pago</Label>

                                                <Value mono>
                                                    {payment.payment_type_code}
                                                </Value>
                                            </div>
                                        )}

                                        {payment.installments_number !== null &&
                                            payment.installments_number !==
                                                undefined &&
                                            payment.installments_number > 0 && (
                                                <div>
                                                    <Label>Cuotas</Label>

                                                    <Value mono>
                                                        {
                                                            payment.installments_number
                                                        }
                                                    </Value>
                                                </div>
                                            )}

                                        {payment.transaction_date && (
                                            <div>
                                                <Label>
                                                    Fecha de transacción
                                                </Label>

                                                <Value mono>
                                                    {formatDateTime(
                                                        payment.transaction_date
                                                    )}
                                                </Value>
                                            </div>
                                        )}
                                    </div>
                                </>
                            ) : (
                                <div className="flex items-start gap-3">
                                    <Clock3
                                        size={18}
                                        className="mt-0.5 shrink-0 text-gray-600"
                                    />

                                    <div>
                                        <p className="text-lg font-semibold uppercase tracking-wide text-gray-300">
                                            Sin pago registrado
                                        </p>

                                        <p className="nr-mono mt-2 text-xs leading-6 text-gray-500">
                                            &gt; Este pedido todavía no tiene un
                                            intento de pago asociado
                                            <span className="nr-blink text-[#fcee0a]">
                                                _
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            )}
                        </Panel>
                    </div>

                    {/* ================================= */}
                    {/* COLUMNA DERECHA */}
                    {/* ================================= */}

                    <aside className="h-fit space-y-5 lg:sticky lg:top-6">
                        {/* ================================= */}
                        {/* DESTINATARIO */}
                        {/* ================================= */}

                        {(order.shipping_recipient_name ||
                            order.shipping_recipient_rut ||
                            order.shipping_recipient_phone) && (
                            <Panel
                                title="Destinatario"
                                icon={UserRound}
                                accent="cyan"
                                code="RCP.04"
                            >
                                <div className="space-y-4">
                                    {order.shipping_recipient_name && (
                                        <div className="flex items-start gap-3">
                                            <UserRound
                                                size={16}
                                                className="mt-1 shrink-0 text-[#00f0ff]/60"
                                            />

                                            <div>
                                                <Label>Nombre</Label>

                                                <Value>
                                                    {
                                                        order.shipping_recipient_name
                                                    }
                                                </Value>
                                            </div>
                                        </div>
                                    )}

                                    {order.shipping_recipient_rut && (
                                        <div className="flex items-start gap-3">
                                            <IdCard
                                                size={16}
                                                className="mt-1 shrink-0 text-[#00f0ff]/60"
                                            />

                                            <div>
                                                <Label>RUT</Label>

                                                <Value mono>
                                                    {formatRut(
                                                        order.shipping_recipient_rut
                                                    )}
                                                </Value>
                                            </div>
                                        </div>
                                    )}

                                    {order.shipping_recipient_phone && (
                                        <div className="flex items-start gap-3">
                                            <Phone
                                                size={16}
                                                className="mt-1 shrink-0 text-[#00f0ff]/60"
                                            />

                                            <div>
                                                <Label>Teléfono</Label>

                                                <Value mono>
                                                    {
                                                        order.shipping_recipient_phone
                                                    }
                                                </Value>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </Panel>
                        )}

                        {/* ================================= */}
                        {/* DIRECCIÓN HISTÓRICA */}
                        {/* ================================= */}

                        <Panel
                            title="Dirección de envío"
                            icon={MapPin}
                            accent="pink"
                            code="ADR.05"
                        >
                            {shippingAddressLine1 ? (
                                <div className="text-sm leading-6 text-gray-400">
                                    <p className="text-xl font-semibold uppercase tracking-wide text-gray-100">
                                        {shippingAddressLine1}
                                    </p>

                                    {shippingAddressLine2 && (
                                        <p className="nr-mono">
                                            {shippingAddressLine2}
                                        </p>
                                    )}

                                    {(shippingCity || shippingState) && (
                                        <p className="nr-mono mt-3 text-[#00f0ff]/80">
                                            {shippingCity ?? ""}

                                            {shippingCity && shippingState
                                                ? ", "
                                                : ""}

                                            {shippingState ?? ""}
                                        </p>
                                    )}

                                    {shippingCountry && (
                                        <p className="nr-mono">
                                            {shippingCountry}
                                        </p>
                                    )}

                                    {shippingPostalCode && (
                                        <p className="nr-mono mt-2 text-xs text-gray-600">
                                            Código postal: {shippingPostalCode}
                                        </p>
                                    )}

                                    {hasShippingSnapshot && (
                                        <p className="nr-mono mt-4 border-t border-dashed border-[#00f0ff]/25 pt-4 text-[10px] uppercase tracking-widest text-gray-600">
                                            // Datos registrados al realizar
                                            la compra
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <p className="nr-mono text-sm text-gray-500">
                                    &gt; Sin información de dirección
                                </p>
                            )}
                        </Panel>

                        {/* ================================= */}
                        {/* RESUMEN */}
                        {/* ================================= */}

                        <Panel
                            title="Resumen"
                            icon={ReceiptText}
                            accent="yellow"
                            code="SUM.06"
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="nr-mono text-xs uppercase tracking-widest text-gray-500">
                                        Subtotal
                                    </span>

                                    <span className="text-lg font-semibold text-gray-200">
                                        {formatCurrency(subtotal)}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="nr-mono text-xs uppercase tracking-widest text-gray-500">
                                        Envío
                                    </span>

                                    <span className="text-lg font-semibold text-gray-200">
                                        {formatCurrency(shippingAmount)}
                                    </span>
                                </div>

                                <div className="border-t border-dashed border-[#fcee0a]/30 pt-4">
                                    <div className="flex items-end justify-between gap-4">
                                        <span className="nr-mono text-xs uppercase tracking-widest text-[#fcee0a]">
                                            Total
                                        </span>

                                        <span className="text-4xl font-bold leading-none text-[#fcee0a]">
                                            {formatCurrency(order.total_amount)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Panel>

                        {/* ================================= */}
                        {/* ESTADO */}
                        {/* ================================= */}

                        {order.status === "pending_payment" &&
                            order.payment_expires_at && (
                                <div className="er-ox-frame is-orange nr-cut">
                                    <div className="nr-inner nr-cut p-5">
                                        <div className="flex items-start gap-3">
                                            <Clock3
                                                size={18}
                                                className="mt-0.5 shrink-0 text-[#ff9a1f]"
                                            />

                                            <div>
                                                <p className="nr-mono text-[11px] uppercase tracking-[0.25em] text-[#ff9a1f]">
                                                    // Pago pendiente
                                                </p>

                                                <p className="nr-mono mt-2 text-xs leading-6 text-gray-500">
                                                    &gt; Esta reserva
                                                    permanecerá activa
                                                    temporalmente mientras se
                                                    verifica el pago
                                                    <span className="nr-blink text-[#ff9a1f]">
                                                        _
                                                    </span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                    </aside>
                </div>
            </div>
        </section>
    );
};
