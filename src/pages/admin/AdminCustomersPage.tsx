import {
    useMemo,
    useState,
} from "react";

import {
    Eye,
    Search,
    ShoppingBag,
    UserCheck,
    UserPlus,
    Users,
} from "lucide-react";

import {
    Link,
} from "react-router-dom";

import {
    useAdminCustomers,
} from "../../hooks/admin/customers/useAdminCustomers";

export const AdminCustomersPage =
    () => {
        const {
            data: customers = [],
            isLoading,
            isError,
        } =
            useAdminCustomers();

        const [
            search,
            setSearch,
        ] = useState("");

        // ==========================================
        // FORMATO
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
                ).toLocaleDateString(
                    "es-CL"
                );
            };

        // ==========================================
        // MÉTRICAS
        // ==========================================

        const totalCustomers =
            customers.length;

        const customersWithOrders =
            customers.filter(
                (
                    customer
                ) =>
                    customer.orders
                        .length >
                    0
            ).length;

        const customersWithoutOrders =
            customers.filter(
                (
                    customer
                ) =>
                    customer.orders
                        .length ===
                    0
            ).length;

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
        // FILTRADO
        // ==========================================

        const filteredCustomers =
            useMemo(
                () => {
                    const query =
                        search
                            .trim()
                            .toLowerCase();

                    if (
                        !query
                    ) {
                        return customers;
                    }

                    return customers.filter(
                        (
                            customer
                        ) => {
                            const values =
                                [
                                    customer.full_name,
                                    customer.email,
                                    customer.phone,
                                    customer.rut,
                                ];

                            return values.some(
                                (
                                    value
                                ) =>
                                    value
                                        ?.toLowerCase()
                                        .includes(
                                            query
                                        )
                            );
                        }
                    );
                },
                [
                    customers,
                    search,
                ]
            );

        // ==========================================
        // LOADING
        // ==========================================

        if (
            isLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando clientes...
                </p>
            );
        }

        // ==========================================
        // ERROR
        // ==========================================

        if (
            isError
        ) {
            return (
                <div className="border border-red-400/20 bg-red-400/[0.03] p-6">

                    <p className="text-sm font-bold text-red-400">
                        No pudimos cargar los clientes.
                    </p>

                </div>
            );
        }

        return (
            <section>

                {/* ================================= */}
                {/* HEADER */}
                {/* ================================= */}

                <div className="mb-8">

                    <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                        Administración
                    </p>

                    <h1 className="mt-2 text-3xl font-black uppercase">
                        Clientes
                    </h1>

                    <p className="mt-3 text-sm text-gray-500">
                        Consulta los clientes registrados,
                        su actividad y sus pedidos.
                    </p>

                </div>

                {/* ================================= */}
                {/* MÉTRICAS */}
                {/* ================================= */}

                <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <Users
                            size={19}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Total clientes
                        </p>

                        <p className="mt-2 text-2xl font-black text-white">
                            {
                                totalCustomers
                            }
                        </p>

                    </div>

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <UserCheck
                            size={19}
                            className="text-green-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Con pedidos
                        </p>

                        <p className="mt-2 text-2xl font-black text-white">
                            {
                                customersWithOrders
                            }
                        </p>

                    </div>

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <ShoppingBag
                            size={19}
                            className="text-gray-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Sin pedidos
                        </p>

                        <p className="mt-2 text-2xl font-black text-white">
                            {
                                customersWithoutOrders
                            }
                        </p>

                    </div>

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <UserPlus
                            size={19}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Nuevos · 30 días
                        </p>

                        <p className="mt-2 text-2xl font-black text-white">
                            {
                                newCustomers
                            }
                        </p>

                    </div>

                </div>

                {/* ================================= */}
                {/* BUSCADOR */}
                {/* ================================= */}

                <div className="mb-5 border border-white/10 bg-[#101416] p-4">

                    <div className="relative">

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
                            placeholder="Buscar por nombre, correo, teléfono o RUT..."
                            className="w-full border border-white/10 bg-[#080B0D] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                        />

                    </div>

                </div>

                {/* ================================= */}
                {/* TABLA */}
                {/* ================================= */}

                <div className="overflow-x-auto border border-white/10 bg-[#101416]">

                    <table className="w-full min-w-[1100px]">

                        <thead>

                            <tr className="border-b border-white/10">

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Cliente
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Contacto
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    RUT
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Pedidos
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Total pagado
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Último pedido
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Acción
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredCustomers.map(
                                (
                                    customer
                                ) => {
                                    const orders =
                                        customer.orders ??
                                        [];

                                    const paidOrders =
                                        orders.filter(
                                            (
                                                order
                                            ) =>
                                                order.paid_at !==
                                                null
                                        );

                                    const totalPaid =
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

                                    const lastOrder =
                                        [...orders]
                                            .sort(
                                                (
                                                    a,
                                                    b
                                                ) =>
                                                    new Date(
                                                        b.created_at
                                                    ).getTime() -
                                                    new Date(
                                                        a.created_at
                                                    ).getTime()
                                            )[0] ??
                                        null;

                                    return (
                                        <tr
                                            key={
                                                customer.id
                                            }
                                            className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
                                        >

                                            {/* CLIENTE */}

                                            <td className="px-5 py-4">

                                                <div>

                                                    <p className="text-sm font-bold text-gray-200">
                                                        {customer.full_name ??
                                                            "Sin nombre"}
                                                    </p>

                                                    <p className="mt-1 text-[10px] text-gray-700">
                                                        Registro:{" "}
                                                        {formatDate(
                                                            customer.created_at
                                                        )}
                                                    </p>

                                                </div>

                                            </td>

                                            {/* CONTACTO */}

                                            <td className="px-5 py-4">

                                                <p className="text-xs text-gray-300">
                                                    {customer.email ??
                                                        "—"}
                                                </p>

                                                <p className="mt-1 text-[10px] text-gray-600">
                                                    {customer.phone ??
                                                        "Sin teléfono"}
                                                </p>

                                            </td>

                                            {/* RUT */}

                                            <td className="px-5 py-4 font-mono text-xs text-gray-400">
                                                {customer.rut ??
                                                    "—"}
                                            </td>

                                            {/* PEDIDOS */}

                                            <td className="px-5 py-4 text-right">

                                                <span className="text-sm font-black text-white">
                                                    {
                                                        orders.length
                                                    }
                                                </span>

                                            </td>

                                            {/* TOTAL */}

                                            <td className="px-5 py-4 text-right">

                                                <span className="text-sm font-black text-gray-200">
                                                    {formatMoney(
                                                        totalPaid
                                                    )}
                                                </span>

                                            </td>

                                            {/* ÚLTIMO */}

                                            <td className="px-5 py-4 text-xs text-gray-500">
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
                                                        className="inline-flex items-center gap-2 border border-yellow-400/20 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-yellow-400 transition-colors hover:bg-yellow-400 hover:text-black"
                                                    >
                                                        <Eye
                                                            size={13}
                                                        />

                                                        Ver
                                                    </Link>

                                                </div>

                                            </td>

                                        </tr>
                                    );
                                }
                            )}

                        </tbody>

                    </table>

                    {filteredCustomers.length ===
                        0 && (
                        <div className="py-16 text-center">

                            <Users
                                size={28}
                                className="mx-auto text-gray-800"
                            />

                            <p className="mt-4 text-sm font-bold text-gray-500">
                                No encontramos clientes.
                            </p>

                        </div>
                    )}

                </div>

            </section>
        );
    };