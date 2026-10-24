import { Box, CreditCard, Layers3, Swords } from "lucide-react";

import { Link } from "react-router-dom";

// ==========================================
// SECCIONES
// ==========================================

const catalogSections = [
    {
        name: "Juegos",
        description: "Gestiona los TCG disponibles en NetRunner.",
        path: "/admin/catalogo/juegos",
        icon: Swords,
        accent: "er-accent-yellow",
        text: "text-[#fcee0a]",
        code: "CAT.01",
    },
    {
        name: "Sets",
        description: "Gestiona expansiones y colecciones de cada juego.",
        path: "/admin/catalogo/sets",
        icon: Layers3,
        accent: "er-accent-cyan",
        text: "text-[#00f0ff]",
        code: "CAT.02",
    },
    {
        name: "Cartas",
        description: "Gestiona las cartas pertenecientes a cada set.",
        path: "/admin/catalogo/cartas",
        icon: CreditCard,
        accent: "er-accent-pink",
        text: "text-[#ff2a6d]",
        code: "CAT.03",
    },
    {
        name: "Sellados",
        description: "Gestiona ETB, booster boxes, decks y otros productos.",
        path: "/admin/catalogo/sellados",
        icon: Box,
        accent: "er-accent-yellow",
        text: "text-[#fcee0a]",
        code: "CAT.04",
    },
];

export const AdminCatalogPage = () => {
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
                    data-text="Catálogo"
                >
                    Catálogo
                </h1>

                <p className="er-mono mt-3 max-w-2xl text-sm leading-6 text-gray-400">
                    &gt; Administra la información base que posteriormente se
                    utiliza para crear productos vendibles
                    <span className="er-blink text-[#fcee0a]">_</span>
                </p>
            </div>

            {/* ================================= */}
            {/* SECCIONES */}
            {/* ================================= */}

            <div className="grid gap-5 md:grid-cols-2">
                {catalogSections.map(
                    ({ name, description, path, icon: Icon, accent, text, code }) => (
                        <Link
                            key={path}
                            to={path}
                            className={`er-frame er-cut er-card group ${accent}`}
                        >
                            <div className="er-inner er-cut p-6">
                                <div className="flex items-center justify-between">
                                    <Icon size={26} className={text} />

                                    <span className="er-mono text-[9px] text-gray-600">
                                        {code}
                                    </span>
                                </div>

                                <h2 className="mt-5 text-3xl font-bold uppercase tracking-wider text-white">
                                    {name}
                                </h2>

                                <p className="mt-2 text-lg leading-6 text-gray-400">
                                    {description}
                                </p>

                                <p
                                    className={`er-mono mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest ${text}`}
                                >
                                    Administrar
                                    <span className="transition-transform group-hover:translate-x-1.5">
                                        →
                                    </span>
                                </p>
                            </div>
                        </Link>
                    )
                )}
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
