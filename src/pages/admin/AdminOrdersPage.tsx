import { useMemo, useState } from "react";

import { ClipboardList, Search, Truck } from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";

import { useAdminOrders } from "../../hooks/admin/orders/useAdminOrders";
import { formatClp } from "../../utils/format";
import { getOrderStatusLabel, getOrderStatusBadgeClass } from "../../constants/orderStatus";

// Filtros que agrupan varios estados
const STATUS_GROUPS: Record<string, string[]> = {
    // Pagados que hay que mover: confirmar, preparar y despachar
    "por-despachar": ["confirmed", "processing"],
    pendientes: ["pending", "pending_payment"],
};

// Pestañas del filtro de estado (con su conteo)
const STATUS_TABS = [
    { value: "all", label: "Todos" },
    { value: "por-despachar", label: "Por despachar" },
    { value: "pendientes", label: "Pendientes" },
    { value: "confirmed", label: "Confirmado" },
    { value: "processing", label: "En preparación" },
    { value: "shipped", label: "Enviado" },
    { value: "delivered", label: "Entregado" },
    { value: "cancelled", label: "Cancelado" },
];

const matchesStatusFilter = (status: string, filter: string) =>
    filter === "all" ||
    (STATUS_GROUPS[filter]?.includes(status) ?? status === filter);

export const AdminOrdersPage = () => {
    // =====================================================
    // PEDIDOS
    // =====================================================

    const { data: orders = [], isLoading, isError } = useAdminOrders();

    // =====================================================
    // FILTROS
    // =====================================================

    const [search, setSearch] = useState("");

    // El estado va en la URL (?estado=...) para que el dashboard
    // pueda enlazar a una vista ya filtrada
    const [searchParams, setSearchParams] = useSearchParams();

    const statusFilter = searchParams.get("estado") ?? "all";

    const setStatusFilter = (value: string) => {
        setSearchParams(value === "all" ? {} : { estado: value }, {
            replace: true,
        });
    };

    // =====================================================
    // FECHA
    // =====================================================

    const formatDate = (value: string) => {
        return new Date(value).toLocaleDateString("es-CL", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // =====================================================
    // FILTRADO
    // =====================================================

    const filteredOrders = useMemo(() => {
        // Sin el "#" con que se muestra el número del pedido
        const normalizedSearch = search.trim().replace(/^#/, "").toLowerCase();

        return orders.filter((order) => {
            if (!matchesStatusFilter(order.status, statusFilter)) {
                return false;
            }

            if (!normalizedSearch) {
                return true;
            }

            const orderId = order.id.toLowerCase();

            const customerName = order.customer?.full_name?.toLowerCase() ?? "";

            const customerEmail = order.customer?.email?.toLowerCase() ?? "";

            const provider = order.shipping_provider?.toLowerCase() ?? "";

            return (
                orderId.includes(normalizedSearch) ||
                customerName.includes(normalizedSearch) ||
                customerEmail.includes(normalizedSearch) ||
                provider.includes(normalizedSearch)
            );
        });
    }, [orders, search, statusFilter]);

    // =====================================================
    // ESTADÍSTICAS
    // =====================================================

    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        (order) => order.status === "confirmed" || order.status === "processing"
    ).length;

    const shippedOrders = orders.filter(
        (order) => order.status === "shipped"
    ).length;

    const deliveredOrders = orders.filter(
        (order) => order.status === "delivered"
    ).length;

    const statusTabs = STATUS_TABS.map((tab) => ({
        ...tab,
        count: orders.filter((order) =>
            matchesStatusFilter(order.status, tab.value)
        ).length,
    }));

    // Un filtro de la URL sin pestaña propia (p. ej. ?estado=pending)
    const extraTab = STATUS_TABS.some((tab) => tab.value === statusFilter)
        ? null
        : {
              value: statusFilter,
              label: getOrderStatusLabel(statusFilter),
              count: filteredOrders.length,
          };

    const tabClass = (isActive: boolean) =>
        `er-mono er-cut-sm inline-flex items-center gap-2 px-3 py-2 text-[11px] uppercase tracking-widest transition-colors ${
            isActive
                ? "bg-[#00f0ff]/15 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.6)]"
                : "text-gray-500 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] hover:text-white"
        }`;

    const summaryItems = [
        {
            filter: "all",
            label: "Total pedidos",
            value: totalOrders,
            icon: ClipboardList,
            accent: "er-accent-yellow",
            text: "text-[#fcee0a]",
            code: "ORD.01",
        },
        {
            filter: "por-despachar",
            label: "Por preparar",
            value: pendingOrders,
            icon: ClipboardList,
            accent: "er-accent-cyan",
            text: "text-[#00f0ff]",
            code: "ORD.02",
        },
        {
            filter: "shipped",
            label: "Enviados",
            value: shippedOrders,
            icon: Truck,
            accent: "er-accent-pink",
            text: "text-[#ff2a6d]",
            code: "ORD.03",
        },
        {
            filter: "delivered",
            label: "Entregados",
            value: deliveredOrders,
            icon: Truck,
            accent: "er-accent-yellow",
            text: "text-[#39ff88]",
            code: "ORD.04",
        },
    ];

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const th =
        "er-mono px-5 py-4 text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70";

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando pedidos
                    <span className="er-blink">_</span>
                </p>
            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (isError) {
        return (
            <section className="er-root">

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar los pedidos.
                        </p>

                        <p className="er-mono mt-2 text-xs text-gray-500">
                            Revisa la consola y las políticas RLS de Supabase.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="er-root">

            {/* ================================= */}
            {/* ENCABEZADO */}
            {/* ================================= */}

            <div className="mb-8">
                <div className="flex items-center gap-3">
                    <div className="er-hazard h-3 w-16" />

                    <p className="er-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                        NetRunner // Administración
                    </p>
                </div>

                <h1
                    className="er-glitch mt-3 text-5xl font-bold uppercase tracking-wider text-white sm:text-6xl"
                    data-text="Pedidos"
                >
                    Pedidos
                </h1>

                <p className="er-mono mt-3 text-sm text-gray-400">
                    &gt; Gestiona las compras, despachos y estados de los
                    pedidos de NetRunner
                    <span className="er-blink text-[#fcee0a]">_</span>
                </p>
            </div>

            {/* ================================= */}
            {/* RESUMEN */}
            {/* ================================= */}

            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {summaryItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            type="button"
                            key={item.label}
                            onClick={() => setStatusFilter(item.filter)}
                            aria-pressed={statusFilter === item.filter}
                            className={`er-frame er-cut er-card w-full text-left ${item.accent}`}
                        >
                            <div className="er-inner er-cut p-5">
                                <div className="flex items-center justify-between">
                                    <Icon size={20} className={item.text} />

                                    <span className="er-mono text-[9px] text-gray-600">
                                        {item.code}
                                    </span>
                                </div>

                                <p className="er-mono mt-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                    {item.label}
                                </p>

                                <p
                                    className={`mt-1 text-4xl font-bold ${item.text}`}
                                >
                                    {item.value}
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* ================================= */}
            {/* FILTROS */}
            {/* ================================= */}

            <div className="er-frame er-accent-cyan er-cut mb-5">
                <div className="er-inner er-cut space-y-4 p-4">
                    <div className="relative">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00f0ff]/60"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Buscar #pedido, cliente, email o courier..."
                            className="er-input er-mono er-cut-sm w-full py-3 pl-10 pr-4 text-sm"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {[...statusTabs, ...(extraTab ? [extraTab] : [])].map(
                            (tab) => (
                                <button
                                    key={tab.value}
                                    type="button"
                                    onClick={() => setStatusFilter(tab.value)}
                                    aria-pressed={statusFilter === tab.value}
                                    className={tabClass(
                                        statusFilter === tab.value
                                    )}
                                >
                                    {tab.label}

                                    <span className="opacity-70">
                                        {tab.count}
                                    </span>
                                </button>
                            )
                        )}
                    </div>
                </div>
            </div>

            {/* ================================= */}
            {/* RESULTADOS */}
            {/* ================================= */}

            <div className="mb-3 flex items-center justify-between">
                <p className="er-mono text-[11px] uppercase tracking-widest text-gray-500">
                    &gt; {filteredOrders.length} pedido
                    {filteredOrders.length !== 1 ? "s" : ""} encontrado
                    {filteredOrders.length !== 1 ? "s" : ""}
                </p>
            </div>

            {/* ================================= */}
            {/* TABLA */}
            {/* ================================= */}

            <div className="er-frame er-accent-yellow er-cut">
                <div className="er-inner er-cut overflow-x-auto">
                    <table className="w-full min-w-[1050px] border-collapse">
                        <thead>
                            <tr className="border-b border-[#fcee0a]/20 bg-[#fcee0a]/[0.03]">
                                <th className={`${th} text-left`}>Pedido</th>

                                <th className={`${th} text-left`}>Fecha</th>

                                <th className={`${th} text-left`}>Cliente</th>

                                <th className={`${th} text-left`}>Envío</th>

                                <th className={`${th} text-left`}>Estado</th>

                                <th className={`${th} text-right`}>Total</th>

                                <th className={`${th} text-right`}>Acción</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredOrders.length > 0 ? (
                                filteredOrders.map((order) => (
                                    <tr
                                        key={order.id}
                                        className="er-row border-b border-white/5 last:border-b-0"
                                    >
                                        {/* PEDIDO */}

                                        <td className="px-5 py-5">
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

                                        {/* FECHA */}

                                        <td className="px-5 py-5">
                                            <p className="er-mono text-xs text-gray-500">
                                                {formatDate(order.created_at)}
                                            </p>
                                        </td>

                                        {/* CLIENTE */}

                                        <td className="px-5 py-5">
                                            <p className="text-base font-semibold uppercase tracking-wide text-gray-200">
                                                {order.customer?.full_name ??
                                                    "Sin nombre"}
                                            </p>

                                            <p className="er-mono mt-1 text-[11px] text-gray-600">
                                                {order.customer?.email ??
                                                    "Sin email"}
                                            </p>
                                        </td>

                                        {/* ENVÍO */}

                                        <td className="px-5 py-5">
                                            {order.shipping_provider ? (
                                                <>
                                                    <p className="text-sm font-semibold uppercase tracking-wide text-[#00f0ff]">
                                                        {order.shipping_provider}
                                                    </p>

                                                    <p className="er-mono mt-1 text-[10px] text-gray-600">
                                                        {order.shipping_service ??
                                                            "Sin servicio"}
                                                    </p>
                                                </>
                                            ) : (
                                                <p className="er-mono text-xs text-gray-700">
                                                    Sin información
                                                </p>
                                            )}
                                        </td>

                                        {/* ESTADO */}

                                        <td className="px-5 py-5">
                                            <span
                                                className={`er-cut-sm er-mono inline-flex px-3 py-1 text-[10px] uppercase tracking-widest ${getOrderStatusBadgeClass(
                                                    order.status
                                                )}`}
                                            >
                                                {getOrderStatusLabel(order.status)}
                                            </span>
                                        </td>

                                        {/* TOTAL */}

                                        <td className="px-5 py-5 text-right">
                                            <p className="text-xl font-bold text-white">
                                                {formatClp(
                                                    order.total_amount
                                                )}
                                            </p>
                                        </td>

                                        {/* ACCIÓN */}

                                        <td className="px-5 py-5 text-right">
                                            <Link
                                                to={`/admin/pedidos/${order.id}`}
                                                className="er-cut-sm er-mono inline-flex bg-[#fcee0a] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#00f0ff]"
                                            >
                                                Ver pedido
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-5 py-16 text-center"
                                    >
                                        <ClipboardList
                                            size={30}
                                            className="mx-auto text-gray-700"
                                        />

                                        <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                                            No encontramos pedidos
                                        </p>

                                        <p className="er-mono mt-2 text-xs text-gray-600">
                                            &gt; Prueba con otros filtros o
                                            términos de búsqueda
                                            <span className="er-blink">_</span>
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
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
