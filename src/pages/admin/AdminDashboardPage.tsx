import {
    AlertTriangle,
    ArrowRight,
    Boxes,
    CheckCircle2,
    Clock3,
    DollarSign,
    ImagePlus,
    Mail,
    PackageCheck,
    Plus,
    ShoppingBag,
    Truck,
    Users,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAdminDashboard } from "../../hooks/admin/dashboard/useAdminDashboard";
import { useAdminContactMessages } from "../../hooks/admin/messages/useAdminMessages";
import { formatClp } from "../../utils/format";
import { getOrderStatusLabel, getOrderStatusBadgeClass } from "../../constants/orderStatus";

export const AdminDashboardPage = () => {
    const { data, isLoading, isError } = useAdminDashboard();

    // Mensajes de Contacto sin leer (Acciones rápidas)
    const { data: contactMessages = [] } = useAdminContactMessages();

    const unreadMessages = contactMessages.filter(
        (message) => !message.is_read
    ).length;

    // ==========================================
    // FORMATOS
    // ==========================================


    const formatDate = (value: string | null) => {
        if (!value) {
            return "—";
        }

        return new Date(value).toLocaleString("es-CL", {
            dateStyle: "short",
            timeStyle: "short",
        });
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

    // Mes actual (hora local), según la fecha de pago
    const now = new Date();

    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const monthPaidOrders = paidOrders.filter(
        (order) => order.paid_at && new Date(order.paid_at) >= monthStart
    );

    const monthSales = monthPaidOrders.reduce(
        (total, order) => total + Number(order.total_amount ?? 0),
        0
    );

    const monthName = now.toLocaleDateString("es-CL", { month: "long" });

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

    // Solo productos activos: los inactivos no se venden en la
    // tienda, así que su stock no requiere atención
    const activeProducts = products.filter((product) => product.active);

    const lowStockProducts = activeProducts.filter(
        (product) => product.stock > 0 && product.stock <= 3
    );

    const outOfStockProducts = activeProducts.filter(
        (product) => product.stock === 0
    );

    // Ya viene ordenado por stock ascendente (agotados primero)
    const criticalStock = activeProducts.filter(
        (product) => product.stock <= 3
    );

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

    // Pagados que hay que mover (mismo grupo que el filtro
    // "Por despachar" de /admin/pedidos)
    const ordersToShip = confirmedOrders + processingOrders;

    const orderStatusItems = [
        {
            label: "Pendientes",
            filter: "pendientes",
            value: pendingOrders,
            icon: Clock3,
            className: "text-[#ff9a1f]",
        },
        {
            label: "Confirmados",
            filter: "confirmed",
            value: confirmedOrders,
            icon: CheckCircle2,
            className: "text-[#00f0ff]",
        },
        {
            label: "Preparando",
            filter: "processing",
            value: processingOrders,
            icon: PackageCheck,
            className: "text-[#fcee0a]",
        },
        {
            label: "Enviados",
            filter: "shipped",
            value: shippedOrders,
            icon: Truck,
            className: "text-[#7fa0ff]",
        },
        {
            label: "Entregados",
            filter: "delivered",
            value: deliveredOrders,
            icon: CheckCircle2,
            className: "text-[#39ff88]",
        },
        {
            label: "Cancelados",
            filter: "cancelled",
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
        <section className="er-root">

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
            {/* POR DESPACHAR (solo si hay) */}
            {/* ================================= */}

            {ordersToShip > 0 && (
                <Link
                    to="/admin/pedidos?estado=por-despachar"
                    className="er-frame er-accent-yellow er-cut group mb-8 block"
                >
                    <div className="er-inner er-cut flex flex-wrap items-center justify-between gap-4 p-5">
                        <div className="flex items-center gap-4">
                            <PackageCheck
                                size={26}
                                className="shrink-0 text-[#fcee0a]"
                            />

                            <div>
                                <p className="text-xl font-bold uppercase tracking-wider text-white">
                                    {ordersToShip === 1
                                        ? "Tienes 1 pedido por despachar"
                                        : `Tienes ${ordersToShip} pedidos por despachar`}
                                </p>

                                <p className="er-mono mt-1 text-[11px] text-gray-500">
                                    Pagados, en estado Confirmado o En
                                    preparación.
                                </p>
                            </div>
                        </div>

                        <span className="er-mono flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#fcee0a] transition group-hover:text-white">
                            Ver pedidos
                            <ArrowRight size={13} />
                        </span>
                    </div>
                </Link>
            )}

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
                            Ventas de {monthName}
                        </p>

                        <p className="mt-1 text-4xl font-bold text-[#fcee0a]">
                            {formatClp(monthSales)}
                        </p>

                        <p className="er-mono mt-2 text-[11px] text-gray-500">
                            {monthPaidOrders.length} pagados este mes · total{" "}
                            {formatClp(paidSales)}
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
                            {ordersToShip} requieren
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

                {/* Columna izquierda: estados + acciones rápidas.
                    self-start: mide solo lo que ocupa su contenido,
                    sin estirarse a la altura del panel de inventario */}
                <div className="flex flex-col gap-6 self-start">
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
                                    <Link
                                        key={item.label}
                                        to={`/admin/pedidos?estado=${item.filter}`}
                                        className="block bg-[#0d0d16] p-5 transition hover:bg-[#12121e]"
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
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ================================= */}
                {/* ACCIONES RÁPIDAS */}
                {/* ================================= */}

                <div className="er-frame er-accent-yellow er-cut">
                    <div className="er-inner er-cut">
                        <div className="border-b border-[#fcee0a]/20 p-5">
                            <h2 className={panelTitle}>Acciones rápidas</h2>

                            <p className={panelSubtitle}>
                                Lo que más se usa, a un clic.
                            </p>
                        </div>

                        <div className="grid gap-3 p-5 sm:grid-cols-2">
                            <Link
                                to="/admin/catalogo/cartas?nuevo=1"
                                className="er-btn-primary er-cut-sm inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-bold uppercase tracking-widest"
                            >
                                <Plus size={16} />
                                Agregar single
                            </Link>

                            <Link
                                to="/admin/catalogo/sellados?nuevo=1"
                                className="er-btn-primary er-cut-sm inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-bold uppercase tracking-widest"
                            >
                                <Plus size={16} />
                                Agregar sellado
                            </Link>

                            <Link
                                to="/admin/inventario"
                                className="er-btn-ghost er-cut-sm inline-flex"
                            >
                                <span className="er-cut-sm inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-widest">
                                    <Boxes size={15} />
                                    Ajustar inventario
                                </span>
                            </Link>

                            <Link
                                to="/admin/imagenes"
                                className="er-btn-ghost er-cut-sm inline-flex"
                            >
                                <span className="er-cut-sm inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-widest">
                                    <ImagePlus size={15} />
                                    Subir imágenes
                                </span>
                            </Link>

                            {/* Mensajes de Contacto: destaca si hay sin leer */}
                            <Link
                                to="/admin/mensajes"
                                className="er-btn-ghost er-cut-sm inline-flex sm:col-span-2"
                            >
                                <span className="er-cut-sm inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-widest">
                                    <Mail size={15} />

                                    {unreadMessages > 0 ? (
                                        <>
                                            Mensajes sin leer
                                            <span className="er-mono bg-[#ff2a6d] px-2 py-0.5 text-[12px] text-black">
                                                {unreadMessages}
                                            </span>
                                        </>
                                    ) : (
                                        "Mensajes · al día"
                                    )}
                                </span>
                            </Link>
                        </div>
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
                                    <Link
                                        key={product.id}
                                        to={`/admin/inventario?producto=${product.id}`}
                                        title="Ajustar stock"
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
                                    </Link>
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
                                                    className={`er-cut-sm er-mono inline-flex px-3 py-1 text-[10px] uppercase tracking-widest ${getOrderStatusBadgeClass(
                                                        order.status
                                                    )}`}
                                                >
                                                    {getOrderStatusLabel(
                                                        order.status
                                                    )}
                                                </span>
                                            </td>

                                            <td className="er-mono px-5 py-4 text-xs text-gray-500">
                                                {formatDate(order.created_at)}
                                            </td>

                                            <td className="px-5 py-4 text-right text-xl font-bold text-white">
                                                {formatClp(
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
