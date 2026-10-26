import {
    ArrowLeft,
} from "lucide-react";

import {
    Link,
    NavLink,
    useLocation,
} from "react-router-dom";

import {
    adminNavigation,
} from "../../../constants/adminNavigation";

export const AdminTopbar =
    () => {
        const { pathname } =
            useLocation();

        // Sección actual: la ruta más larga que coincide
        const currentSection =
            adminNavigation
                .filter(({ path, end }) =>
                    end
                        ? pathname === path
                        : pathname.startsWith(path)
                )
                .sort((a, b) => b.path.length - a.path.length)[0];

        return (
            <header className="sticky top-0 z-20 border-b border-[#fcee0a]/60 bg-[#07070d]/95 shadow-[0_4px_24px_rgba(252,238,10,0.08)] backdrop-blur">

                {/* ================================= */}
                {/* LÍNEA NEÓN SUPERIOR */}
                {/* ================================= */}

                <div className="flex h-1">
                    <div className="flex-1 bg-[#fcee0a] shadow-[0_0_12px_#fcee0a]" />

                    <div className="hidden w-40 bg-[#00f0ff] shadow-[0_0_12px_#00f0ff] sm:block" />

                    <div
                        aria-hidden="true"
                        className="er-hazard hidden w-16 sm:block"
                    />
                </div>

                <div className="flex items-center justify-between gap-4 px-5 py-4 lg:px-8">

                    {/* ================================= */}
                    {/* IDENTIDAD */}
                    {/* ================================= */}

                    <div className="min-w-0">

                        <div className="flex items-center gap-2">

                            <span className="er-blink h-2 w-2 bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]" />

                            <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                Panel administrativo
                            </p>

                        </div>

                        <p className="mt-1 flex min-w-0 items-baseline gap-3 text-lg font-bold uppercase tracking-wider text-white">
                            <span className="truncate">
                                Gestión de NetRunner
                            </span>

                            {currentSection && (
                                <span className="er-mono hidden shrink-0 text-xs tracking-[0.2em] text-[#00f0ff] sm:inline">
                                    // {currentSection.name}
                                </span>
                            )}
                        </p>

                    </div>

                    {/* ================================= */}
                    {/* VOLVER */}
                    {/* ================================= */}

                    <Link
                        to="/"
                        className="er-btn-ghost er-cut-sm group inline-flex shrink-0"
                    >
                        <span className="er-cut-sm inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold uppercase tracking-widest">
                            <ArrowLeft
                                size={14}
                                className="transition-transform group-hover:-translate-x-1"
                            />

                            <span className="hidden sm:inline">
                                Volver a la tienda
                            </span>

                            <span className="sm:hidden">
                                Tienda
                            </span>
                        </span>
                    </Link>

                </div>

                {/* ================================= */}
                {/* NAVEGACIÓN MÓVIL */}
                {/* ================================= */}

                <nav className="er-scroll-x flex gap-1.5 overflow-x-auto border-t border-dashed border-[#00f0ff]/25 px-5 py-3 lg:hidden">

                    {adminNavigation.map(
                        ({
                            name,
                            path,
                            icon: Icon,
                            end,
                        }) => (
                            <NavLink
                                key={
                                    path
                                }
                                to={
                                    path
                                }
                                end={
                                    end
                                }
                                className={({
                                    isActive,
                                }) =>
                                    `er-side-link er-cut-sm flex shrink-0 items-center gap-2 px-3 py-2 text-sm font-bold uppercase tracking-wider ${
                                        isActive
                                            ? "is-active"
                                            : ""
                                    }`
                                }
                            >
                                <Icon
                                    size={15}
                                    className="shrink-0"
                                />

                                {name}
                            </NavLink>
                        )
                    )}

                </nav>

            </header>
        );
    };
