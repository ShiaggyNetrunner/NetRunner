// =====================================================
// ESTADOS DE PEDIDO
// Texto y colores compartidos por las páginas de pedidos
// del cliente y del admin.
// =====================================================

const STATUS_LABELS: Record<string, string> = {
    pending: "Pendiente",
    pending_payment: "Pendiente de pago",
    confirmed: "Confirmado",
    processing: "En preparación",
    shipped: "Enviado",
    delivered: "Entregado",
    cancelled: "Cancelado",
};

// Fondo + texto + borde del recuadro (badge)
const STATUS_BADGE_CLASSES: Record<string, string> = {
    pending:
        "bg-[#ff9a1f]/10 text-[#ff9a1f] shadow-[inset_0_0_0_1px_rgba(255,154,31,0.5)]",
    pending_payment:
        "bg-[#ff9a1f]/10 text-[#ff9a1f] shadow-[inset_0_0_0_1px_rgba(255,154,31,0.5)]",
    confirmed:
        "bg-[#00f0ff]/10 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)]",
    processing:
        "bg-[#fcee0a]/10 text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]",
    shipped:
        "bg-[#4d7cff]/10 text-[#7fa0ff] shadow-[inset_0_0_0_1px_rgba(77,124,255,0.5)]",
    delivered:
        "bg-[#39ff88]/10 text-[#39ff88] shadow-[inset_0_0_0_1px_rgba(57,255,136,0.5)]",
    cancelled:
        "bg-[#ff2a6d]/10 text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]",
};

// Solo el color del texto
const STATUS_TEXT_CLASSES: Record<string, string> = {
    pending: "text-[#ff9a1f]",
    pending_payment: "text-[#ff9a1f]",
    confirmed: "text-[#00f0ff]",
    processing: "text-[#fcee0a]",
    shipped: "text-[#7fa0ff]",
    delivered: "text-[#39ff88]",
    cancelled: "text-[#ff2a6d]",
};

export const getOrderStatusLabel = (status: string) =>
    STATUS_LABELS[status] ?? status;

export const getOrderStatusBadgeClass = (status: string) =>
    STATUS_BADGE_CLASSES[status] ??
    "bg-white/5 text-gray-400 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]";

export const getOrderStatusTextClass = (status: string) =>
    STATUS_TEXT_CLASSES[status] ?? "text-gray-400";

// =====================================================
// ESTADOS DEL PAGO (tabla payments, los escribe Flow)
// =====================================================

const PAYMENT_STATUS_LABELS: Record<string, string> = {
    initializing: "Iniciando",
    initialized: "Esperando pago",
    create_failed: "No se pudo crear",
    authorized: "Pagado",
    rejected: "Rechazado",
    cancelled: "Anulado",
    expired: "Vencido",
    needs_review: "Revisar a mano",
    verification_failed: "Verificación fallida",
};

// Pagos que hay que revisar antes de despachar
const PAYMENT_ALERT_STATUSES = ["needs_review", "verification_failed"];

export const getPaymentStatusLabel = (status: string) =>
    PAYMENT_STATUS_LABELS[status] ?? status;

export const isPaymentAlert = (status: string | null | undefined) =>
    PAYMENT_ALERT_STATUSES.includes(status ?? "");

export const getPaymentStatusTextClass = (status: string) => {
    if (status === "authorized") return "text-[#39ff88]";
    if (isPaymentAlert(status)) return "text-[#ff2a6d]";
    if (status === "initializing" || status === "initialized")
        return "text-[#ff9a1f]";
    return "text-gray-400";
};
