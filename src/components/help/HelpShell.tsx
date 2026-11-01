import type { ReactNode } from "react";

import { NavLink } from "react-router-dom";

import { helpLinks } from "../../constants/links";

// ==========================================
// CONTENEDOR DE LAS PÁGINAS DE AYUDA
// Encabezado, pestañas y fondo comunes para
// Preguntas frecuentes, Envíos y Contacto.
// ==========================================

interface HelpShellProps {
    code: string;
    title: string;
    highlight: string;
    description: string;
    // Fecha visible de la última revisión del contenido
    // (ej: "1 de noviembre de 2026"). Cambiarla al editar.
    updatedAt?: string;
    children: ReactNode;
}

export const HelpShell = ({
    code,
    title,
    highlight,
    description,
    updatedAt,
    children,
}: HelpShellProps) => {
    return (
        <section className="nr-root relative isolate flex-1 overflow-hidden bg-[#07070d] py-12 text-white sm:py-16">
            {/* Tinte cian a la derecha */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#00f0ff]/[0.07] via-transparent to-transparent" />

            {/* Franja diagonal */}
            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-[8%] -z-10 hidden w-24 md:block"
            >
                <div className="nr-slash h-full w-full border-l border-[#fcee0a]/30 bg-gradient-to-b from-[#fcee0a]/10 to-transparent" />
            </div>

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="border-b border-dashed border-[#00f0ff]/25 pb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            NetRunner // {code}
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        {title}{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text={highlight}
                        >
                            {highlight}
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400">
                        &gt; {description}
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>

                    {/* Mismo estilo que en LegalSections */}
                    {updatedAt && (
                        <p className="nr-mono mt-2 text-[11px] uppercase tracking-[0.3em] text-gray-500">
                            // Última actualización: {updatedAt}
                        </p>
                    )}

                    {/* Pestañas */}
                    <nav
                        aria-label="Ayuda"
                        className="mt-8 flex flex-wrap gap-2"
                    >
                        {helpLinks.map((link, index) => (
                            <NavLink
                                key={link.id}
                                to={link.href}
                                className={({ isActive }) =>
                                    `nr-tab nr-cut-sm inline-flex items-baseline gap-2 px-4 py-2.5 text-base font-bold uppercase tracking-wider ${
                                        isActive ? "is-active" : ""
                                    }`
                                }
                            >
                                <span
                                    aria-hidden="true"
                                    className="nr-mono text-[12px] opacity-60"
                                >
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                {link.name}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                {/* ================================= */}
                {/* CONTENIDO */}
                {/* ================================= */}

                <div className="pt-10">{children}</div>
            </div>
        </section>
    );
};
