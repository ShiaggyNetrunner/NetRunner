import { BiWorld } from "react-icons/bi";
import { HiMiniReceiptRefund } from "react-icons/hi2";
import { MdLocalShipping } from "react-icons/md";
import { GiCardExchange } from "react-icons/gi";

// ==========================================
// ESTILOS CYBERPUNK: FEATURE GRID
// Autocontenido (clases er-feat-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const featureStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-feat {
    font-family: 'Rajdhani', sans-serif;
}

.er-feat-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-feat-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 18px) 0,
        100% 18px,
        100% 100%,
        18px 100%,
        0 calc(100% - 18px)
    );
}

.er-feat-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-feat-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Cada tarjeta define su color de acento */
.er-feat-card.is-yellow { --accent: #fcee0a; }
.er-feat-card.is-cyan   { --accent: #00f0ff; }
.er-feat-card.is-pink   { --accent: #ff2a6d; }

/* Marco de neón: el borde es un degradado con 1px de padding */
.er-feat-card {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--accent) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--accent) 100%
    );
    transition: background 0.2s;
}

.er-feat-card:hover {
    background: var(--accent);
}

.er-feat-inner {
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

.er-feat-card:hover .er-feat-inner {
    box-shadow: inset 0 0 50px color-mix(in srgb, var(--accent) 14%, transparent);
}

.er-feat-icon {
    color: var(--accent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 55%, transparent);
    background: color-mix(in srgb, var(--accent) 8%, transparent);
    transition: background 0.2s;
}

.er-feat-card:hover .er-feat-icon {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
}

.er-feat-code {
    color: var(--accent);
    opacity: 0.7;
}

/* Barra inferior que crece al pasar el mouse */
.er-feat-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    width: 0;
    background: var(--accent);
    box-shadow: 0 0 10px var(--accent);
    transition: width 0.3s;
}

.er-feat-card:hover .er-feat-bar {
    width: 100%;
}

@media (prefers-reduced-motion: reduce) {
    .er-feat-card,
    .er-feat-inner,
    .er-feat-icon,
    .er-feat-bar {
        transition: none;
    }
}
`;

const features = [
    {
        id: 1,
        title: "Envíos seguros",
        description: "Tus cartas y productos llegan protegidos hasta tu puerta.",
        icon: MdLocalShipping,
        tone: "is-yellow",
        code: "FTR.01",
    },
    {
        id: 2,
        title: "Compra con confianza",
        description: "Información clara para que sepas qué estás comprando.",
        icon: HiMiniReceiptRefund,
        tone: "is-cyan",
        code: "FTR.02",
    },
    {
        id: 3,
        title: "Pasión por los TCG",
        description: "Encuentra cartas y productos de tus juegos favoritos.",
        icon: GiCardExchange,
        tone: "is-pink",
        code: "FTR.03",
    },
    {
        id: 4,
        title: "Una comunidad global",
        description: "Descubre nuevas expansiones y amplía tu colección.",
        icon: BiWorld,
        tone: "is-yellow",
        code: "FTR.04",
    },
];

export const FeatureGrid = () => {
    return (
        <section className="er-feat relative bg-[#07070d] py-10 text-white sm:py-14">
            <style>{featureStyles}</style>

            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                <div className="mb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="er-feat-hazard h-3 w-16"
                        />

                        <p className="er-feat-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            ¿Por qué NetRunner?
                        </p>
                    </div>

                    <h2 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                        Tu colección,{" "}
                        <span className="text-[#fcee0a]">tu universo.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.id}
                                className={`er-feat-card er-feat-cut ${feature.tone}`}
                            >
                                <div className="er-feat-inner er-feat-cut flex items-start gap-4 p-5">
                                    <div className="er-feat-icon er-feat-cut-sm flex h-12 w-12 shrink-0 items-center justify-center">
                                        <Icon size={27} />
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold uppercase leading-tight tracking-wide text-white">
                                            {feature.title}
                                        </h3>

                                        <p className="text-base leading-6 text-gray-400">
                                            {feature.description}
                                        </p>
                                    </div>

                                    <span className="er-feat-code er-feat-mono absolute right-6 top-3 text-[9px]">
                                        {feature.code}
                                    </span>

                                    <div className="er-feat-bar" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
