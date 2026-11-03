import { useEffect, useState, type ReactNode } from "react";

import {
    ArrowLeft,
    BadgeCheck,
    Clock,
    Copy,
    CreditCard,
    Mail,
    MapPin,
    Package,
    Save,
    TriangleAlert,
    Truck,
    UserRound,
    type LucideIcon,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import toast from "react-hot-toast";

import { useAdminOrder } from "../../hooks/admin/orders/useAdminOrder";

import { useUpdateAdminOrderFulfillment } from "../../hooks/admin/orders/useUpdateAdminOrderFulfillment";
import { useSendOrderShippedEmail } from "../../hooks/admin/orders/useSendOrderShippedEmail";
import { formatClp } from "../../utils/format";
import {
    getOrderStatusLabel,
    getOrderStatusTextClass,
    getPaymentStatusLabel,
    getPaymentStatusTextClass,
    isPaymentAlert,
} from "../../constants/orderStatus";
import { CARD_CONDITION_INFO, isCardCondition } from "../../constants/conditions";

// ==========================================
// COMPONENTES DE APOYO
// ==========================================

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
    children,
}: {
    title: string;
    icon: LucideIcon;
    accent?: Accent;
    code?: string;
    children: ReactNode;
}) => (
    <div className={`er-frame er-cut er-accent-${accent}`}>
        <div className="er-inner er-cut">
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
                    <span className="er-mono text-[9px] text-gray-600">
                        {code}
                    </span>
                )}
            </div>

            <div className="p-6">{children}</div>
        </div>
    </div>
);

const Field = ({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) => (
    <div>
        <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
            {label}
        </p>

        <div className="mt-1 text-lg font-semibold tracking-wide text-gray-200">
            {children}
        </div>
    </div>
);

// Secuencia de estados del flujo de preparación
const statusFlow = [
    { key: "confirmed", label: "Confirmado" },
    { key: "processing", label: "Preparando" },
    { key: "shipped", label: "Enviado" },
    { key: "delivered", label: "Entregado" },
];

export const AdminOrderDetailPage = () => {
    const { orderId } = useParams();

    const { data: order, isLoading, isError } = useAdminOrder(orderId);

    const updateOrder = useUpdateAdminOrderFulfillment();

    const shippedEmail = useSendOrderShippedEmail();

    // =====================================================
    // CORREO "TU PEDIDO VA EN CAMINO"
    // =====================================================

    const notifyShipped = async () => {
        if (!orderId) {
            return;
        }

        try {
            const result = await shippedEmail.mutateAsync(orderId);

            if (result.sent) {
                toast.success(`Correo de envío enviado a ${result.to}.`);

                return;
            }

            const reasons = {
                not_configured:
                    "No se envió el correo: faltan los secrets de correo en Supabase.",
                no_email: "No se envió el correo: el cliente no tiene email.",
                not_shipped:
                    "No se envió el correo: el pedido no está marcado como enviado.",
                no_tracking:
                    "No se envió el correo: falta el número de seguimiento.",
            };

            toast.error(reasons[result.reason]);
        } catch (error) {
            console.error(error);

            toast.error(
                "No se pudo enviar el correo de envío. Prueba con \"Reenviar correo al cliente\".",
                { duration: 8000 }
            );
        }
    };

    const [trackingNumber, setTrackingNumber] = useState("");

    // Hora al abrir la página (para saber si venció el plazo de pago)
    const [openedAt] = useState(() => Date.now());

    useEffect(() => {
        if (order?.shipping_tracking_number) {
            setTrackingNumber(order.shipping_tracking_number);
        }
    }, [order?.shipping_tracking_number]);

    // =====================================================
    // FORMATO
    // =====================================================


    const formatDateTime = (value: string) => {
        return new Date(value).toLocaleString("es-CL");
    };

    // =====================================================
    // COPIAR DIRECCIÓN (para la etiqueta de Chilenvíos)
    // =====================================================

    const handleCopyAddress = async () => {
        if (!order) {
            return;
        }

        const text = [
            order.shipping_recipient_name,
            order.shipping_recipient_rut &&
                `RUT ${order.shipping_recipient_rut}`,
            order.shipping_recipient_phone,
            order.shipping_address_line1,
            order.shipping_address_line2,
            [order.shipping_city, order.shipping_state]
                .filter(Boolean)
                .join(", "),
            order.shipping_country,
        ]
            .filter(Boolean)
            .join("\n");

        try {
            await navigator.clipboard.writeText(text);

            toast.success("Dirección copiada.");
        } catch {
            toast.error("No se pudo copiar la dirección.");
        }
    };

    // =====================================================
    // SIGUIENTE ESTADO
    // =====================================================

    const getNextStatus = () => {
        if (!order) {
            return null;
        }

        switch (order.status) {
            case "confirmed":
                return {
                    status: "processing" as const,
                    label: "Marcar en preparación",
                };

            case "processing":
                return {
                    status: "shipped" as const,
                    label: "Marcar como enviado",
                };

            case "shipped":
                return {
                    status: "delivered" as const,
                    label: "Marcar como entregado",
                };

            default:
                return null;
        }
    };

    // =====================================================
    // ACTUALIZAR ESTADO
    // =====================================================

    const handleNextStatus = async () => {
        if (!order || !orderId) {
            return;
        }

        const next = getNextStatus();

        if (!next) {
            return;
        }

        if (next.status === "shipped" && !trackingNumber.trim()) {
            toast.error(
                "Ingresa el número de seguimiento antes de marcar el pedido como enviado."
            );

            return;
        }

        try {
            await updateOrder.mutateAsync({
                orderId,
                status: next.status,
                trackingNumber: trackingNumber.trim() || null,
            });

            toast.success("Pedido actualizado correctamente.");

            if (next.status === "shipped") {
                await notifyShipped();
            }
        } catch (error) {
            console.error(error);

            toast.error("No se pudo actualizar el pedido.");
        }
    };

    // =====================================================
    // GUARDAR TRACKING
    // =====================================================

    const handleSaveTracking = async () => {
        if (!orderId || !order) {
            return;
        }

        if (order.status !== "shipped") {
            return;
        }

        if (!trackingNumber.trim()) {
            toast.error("Ingresa un número de seguimiento.");

            return;
        }

        try {
            await updateOrder.mutateAsync({
                orderId,
                status: "shipped",
                trackingNumber: trackingNumber.trim(),
            });

            toast.success("Número de seguimiento actualizado.");
        } catch (error) {
            console.error(error);

            toast.error("No se pudo actualizar el seguimiento.");
        }
    };

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando pedido
                    <span className="er-blink">_</span>
                </p>
            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (isError || !order) {
        return (
            <section className="er-root">

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar el pedido.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    const nextStatus = getNextStatus();

    const subtotal = order.items.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    );

    const paymentAlert = isPaymentAlert(order.payment?.status);

    // Plazo de pago: solo interesa mientras no esté pagado
    const showPaymentDeadline =
        !order.paid_at &&
        Boolean(order.payment_expires_at) &&
        (order.status === "pending" || order.status === "pending_payment");

    const paymentExpired =
        showPaymentDeadline &&
        new Date(order.payment_expires_at!).getTime() < openedAt;

    // Posición en el flujo (-1 si el estado no pertenece a la secuencia)
    const currentStep = statusFlow.findIndex(
        (step) => step.key === order.status
    );

    return (
        <section className="er-root">

            {/* ================================= */}
            {/* VOLVER */}
            {/* ================================= */}

            <Link
                to="/admin/pedidos"
                className="er-mono mb-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-500 transition-colors hover:text-[#fcee0a]"
            >
                <ArrowLeft size={15} />

                Volver a pedidos
            </Link>

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div className="mb-8">
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="er-hazard h-3 w-16" />

                            <p className="er-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                NetRunner // Pedido
                            </p>
                        </div>

                        <h1
                            className="er-glitch mt-3 text-5xl font-bold uppercase tracking-wider text-white sm:text-6xl"
                            data-text={`#${order.id.slice(0, 8).toUpperCase()}`}
                        >
                            #{order.id.slice(0, 8).toUpperCase()}
                        </h1>

                        <p className="er-mono mt-3 text-sm text-gray-400">
                            &gt; {formatDateTime(order.created_at)}
                            <span className="er-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    <div className="text-left md:text-right">
                        <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                            Estado
                        </p>

                        <p
                            className={`mt-1 text-3xl font-bold uppercase tracking-wider ${getOrderStatusTextClass(
                                order.status
                            )}`}
                        >
                            {getOrderStatusLabel(order.status)}
                        </p>
                    </div>
                </div>

                {/* PROGRESO DEL PEDIDO */}

                <div className="mt-7 grid grid-cols-4 gap-2">
                    {statusFlow.map((step, index) => {
                        const reached = currentStep >= index;

                        const active = currentStep === index;

                        return (
                            <div key={step.key}>
                                <div
                                    className={`h-1.5 ${
                                        reached
                                            ? "bg-[#fcee0a]"
                                            : "bg-white/10"
                                    } ${
                                        active
                                            ? "shadow-[0_0_12px_rgba(252,238,10,0.7)]"
                                            : ""
                                    }`}
                                />

                                <p
                                    className={`er-mono mt-2 text-[10px] uppercase tracking-widest ${
                                        reached
                                            ? "text-[#fcee0a]"
                                            : "text-gray-600"
                                    }`}
                                >
                                    {step.label}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ================================= */}
            {/* AVISO DE PAGO A REVISAR */}
            {/* ================================= */}

            {paymentAlert && order.payment && (
                <div className="er-frame er-accent-pink er-cut mb-8">
                    <div className="er-inner er-cut flex items-start gap-4 bg-[#ff2a6d]/[0.06] p-5">
                        <TriangleAlert
                            size={22}
                            className="mt-0.5 shrink-0 text-[#ff2a6d]"
                        />

                        <div>
                            <p className="text-lg font-bold uppercase tracking-wider text-[#ff2a6d]">
                                Pago a revisar:{" "}
                                {getPaymentStatusLabel(order.payment.status)}
                            </p>

                            <p className="er-mono mt-1 text-xs leading-5 text-gray-400">
                                &gt; Flow informó un resultado que no cuadra
                                con el pedido. Revisa el pago en el panel de
                                Flow antes de preparar o despachar.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid gap-8 xl:grid-cols-[1fr_360px]">
                {/* ================================= */}
                {/* IZQUIERDA */}
                {/* ================================= */}

                <div className="space-y-7">
                    {/* CLIENTE */}

                    <Panel
                        title="Cliente"
                        icon={UserRound}
                        accent="cyan"
                        code="USR.01"
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field label="Nombre">
                                {order.customer_id ? (
                                    <Link
                                        to={`/admin/clientes/${order.customer_id}`}
                                        className="transition-colors hover:text-[#00f0ff]"
                                    >
                                        {order.customer?.full_name ??
                                            "Sin nombre"}
                                        <span className="er-mono ml-2 text-[10px] uppercase tracking-widest text-[#00f0ff]/70">
                                            Ver ficha →
                                        </span>
                                    </Link>
                                ) : (
                                    order.customer?.full_name ?? "Sin nombre"
                                )}
                            </Field>

                            <Field label="Email">
                                <span className="er-mono text-base">
                                    {order.customer?.email ?? "Sin email"}
                                </span>
                            </Field>

                            <Field label="RUT">
                                <span className="er-mono text-base">
                                    {order.customer?.rut ?? "Sin RUT"}
                                </span>
                            </Field>

                            <Field label="Teléfono">
                                <span className="er-mono text-base">
                                    {order.customer?.phone ?? "Sin teléfono"}
                                </span>
                            </Field>
                        </div>
                    </Panel>

                    {/* DESTINATARIO / DIRECCIÓN */}

                    <Panel
                        title="Despacho"
                        icon={MapPin}
                        accent="pink"
                        code="DSP.02"
                    >
                        <div className="grid gap-6 lg:grid-cols-2">
                            <div>
                                <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                    Destinatario
                                </p>

                                <p className="mt-2 text-lg font-semibold tracking-wide text-gray-200">
                                    {order.shipping_recipient_name ??
                                        "Sin información"}
                                </p>

                                <p className="er-mono mt-1 text-xs text-gray-500">
                                    {order.shipping_recipient_rut}
                                </p>

                                <p className="er-mono mt-1 text-xs text-gray-500">
                                    {order.shipping_recipient_phone}
                                </p>
                            </div>

                            <div>
                                <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                    Dirección
                                </p>

                                <p className="mt-2 text-lg font-semibold tracking-wide text-gray-200">
                                    {order.shipping_address_line1 ??
                                        "Sin información"}
                                </p>

                                {order.shipping_address_line2 && (
                                    <p className="text-base text-gray-400">
                                        {order.shipping_address_line2}
                                    </p>
                                )}

                                <p className="er-mono mt-2 text-xs text-gray-500">
                                    {order.shipping_city},{" "}
                                    {order.shipping_state}
                                </p>

                                <p className="er-mono text-xs text-gray-600">
                                    {order.shipping_country}
                                </p>
                            </div>
                        </div>

                        {order.shipping_address_line1 && (
                            <button
                                type="button"
                                onClick={handleCopyAddress}
                                className="er-cut-sm er-mono mt-6 inline-flex items-center gap-2 px-4 py-2.5 text-[11px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)] transition-colors hover:bg-[#00f0ff]/10"
                            >
                                <Copy size={14} />
                                Copiar dirección
                            </button>
                        )}
                    </Panel>

                    {/* PRODUCTOS */}

                    <Panel
                        title="Productos"
                        icon={Package}
                        accent="yellow"
                        code="ITM.03"
                    >
                        <div className="-m-6 divide-y divide-white/5">
                            {order.items.map((item) => {
                                const product = item.product;

                                const single = product?.type === "single";

                                const name = single
                                    ? product?.card?.name
                                    : product?.sealed_product?.name;

                                const image = single
                                    ? product?.card?.image_url
                                    : product?.sealed_product?.image_url;

                                return (
                                    <div
                                        key={item.id}
                                        className="flex gap-4 p-5 transition-colors hover:bg-[#fcee0a]/[0.03]"
                                    >
                                        <div className="er-cut-sm flex h-20 w-20 shrink-0 items-center justify-center bg-[#07070d] p-2 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                                            {image ? (
                                                <img
                                                    src={image}
                                                    alt={name ?? "Producto"}
                                                    className="h-full w-full object-contain"
                                                />
                                            ) : (
                                                <Package
                                                    size={22}
                                                    className="text-gray-700"
                                                />
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            {product?.id ? (
                                                <Link
                                                    to={`/admin/productos/${product.id}/editar`}
                                                    className="text-lg font-semibold uppercase tracking-wide text-gray-200 transition-colors hover:text-[#fcee0a]"
                                                >
                                                    {name ?? "Producto"}
                                                </Link>
                                            ) : (
                                                <p className="text-lg font-semibold uppercase tracking-wide text-gray-200">
                                                    {name ?? "Producto"}
                                                </p>
                                            )}

                                            {single &&
                                                (product?.condition ||
                                                    product?.language) && (
                                                    <div className="mt-2 flex flex-wrap gap-2">
                                                        {product?.condition && (
                                                            <span className="er-cut-sm er-mono bg-[#00f0ff]/10 px-2 py-0.5 text-[11px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)]">
                                                                {product.condition}
                                                                {isCardCondition(
                                                                    product.condition
                                                                ) &&
                                                                    ` · ${CARD_CONDITION_INFO[product.condition].name}`}
                                                            </span>
                                                        )}

                                                        {product?.language && (
                                                            <span className="er-cut-sm er-mono px-2 py-0.5 text-[11px] uppercase tracking-widest text-gray-300 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]">
                                                                {product.language}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}

                                            <p className="er-mono mt-1 text-[10px] text-gray-600">
                                                {product?.sku}
                                            </p>

                                            <div className="mt-3 flex items-end justify-between gap-4">
                                                <p className="er-mono text-xs text-gray-500">
                                                    {item.quantity} ×{" "}
                                                    {formatClp(item.price)}
                                                </p>

                                                <p className="text-xl font-bold text-[#fcee0a]">
                                                    {formatClp(
                                                        Number(item.price) *
                                                            item.quantity
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </Panel>

                    {/* PAGO */}

                    <Panel
                        title="Pago"
                        icon={CreditCard}
                        accent="cyan"
                        code="PAY.04"
                    >
                        {order.payment ? (
                            <div className="grid gap-5 sm:grid-cols-2">
                                <Field label="Estado">
                                    <span
                                        className={`uppercase ${getPaymentStatusTextClass(
                                            order.payment.status
                                        )}`}
                                    >
                                        {getPaymentStatusLabel(
                                            order.payment.status
                                        )}
                                    </span>
                                </Field>

                                <Field label="Monto">
                                    <span className="text-2xl font-bold text-[#fcee0a]">
                                        {formatClp(order.payment.amount)}
                                    </span>
                                </Field>

                                {order.payment.card_last4 && (
                                    <Field label="Tarjeta">
                                        <span className="er-mono text-base">
                                            •••• {order.payment.card_last4}
                                        </span>
                                    </Field>
                                )}

                                {order.payment.authorization_code && (
                                    <Field label="Autorización">
                                        <span className="er-mono text-base">
                                            {order.payment.authorization_code}
                                        </span>
                                    </Field>
                                )}
                            </div>
                        ) : (
                            <p className="er-mono text-sm text-gray-500">
                                &gt; Sin información de pago
                                <span className="er-blink">_</span>
                            </p>
                        )}
                    </Panel>
                </div>

                {/* ================================= */}
                {/* DERECHA */}
                {/* ================================= */}

                <aside className="space-y-5">
                    {/* GESTIÓN */}

                    <Panel
                        title="Gestionar pedido"
                        icon={BadgeCheck}
                        accent="yellow"
                        code="CMD.05"
                    >
                        <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                            Estado actual
                        </p>

                        <p
                            className={`mt-1 text-2xl font-bold uppercase tracking-wider ${getOrderStatusTextClass(
                                order.status
                            )}`}
                        >
                            {getOrderStatusLabel(order.status)}
                        </p>

                        {(order.status === "processing" ||
                            order.status === "shipped") && (
                            <div className="mt-6">
                                <label className="er-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70">
                                    Número de seguimiento
                                </label>

                                <input
                                    type="text"
                                    value={trackingNumber}
                                    onChange={(event) =>
                                        setTrackingNumber(event.target.value)
                                    }
                                    placeholder="Ej: 123456789"
                                    className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm"
                                />

                                {order.status === "shipped" && (
                                    <button
                                        type="button"
                                        onClick={handleSaveTracking}
                                        disabled={updateOrder.isPending}
                                        className="er-cut-sm er-mono mt-3 flex w-full items-center justify-center gap-2 px-4 py-3 text-[11px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)] transition-colors hover:bg-[#00f0ff]/10 disabled:opacity-50"
                                    >
                                        <Save size={14} />

                                        Guardar seguimiento
                                    </button>
                                )}

                                {order.status === "shipped" && (
                                    <button
                                        type="button"
                                        onClick={notifyShipped}
                                        disabled={
                                            shippedEmail.isPending ||
                                            !order.shipping_tracking_number
                                        }
                                        className="er-cut-sm er-mono mt-3 flex w-full items-center justify-center gap-2 px-4 py-3 text-[11px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.4)] transition-colors hover:bg-[#fcee0a]/10 disabled:opacity-50"
                                    >
                                        <Mail size={14} />

                                        {shippedEmail.isPending
                                            ? "Enviando..."
                                            : "Reenviar correo al cliente"}
                                    </button>
                                )}
                            </div>
                        )}

                        {nextStatus ? (
                            <button
                                type="button"
                                onClick={handleNextStatus}
                                disabled={
                                    updateOrder.isPending ||
                                    shippedEmail.isPending
                                }
                                className="er-btn-primary er-cut-sm mt-6 flex w-full items-center justify-center gap-2 px-5 py-4 text-base font-bold uppercase tracking-widest"
                            >
                                <Truck size={16} />

                                {updateOrder.isPending
                                    ? "Actualizando..."
                                    : shippedEmail.isPending
                                      ? "Enviando correo..."
                                      : nextStatus.label}
                            </button>
                        ) : null}

                        {nextStatus?.status === "shipped" && (
                            <p className="er-mono mt-2 text-[11px] leading-4 text-gray-500">
                                &gt; El cliente recibirá un correo con el número
                                de seguimiento.
                            </p>
                        )}

                        {!nextStatus && (
                            <div className="er-cut-sm mt-6 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
                                <p className="er-mono text-xs leading-5 text-gray-500">
                                    &gt; Este pedido no tiene una transición
                                    administrativa disponible.
                                </p>
                            </div>
                        )}
                    </Panel>

                    {/* FECHAS */}

                    <Panel
                        title="Fechas"
                        icon={Clock}
                        accent="cyan"
                        code="LOG.06"
                    >
                        <div className="space-y-4">
                            <Field label="Creado">
                                <span className="er-mono text-base">
                                    {formatDateTime(order.created_at)}
                                </span>
                            </Field>

                            <Field label="Pagado">
                                <span
                                    className={`er-mono text-base ${
                                        order.paid_at
                                            ? "text-[#39ff88]"
                                            : "text-gray-500"
                                    }`}
                                >
                                    {order.paid_at
                                        ? formatDateTime(order.paid_at)
                                        : "Sin pago"}
                                </span>
                            </Field>

                            {showPaymentDeadline && (
                                <Field
                                    label={
                                        paymentExpired
                                            ? "Plazo de pago (vencido)"
                                            : "Plazo de pago"
                                    }
                                >
                                    <span
                                        className={`er-mono text-base ${
                                            paymentExpired
                                                ? "text-[#ff2a6d]"
                                                : "text-[#ff9a1f]"
                                        }`}
                                    >
                                        {formatDateTime(
                                            order.payment_expires_at!
                                        )}
                                    </span>
                                </Field>
                            )}
                        </div>
                    </Panel>

                    {/* ENVÍO */}

                    <Panel
                        title="Envío"
                        icon={Truck}
                        accent="pink"
                        code="SHP.07"
                    >
                        <div className="space-y-4">
                            <Field label="Courier">
                                <span className="text-[#00f0ff]">
                                    {order.shipping_provider ??
                                        "Sin información"}
                                </span>
                            </Field>

                            <Field label="Servicio">
                                {order.shipping_service ?? "Sin información"}
                            </Field>

                            <Field label="Costo">
                                <span className="font-bold text-[#fcee0a]">
                                    {formatClp(order.shipping_amount)}
                                </span>
                            </Field>
                        </div>
                    </Panel>

                    {/* TOTALES */}

                    <div className="er-frame er-accent-yellow er-cut">
                        <div className="er-inner er-cut p-6">
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <span className="er-mono text-xs uppercase tracking-widest text-gray-500">
                                        Subtotal
                                    </span>

                                    <span className="text-lg font-semibold text-gray-200">
                                        {formatClp(subtotal)}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="er-mono text-xs uppercase tracking-widest text-gray-500">
                                        Envío
                                    </span>

                                    <span className="text-lg font-semibold text-gray-200">
                                        {formatClp(order.shipping_amount)}
                                    </span>
                                </div>

                                <div className="border-t border-dashed border-[#fcee0a]/30 pt-4">
                                    <div className="flex items-end justify-between gap-4">
                                        <span className="er-mono text-xs uppercase tracking-widest text-[#fcee0a]">
                                            Total
                                        </span>

                                        <span className="text-4xl font-bold text-[#fcee0a]">
                                            {formatClp(order.total_amount)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            {/* ================================= */}
            {/* FRANJA INFERIOR */}
            {/* ================================= */}

            <div className="mt-8 flex items-center gap-3">
                <div className="er-hazard h-2 w-24" />

                <div className="h-px flex-1 bg-gradient-to-r from-[#fcee0a]/40 to-transparent" />

                <p className="er-mono text-[9px] uppercase tracking-[0.3em] text-gray-600">
                    NetRunner · Night City Ops
                </p>
            </div>
        </section>
    );
};
