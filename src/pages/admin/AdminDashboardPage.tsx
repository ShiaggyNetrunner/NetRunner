import {
    AlertTriangle,
    ArrowRight,
    Boxes,
    CheckCircle2,
    Clock3,
    DollarSign,
    PackageCheck,
    ShoppingBag,
    Truck,
    Users,
} from "lucide-react";

import {
    Link,
} from "react-router-dom";

import {
    useAdminDashboard,
} from "../../hooks/admin/dashboard/useAdminDashboard";

export const AdminDashboardPage =
    () => {
        const {
            data,
            isLoading,
            isError,
        } =
            useAdminDashboard();

        // ==========================================
        // FORMATOS
        // ==========================================

        const formatMoney =
            (
                value: number
            ) => {
                return new Intl.NumberFormat(
                    "es-CL",
                    {
                        style:
                            "currency",

                        currency:
                            "CLP",

                        maximumFractionDigits:
                            0,
                    }
                ).format(
                    value
                );
            };

        const formatDate =
            (
                value:
                    string | null
            ) => {
                if (
                    !value
                ) {
                    return "—";
                }

                return new Date(
                    value
                ).toLocaleString(
                    "es-CL",
                    {
                        dateStyle:
                            "short",

                        timeStyle:
                            "short",
                    }
                );
            };

        const getStatusLabel =
            (
                status: string
            ) => {
                switch (
                    status
                ) {
                    case "pending":
                        return "Pendiente";

                    case "pending_payment":
                        return "Esperando pago";

                    case "confirmed":
                        return "Confirmado";

                    case "processing":
                        return "Preparando";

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

        const getStatusClass =
            (
                status: string
            ) => {
                switch (
                    status
                ) {
                    case "confirmed":
                        return "border-green-400/20 bg-green-400/5 text-green-400";

                    case "processing":
                        return "border-yellow-400/20 bg-yellow-400/5 text-yellow-400";

                    case "shipped":
                        return "border-blue-400/20 bg-blue-400/5 text-blue-400";

                    case "delivered":
                        return "border-emerald-400/20 bg-emerald-400/5 text-emerald-400";

                    case "cancelled":
                        return "border-red-400/20 bg-red-400/5 text-red-400";

                    case "pending":
                    case "pending_payment":
                        return "border-orange-400/20 bg-orange-400/5 text-orange-400";

                    default:
                        return "border-white/10 text-gray-400";
                }
            };

        // ==========================================
        // LOADING
        // ==========================================

        if (
            isLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando dashboard...
                </p>
            );
        }

        // ==========================================
        // ERROR
        // ==========================================

        if (
            isError ||
            !data
        ) {
            return (
                <div className="border border-red-400/20 bg-red-400/[0.03] p-6">

                    <p className="text-sm font-bold text-red-400">
                        No pudimos cargar el Dashboard.
                    </p>

                </div>
            );
        }

        const {
            orders,
            customers,
            products,
        } = data;

        // ==========================================
        // PEDIDOS PAGADOS
        // ==========================================

        const paidOrders =
            orders.filter(
                (
                    order
                ) =>
                    order.paid_at !==
                    null
            );

        const paidSales =
            paidOrders.reduce(
                (
                    total,
                    order
                ) =>
                    total +
                    Number(
                        order.total_amount ??
                            0
                    ),
                0
            );

        // ==========================================
        // CLIENTES NUEVOS
        // ==========================================

        const thirtyDaysAgo =
            new Date();

        thirtyDaysAgo.setDate(
            thirtyDaysAgo.getDate() -
                30
        );

        const newCustomers =
            customers.filter(
                (
                    customer
                ) =>
                    new Date(
                        customer.created_at
                    ) >=
                    thirtyDaysAgo
            ).length;

        // ==========================================
        // INVENTARIO
        // ==========================================

        const lowStockProducts =
            products.filter(
                (
                    product
                ) =>
                    product.stock >
                        0 &&
                    product.stock <=
                        3
            );

        const outOfStockProducts =
            products.filter(
                (
                    product
                ) =>
                    product.stock ===
                    0
            );

        const criticalStock =
            products.filter(
                (
                    product
                ) =>
                    product.stock <=
                    3
            );

        // ==========================================
        // PEDIDOS POR ESTADO
        // ==========================================

        const pendingOrders =
            orders.filter(
                (
                    order
                ) =>
                    order.status ===
                        "pending" ||
                    order.status ===
                        "pending_payment"
            ).length;

        const confirmedOrders =
            orders.filter(
                (
                    order
                ) =>
                    order.status ===
                    "confirmed"
            ).length;

        const processingOrders =
            orders.filter(
                (
                    order
                ) =>
                    order.status ===
                    "processing"
            ).length;

        const shippedOrders =
            orders.filter(
                (
                    order
                ) =>
                    order.status ===
                    "shipped"
            ).length;

        const deliveredOrders =
            orders.filter(
                (
                    order
                ) =>
                    order.status ===
                    "delivered"
            ).length;

        const cancelledOrders =
            orders.filter(
                (
                    order
                ) =>
                    order.status ===
                    "cancelled"
            ).length;

        const orderStatusItems =
            [
                {
                    label:
                        "Pendientes",

                    value:
                        pendingOrders,

                    icon:
                        Clock3,

                    className:
                        "text-orange-400",
                },

                {
                    label:
                        "Confirmados",

                    value:
                        confirmedOrders,

                    icon:
                        CheckCircle2,

                    className:
                        "text-green-400",
                },

                {
                    label:
                        "Preparando",

                    value:
                        processingOrders,

                    icon:
                        PackageCheck,

                    className:
                        "text-yellow-400",
                },

                {
                    label:
                        "Enviados",

                    value:
                        shippedOrders,

                    icon:
                        Truck,

                    className:
                        "text-blue-400",
                },

                {
                    label:
                        "Entregados",

                    value:
                        deliveredOrders,

                    icon:
                        CheckCircle2,

                    className:
                        "text-emerald-400",
                },

                {
                    label:
                        "Cancelados",

                    value:
                        cancelledOrders,

                    icon:
                        AlertTriangle,

                    className:
                        "text-red-400",
                },
            ];

        // ==========================================
        // PEDIDOS RECIENTES
        // ==========================================

        const recentOrders =
            orders.slice(
                0,
                6
            );

        // ==========================================
        // HELPERS PRODUCTOS
        // ==========================================

        const getProductName = (
            product:
                (typeof products)[number]
        ) => {
            if (
                product.type ===
                "single"
            ) {
                return (
                    product.card
                        ?.name ??
                    "Carta sin nombre"
                );
            }

            return (
                product
                    .sealed_product
                    ?.name ??
                "Producto sellado sin nombre"
            );
        };

        const stockAttentionProducts =
            criticalStock.slice(
                0,
                6
            );

        return (
            <section>

                {/* ================================= */}
                {/* HEADER */}
                {/* ================================= */}

                <div className="mb-8">

                    <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                        NetRunner Admin
                    </p>

                    <h1 className="mt-2 text-3xl font-black uppercase">
                        Dashboard
                    </h1>

                    <p className="mt-3 text-sm text-gray-500">
                        Resumen general de la operación de
                        NetRunner.
                    </p>

                </div>

                {/* ================================= */}
                {/* MÉTRICAS PRINCIPALES */}
                {/* ================================= */}

                <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    {/* VENTAS */}

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <DollarSign
                            size={19}
                            className="text-green-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Ventas pagadas
                        </p>

                        <p className="mt-2 text-2xl font-black text-white">
                            {formatMoney(
                                paidSales
                            )}
                        </p>

                        <p className="mt-2 text-[10px] text-gray-700">
                            {
                                paidOrders.length
                            }{" "}
                            pedidos pagados
                        </p>

                    </div>

                    {/* PEDIDOS */}

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <ShoppingBag
                            size={19}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Pedidos
                        </p>

                        <p className="mt-2 text-2xl font-black text-white">
                            {
                                orders.length
                            }
                        </p>

                        <p className="mt-2 text-[10px] text-gray-700">
                            {
                                confirmedOrders +
                                processingOrders
                            }{" "}
                            requieren preparación
                        </p>

                    </div>

                    {/* CLIENTES */}

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <Users
                            size={19}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Clientes
                        </p>

                        <p className="mt-2 text-2xl font-black text-white">
                            {
                                customers.length
                            }
                        </p>

                        <p className="mt-2 text-[10px] text-gray-700">
                            +
                            {
                                newCustomers
                            }{" "}
                            últimos 30 días
                        </p>

                    </div>

                    {/* STOCK */}

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <AlertTriangle
                            size={19}
                            className={
                                criticalStock.length >
                                0
                                    ? "text-red-400"
                                    : "text-green-400"
                            }
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Stock crítico
                        </p>

                        <p
                            className={`mt-2 text-2xl font-black ${
                                criticalStock.length >
                                0
                                    ? "text-red-400"
                                    : "text-white"
                            }`}
                        >
                            {
                                criticalStock.length
                            }
                        </p>

                        <p className="mt-2 text-[10px] text-gray-700">
                            {
                                outOfStockProducts.length
                            }{" "}
                            sin stock ·{" "}
                            {
                                lowStockProducts.length
                            }{" "}
                            con stock bajo
                        </p>

                    </div>

                </div>

                {/* ================================= */}
                {/* ESTADOS + STOCK */}
                {/* ================================= */}

                <div className="mb-8 grid gap-6 xl:grid-cols-[1fr_1fr]">

                    {/* ================================= */}
                    {/* ESTADOS DE PEDIDOS */}
                    {/* ================================= */}

                    <div className="border border-white/10 bg-[#101416]">

                        <div className="flex items-center justify-between border-b border-white/10 p-5">

                            <div>

                                <h2 className="text-sm font-black uppercase">
                                    Estado de pedidos
                                </h2>

                                <p className="mt-2 text-xs text-gray-600">
                                    Distribución actual de los pedidos.
                                </p>

                            </div>

                            <Link
                                to="/admin/pedidos"
                                className="flex items-center gap-2 text-[9px] font-black uppercase tracking-wider text-yellow-400 hover:text-yellow-300"
                            >
                                Ver pedidos

                                <ArrowRight
                                    size={13}
                                />
                            </Link>

                        </div>

                        <div className="grid grid-cols-2 gap-px bg-white/5 sm:grid-cols-3">

                            {orderStatusItems.map(
                                (
                                    item
                                ) => {
                                    const Icon =
                                        item.icon;

                                    return (
                                        <div
                                            key={
                                                item.label
                                            }
                                            className="bg-[#101416] p-5"
                                        >

                                            <Icon
                                                size={17}
                                                className={
                                                    item.className
                                                }
                                            />

                                            <p className="mt-4 text-[9px] font-black uppercase tracking-wider text-gray-600">
                                                {
                                                    item.label
                                                }
                                            </p>

                                            <p className="mt-2 text-xl font-black text-white">
                                                {
                                                    item.value
                                                }
                                            </p>

                                        </div>
                                    );
                                }
                            )}

                        </div>

                    </div>

                    {/* ================================= */}
                    {/* STOCK CRÍTICO */}
                    {/* ================================= */}

                    <div className="border border-white/10 bg-[#101416]">

                        <div className="flex items-center justify-between border-b border-white/10 p-5">

                            <div>

                                <h2 className="text-sm font-black uppercase">
                                    Atención de inventario
                                </h2>

                                <p className="mt-2 text-xs text-gray-600">
                                    Productos con tres unidades o menos.
                                </p>

                            </div>

                            <Link
                                to="/admin/inventario"
                                className="flex items-center gap-2 text-[9px] font-black uppercase tracking-wider text-yellow-400 hover:text-yellow-300"
                            >
                                Ver inventario

                                <ArrowRight
                                    size={13}
                                />
                            </Link>

                        </div>

                        {stockAttentionProducts.length >
                        0 ? (
                            <div className="divide-y divide-white/5">

                                {stockAttentionProducts.map(
                                    (
                                        product
                                    ) => (
                                        <div
                                            key={
                                                product.id
                                            }
                                            className="flex items-center justify-between gap-5 p-4"
                                        >

                                            <div className="min-w-0">

                                                <p className="truncate text-sm font-bold text-gray-300">
                                                    {getProductName(
                                                        product
                                                    )}
                                                </p>

                                                <p className="mt-1 font-mono text-[9px] text-gray-700">
                                                    {product.sku ??
                                                        "Sin SKU"}
                                                </p>

                                            </div>

                                            <div className="shrink-0 text-right">

                                                <p
                                                    className={`text-lg font-black ${
                                                        product.stock ===
                                                        0
                                                            ? "text-red-400"
                                                            : "text-yellow-400"
                                                    }`}
                                                >
                                                    {
                                                        product.stock
                                                    }
                                                </p>

                                                <p className="text-[8px] font-black uppercase text-gray-700">
                                                    unidades
                                                </p>

                                            </div>

                                        </div>
                                    )
                                )}

                            </div>
                        ) : (
                            <div className="px-6 py-12 text-center">

                                <Boxes
                                    size={28}
                                    className="mx-auto text-green-400/40"
                                />

                                <p className="mt-4 text-sm font-bold text-gray-400">
                                    Inventario saludable
                                </p>

                                <p className="mt-2 text-xs text-gray-700">
                                    No existen productos con stock crítico.
                                </p>

                            </div>
                        )}

                    </div>

                </div>

                {/* ================================= */}
                {/* PEDIDOS RECIENTES */}
                {/* ================================= */}

                <div className="border border-white/10 bg-[#101416]">

                    <div className="flex items-center justify-between border-b border-white/10 p-5">

                        <div>

                            <h2 className="text-sm font-black uppercase">
                                Pedidos recientes
                            </h2>

                            <p className="mt-2 text-xs text-gray-600">
                                Últimos pedidos registrados en NetRunner.
                            </p>

                        </div>

                        <Link
                            to="/admin/pedidos"
                            className="flex items-center gap-2 text-[9px] font-black uppercase tracking-wider text-yellow-400 hover:text-yellow-300"
                        >
                            Ver todos

                            <ArrowRight
                                size={13}
                            />
                        </Link>

                    </div>

                    {recentOrders.length >
                    0 ? (
                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[900px]">

                                <thead>

                                    <tr className="border-b border-white/5">

                                        <th className="px-5 py-4 text-left text-[9px] font-black uppercase tracking-wider text-gray-700">
                                            Pedido
                                        </th>

                                        <th className="px-5 py-4 text-left text-[9px] font-black uppercase tracking-wider text-gray-700">
                                            Cliente
                                        </th>

                                        <th className="px-5 py-4 text-left text-[9px] font-black uppercase tracking-wider text-gray-700">
                                            Estado
                                        </th>

                                        <th className="px-5 py-4 text-left text-[9px] font-black uppercase tracking-wider text-gray-700">
                                            Fecha
                                        </th>

                                        <th className="px-5 py-4 text-right text-[9px] font-black uppercase tracking-wider text-gray-700">
                                            Total
                                        </th>

                                        <th className="px-5 py-4 text-right text-[9px] font-black uppercase tracking-wider text-gray-700">
                                            Acción
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {recentOrders.map(
                                        (
                                            order
                                        ) => (
                                            <tr
                                                key={
                                                    order.id
                                                }
                                                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
                                            >

                                                <td className="px-5 py-4">

                                                    <p className="font-mono text-xs font-bold text-gray-300">
                                                        #
                                                        {order.id
                                                            .slice(
                                                                0,
                                                                8
                                                            )
                                                            .toUpperCase()}
                                                    </p>

                                                    {order.paid_at && (
                                                        <p className="mt-1 text-[9px] font-black uppercase text-green-400">
                                                            Pagado
                                                        </p>
                                                    )}

                                                </td>

                                                <td className="px-5 py-4 text-xs text-gray-400">
                                                    {order.shipping_recipient_name ??
                                                        "Sin nombre"}
                                                </td>

                                                <td className="px-5 py-4">

                                                    <span
                                                        className={`inline-flex border px-2 py-1 text-[8px] font-black uppercase tracking-wider ${getStatusClass(
                                                            order.status
                                                        )}`}
                                                    >
                                                        {getStatusLabel(
                                                            order.status
                                                        )}
                                                    </span>

                                                </td>

                                                <td className="px-5 py-4 text-xs text-gray-600">
                                                    {formatDate(
                                                        order.created_at
                                                    )}
                                                </td>

                                                <td className="px-5 py-4 text-right text-sm font-black text-gray-200">
                                                    {formatMoney(
                                                        Number(
                                                            order.total_amount
                                                        )
                                                    )}
                                                </td>

                                                <td className="px-5 py-4">

                                                    <div className="flex justify-end">

                                                        <Link
                                                            to={`/admin/pedidos/${order.id}`}
                                                            className="text-[9px] font-black uppercase tracking-wider text-yellow-400 hover:text-yellow-300"
                                                        >
                                                            Ver pedido
                                                        </Link>

                                                    </div>

                                                </td>

                                            </tr>
                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>
                    ) : (
                        <div className="py-14 text-center">

                            <ShoppingBag
                                size={28}
                                className="mx-auto text-gray-800"
                            />

                            <p className="mt-4 text-sm text-gray-600">
                                Todavía no hay pedidos registrados.
                            </p>

                        </div>
                    )}

                </div>

            </section>
        );
    };