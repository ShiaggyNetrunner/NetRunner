import {
    ChevronRight,
    Heart,
    LogOut,
    MapPin,
    Package,
    UserRound,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { supabase } from "../utils/client";
import { useAuthStore } from "../store/auth.store";

const accountLinks = [
    {
        to: "/mi-cuenta/perfil",
        label: "Perfil",
        icon: UserRound,
    },
    {
        to: "/mi-cuenta/direcciones",
        label: "Direcciones",
        icon: MapPin,
    },
    {
        to: "/mi-cuenta/pedidos",
        label: "Mis pedidos",
        icon: Package,
    },
    {
        to: "/mi-cuenta/favoritos",
        label: "Favoritos",
        icon: Heart,
    },
];

const accountCards = [
    {
        to: "/mi-cuenta/perfil",
        title: "Mi perfil",
        description: "Revisa y modifica tus datos personales.",
        icon: UserRound,
        tone: "is-yellow",
        code: "ACC.01",
    },
    {
        to: "/mi-cuenta/direcciones",
        title: "Direcciones",
        description: "Administra tus direcciones de despacho.",
        icon: MapPin,
        tone: "is-cyan",
        code: "ACC.02",
    },
    {
        to: "/mi-cuenta/pedidos",
        title: "Mis pedidos",
        description: "Consulta tus compras y el estado de cada pedido.",
        icon: Package,
        tone: "is-pink",
        code: "ACC.03",
    },
    {
        to: "/mi-cuenta/favoritos",
        title: "Favoritos",
        description: "Las cartas y productos que guardaste.",
        icon: Heart,
        tone: "is-yellow",
        code: "ACC.04",
    },
];

export const AccountPage = () => {
    const navigate = useNavigate();

    const user = useAuthStore((state) => state.user);

    const firstName =
        typeof user?.user_metadata?.first_name === "string"
            ? user.user_metadata.first_name
            : "";

    const lastName =
        typeof user?.user_metadata?.last_name === "string"
            ? user.user_metadata.last_name
            : "";

    const fullName = `${firstName} ${lastName}`.trim() || "Usuario NetRunner";

    const email = user?.email ?? "Sin correo";

    // =====================================================
    // CERRAR SESIÓN
    // =====================================================

    const handleSignOut = async () => {
        try {
            const { error } = await supabase.auth.signOut();

            if (error) {
                throw error;
            }

            toast.success("Sesión cerrada correctamente");

            navigate("/");
        } catch (error) {
            console.error("Error cerrando sesión:", error);

            toast.error("No se pudo cerrar la sesión.");
        }
    };

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-dashed border-[#00f0ff]/25 pb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            NetRunner
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Mi{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="cuenta"
                        >
                            cuenta
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Administra tu información, direcciones de despacho
                        y revisa el estado de tus pedidos
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
                    {/* ================================= */}
                    {/* INFORMACIÓN DEL USUARIO */}
                    {/* ================================= */}

                    <aside className="h-fit">
                        <div className="er-ac-frame is-cyan nr-cut">
                            <div className="er-ac-inner nr-cut">
                                {/* Perfil superior */}
                                <div className="relative border-b border-white/10 p-6">
                                    <span className="nr-mono absolute right-6 top-3 text-[12px] text-gray-600">
                                        USR.00
                                    </span>

                                    <div className="nr-cut-sm mb-5 flex h-16 w-16 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                                        <UserRound
                                            size={28}
                                            className="text-[#fcee0a]"
                                        />
                                    </div>

                                    <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                        // Cuenta
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold uppercase leading-none tracking-wide text-white">
                                        {fullName}
                                    </h2>

                                    <p className="nr-mono mt-2 break-all text-sm text-[#00f0ff]/80">
                                        {email}
                                    </p>
                                </div>

                                {/* Navegación */}
                                <nav className="p-3">
                                    {accountLinks.map((link, index) => {
                                        const Icon = link.icon;

                                        return (
                                            <Link
                                                key={link.to}
                                                to={link.to}
                                                className={`er-ac-nav flex items-center justify-between gap-4 px-3 py-4 text-lg font-semibold uppercase tracking-wide text-gray-300 ${
                                                    index <
                                                    accountLinks.length - 1
                                                        ? "border-b border-white/5"
                                                        : ""
                                                }`}
                                            >
                                                <span className="flex items-center gap-3">
                                                    <Icon
                                                        size={18}
                                                        className="er-ac-nav-icon text-gray-500 transition-colors"
                                                    />

                                                    {link.label}
                                                </span>

                                                <ChevronRight
                                                    size={16}
                                                    className="text-gray-600"
                                                />
                                            </Link>
                                        );
                                    })}
                                </nav>

                                {/* Logout */}
                                <div className="border-t border-white/10 p-4">
                                    <button
                                        type="button"
                                        onClick={handleSignOut}
                                        className="er-ac-logout nr-cut-sm nr-mono flex w-full items-center justify-center gap-2 px-4 py-3 text-[11px] uppercase tracking-widest"
                                    >
                                        <LogOut size={16} />

                                        Cerrar sesión
                                    </button>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* ================================= */}
                    {/* CONTENIDO PRINCIPAL */}
                    {/* ================================= */}

                    <div>
                        <div className="mb-7">
                            <p className="nr-mono mb-2 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                // Bienvenido
                            </p>

                            <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                                Hola, {firstName || "Runner"}
                            </h2>

                            <p className="nr-mono mt-3 text-sm leading-6 text-gray-400">
                                &gt; Desde aquí puedes administrar toda la
                                información relacionada con tu cuenta
                            </p>
                        </div>

                        {/* ================================= */}
                        {/* TARJETAS */}
                        {/* ================================= */}

                        <div className="grid gap-5 md:grid-cols-2">
                            {accountCards.map((card) => {
                                const Icon = card.icon;

                                return (
                                    <Link
                                        key={card.to}
                                        to={card.to}
                                        className={`er-ac-frame er-ac-card nr-cut ${card.tone}`}
                                    >
                                        <div className="er-ac-inner nr-cut p-6">
                                            <span className="nr-code nr-mono absolute right-6 top-3 text-[12px]">
                                                {card.code}
                                            </span>

                                            <div className="nr-icon nr-cut-sm mb-6 flex h-11 w-11 items-center justify-center">
                                                <Icon size={21} />
                                            </div>

                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <h3 className="text-2xl font-bold uppercase tracking-wide">
                                                        {card.title}
                                                    </h3>

                                                    <p className="mt-2 text-base leading-6 text-gray-400">
                                                        {card.description}
                                                    </p>
                                                </div>

                                                <ChevronRight
                                                    size={18}
                                                    className="er-ac-chevron mt-1 shrink-0 text-gray-600"
                                                />
                                            </div>

                                            <div className="er-ac-bar" />
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* ================================= */}
                        {/* INFORMACIÓN DE LA CUENTA */}
                        {/* ================================= */}

                        <div className="er-ac-frame is-yellow nr-cut mt-8">
                            <div className="er-ac-inner nr-cut p-6">
                                <p className="nr-mono mb-4 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Información de la cuenta
                                </p>

                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div>
                                        <p className="nr-mono text-[12px] uppercase tracking-[0.2em] text-gray-500">
                                            Nombre
                                        </p>

                                        <p className="mt-1 text-xl font-semibold uppercase tracking-wide text-gray-200">
                                            {fullName}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="nr-mono text-[12px] uppercase tracking-[0.2em] text-gray-500">
                                            Correo electrónico
                                        </p>

                                        <p className="nr-mono mt-2 break-all text-sm text-gray-300">
                                            {email}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
