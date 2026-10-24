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

import { Link } from "react-router-dom";

import { useAdminDashboard } from "../../hooks/admin/dashboard/useAdminDashboard";

export const AdminDashboardPage = () => {
    const { data, isLoading, isError } = useAdminDashboard();

    // ==========================================
    // FORMATOS
    // ==========================================

    const formatMoney = (value: number) => {
        return new Intl.NumberFormat("es-CL", {
            style: "currency",
            currency: "CLP",
            maximumFractionDigits: 0,
        }).format(value);
    };

    const formatDate = (value: string | null) => {
        if (!value) {
            return "—";
        }

        return new Date(value).toLocaleString("es-CL", {
            dateStyle: "short",
            timeStyle: "short",
        });
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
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

    const getStatusClass = (status: string) => {
        switch (status) {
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

    // ==========================================
    // LOADING
    // ==========================================

    if (isLoading) {
        return (
            <>
                <p className="er-root er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Conectando con la red
                    <span className="er-blink">_</span>
                </p>
            </>
        );
    }

    // ==========================================
    // ERROR
    // ==========================================

    if (isError || !data) {
        return (
            <>

                <div className="er-root er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar el Dashboard.
                        </p>
                    </div>
                </div>
            </>
        );
    }

    const { orders, customers, products } = data;

    // ==========================================
    // PEDIDOS PAGADOS
    // ==========================================

    const paidOrders = orders.filter((order) => order.paid_at !== null);

    const paidSales = paidOrders.reduce(
        (total, order) => total + Number(order.total_amount ?? 0),
        0
    );

    // ==========================================
    // CLIENTES NUEVOS
    // ==========================================

    const thirtyDaysAgo = new Date();

    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const newCustomers = customers.filter(
        (customer) => new Date(customer.created_at) >= thirtyDaysAgo
    ).length;

    // ==========================================
    // INVENTARIO
    // ==========================================

    const lowStockProducts = products.filter(
        (product) => product.stock > 0 && product.stock <= 3
    );

    const outOfStockProducts = products.filter(
        (product) => product.stock === 0
    );

    const criticalStock = products.filter((product) => product.stock <= 3);

    // ==========================================
    // PEDIDOS POR ESTADO
    // ==========================================

    const pendingOrders = orders.filter(
        (order) =>
            order.status === "pending" || order.status === "pending_payment"
    ).length;

    const confirmedOrders = orders.filter(
        (order) => order.status === "confirmed"
    ).length;

    const processingOrders = orders.filter(
        (order) => order.status === "processing"
    ).length;

    const shippedOrders = orders.filter(
        (order) => order.status === "shipped"
    ).length;

    const deliveredOrders = orders.filter(
        (order) => order.status === "delivered"
    ).length;

    const cancelledOrders = orders.filter(
        (order) => order.status === "cancelled"
    ).length;

    const orderStatusItems = [
        {
            label: "Pendientes",
            value: pendingOrders,
            icon: Clock3,
            className: "text-[#ff9a1f]",
        },
        {
            label: "Confirmados",
            value: confirmedOrders,
            icon: CheckCircle2,
            className: "text-[#00f0ff]",
        },
        {
            label: "Preparando",
            value: processingOrders,
            icon: PackageCheck,
            className: "text-[#fcee0a]",
        },
        {
            label: "Enviados",
            value: shippedOrders,
            icon: Truck,
            className: "text-[#7fa0ff]",
        },
        {
            label: "Entregados",
            value: deliveredOrders,
            icon: CheckCircle2,
            className: "text-[#39ff88]",
        },
        {
            label: "Cancelados",
            value: cancelledOrders,
            icon: AlertTriangle,
            className: "text-[#ff2a6d]",
        },
    ];

    // ==========================================
    // PEDIDOS RECIENTES
    // ==========================================

    const recentOrders = orders.slice(0, 6);

    // ==========================================
    // HELPERS PRODUCTOS
    // ==========================================

    const getProductName = (product: (typeof products)[number]) => {
        if (product.type === "single") {
            return product.card?.name ?? "Carta sin nombre";
        }

        return product.sealed_product?.name ?? "Producto sellado sin nombre";
    };

    const stockAttentionProducts = criticalStock.slice(0, 6);

    // ==========================================
    // CLASES REUTILIZABLES
    // ==========================================

    const panelTitle =
        "text-xl font-bold uppercase tracking-wider text-white";

    const panelSubtitle = "er-mono mt-1 text-[11px] text-gray-500";

    const panelLink =
        "er-mono flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#fcee0a] transition hover:text-white";

    const th =
        "er-mono px-5 py-4 text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70";

    return (
        <section className="er-root er-scan">

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div className="mb-8">
                <div className="flex items-center gap-3">
                    <div className="er-hazard h-3 w-16" />

                    <p className="er-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                        NetRunner // Admin
                    </p>
                </div>

                <h1
                    className="er-glitch mt-3 text-5xl font-bold uppercase tracking-wider text-white sm:text-6xl"
                    data-text="Dashboard"
                >
                    Dashboard
                </h1>

                <p className="er-mono mt-3 text-sm text-gray-400">
                    &gt; Resumen general de la operación de NetRunner
                    <span className="er-blink text-[#fcee0a]">_</span>
                </p>
            </div>

            {/* ================================= */}
            {/* MÉTRICAS PRINCIPALES */}
            {/* ================================= */}

            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {/* VENTAS */}

                <div className="er-frame er-accent-yellow er-cut">
                    <div className="er-inner er-cut p-5">
                        <div className="flex items-center justify-between">
                            <DollarSign size={20} className="text-[#fcee0a]" />

                            <span className="er-mono text-[9px] text-[#fcee0a]/60">
                                CRED.01
                            </span>
                        </div>

                        <p className="er-mono mt-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                            Ventas pagadas
                        </p>

                        <p className="mt-1 text-4xl font-bold text-[#fcee0a]">
                            {formatMoney(paidSales)}
                        </p>

                        <p className="er-mono mt-2 text-[11px] text-gray-500">
                            {paidOrders.length} pedidos pagados
                        </p>
                    </div>
                </div>

                {/* PEDIDOS */}

                <div className="er-frame er-accent-cyan er-cut">
                    <div className="er-inner er-cut p-5">
                        <div className="flex items-center justify-between">
                            <ShoppingBag size={20} className="text-[#00f0ff]" />

                            <span className="er-mono text-[9px] text-[#00f0ff]/60">
                                ORD.02
                            </span>
                        </div>

                        <p className="er-mono mt-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                            Pedidos
                        </p>

                        <p className="mt-1 text-4xl font-bold text-[#00f0ff]">
                            {orders.length}
                        </p>

                        <p className="er-mono mt-2 text-[11px] text-gray-500">
                            {confirmedOrders + processingOrders} requieren
                            preparación
                        </p>
                    </div>
                </div>

                {/* CLIENTES */}

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-5">
                        <div className="flex items-center justify-between">
                            <Users size={20} className="text-[#ff2a6d]" />

                            <span className="er-mono text-[9px] text-[#ff2a6d]/60">
                                USR.03
                            </span>
                        </div>

                        <p className="er-mono mt-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                            Clientes
                        </p>

                        <p className="mt-1 text-4xl font-bold text-[#ff2a6d]">
                            {customers.length}
                        </p>

                        <p className="er-mono mt-2 text-[11px] text-gray-500">
                            +{newCustomers} últimos 30 días
                        </p>
                    </div>
                </div>

                {/* STOCK */}

                <div
                    className={`er-frame er-cut ${
                        criticalStock.length > 0
                            ? "er-accent-pink"
                            : "er-accent-cyan"
                    }`}
                >
                    <div className="er-inner er-cut p-5">
                        <div className="flex items-center justify-between">
                            <AlertTriangle
                                size={20}
                                className={
                                    criticalStock.length > 0
                                        ? "text-[#ff2a6d]"
                                        : "text-[#39ff88]"
                                }
                            />

                            <span
                                className={`er-mono text-[9px] ${
                                    criticalStock.length > 0
                                        ? "text-[#ff2a6d]/60"
                                        : "text-[#39ff88]/60"
                                }`}
                            >
                                INV.04
                            </span>
                        </div>

                        <p className="er-mono mt-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                            Stock crítico
                        </p>

                        <p
                            className={`mt-1 text-4xl font-bold ${
                                criticalStock.length > 0
                                    ? "text-[#ff2a6d]"
                                    : "text-[#39ff88]"
                            }`}
                        >
                            {criticalStock.length}
                        </p>

                        <p className="er-mono mt-2 text-[11px] text-gray-500">
                            {outOfStockProducts.length} sin stock ·{" "}
                            {lowStockProducts.length} con stock bajo
                        </p>
                    </div>
                </div>
            </div>

            {/* ================================= */}
            {/* ESTADOS + STOCK */}
            {/* ================================= */}

            <div className="mb-8 grid gap-6 xl:grid-cols-[1fr_1fr]">
                {/* ================================= */}
                {/* ESTADOS DE PEDIDOS */}
                {/* ================================= */}

                <div className="er-frame er-accent-cyan er-cut">
                    <div className="er-inner er-cut h-full">
                        <div className="flex items-center justify-between border-b border-[#00f0ff]/20 p-5">
                            <div>
                                <h2 className={panelTitle}>
                                    Estado de pedidos
                                </h2>

                                <p className={panelSubtitle}>
                                    Distribución actual de los pedidos.
                                </p>
                            </div>

                            <Link to="/admin/pedidos" className={panelLink}>
                                Ver pedidos
                                <ArrowRight size={13} />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-px bg-[#00f0ff]/10 sm:grid-cols-3">
                            {orderStatusItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.label}
                                        className="bg-[#0d0d16] p-5 transition hover:bg-[#12121e]"
                                    >
                                        <Icon
                                            size={18}
                                            className={item.className}
                                        />

                                        <p className="er-mono mt-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                            {item.label}
                                        </p>

                                        <p
                                            className={`mt-1 text-3xl font-bold ${item.className}`}
                                        >
                                            {item.value}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ================================= */}
                {/* STOCK CRÍTICO */}
                {/* ================================= */}

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut h-full">
                        <div className="flex items-center justify-between border-b border-[#ff2a6d]/20 p-5">
                            <div>
                                <h2 className={panelTitle}>
                                    Atención de inventario
                                </h2>

                                <p className={panelSubtitle}>
                                    Productos con tres unidades o menos.
                                </p>
                            </div>

                            <Link to="/admin/inventario" className={panelLink}>
                                Ver inventario
                                <ArrowRight size={13} />
                            </Link>
                        </div>

                        {stockAttentionProducts.length > 0 ? (
                            <div className="divide-y divide-white/5">
                                {stockAttentionProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="flex items-center justify-between gap-5 p-4 transition hover:bg-[#ff2a6d]/5"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate text-base font-semibold uppercase tracking-wide text-gray-200">
                                                {getProductName(product)}
                                            </p>

                                            <p className="er-mono mt-1 text-[10px] text-gray-600">
                                                {product.sku ?? "Sin SKU"}
                                            </p>
                                        </div>

                                        <div className="shrink-0 text-right">
                                            <p
                                                className={`text-3xl font-bold leading-none ${
                                                    product.stock === 0
                                                        ? "text-[#ff2a6d]"
                                                        : "text-[#fcee0a]"
                                                }`}
                                            >
                                                {product.stock}
                                            </p>

                                            <p className="er-mono mt-1 text-[9px] uppercase tracking-widest text-gray-600">
                                                unidades
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="px-6 py-12 text-center">
                                <Boxes
                                    size={30}
                                    className="mx-auto text-[#39ff88]/50"
                                />

                                <p className="mt-4 text-lg font-bold uppercase tracking-wider text-[#39ff88]">
                                    Inventario saludable
                                </p>

                                <p className="er-mono mt-2 text-xs text-gray-600">
                                    No existen productos con stock crítico.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ================================= */}
            {/* PEDIDOS RECIENTES */}
            {/* ================================= */}

            <div className="er-frame er-accent-yellow er-cut">
                <div className="er-inner er-cut">
                    <div className="flex items-center justify-between border-b border-[#fcee0a]/20 p-5">
                        <div>
                            <h2 className={panelTitle}>Pedidos recientes</h2>

                            <p className={panelSubtitle}>
                                Últimos pedidos registrados en NetRunner.
                            </p>
                        </div>

                        <Link to="/admin/pedidos" className={panelLink}>
                            Ver todos
                            <ArrowRight size={13} />
                        </Link>
                    </div>

                    {recentOrders.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px]">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className={`${th} text-left`}>
                                            Pedido
                                        </th>

                                        <th className={`${th} text-left`}>
                                            Cliente
                                        </th>

                                        <th className={`${th} text-left`}>
                                            Estado
                                        </th>

                                        <th className={`${th} text-left`}>
                                            Fecha
                                        </th>

                                        <th className={`${th} text-right`}>
                                            Total
                                        </th>

                                        <th className={`${th} text-right`}>
                                            Acción
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recentOrders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="er-row border-b border-white/5 last:border-0"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="er-mono text-sm text-[#fcee0a]">
                                                    #
                                                    {order.id
                                                        .slice(0, 8)
                                                        .toUpperCase()}
                                                </p>

                                                {order.paid_at && (
                                                    <p className="er-mono mt-1 text-[9px] uppercase tracking-widest text-[#39ff88]">
                                                        ● Pagado
                                                    </p>
                                                )}
                                            </td>

                                            <td className="px-5 py-4 text-base font-medium uppercase tracking-wide text-gray-300">
                                                {order.shipping_recipient_name ??
                                                    "Sin nombre"}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`er-cut-sm er-mono inline-flex px-3 py-1 text-[10px] uppercase tracking-widest ${getStatusClass(
                                                        order.status
                                                    )}`}
                                                >
                                                    {getStatusLabel(
                                                        order.status
                                                    )}
                                                </span>
                                            </td>

                                            <td className="er-mono px-5 py-4 text-xs text-gray-500">
                                                {formatDate(order.created_at)}
                                            </td>

                                            <td className="px-5 py-4 text-right text-xl font-bold text-white">
                                                {formatMoney(
                                                    Number(order.total_amount)
                                                )}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end">
                                                    <Link
                                                        to={`/admin/pedidos/${order.id}`}
                                                        className="er-cut-sm er-mono bg-[#fcee0a] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#00f0ff]"
                                                    >
                                                        Ver pedido
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="py-14 text-center">
                            <ShoppingBag
                                size={30}
                                className="mx-auto text-gray-700"
                            />

                            <p className="er-mono mt-4 text-sm text-gray-500">
                                &gt; Todavía no hay pedidos registrados
                                <span className="er-blink">_</span>
                            </p>
                        </div>
                    )}
                </div>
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
