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
} from "lucide-react";

import {
    Link,
    useParams,
} from "react-router-dom";

import { useAuthStore } from "../store/auth.store";

import { useCustomer } from "../hooks/customers/useCustomer";
import { useOrder } from "../hooks/orders/useOrder";

// =====================================================
// FORMATEAR RUT
// =====================================================

const formatRut = (
    rut?: string | null
) => {
    if (!rut) {
        return "";
    }

    const cleanRut = rut
        .replace(/\./g, "")
        .replace(/-/g, "")
        .replace(/\s/g, "")
        .toUpperCase();

    if (
        cleanRut.length < 2
    ) {
        return cleanRut;
    }

    const body =
        cleanRut.slice(0, -1);

    const verifier =
        cleanRut.slice(-1);

    const formattedBody =
        body.replace(
            /\B(?=(\d{3})+(?!\d))/g,
            "."
        );

    return `${formattedBody}-${verifier}`;
};

export const OrderDetailPage = () => {
    const {
        orderId,
    } = useParams();

    // =====================================================
    // AUTH
    // =====================================================

    const user =
        useAuthStore(
            (state) =>
                state.user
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
    // PEDIDO
    // =====================================================

    const {
        data: order,
        isLoading:
            isOrderLoading,
        isError,
    } = useOrder(
        orderId,
        customer?.id
    );

    // =====================================================
    // MONEDA
    // =====================================================

    const formatCurrency = (
        value:
            | number
            | string
            | null
            | undefined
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

                maximumFractionDigits:
                    0,
            }
        );
    };

    // =====================================================
    // FECHA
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

    const formatDateTime = (
        value: string
    ) => {
        return new Date(
            value
        ).toLocaleString(
            "es-CL",
            {
                day: "2-digit",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            }
        );
    };

    // =====================================================
    // ESTADO DEL PEDIDO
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
            case "confirmed":
            case "processing":
            case "shipped":
            case "delivered":
                return "border-yellow-400/30 bg-yellow-400/5 text-yellow-400";

            case "cancelled":
                return "border-red-400/30 bg-red-400/5 text-red-400";

            case "pending":
            case "pending_payment":
                return "border-orange-400/30 bg-orange-400/5 text-orange-300";

            default:
                return "border-white/10 bg-white/[0.02] text-gray-400";
        }
    };

    // =====================================================
    // ESTADO DEL PAGO
    // =====================================================

    const getPaymentStatusLabel = (
        status: string
    ) => {
        switch (
            status.toLowerCase()
        ) {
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

    const getPaymentStatusClasses = (
        status: string
    ) => {
        switch (
            status.toLowerCase()
        ) {
            case "authorized":
                return "border-yellow-400/30 bg-yellow-400/5 text-yellow-400";

            case "cancelled":
            case "rejected":
            case "failed":
            case "expired":
            case "reversed":
            case "nullified":
                return "border-red-400/30 bg-red-400/5 text-red-400";

            default:
                return "border-white/10 bg-white/[0.02] text-gray-400";
        }
    };

    // =====================================================
    // CARGANDO
    // =====================================================

    const isLoading =
        isCustomerLoading ||
        isOrderLoading;

    if (isLoading) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <p className="text-sm text-gray-400">
                        Cargando pedido...
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // NO ENCONTRADO
    // =====================================================

    if (
        isError ||
        !order
    ) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <div className="border border-red-400/20 bg-[#101416] p-8">

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                            Pedido no encontrado
                        </p>

                        <h1 className="mt-3 text-2xl font-black uppercase">
                            No pudimos encontrar este pedido
                        </h1>

                        <Link
                            to="/mi-cuenta/pedidos"
                            className="mt-6 inline-flex text-sm font-bold text-yellow-400"
                        >
                            Volver a mis pedidos
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // TOTALES
    // =====================================================

    const subtotal =
        order.items.reduce(
            (
                total,
                item
            ) =>
                total +
                Number(
                    item.price
                ) *
                    item.quantity,
            0
        );

    const shippingAmount =
        Number(
            order.shipping_amount ??
                0
        );

    const payment =
        order.payment;

    // =====================================================
    // SNAPSHOT DEL DESPACHO
    // =====================================================

    const hasShippingSnapshot =
        Boolean(
            order.shipping_address_line1
        );

    const shippingAddressLine1 =
        hasShippingSnapshot
            ? order.shipping_address_line1
            : order.address
                  ?.address_line1 ??
              null;

    const shippingAddressLine2 =
        hasShippingSnapshot
            ? order.shipping_address_line2
            : order.address
                  ?.address_line2 ??
              null;

    const shippingCity =
        hasShippingSnapshot
            ? order.shipping_city
            : order.address?.city ??
              null;

    const shippingState =
        hasShippingSnapshot
            ? order.shipping_state
            : order.address?.state ??
              null;

    const shippingCountry =
        hasShippingSnapshot
            ? order.shipping_country
            : order.address
                  ?.country ??
              null;

    const shippingPostalCode =
        hasShippingSnapshot
            ? order.shipping_postal_code
            : order.address
                  ?.postal_code ??
              null;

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
                    to="/mi-cuenta/pedidos"
                    className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft
                        size={16}
                    />

                    Volver a mis pedidos
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-white/10 pb-8">

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        Detalle del pedido
                    </p>

                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

                        <div>

                            <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                                Pedido{" "}

                                <span className="text-yellow-400">
                                    #
                                    {order.id
                                        .slice(
                                            0,
                                            8
                                        )
                                        .toUpperCase()}
                                </span>
                            </h1>

                            <div className="mt-4 flex flex-wrap items-center gap-4">

                                <span className="flex items-center gap-2 text-sm text-gray-400">

                                    <CalendarDays
                                        size={16}
                                    />

                                    {formatDate(
                                        order.created_at
                                    )}
                                </span>

                                <span
                                    className={`border px-3 py-1 text-[10px] font-black uppercase tracking-wider ${getStatusClasses(
                                        order.status
                                    )}`}
                                >
                                    {getStatusLabel(
                                        order.status
                                    )}
                                </span>

                                {order.paid_at && (
                                    <span className="flex items-center gap-2 text-xs text-gray-500">

                                        <BadgeCheck
                                            size={15}
                                            className="text-yellow-400"
                                        />

                                        Pagado{" "}
                                        {formatDate(
                                            order.paid_at
                                        )}
                                    </span>
                                )}
                            </div>
                        </div>

                        <p className="text-3xl font-black text-yellow-400">
                            {formatCurrency(
                                order.total_amount
                            )}
                        </p>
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

                        <div>

                            <div className="mb-4 flex items-center gap-2">

                                <Package
                                    size={18}
                                    className="text-yellow-400"
                                />

                                <h2 className="text-lg font-black uppercase">
                                    Productos
                                </h2>
                            </div>

                            <div className="divide-y divide-white/10 border border-white/10 bg-[#101416]">

                                {order.items.map(
                                    (
                                        item
                                    ) => {
                                        const product =
                                            item.product;

                                        const isSingle =
                                            product?.type ===
                                            "single";

                                        const name =
                                            isSingle
                                                ? product
                                                      ?.card
                                                      ?.name
                                                : product
                                                      ?.sealed_product
                                                      ?.name;

                                        const image =
                                            isSingle
                                                ? product
                                                      ?.card
                                                      ?.image_url
                                                : product
                                                      ?.sealed_product
                                                      ?.image_url;

                                        const itemTotal =
                                            Number(
                                                item.price
                                            ) *
                                            item.quantity;

                                        return (
                                            <div
                                                key={
                                                    item.id
                                                }
                                                className="flex gap-4 p-5"
                                            >

                                                <div className="flex h-24 w-24 shrink-0 items-center justify-center bg-[#080B0D] p-2">

                                                    {image ? (
                                                        <img
                                                            src={
                                                                image
                                                            }
                                                            alt={
                                                                name ??
                                                                "Producto"
                                                            }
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

                                                    <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-yellow-400">
                                                        {isSingle
                                                            ? "Single"
                                                            : "Producto sellado"}
                                                    </p>

                                                    <h3 className="mt-1 text-sm font-bold text-gray-200">
                                                        {name ??
                                                            "Producto"}
                                                    </h3>

                                                    {product?.language && (
                                                        <p className="mt-2 text-xs uppercase text-gray-600">
                                                            {
                                                                product.language
                                                            }
                                                        </p>
                                                    )}

                                                    <div className="mt-4 flex items-end justify-between gap-4">

                                                        <p className="text-xs text-gray-500">
                                                            {
                                                                item.quantity
                                                            }{" "}
                                                            ×{" "}
                                                            {formatCurrency(
                                                                item.price
                                                            )}
                                                        </p>

                                                        <p className="text-sm font-black text-yellow-400">
                                                            {formatCurrency(
                                                                itemTotal
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    }
                                )}
                            </div>
                        </div>

                        {/* ================================= */}
                        {/* ENVÍO */}
                        {/* ================================= */}

                        <div>

                            <div className="mb-4 flex items-center gap-2">

                                <Truck
                                    size={18}
                                    className="text-yellow-400"
                                />

                                <h2 className="text-lg font-black uppercase">
                                    Información de envío
                                </h2>
                            </div>

                            <div className="border border-white/10 bg-[#101416] p-6">

                                <div className="grid gap-6 sm:grid-cols-2">

                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                            Empresa
                                        </p>

                                        <p className="mt-2 text-sm font-bold text-gray-300">
                                            {order.shipping_provider ??
                                                "Sin información"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                            Servicio
                                        </p>

                                        <p className="mt-2 text-sm font-bold text-gray-300">
                                            {order.shipping_service ??
                                                "Sin información"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                            Costo
                                        </p>

                                        <p className="mt-2 text-sm font-bold text-yellow-400">
                                            {formatCurrency(
                                                shippingAmount
                                            )}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                            Entrega estimada
                                        </p>

                                        <p className="mt-2 text-sm font-bold text-gray-300">
                                            {order.shipping_estimated_days
                                                ? `${order.shipping_estimated_days} ${
                                                      order.shipping_estimated_days ===
                                                      1
                                                          ? "día hábil"
                                                          : "días hábiles"
                                                  }`
                                                : "Por definir"}
                                        </p>
                                    </div>
                                </div>

                                {order.shipping_tracking_number && (
                                    <div className="mt-6 border-t border-white/10 pt-5">

                                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                            Número de seguimiento
                                        </p>

                                        <p className="mt-2 break-all text-sm font-bold text-yellow-400">
                                            {
                                                order.shipping_tracking_number
                                            }
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* ================================= */}
                        {/* PAGO */}
                        {/* ================================= */}

                        <div>

                            <div className="mb-4 flex items-center gap-2">

                                <CreditCard
                                    size={18}
                                    className="text-yellow-400"
                                />

                                <h2 className="text-lg font-black uppercase">
                                    Información de pago
                                </h2>
                            </div>

                            <div className="border border-white/10 bg-[#101416] p-6">

                                {payment ? (
                                    <>
                                        <div className="flex flex-wrap items-start justify-between gap-4">

                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                    Método
                                                </p>

                                                <p className="mt-2 text-sm font-bold capitalize text-gray-300">
                                                    {payment.provider ===
                                                    "transbank"
                                                        ? "Webpay Plus"
                                                        : payment.provider}
                                                </p>
                                            </div>

                                            <span
                                                className={`border px-3 py-1 text-[10px] font-black uppercase tracking-wider ${getPaymentStatusClasses(
                                                    payment.status
                                                )}`}
                                            >
                                                {getPaymentStatusLabel(
                                                    payment.status
                                                )}
                                            </span>
                                        </div>

                                        <div className="mt-6 grid gap-6 border-t border-white/10 pt-5 sm:grid-cols-2">

                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                    Monto
                                                </p>

                                                <p className="mt-2 text-sm font-bold text-yellow-400">
                                                    {formatCurrency(
                                                        payment.amount
                                                    )}
                                                </p>
                                            </div>

                                            {payment.card_last4 && (
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                        Tarjeta
                                                    </p>

                                                    <p className="mt-2 text-sm font-bold text-gray-300">
                                                        ••••{" "}
                                                        {
                                                            payment.card_last4
                                                        }
                                                    </p>
                                                </div>
                                            )}

                                            {payment.authorization_code && (
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                        Código de autorización
                                                    </p>

                                                    <p className="mt-2 text-sm font-bold text-gray-300">
                                                        {
                                                            payment.authorization_code
                                                        }
                                                    </p>
                                                </div>
                                            )}

                                            {payment.payment_type_code && (
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                        Tipo de pago
                                                    </p>

                                                    <p className="mt-2 text-sm font-bold text-gray-300">
                                                        {
                                                            payment.payment_type_code
                                                        }
                                                    </p>
                                                </div>
                                            )}

                                            {payment.installments_number !==
                                                null &&
                                                payment.installments_number !==
                                                    undefined &&
                                                payment.installments_number >
                                                    0 && (
                                                    <div>
                                                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                            Cuotas
                                                        </p>

                                                        <p className="mt-2 text-sm font-bold text-gray-300">
                                                            {
                                                                payment.installments_number
                                                            }
                                                        </p>
                                                    </div>
                                                )}

                                            {payment.transaction_date && (
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                        Fecha de transacción
                                                    </p>

                                                    <p className="mt-2 text-sm font-bold leading-6 text-gray-300">
                                                        {formatDateTime(
                                                            payment.transaction_date
                                                        )}
                                                    </p>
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
                                            <p className="text-sm font-bold text-gray-300">
                                                Sin pago registrado
                                            </p>

                                            <p className="mt-2 text-xs leading-6 text-gray-600">
                                                Este pedido todavía
                                                no tiene un intento
                                                de pago asociado.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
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
                            <div className="border border-white/10 bg-[#101416] p-6">

                                <div className="mb-5 flex items-center gap-2">

                                    <UserRound
                                        size={18}
                                        className="text-yellow-400"
                                    />

                                    <h2 className="text-sm font-black uppercase">
                                        Destinatario
                                    </h2>
                                </div>

                                <div className="space-y-4">

                                    {order.shipping_recipient_name && (
                                        <div className="flex items-start gap-3">

                                            <UserRound
                                                size={16}
                                                className="mt-0.5 shrink-0 text-gray-600"
                                            />

                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                    Nombre
                                                </p>

                                                <p className="mt-1 text-sm font-bold text-gray-300">
                                                    {
                                                        order.shipping_recipient_name
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {order.shipping_recipient_rut && (
                                        <div className="flex items-start gap-3">

                                            <IdCard
                                                size={16}
                                                className="mt-0.5 shrink-0 text-gray-600"
                                            />

                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                    RUT
                                                </p>

                                                <p className="mt-1 text-sm font-bold text-gray-300">
                                                    {formatRut(
                                                        order.shipping_recipient_rut
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {order.shipping_recipient_phone && (
                                        <div className="flex items-start gap-3">

                                            <Phone
                                                size={16}
                                                className="mt-0.5 shrink-0 text-gray-600"
                                            />

                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                    Teléfono
                                                </p>

                                                <p className="mt-1 text-sm font-bold text-gray-300">
                                                    {
                                                        order.shipping_recipient_phone
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* ================================= */}
                        {/* DIRECCIÓN HISTÓRICA */}
                        {/* ================================= */}

                        <div className="border border-white/10 bg-[#101416] p-6">

                            <div className="mb-5 flex items-center gap-2">

                                <MapPin
                                    size={18}
                                    className="text-yellow-400"
                                />

                                <h2 className="text-sm font-black uppercase">
                                    Dirección de envío
                                </h2>
                            </div>

                            {shippingAddressLine1 ? (
                                <div className="text-sm leading-6 text-gray-400">

                                    <p className="font-bold text-gray-200">
                                        {
                                            shippingAddressLine1
                                        }
                                    </p>

                                    {shippingAddressLine2 && (
                                        <p>
                                            {
                                                shippingAddressLine2
                                            }
                                        </p>
                                    )}

                                    {(shippingCity ||
                                        shippingState) && (
                                        <p className="mt-3">
                                            {shippingCity ??
                                                ""}

                                            {shippingCity &&
                                                shippingState
                                                ? ", "
                                                : ""}

                                            {shippingState ??
                                                ""}
                                        </p>
                                    )}

                                    {shippingCountry && (
                                        <p>
                                            {
                                                shippingCountry
                                            }
                                        </p>
                                    )}

                                    {shippingPostalCode && (
                                        <p className="mt-2 text-xs text-gray-600">
                                            Código postal:{" "}
                                            {
                                                shippingPostalCode
                                            }
                                        </p>
                                    )}

                                    {hasShippingSnapshot && (
                                        <p className="mt-4 border-t border-white/10 pt-4 text-[10px] font-bold uppercase tracking-wider text-gray-700">
                                            Datos registrados al realizar la compra
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500">
                                    Sin información de
                                    dirección.
                                </p>
                            )}
                        </div>

                        {/* ================================= */}
                        {/* RESUMEN */}
                        {/* ================================= */}

                        <div className="border border-white/10 bg-[#101416] p-6">

                            <div className="mb-5 flex items-center gap-2">

                                <ReceiptText
                                    size={18}
                                    className="text-yellow-400"
                                />

                                <h2 className="text-sm font-black uppercase">
                                    Resumen
                                </h2>
                            </div>

                            <div className="space-y-4">

                                <div className="flex items-center justify-between text-sm">

                                    <span className="text-gray-500">
                                        Subtotal
                                    </span>

                                    <span className="font-bold text-gray-300">
                                        {formatCurrency(
                                            subtotal
                                        )}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between text-sm">

                                    <span className="text-gray-500">
                                        Envío
                                    </span>

                                    <span className="font-bold text-gray-300">
                                        {formatCurrency(
                                            shippingAmount
                                        )}
                                    </span>
                                </div>

                                <div className="border-t border-white/10 pt-4">

                                    <div className="flex items-end justify-between gap-4">

                                        <span className="text-xs font-black uppercase tracking-wider text-gray-400">
                                            Total
                                        </span>

                                        <span className="text-2xl font-black text-yellow-400">
                                            {formatCurrency(
                                                order.total_amount
                                            )}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ================================= */}
                        {/* ESTADO */}
                        {/* ================================= */}

                        {order.status ===
                            "pending_payment" &&
                            order.payment_expires_at && (
                                <div className="border border-orange-400/20 bg-orange-400/[0.02] p-5">

                                    <div className="flex items-start gap-3">

                                        <Clock3
                                            size={18}
                                            className="mt-0.5 shrink-0 text-orange-300"
                                        />

                                        <div>
                                            <p className="text-xs font-black uppercase tracking-wider text-orange-300">
                                                Pago pendiente
                                            </p>

                                            <p className="mt-2 text-xs leading-6 text-gray-500">
                                                Esta reserva
                                                permanecerá activa
                                                temporalmente mientras
                                                se verifica el pago.
                                            </p>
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