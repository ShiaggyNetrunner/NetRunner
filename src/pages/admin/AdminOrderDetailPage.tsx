import {
    useEffect,
    useState,
} from "react";

import {
    ArrowLeft,
    BadgeCheck,
    CreditCard,
    MapPin,
    Package,
    Save,
    Truck,
    UserRound,
} from "lucide-react";

import {
    Link,
    useParams,
} from "react-router-dom";

import toast from "react-hot-toast";

import {
    useAdminOrder,
} from "../../hooks/admin/orders/useAdminOrder";

import {
    useUpdateAdminOrderFulfillment,
} from "../../hooks/admin/orders/useUpdateAdminOrderFulfillment";

export const AdminOrderDetailPage = () => {
    const {
        orderId,
    } = useParams();

    const {
        data: order,
        isLoading,
        isError,
    } = useAdminOrder(
        orderId
    );

    const updateOrder =
        useUpdateAdminOrderFulfillment();

    const [
        trackingNumber,
        setTrackingNumber,
    ] = useState("");

    useEffect(() => {
        if (
            order
                ?.shipping_tracking_number
        ) {
            setTrackingNumber(
                order.shipping_tracking_number
            );
        }
    }, [
        order?.shipping_tracking_number,
    ]);

    // =====================================================
    // FORMATO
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

    const formatDateTime = (
        value: string
    ) => {
        return new Date(
            value
        ).toLocaleString(
            "es-CL"
        );
    };

    const getStatusLabel = (
        status: string
    ) => {
        switch (
            status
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

    // =====================================================
    // SIGUIENTE ESTADO
    // =====================================================

    const getNextStatus = () => {
        if (!order) {
            return null;
        }

        switch (
            order.status
        ) {
            case "confirmed":
                return {
                    status:
                        "processing" as const,

                    label:
                        "Marcar en preparación",
                };

            case "processing":
                return {
                    status:
                        "shipped" as const,

                    label:
                        "Marcar como enviado",
                };

            case "shipped":
                return {
                    status:
                        "delivered" as const,

                    label:
                        "Marcar como entregado",
                };

            default:
                return null;
        }
    };

    // =====================================================
    // ACTUALIZAR ESTADO
    // =====================================================

    const handleNextStatus =
        async () => {
            if (
                !order ||
                !orderId
            ) {
                return;
            }

            const next =
                getNextStatus();

            if (!next) {
                return;
            }

            if (
                next.status ===
                    "shipped" &&
                !trackingNumber.trim()
            ) {
                toast.error(
                    "Ingresa el número de seguimiento antes de marcar el pedido como enviado."
                );

                return;
            }

            try {
                await updateOrder.mutateAsync({
                    orderId,

                    status:
                        next.status,

                    trackingNumber:
                        trackingNumber.trim() ||
                        null,
                });

                toast.success(
                    "Pedido actualizado correctamente."
                );
            } catch (
                error
            ) {
                console.error(
                    error
                );

                toast.error(
                    "No se pudo actualizar el pedido."
                );
            }
        };

    // =====================================================
    // GUARDAR TRACKING
    // =====================================================

    const handleSaveTracking =
        async () => {
            if (
                !orderId ||
                !order
            ) {
                return;
            }

            if (
                order.status !==
                "shipped"
            ) {
                return;
            }

            if (
                !trackingNumber.trim()
            ) {
                toast.error(
                    "Ingresa un número de seguimiento."
                );

                return;
            }

            try {
                await updateOrder.mutateAsync({
                    orderId,

                    status:
                        "shipped",

                    trackingNumber:
                        trackingNumber.trim(),
                });

                toast.success(
                    "Número de seguimiento actualizado."
                );
            } catch (
                error
            ) {
                console.error(
                    error
                );

                toast.error(
                    "No se pudo actualizar el seguimiento."
                );
            }
        };

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <p className="text-sm text-gray-500">
                Cargando pedido...
            </p>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (
        isError ||
        !order
    ) {
        return (
            <div className="border border-red-400/20 bg-red-400/[0.03] p-6">

                <p className="font-bold text-red-400">
                    No pudimos cargar el pedido.
                </p>

            </div>
        );
    }

    const nextStatus =
        getNextStatus();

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

    return (
        <section>

            {/* ================================= */}
            {/* VOLVER */}
            {/* ================================= */}

            <Link
                to="/admin/pedidos"
                className="mb-7 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-500 transition-colors hover:text-yellow-400"
            >
                <ArrowLeft
                    size={15}
                />

                Volver a pedidos
            </Link>

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div className="mb-8 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:flex-row md:items-end">

                <div>

                    <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                        Pedido
                    </p>

                    <h1 className="mt-2 text-3xl font-black uppercase">
                        #
                        {order.id
                            .slice(
                                0,
                                8
                            )
                            .toUpperCase()}
                    </h1>

                    <p className="mt-3 text-sm text-gray-500">
                        {formatDateTime(
                            order.created_at
                        )}
                    </p>

                </div>

                <div className="text-left md:text-right">

                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                        Estado
                    </p>

                    <p className="mt-2 font-black uppercase text-yellow-400">
                        {getStatusLabel(
                            order.status
                        )}
                    </p>

                </div>

            </div>

            <div className="grid gap-8 xl:grid-cols-[1fr_360px]">

                {/* ================================= */}
                {/* IZQUIERDA */}
                {/* ================================= */}

                <div className="space-y-7">

                    {/* CLIENTE */}

                    <div className="border border-white/10 bg-[#101416] p-6">

                        <div className="mb-5 flex items-center gap-2">

                            <UserRound
                                size={18}
                                className="text-yellow-400"
                            />

                            <h2 className="font-black uppercase">
                                Cliente
                            </h2>

                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">

                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-600">
                                    Nombre
                                </p>

                                <p className="mt-2 text-sm font-bold text-gray-300">
                                    {order.customer?.full_name ??
                                        "Sin nombre"}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-600">
                                    Email
                                </p>

                                <p className="mt-2 text-sm font-bold text-gray-300">
                                    {order.customer?.email ??
                                        "Sin email"}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-600">
                                    RUT
                                </p>

                                <p className="mt-2 text-sm font-bold text-gray-300">
                                    {order.customer?.rut ??
                                        "Sin RUT"}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-600">
                                    Teléfono
                                </p>

                                <p className="mt-2 text-sm font-bold text-gray-300">
                                    {order.customer?.phone ??
                                        "Sin teléfono"}
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* DESTINATARIO / DIRECCIÓN */}

                    <div className="border border-white/10 bg-[#101416] p-6">

                        <div className="mb-5 flex items-center gap-2">

                            <MapPin
                                size={18}
                                className="text-yellow-400"
                            />

                            <h2 className="font-black uppercase">
                                Despacho
                            </h2>

                        </div>

                        <div className="grid gap-6 lg:grid-cols-2">

                            <div>

                                <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Destinatario
                                </p>

                                <p className="mt-3 text-sm font-bold text-gray-300">
                                    {order.shipping_recipient_name ??
                                        "Sin información"}
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    {order.shipping_recipient_rut}
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    {order.shipping_recipient_phone}
                                </p>

                            </div>

                            <div>

                                <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Dirección
                                </p>

                                <p className="mt-3 text-sm font-bold text-gray-300">
                                    {order.shipping_address_line1 ??
                                        "Sin información"}
                                </p>

                                {order.shipping_address_line2 && (
                                    <p className="text-sm text-gray-500">
                                        {order.shipping_address_line2}
                                    </p>
                                )}

                                <p className="mt-2 text-xs text-gray-500">
                                    {order.shipping_city},{" "}
                                    {order.shipping_state}
                                </p>

                                <p className="text-xs text-gray-600">
                                    {order.shipping_country}
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* PRODUCTOS */}

                    <div>

                        <div className="mb-4 flex items-center gap-2">

                            <Package
                                size={18}
                                className="text-yellow-400"
                            />

                            <h2 className="font-black uppercase">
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

                                    const single =
                                        product?.type ===
                                        "single";

                                    const name =
                                        single
                                            ? product
                                                  ?.card
                                                  ?.name
                                            : product
                                                  ?.sealed_product
                                                  ?.name;

                                    const image =
                                        single
                                            ? product
                                                  ?.card
                                                  ?.image_url
                                            : product
                                                  ?.sealed_product
                                                  ?.image_url;

                                    return (
                                        <div
                                            key={
                                                item.id
                                            }
                                            className="flex gap-4 p-5"
                                        >

                                            <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#080B0D] p-2">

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
                                                        size={22}
                                                        className="text-gray-700"
                                                    />
                                                )}

                                            </div>

                                            <div className="min-w-0 flex-1">

                                                <p className="text-sm font-bold text-gray-300">
                                                    {name ??
                                                        "Producto"}
                                                </p>

                                                <p className="mt-1 font-mono text-[10px] text-gray-600">
                                                    {product?.sku}
                                                </p>

                                                <div className="mt-4 flex justify-between gap-4">

                                                    <p className="text-xs text-gray-500">
                                                        {item.quantity} ×{" "}
                                                        {formatCurrency(
                                                            item.price
                                                        )}
                                                    </p>

                                                    <p className="text-sm font-black text-yellow-400">
                                                        {formatCurrency(
                                                            Number(
                                                                item.price
                                                            ) *
                                                                item.quantity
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

                    {/* PAGO */}

                    <div className="border border-white/10 bg-[#101416] p-6">

                        <div className="mb-5 flex items-center gap-2">

                            <CreditCard
                                size={18}
                                className="text-yellow-400"
                            />

                            <h2 className="font-black uppercase">
                                Pago
                            </h2>

                        </div>

                        {order.payment ? (
                            <div className="grid gap-5 sm:grid-cols-2">

                                <div>
                                    <p className="text-[10px] font-black uppercase text-gray-600">
                                        Estado
                                    </p>

                                    <p className="mt-2 text-sm font-bold text-gray-300">
                                        {order.payment.status}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[10px] font-black uppercase text-gray-600">
                                        Monto
                                    </p>

                                    <p className="mt-2 text-sm font-black text-yellow-400">
                                        {formatCurrency(
                                            order.payment.amount
                                        )}
                                    </p>
                                </div>

                                {order.payment.card_last4 && (
                                    <div>
                                        <p className="text-[10px] font-black uppercase text-gray-600">
                                            Tarjeta
                                        </p>

                                        <p className="mt-2 text-sm font-bold text-gray-300">
                                            ••••{" "}
                                            {order.payment.card_last4}
                                        </p>
                                    </div>
                                )}

                                {order.payment.authorization_code && (
                                    <div>
                                        <p className="text-[10px] font-black uppercase text-gray-600">
                                            Autorización
                                        </p>

                                        <p className="mt-2 text-sm font-bold text-gray-300">
                                            {order.payment.authorization_code}
                                        </p>
                                    </div>
                                )}

                            </div>
                        ) : (
                            <p className="text-sm text-gray-500">
                                Sin información de pago.
                            </p>
                        )}

                    </div>

                </div>

                {/* ================================= */}
                {/* DERECHA */}
                {/* ================================= */}

                <aside className="space-y-5">

                    {/* GESTIÓN */}

                    <div className="border border-yellow-400/20 bg-[#101416] p-6">

                        <div className="mb-5 flex items-center gap-2">

                            <BadgeCheck
                                size={18}
                                className="text-yellow-400"
                            />

                            <h2 className="font-black uppercase">
                                Gestionar pedido
                            </h2>

                        </div>

                        <p className="text-xs leading-6 text-gray-500">
                            Estado actual
                        </p>

                        <p className="mt-1 text-sm font-black uppercase text-yellow-400">
                            {getStatusLabel(
                                order.status
                            )}
                        </p>

                        {(order.status ===
                            "processing" ||
                            order.status ===
                                "shipped") && (
                            <div className="mt-6">

                                <label className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Número de seguimiento
                                </label>

                                <input
                                    type="text"
                                    value={
                                        trackingNumber
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setTrackingNumber(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Ej: 123456789"
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none focus:border-yellow-400/50"
                                />

                                {order.status ===
                                    "shipped" && (
                                    <button
                                        type="button"
                                        onClick={
                                            handleSaveTracking
                                        }
                                        disabled={
                                            updateOrder.isPending
                                        }
                                        className="mt-3 flex w-full items-center justify-center gap-2 border border-white/10 px-4 py-3 text-[10px] font-black uppercase tracking-wider text-gray-300 transition-colors hover:border-yellow-400/30 hover:text-yellow-400 disabled:opacity-50"
                                    >
                                        <Save
                                            size={14}
                                        />

                                        Guardar seguimiento
                                    </button>
                                )}

                            </div>
                        )}

                        {nextStatus ? (
                            <button
                                type="button"
                                onClick={
                                    handleNextStatus
                                }
                                disabled={
                                    updateOrder.isPending
                                }
                                className="mt-6 flex w-full items-center justify-center gap-2 bg-yellow-400 px-5 py-4 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:bg-gray-700 disabled:text-gray-500"
                            >
                                <Truck
                                    size={16}
                                />

                                {updateOrder.isPending
                                    ? "Actualizando..."
                                    : nextStatus.label}
                            </button>
                        ) : (
                            <div className="mt-6 border border-white/10 p-4">

                                <p className="text-xs leading-5 text-gray-500">
                                    Este pedido no tiene una transición administrativa disponible.
                                </p>

                            </div>
                        )}

                    </div>

                    {/* ENVÍO */}

                    <div className="border border-white/10 bg-[#101416] p-6">

                        <div className="mb-5 flex items-center gap-2">

                            <Truck
                                size={18}
                                className="text-yellow-400"
                            />

                            <h2 className="font-black uppercase">
                                Envío
                            </h2>

                        </div>

                        <div className="space-y-4">

                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-600">
                                    Courier
                                </p>

                                <p className="mt-1 text-sm font-bold text-gray-300">
                                    {order.shipping_provider ??
                                        "Sin información"}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-600">
                                    Servicio
                                </p>

                                <p className="mt-1 text-sm font-bold text-gray-300">
                                    {order.shipping_service ??
                                        "Sin información"}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-600">
                                    Costo
                                </p>

                                <p className="mt-1 text-sm font-black text-yellow-400">
                                    {formatCurrency(
                                        order.shipping_amount
                                    )}
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* TOTALES */}

                    <div className="border border-white/10 bg-[#101416] p-6">

                        <div className="space-y-4">

                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">
                                    Subtotal
                                </span>

                                <span className="font-bold">
                                    {formatCurrency(
                                        subtotal
                                    )}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">
                                    Envío
                                </span>

                                <span className="font-bold">
                                    {formatCurrency(
                                        order.shipping_amount
                                    )}
                                </span>
                            </div>

                            <div className="border-t border-white/10 pt-4">

                                <div className="flex items-end justify-between gap-4">

                                    <span className="text-xs font-black uppercase text-gray-400">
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

                </aside>

            </div>

        </section>
    );
};  