import {
    ArrowLeft,
    Home,
    Mail,
    MapPin,
    Phone,
    ShoppingBag,
    User,
} from "lucide-react";

import {
    Link,
    useParams,
} from "react-router-dom";

import {
    useAdminCustomer,
} from "../../hooks/admin/customers/useAdminCustomer";

export const AdminCustomerDetailPage =
    () => {
        const {
            customerId,
        } = useParams<{
            customerId: string;
        }>();

        const {
            data: customer,
            isLoading,
            isError,
        } =
            useAdminCustomer(
                customerId
            );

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

        if (
            isLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando cliente...
                </p>
            );
        }

        if (
            isError ||
            !customer
        ) {
            return (
                <section>

                    <Link
                        to="/admin/clientes"
                        className="inline-flex items-center gap-2 text-xs font-black uppercase text-gray-500 hover:text-yellow-400"
                    >
                        <ArrowLeft
                            size={15}
                        />

                        Volver a clientes
                    </Link>

                    <p className="mt-8 text-sm text-red-400">
                        No pudimos cargar este cliente.
                    </p>

                </section>
            );
        }

        const orders =
            [...customer.orders].sort(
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
            );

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

        return (
            <section>

                <Link
                    to="/admin/clientes"
                    className="mb-7 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-500 hover:text-yellow-400"
                >
                    <ArrowLeft
                        size={15}
                    />

                    Volver a clientes
                </Link>

                {/* HEADER */}

                <div className="mb-8">

                    <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                        Cliente
                    </p>

                    <h1 className="mt-2 text-3xl font-black text-white">
                        {customer.full_name ??
                            "Sin nombre"}
                    </h1>

                    <p className="mt-3 text-sm text-gray-600">
                        Cliente registrado el{" "}
                        {formatDate(
                            customer.created_at
                        )}
                    </p>

                </div>

                {/* RESUMEN */}

                <div className="mb-7 grid gap-4 md:grid-cols-3">

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <ShoppingBag
                            size={18}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase text-gray-600">
                            Pedidos
                        </p>

                        <p className="mt-2 text-2xl font-black">
                            {
                                orders.length
                            }
                        </p>

                    </div>

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <ShoppingBag
                            size={18}
                            className="text-green-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase text-gray-600">
                            Pedidos pagados
                        </p>

                        <p className="mt-2 text-2xl font-black">
                            {
                                paidOrders.length
                            }
                        </p>

                    </div>

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <ShoppingBag
                            size={18}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase text-gray-600">
                            Total pagado
                        </p>

                        <p className="mt-2 text-2xl font-black">
                            {formatMoney(
                                totalPaid
                            )}
                        </p>

                    </div>

                </div>

                <div className="grid gap-7 xl:grid-cols-[360px_1fr]">

                    {/* COLUMNA CLIENTE */}

                    <div className="space-y-6">

                        <div className="border border-white/10 bg-[#101416] p-6">

                            <div className="flex items-center gap-2">

                                <User
                                    size={17}
                                    className="text-yellow-400"
                                />

                                <h2 className="text-sm font-black uppercase">
                                    Datos del cliente
                                </h2>

                            </div>

                            <div className="mt-6 space-y-5">

                                <div>

                                    <p className="text-[10px] font-black uppercase text-gray-600">
                                        Nombre
                                    </p>

                                    <p className="mt-1 text-sm text-gray-300">
                                        {customer.full_name ??
                                            "—"}
                                    </p>

                                </div>

                                <div>

                                    <div className="flex items-center gap-2 text-gray-600">

                                        <Mail
                                            size={13}
                                        />

                                        <p className="text-[10px] font-black uppercase">
                                            Correo
                                        </p>

                                    </div>

                                    <p className="mt-2 text-sm text-gray-300">
                                        {customer.email ??
                                            "—"}
                                    </p>

                                </div>

                                <div>

                                    <div className="flex items-center gap-2 text-gray-600">

                                        <Phone
                                            size={13}
                                        />

                                        <p className="text-[10px] font-black uppercase">
                                            Teléfono
                                        </p>

                                    </div>

                                    <p className="mt-2 text-sm text-gray-300">
                                        {customer.phone ??
                                            "—"}
                                    </p>

                                </div>

                                <div>

                                    <p className="text-[10px] font-black uppercase text-gray-600">
                                        RUT
                                    </p>

                                    <p className="mt-2 font-mono text-sm text-gray-300">
                                        {customer.rut ??
                                            "—"}
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* DIRECCIONES */}

                        <div className="border border-white/10 bg-[#101416] p-6">

                            <div className="flex items-center gap-2">

                                <MapPin
                                    size={17}
                                    className="text-yellow-400"
                                />

                                <h2 className="text-sm font-black uppercase">
                                    Direcciones
                                </h2>

                            </div>

                            <div className="mt-6 space-y-4">

                                {customer.addresses
                                    .length >
                                0 ? (
                                    customer.addresses.map(
                                        (
                                            address
                                        ) => (
                                            <div
                                                key={
                                                    address.id
                                                }
                                                className="border border-white/10 bg-[#080B0D] p-4"
                                            >

                                                <div className="flex items-center justify-between gap-3">

                                                    <div className="flex items-center gap-2">

                                                        <Home
                                                            size={13}
                                                            className="text-gray-600"
                                                        />

                                                        <p className="text-xs font-bold text-gray-300">
                                                            {address.recipient_name ??
                                                                customer.full_name ??
                                                                "Dirección"}
                                                        </p>

                                                    </div>

                                                    {address.is_default && (
                                                        <span className="border border-yellow-400/20 px-2 py-1 text-[8px] font-black uppercase text-yellow-400">
                                                            Principal
                                                        </span>
                                                    )}

                                                </div>

                                                <p className="mt-3 text-xs leading-5 text-gray-500">
                                                    {
                                                        address.address_line1
                                                    }

                                                    {address.address_line2 &&
                                                        `, ${address.address_line2}`}

                                                    <br />

                                                    {
                                                        address.city
                                                    }

                                                    {address.state &&
                                                        `, ${address.state}`}
                                                </p>

                                            </div>
                                        )
                                    )
                                ) : (
                                    <p className="text-xs text-gray-600">
                                        Este cliente no tiene direcciones registradas.
                                    </p>
                                )}

                            </div>

                        </div>

                    </div>

                    {/* PEDIDOS */}

                    <div className="border border-white/10 bg-[#101416]">

                        <div className="border-b border-white/10 p-5">

                            <h2 className="text-sm font-black uppercase">
                                Historial de pedidos
                            </h2>

                            <p className="mt-2 text-xs text-gray-600">
                                Pedidos realizados por este cliente.
                            </p>

                        </div>

                        {orders.length >
                        0 ? (
                            <div className="divide-y divide-white/5">

                                {orders.map(
                                    (
                                        order
                                    ) => (
                                        <div
                                            key={
                                                order.id
                                            }
                                            className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between"
                                        >

                                            <div>

                                                <p className="font-mono text-xs font-bold text-gray-300">
                                                    #
                                                    {order.id
                                                        .slice(
                                                            0,
                                                            8
                                                        )
                                                        .toUpperCase()}
                                                </p>

                                                <p className="mt-2 text-xs text-gray-600">
                                                    {formatDate(
                                                        order.created_at
                                                    )}
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-[9px] font-black uppercase text-gray-600">
                                                    Estado
                                                </p>

                                                <p className="mt-1 text-xs font-bold uppercase text-gray-300">
                                                    {getStatusLabel(
                                                        order.status
                                                    )}
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-[9px] font-black uppercase text-gray-600">
                                                    Total
                                                </p>

                                                <p className="mt-1 text-sm font-black text-white">
                                                    {formatMoney(
                                                        Number(
                                                            order.total_amount
                                                        )
                                                    )}
                                                </p>

                                            </div>

                                            <Link
                                                to={`/admin/pedidos/${order.id}`}
                                                className="border border-yellow-400/20 px-4 py-2 text-center text-[9px] font-black uppercase tracking-wider text-yellow-400 hover:bg-yellow-400 hover:text-black"
                                            >
                                                Ver pedido
                                            </Link>

                                        </div>
                                    )
                                )}

                            </div>
                        ) : (
                            <p className="p-8 text-center text-sm text-gray-600">
                                Este cliente todavía no tiene pedidos.
                            </p>
                        )}

                    </div>

                </div>

            </section>
        );
    };