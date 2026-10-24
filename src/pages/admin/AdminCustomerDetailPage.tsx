import type { ReactNode } from "react";

import {
    ArrowLeft,
    Home,
    Mail,
    MapPin,
    Phone,
    ShoppingBag,
    User,
    type LucideIcon,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { useAdminCustomer } from "../../hooks/admin/customers/useAdminCustomer";

// ==========================================
// COMPONENTES DE APOYO
// ==========================================

type Accent = "yellow" | "cyan" | "pink";

const accentText: Record<Accent, string> = {
    yellow: "text-[#fcee0a]",
    cyan: "text-[#00f0ff]",
    pink: "text-[#ff2a6d]",
};

const accentBorder: Record<Accent, string> = {
    yellow: "border-[#fcee0a]/20",
    cyan: "border-[#00f0ff]/20",
    pink: "border-[#ff2a6d]/20",
};

const Panel = ({
    title,
    icon: Icon,
    accent = "cyan",
    code,
    description,
    children,
}: {
    title: string;
    icon?: LucideIcon;
    accent?: Accent;
    code?: string;
    description?: string;
    children: ReactNode;
}) => (
    <div className={`er-frame er-cut er-accent-${accent}`}>
        <div className="er-inner er-cut">
            <div
                className={`flex items-center justify-between border-b ${accentBorder[accent]} px-6 py-4`}
            >
                <div>
                    <div className="flex items-center gap-3">
                        {Icon && (
                            <Icon size={18} className={accentText[accent]} />
                        )}

                        <h2 className="text-xl font-bold uppercase tracking-wider text-white">
                            {title}
                        </h2>
                    </div>

                    {description && (
                        <p className="er-mono mt-1 text-[11px] text-gray-500">
                            {description}
                        </p>
                    )}
                </div>

                {code && (
                    <span className="er-mono text-[9px] text-gray-600">
                        {code}
                    </span>
                )}
            </div>

            {children}
        </div>
    </div>
);

export const AdminCustomerDetailPage = () => {
    const { customerId } = useParams<{
        customerId: string;
    }>();

    const {
        data: customer,
        isLoading,
        isError,
    } = useAdminCustomer(customerId);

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

    const backLink =
        "er-mono mb-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-500 transition-colors hover:text-[#fcee0a]";

    const fieldLabel =
        "er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500";

    if (isLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando cliente
                    <span className="er-blink">_</span>
                </p>
            </section>
        );
    }

    if (isError || !customer) {
        return (
            <section className="er-root">

                <Link to="/admin/clientes" className={backLink}>
                    <ArrowLeft size={15} />

                    Volver a clientes
                </Link>

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar este cliente.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    const orders = [...customer.orders].sort(
        (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    const paidOrders = orders.filter((order) => order.paid_at !== null);

    const totalPaid = paidOrders.reduce(
        (total, order) => total + Number(order.total_amount ?? 0),
        0
    );

    const summaryItems = [
        {
            label: "Pedidos",
            value: orders.length,
            icon: ShoppingBag,
            accent: "er-accent-yellow",
            text: "text-[#fcee0a]",
            code: "ORD.01",
        },
        {
            label: "Pedidos pagados",
            value: paidOrders.length,
            icon: ShoppingBag,
            accent: "er-accent-cyan",
            text: "text-[#39ff88]",
            code: "ORD.02",
        },
        {
            label: "Total pagado",
            value: formatMoney(totalPaid),
            icon: ShoppingBag,
            accent: "er-accent-yellow",
            text: "text-[#fcee0a]",
            code: "PAY.03",
        },
    ];

    return (
        <section className="er-root er-scan">

            <Link to="/admin/clientes" className={backLink}>
                <ArrowLeft size={15} />

                Volver a clientes
            </Link>

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div className="mb-8">
                <div className="flex items-center gap-3">
                    <div className="er-hazard h-3 w-16" />

                    <p className="er-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                        NetRunner // Cliente
                    </p>
                </div>

                <h1
                    className="er-glitch mt-3 text-5xl font-bold uppercase tracking-wider text-white sm:text-6xl"
                    data-text={customer.full_name ?? "Sin nombre"}
                >
                    {customer.full_name ?? "Sin nombre"}
                </h1>

                <p className="er-mono mt-3 text-sm text-gray-400">
                    &gt; Cliente registrado el {formatDate(customer.created_at)}
                    <span className="er-blink text-[#fcee0a]">_</span>
                </p>
            </div>

            {/* ================================= */}
            {/* RESUMEN */}
            {/* ================================= */}

            <div className="mb-7 grid gap-4 md:grid-cols-3">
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

            <div className="grid gap-7 xl:grid-cols-[360px_1fr]">
                {/* ================================= */}
                {/* COLUMNA CLIENTE */}
                {/* ================================= */}

                <div className="space-y-6">
                    <Panel
                        title="Datos del cliente"
                        icon={User}
                        accent="cyan"
                        code="USR.04"
                    >
                        <div className="space-y-5 p-6">
                            <div>
                                <p className={fieldLabel}>Nombre</p>

                                <p className="mt-1 text-lg font-semibold uppercase tracking-wide text-gray-200">
                                    {customer.full_name ?? "—"}
                                </p>
                            </div>

                            <div>
                                <div
                                    className={`${fieldLabel} flex items-center gap-2`}
                                >
                                    <Mail size={13} />

                                    <p>Correo</p>
                                </div>

                                <p className="er-mono mt-2 break-all text-sm text-[#00f0ff]/80">
                                    {customer.email ?? "—"}
                                </p>
                            </div>

                            <div>
                                <div
                                    className={`${fieldLabel} flex items-center gap-2`}
                                >
                                    <Phone size={13} />

                                    <p>Teléfono</p>
                                </div>

                                <p className="er-mono mt-2 text-sm text-gray-300">
                                    {customer.phone ?? "—"}
                                </p>
                            </div>

                            <div>
                                <p className={fieldLabel}>RUT</p>

                                <p className="er-mono mt-2 text-sm text-gray-300">
                                    {customer.rut ?? "—"}
                                </p>
                            </div>
                        </div>
                    </Panel>

                    {/* DIRECCIONES */}

                    <Panel
                        title="Direcciones"
                        icon={MapPin}
                        accent="pink"
                        code="ADR.05"
                    >
                        <div className="space-y-4 p-6">
                            {customer.addresses.length > 0 ? (
                                customer.addresses.map((address) => (
                                    <div
                                        key={address.id}
                                        className="er-cut-sm bg-[#07070d] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-2">
                                                <Home
                                                    size={14}
                                                    className="text-gray-500"
                                                />

                                                <p className="text-base font-semibold uppercase tracking-wide text-gray-200">
                                                    {address.recipient_name ??
                                                        customer.full_name ??
                                                        "Dirección"}
                                                </p>
                                            </div>

                                            {address.is_default && (
                                                <span className="er-cut-sm er-mono bg-[#fcee0a]/10 px-2 py-1 text-[9px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                                                    Principal
                                                </span>
                                            )}
                                        </div>

                                        <p className="er-mono mt-3 text-xs leading-5 text-gray-500">
                                            {address.address_line1}

                                            {address.address_line2 &&
                                                `, ${address.address_line2}`}

                                            <br />

                                            {address.city}

                                            {address.state &&
                                                `, ${address.state}`}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <p className="er-mono text-xs text-gray-500">
                                    &gt; Este cliente no tiene direcciones
                                    registradas
                                    <span className="er-blink">_</span>
                                </p>
                            )}
                        </div>
                    </Panel>
                </div>

                {/* ================================= */}
                {/* PEDIDOS */}
                {/* ================================= */}

                <Panel
                    title="Historial de pedidos"
                    description="Pedidos realizados por este cliente."
                    accent="yellow"
                    code="HST.06"
                >
                    {orders.length > 0 ? (
                        <div className="divide-y divide-white/5">
                            {orders.map((order) => (
                                <div
                                    key={order.id}
                                    className="flex flex-col gap-4 p-5 transition-colors hover:bg-[#fcee0a]/[0.04] lg:flex-row lg:items-center lg:justify-between"
                                >
                                    <div>
                                        <p className="er-mono text-sm text-[#fcee0a]">
                                            #
                                            {order.id
                                                .slice(0, 8)
                                                .toUpperCase()}
                                        </p>

                                        <p className="er-mono mt-2 text-xs text-gray-500">
                                            {formatDate(order.created_at)}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="er-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                            Estado
                                        </p>

                                        <span
                                            className={`er-cut-sm er-mono mt-1 inline-flex px-3 py-1 text-[10px] uppercase tracking-widest ${getStatusClass(
                                                order.status
                                            )}`}
                                        >
                                            {getStatusLabel(order.status)}
                                        </span>
                                    </div>

                                    <div>
                                        <p className="er-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                            Total
                                        </p>

                                        <p className="mt-1 text-2xl font-bold text-white">
                                            {formatMoney(
                                                Number(order.total_amount)
                                            )}
                                        </p>
                                    </div>

                                    <Link
                                        to={`/admin/pedidos/${order.id}`}
                                        className="er-cut-sm er-mono bg-[#fcee0a] px-4 py-2 text-center text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#00f0ff]"
                                    >
                                        Ver pedido
                                    </Link>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="er-mono p-8 text-center text-sm text-gray-500">
                            &gt; Este cliente todavía no tiene pedidos
                            <span className="er-blink">_</span>
                        </p>
                    )}
                </Panel>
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
