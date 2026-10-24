import { useMemo, useState } from "react";

import {
    Eye,
    Search,
    ShoppingBag,
    UserCheck,
    UserPlus,
    Users,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAdminCustomers } from "../../hooks/admin/customers/useAdminCustomers";

export const AdminCustomersPage = () => {
    const { data: customers = [], isLoading, isError } = useAdminCustomers();

    const [search, setSearch] = useState("");

    // ==========================================
    // FORMATO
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

        return new Date(value).toLocaleDateString("es-CL");
    };

    // ==========================================
    // MÉTRICAS
    // ==========================================

    const totalCustomers = customers.length;

    const customersWithOrders = customers.filter(
        (customer) => customer.orders.length > 0
    ).length;

    const customersWithoutOrders = customers.filter(
        (customer) => customer.orders.length === 0
    ).length;

    const thirtyDaysAgo = new Date();

    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const newCustomers = customers.filter(
        (customer) => new Date(customer.created_at) >= thirtyDaysAgo
    ).length;

    const summaryItems = [
        {
            label: "Total clientes",
            value: totalCustomers,
            icon: Users,
            accent: "er-accent-yellow",
            text: "text-[#fcee0a]",
            code: "USR.01",
        },
        {
            label: "Con pedidos",
            value: customersWithOrders,
            icon: UserCheck,
            accent: "er-accent-cyan",
            text: "text-[#39ff88]",
            code: "USR.02",
        },
        {
            label: "Sin pedidos",
            value: customersWithoutOrders,
            icon: ShoppingBag,
            accent: "er-accent-pink",
            text: "text-gray-300",
            code: "USR.03",
        },
        {
            label: "Nuevos · 30 días",
            value: newCustomers,
            icon: UserPlus,
            accent: "er-accent-yellow",
            text: "text-[#00f0ff]",
            code: "USR.04",
        },
    ];

    // ==========================================
    // FILTRADO
    // ==========================================

    const filteredCustomers = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return customers;
        }

        return customers.filter((customer) => {
            const values = [
                customer.full_name,
                customer.email,
                customer.phone,
                customer.rut,
            ];

            return values.some((value) => value?.toLowerCase().includes(query));
        });
    }, [customers, search]);

    // ==========================================
    // CLASES REUTILIZABLES
    // ==========================================

    const th =
        "er-mono px-5 py-4 text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70";

    // ==========================================
    // LOADING
    // ==========================================

    if (isLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando clientes
                    <span className="er-blink">_</span>
                </p>
            </section>
        );
    }

    // ==========================================
    // ERROR
    // ==========================================

    if (isError) {
        return (
            <section className="er-root">

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar los clientes.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="er-root er-scan">

            {/* ================================= */}
            {/* HEADER */}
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
                    data-text="Clientes"
                >
                    Clientes
                </h1>

                <p className="er-mono mt-3 text-sm text-gray-400">
                    &gt; Consulta los clientes registrados, su actividad y sus
                    pedidos
                    <span className="er-blink text-[#fcee0a]">_</span>
                </p>
            </div>

            {/* ================================= */}
            {/* MÉTRICAS */}
            {/* ================================= */}

            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {summaryItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.label}
                            className={`er-frame er-cut ${item.accent}`}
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
                        </div>
                    );
                })}
            </div>

            {/* ================================= */}
            {/* BUSCADOR */}
            {/* ================================= */}

            <div className="er-frame er-accent-cyan er-cut mb-5">
                <div className="er-inner er-cut p-4">
                    <div className="relative">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00f0ff]/60"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Buscar por nombre, correo, teléfono o RUT..."
                            className="er-input er-mono er-cut-sm w-full py-3 pl-10 pr-4 text-sm"
                        />
                    </div>
                </div>
            </div>

            {/* ================================= */}
            {/* TABLA */}
            {/* ================================= */}

            <div className="er-frame er-accent-yellow er-cut">
                <div className="er-inner er-cut overflow-x-auto">
                    <table className="w-full min-w-[1100px]">
                        <thead>
                            <tr className="border-b border-[#fcee0a]/20 bg-[#fcee0a]/[0.03]">
                                <th className={`${th} text-left`}>Cliente</th>

                                <th className={`${th} text-left`}>Contacto</th>

                                <th className={`${th} text-left`}>RUT</th>

                                <th className={`${th} text-right`}>Pedidos</th>

                                <th className={`${th} text-right`}>
                                    Total pagado
                                </th>

                                <th className={`${th} text-left`}>
                                    Último pedido
                                </th>

                                <th className={`${th} text-right`}>Acción</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCustomers.map((customer) => {
                                const orders = customer.orders ?? [];

                                const paidOrders = orders.filter(
                                    (order) => order.paid_at !== null
                                );

                                const totalPaid = paidOrders.reduce(
                                    (total, order) =>
                                        total + Number(order.total_amount ?? 0),
                                    0
                                );

                                const lastOrder =
                                    [...orders].sort(
                                        (a, b) =>
                                            new Date(b.created_at).getTime() -
                                            new Date(a.created_at).getTime()
                                    )[0] ?? null;

                                return (
                                    <tr
                                        key={customer.id}
                                        className="er-row border-b border-white/5 last:border-0"
                                    >
                                        {/* CLIENTE */}

                                        <td className="px-5 py-4">
                                            <div>
                                                <p className="text-xl font-semibold uppercase tracking-wide text-gray-100">
                                                    {customer.full_name ??
                                                        "Sin nombre"}
                                                </p>

                                                <p className="er-mono mt-1 text-[10px] text-gray-600">
                                                    Registro:{" "}
                                                    {formatDate(
                                                        customer.created_at
                                                    )}
                                                </p>
                                            </div>
                                        </td>

                                        {/* CONTACTO */}

                                        <td className="px-5 py-4">
                                            <p className="er-mono text-xs text-[#00f0ff]/80">
                                                {customer.email ?? "—"}
                                            </p>

                                            <p className="er-mono mt-1 text-[10px] text-gray-500">
                                                {customer.phone ??
                                                    "Sin teléfono"}
                                            </p>
                                        </td>

                                        {/* RUT */}

                                        <td className="er-mono px-5 py-4 text-xs text-gray-400">
                                            {customer.rut ?? "—"}
                                        </td>

                                        {/* PEDIDOS */}

                                        <td className="px-5 py-4 text-right">
                                            <span className="text-2xl font-bold text-white">
                                                {orders.length}
                                            </span>
                                        </td>

                                        {/* TOTAL */}

                                        <td className="px-5 py-4 text-right">
                                            <span className="text-xl font-bold text-[#fcee0a]">
                                                {formatMoney(totalPaid)}
                                            </span>
                                        </td>

                                        {/* ÚLTIMO */}

                                        <td className="er-mono px-5 py-4 text-xs text-gray-500">
                                            {lastOrder
                                                ? formatDate(
                                                      lastOrder.created_at
                                                  )
                                                : "Sin pedidos"}
                                        </td>

                                        {/* ACCIÓN */}

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end">
                                                <Link
                                                    to={`/admin/clientes/${customer.id}`}
                                                    className="er-cut-sm er-mono inline-flex items-center gap-2 bg-[#fcee0a] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#00f0ff]"
                                                >
                                                    <Eye size={13} />

                                                    Ver
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    {filteredCustomers.length === 0 && (
                        <div className="py-16 text-center">
                            <Users
                                size={30}
                                className="mx-auto text-gray-700"
                            />

                            <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                                No encontramos clientes
                            </p>

                            <p className="er-mono mt-2 text-xs text-gray-600">
                                &gt; Prueba con otro término de búsqueda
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
