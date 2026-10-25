import { ChevronRight, LogOut, MapPin, Package, UserRound } from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { supabase } from "../utils/client";
import { useAuthStore } from "../store/auth.store";

// ==========================================
// ESTILOS CYBERPUNK: MI CUENTA
// Autocontenido (clases er-ac-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const accountStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-ac {
    font-family: 'Rajdhani', sans-serif;
}

.er-ac-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-ac-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 18px) 0,
        100% 18px,
        100% 100%,
        18px 100%,
        0 calc(100% - 18px)
    );
}

.er-ac-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-ac-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Título con glitch */
.er-ac-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-ac-skew 4s infinite steps(1);
}

.er-ac-glitch::before,
.er-ac-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-ac-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-ac-a 3s infinite steps(1);
}

.er-ac-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-ac-b 3.4s infinite steps(1);
}

@keyframes er-ac-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-ac-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-ac-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-ac-blink {
    animation: er-ac-blink 1s infinite steps(1);
}

@keyframes er-ac-blink {
    50% { opacity: 0; }
}

/* Marcos de neón: el borde es un degradado con 1px de padding */
.er-ac-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--accent, #fcee0a) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--accent, #fcee0a) 100%
    );
    transition: background 0.2s;
}

.er-ac-frame.is-yellow { --accent: #fcee0a; }
.er-ac-frame.is-cyan   { --accent: #00f0ff; }
.er-ac-frame.is-pink   { --accent: #ff2a6d; }

.er-ac-inner {
    position: relative;
    height: 100%;
    background:
        repeating-linear-gradient(
            0deg,
            rgba(255, 255, 255, 0.015) 0px,
            rgba(255, 255, 255, 0.015) 1px,
            transparent 1px,
            transparent 3px
        ),
        #0d0d16;
    transition: box-shadow 0.2s;
}

/* Tarjetas enlazables */
.er-ac-card {
    display: block;
}

.er-ac-card:hover {
    background: var(--accent);
}

.er-ac-card:hover .er-ac-inner {
    box-shadow: inset 0 0 50px color-mix(in srgb, var(--accent) 14%, transparent);
}

.er-ac-card:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
}

.er-ac-icon {
    color: var(--accent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 55%, transparent);
    background: color-mix(in srgb, var(--accent) 8%, transparent);
    transition: background 0.2s;
}

.er-ac-card:hover .er-ac-icon {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
}

.er-ac-code {
    color: var(--accent);
    opacity: 0.7;
}

.er-ac-chevron {
    transition: transform 0.2s, color 0.2s;
}

.er-ac-card:hover .er-ac-chevron {
    color: var(--accent);
    transform: translateX(4px);
}

.er-ac-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    width: 0;
    background: var(--accent);
    box-shadow: 0 0 10px var(--accent);
    transition: width 0.3s;
}

.er-ac-card:hover .er-ac-bar {
    width: 100%;
}

/* Enlaces del menú lateral */
.er-ac-nav {
    position: relative;
    transition: background 0.15s, color 0.15s;
}

.er-ac-nav:hover {
    background: rgba(252, 238, 10, 0.05);
    color: #fcee0a;
    box-shadow: inset 3px 0 0 #fcee0a;
}

.er-ac-nav:hover .er-ac-nav-icon {
    color: #fcee0a;
}

/* Botón de cerrar sesión */
.er-ac-logout {
    color: #ff2a6d;
    box-shadow: inset 0 0 0 1px rgba(255, 42, 109, 0.5);
    transition: background 0.15s, box-shadow 0.15s;
}

.er-ac-logout:hover {
    background: rgba(255, 42, 109, 0.1);
    box-shadow: inset 0 0 0 1px #ff2a6d, 0 0 16px rgba(255, 42, 109, 0.3);
}

@media (prefers-reduced-motion: reduce) {
    .er-ac-glitch,
    .er-ac-glitch::before,
    .er-ac-glitch::after,
    .er-ac-blink {
        animation: none;
    }

    .er-ac-frame,
    .er-ac-inner,
    .er-ac-icon,
    .er-ac-chevron,
    .er-ac-bar {
        transition: none;
    }

    .er-ac-card:hover .er-ac-chevron {
        transform: none;
    }
}
`;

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
        <section className="er-ac min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <style>{accountStyles}</style>

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-dashed border-[#00f0ff]/25 pb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="er-ac-hazard h-3 w-16"
                        />

                        <p className="er-ac-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            NetRunner
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Mi{" "}
                        <span
                            className="er-ac-glitch text-[#fcee0a]"
                            data-text="cuenta"
                        >
                            cuenta
                        </span>
                    </h1>

                    <p className="er-ac-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Administra tu información, direcciones de despacho
                        y revisa el estado de tus pedidos
                        <span className="er-ac-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
                    {/* ================================= */}
                    {/* INFORMACIÓN DEL USUARIO */}
                    {/* ================================= */}

                    <aside className="h-fit">
                        <div className="er-ac-frame is-cyan er-ac-cut">
                            <div className="er-ac-inner er-ac-cut">
                                {/* Perfil superior */}
                                <div className="relative border-b border-white/10 p-6">
                                    <span className="er-ac-mono absolute right-6 top-3 text-[9px] text-gray-600">
                                        USR.00
                                    </span>

                                    <div className="er-ac-cut-sm mb-5 flex h-16 w-16 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                                        <UserRound
                                            size={28}
                                            className="text-[#fcee0a]"
                                        />
                                    </div>

                                    <p className="er-ac-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                        // Cuenta
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold uppercase leading-none tracking-wide text-white">
                                        {fullName}
                                    </h2>

                                    <p className="er-ac-mono mt-2 break-all text-sm text-[#00f0ff]/80">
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
                                        className="er-ac-logout er-ac-cut-sm er-ac-mono flex w-full items-center justify-center gap-2 px-4 py-3 text-[11px] uppercase tracking-widest"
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
                            <p className="er-ac-mono mb-2 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                // Bienvenido
                            </p>

                            <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                                Hola, {firstName || "Runner"}
                            </h2>

                            <p className="er-ac-mono mt-3 text-sm leading-6 text-gray-400">
                                &gt; Desde aquí puedes administrar toda la
                                información relacionada con tu cuenta
                            </p>
                        </div>

                        {/* ================================= */}
                        {/* TARJETAS */}
                        {/* ================================= */}

                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {accountCards.map((card) => {
                                const Icon = card.icon;

                                return (
                                    <Link
                                        key={card.to}
                                        to={card.to}
                                        className={`er-ac-frame er-ac-card er-ac-cut ${card.tone}`}
                                    >
                                        <div className="er-ac-inner er-ac-cut p-6">
                                            <span className="er-ac-code er-ac-mono absolute right-6 top-3 text-[9px]">
                                                {card.code}
                                            </span>

                                            <div className="er-ac-icon er-ac-cut-sm mb-6 flex h-11 w-11 items-center justify-center">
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

                        <div className="er-ac-frame is-yellow er-ac-cut mt-8">
                            <div className="er-ac-inner er-ac-cut p-6">
                                <p className="er-ac-mono mb-4 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Información de la cuenta
                                </p>

                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div>
                                        <p className="er-ac-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                            Nombre
                                        </p>

                                        <p className="mt-1 text-xl font-semibold uppercase tracking-wide text-gray-200">
                                            {fullName}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="er-ac-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                            Correo electrónico
                                        </p>

                                        <p className="er-ac-mono mt-2 break-all text-sm text-gray-300">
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
