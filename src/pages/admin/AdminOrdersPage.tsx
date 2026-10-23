import {
    useMemo,
    useState,
} from "react";

import {
    ClipboardList,
    Search,
    Truck,
} from "lucide-react";

import {
    Link,
} from "react-router-dom";

import {
    useAdminOrders,
} from "../../hooks/admin/orders/useAdminOrders";

export const AdminOrdersPage = () => {
    // =====================================================
    // PEDIDOS
    // =====================================================

    const {
        data: orders = [],
        isLoading,
        isError,
    } = useAdminOrders();

    // =====================================================
    // FILTROS
    // =====================================================

    const [
        search,
        setSearch,
    ] = useState("");

    const [
        statusFilter,
        setStatusFilter,
    ] = useState(
        "all"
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
                day:
                    "2-digit",

                month:
                    "2-digit",

                year:
                    "numeric",

                hour:
                    "2-digit",

                minute:
                    "2-digit",
            }
        );
    };

    // =====================================================
    // ESTADO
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
                return "border-blue-400/20 bg-blue-400/5 text-blue-300";

            case "processing":
                return "border-yellow-400/20 bg-yellow-400/5 text-yellow-400";

            case "shipped":
                return "border-purple-400/20 bg-purple-400/5 text-purple-300";

            case "delivered":
                return "border-green-400/20 bg-green-400/5 text-green-300";

            case "cancelled":
                return "border-red-400/20 bg-red-400/5 text-red-400";

            case "pending":
            case "pending_payment":
                return "border-orange-400/20 bg-orange-400/5 text-orange-300";

            default:
                return "border-white/10 bg-white/[0.02] text-gray-400";
        }
    };

    // =====================================================
    // FILTRADO
    // =====================================================

    const filteredOrders =
        useMemo(
            () => {
                const normalizedSearch =
                    search
                        .trim()
                        .toLowerCase();

                return orders.filter(
                    (
                        order
                    ) => {
                        const matchesStatus =
                            statusFilter ===
                                "all" ||
                            order.status ===
                                statusFilter;

                        if (
                            !matchesStatus
                        ) {
                            return false;
                        }

                        if (
                            !normalizedSearch
                        ) {
                            return true;
                        }

                        const orderId =
                            order.id.toLowerCase();

                        const customerName =
                            order.customer
                                ?.full_name
                                ?.toLowerCase() ??
                            "";

                        const customerEmail =
                            order.customer
                                ?.email
                                ?.toLowerCase() ??
                            "";

                        const provider =
                            order.shipping_provider
                                ?.toLowerCase() ??
                            "";

                        return (
                            orderId.includes(
                                normalizedSearch
                            ) ||
                            customerName.includes(
                                normalizedSearch
                            ) ||
                            customerEmail.includes(
                                normalizedSearch
                            ) ||
                            provider.includes(
                                normalizedSearch
                            )
                        );
                    }
                );
            },
            [
                orders,
                search,
                statusFilter,
            ]
        );

    // =====================================================
    // ESTADÍSTICAS
    // =====================================================

    const totalOrders =
        orders.length;

    const pendingOrders =
        orders.filter(
            (
                order
            ) =>
                order.status ===
                    "confirmed" ||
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

    // =====================================================
    // CARGANDO
    // =====================================================

    if (
        isLoading
    ) {
        return (
            <section>

                <p className="text-sm text-gray-500">
                    Cargando pedidos...
                </p>

            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (
        isError
    ) {
        return (
            <section>

                <div className="border border-red-400/20 bg-red-400/[0.03] p-6">

                    <p className="text-sm font-bold text-red-400">
                        No pudimos cargar los pedidos.
                    </p>

                    <p className="mt-2 text-xs text-gray-600">
                        Revisa la consola y las políticas RLS de Supabase.
                    </p>

                </div>

            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section>

            {/* ================================= */}
            {/* ENCABEZADO */}
            {/* ================================= */}

            <div className="mb-8">

                <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                    Administración
                </p>

                <h1 className="mt-2 text-3xl font-black uppercase">
                    Pedidos
                </h1>

                <p className="mt-3 text-sm text-gray-500">
                    Gestiona las compras,
                    despachos y estados de los
                    pedidos de NetRunner.
                </p>

            </div>

            {/* ================================= */}
            {/* RESUMEN */}
            {/* ================================= */}

            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <div className="border border-white/10 bg-[#101416] p-5">

                    <ClipboardList
                        size={19}
                        className="text-yellow-400"
                    />

                    <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                        Total pedidos
                    </p>

                    <p className="mt-2 text-2xl font-black text-white">
                        {
                            totalOrders
                        }
                    </p>

                </div>

                <div className="border border-white/10 bg-[#101416] p-5">

                    <ClipboardList
                        size={19}
                        className="text-yellow-400"
                    />

                    <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                        Por preparar
                    </p>

                    <p className="mt-2 text-2xl font-black text-white">
                        {
                            pendingOrders
                        }
                    </p>

                </div>

                <div className="border border-white/10 bg-[#101416] p-5">

                    <Truck
                        size={19}
                        className="text-yellow-400"
                    />

                    <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                        Enviados
                    </p>

                    <p className="mt-2 text-2xl font-black text-white">
                        {
                            shippedOrders
                        }
                    </p>

                </div>

                <div className="border border-white/10 bg-[#101416] p-5">

                    <Truck
                        size={19}
                        className="text-yellow-400"
                    />

                    <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                        Entregados
                    </p>

                    <p className="mt-2 text-2xl font-black text-white">
                        {
                            deliveredOrders
                        }
                    </p>

                </div>

            </div>

            {/* ================================= */}
            {/* FILTROS */}
            {/* ================================= */}

            <div className="mb-5 flex flex-col gap-3 border border-white/10 bg-[#101416] p-4 lg:flex-row">

                <div className="relative flex-1">

                    <Search
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600"
                    />

                    <input
                        type="text"
                        value={
                            search
                        }
                        onChange={(
                            event
                        ) =>
                            setSearch(
                                event.target.value
                            )
                        }
                        placeholder="Buscar pedido, cliente, email o courier..."
                        className="w-full border border-white/10 bg-[#080B0D] py-3 pl-10 pr-4 text-sm text-white outline-none transition-colors placeholder:text-gray-700 focus:border-yellow-400/50"
                    />

                </div>

                <select
                    value={
                        statusFilter
                    }
                    onChange={(
                        event
                    ) =>
                        setStatusFilter(
                            event.target.value
                        )
                    }
                    className="border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none transition-colors focus:border-yellow-400/50"
                >
                    <option value="all">
                        Todos los estados
                    </option>

                    <option value="pending">
                        Pendiente
                    </option>

                    <option value="pending_payment">
                        Pendiente de pago
                    </option>

                    <option value="confirmed">
                        Confirmado
                    </option>

                    <option value="processing">
                        En preparación
                    </option>

                    <option value="shipped">
                        Enviado
                    </option>

                    <option value="delivered">
                        Entregado
                    </option>

                    <option value="cancelled">
                        Cancelado
                    </option>
                </select>

            </div>

            {/* ================================= */}
            {/* RESULTADOS */}
            {/* ================================= */}

            <div className="mb-3 flex items-center justify-between">

                <p className="text-xs text-gray-600">
                    {
                        filteredOrders.length
                    }{" "}
                    pedido
                    {filteredOrders.length !==
                    1
                        ? "s"
                        : ""}
                </p>

            </div>

            {/* ================================= */}
            {/* TABLA */}
            {/* ================================= */}

            <div className="overflow-x-auto border border-white/10 bg-[#101416]">

                <table className="w-full min-w-[1050px] border-collapse">

                    <thead>

                        <tr className="border-b border-white/10 bg-white/[0.01]">

                            <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Pedido
                            </th>

                            <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Fecha
                            </th>

                            <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Cliente
                            </th>

                            <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Envío
                            </th>

                            <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Estado
                            </th>

                            <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Total
                            </th>

                            <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Acción
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredOrders.length >
                        0 ? (
                            filteredOrders.map(
                                (
                                    order
                                ) => (
                                    <tr
                                        key={
                                            order.id
                                        }
                                        className="border-b border-white/5 transition-colors last:border-b-0 hover:bg-white/[0.02]"
                                    >

                                        {/* PEDIDO */}

                                        <td className="px-5 py-5">

                                            <p className="font-mono text-xs font-black text-yellow-400">
                                                #
                                                {order.id
                                                    .slice(
                                                        0,
                                                        8
                                                    )
                                                    .toUpperCase()}
                                            </p>

                                            {order.paid_at && (
                                                <p className="mt-1 text-[9px] font-black uppercase tracking-wider text-green-400">
                                                    Pagado
                                                </p>
                                            )}

                                        </td>

                                        {/* FECHA */}

                                        <td className="px-5 py-5">

                                            <p className="text-xs text-gray-400">
                                                {formatDate(
                                                    order.created_at
                                                )}
                                            </p>

                                        </td>

                                        {/* CLIENTE */}

                                        <td className="px-5 py-5">

                                            <p className="text-sm font-bold text-gray-300">
                                                {order.customer
                                                    ?.full_name ??
                                                    "Sin nombre"}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-600">
                                                {order.customer
                                                    ?.email ??
                                                    "Sin email"}
                                            </p>

                                        </td>

                                        {/* ENVÍO */}

                                        <td className="px-5 py-5">

                                            {order.shipping_provider ? (
                                                <>
                                                    <p className="text-xs font-bold text-gray-300">
                                                        {
                                                            order.shipping_provider
                                                        }
                                                    </p>

                                                    <p className="mt-1 text-[10px] text-gray-600">
                                                        {order.shipping_service ??
                                                            "Sin servicio"}
                                                    </p>
                                                </>
                                            ) : (
                                                <p className="text-xs text-gray-700">
                                                    Sin información
                                                </p>
                                            )}

                                        </td>

                                        {/* ESTADO */}

                                        <td className="px-5 py-5">

                                            <span
                                                className={`inline-flex border px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ${getStatusClasses(
                                                    order.status
                                                )}`}
                                            >
                                                {getStatusLabel(
                                                    order.status
                                                )}
                                            </span>

                                        </td>

                                        {/* TOTAL */}

                                        <td className="px-5 py-5 text-right">

                                            <p className="text-sm font-black text-gray-200">
                                                {formatCurrency(
                                                    order.total_amount
                                                )}
                                            </p>

                                        </td>

                                        {/* ACCIÓN */}

                                        <td className="px-5 py-5 text-right">

                                            <Link
                                                to={`/admin/pedidos/${order.id}`}
                                                className="inline-flex border border-yellow-400/30 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-yellow-400 transition-colors hover:bg-yellow-400 hover:text-black"
                                            >
                                                Ver pedido
                                            </Link>

                                        </td>

                                    </tr>
                                )
                            )
                        ) : (
                            <tr>

                                <td
                                    colSpan={
                                        7
                                    }
                                    className="px-5 py-16 text-center"
                                >

                                    <ClipboardList
                                        size={
                                            28
                                        }
                                        className="mx-auto text-gray-800"
                                    />

                                    <p className="mt-4 text-sm font-bold text-gray-500">
                                        No encontramos pedidos
                                    </p>

                                    <p className="mt-2 text-xs text-gray-700">
                                        Prueba con otros filtros o términos de búsqueda.
                                    </p>

                                </td>

                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </section>
    );
};