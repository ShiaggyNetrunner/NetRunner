import { Link } from "react-router-dom";
import {
    ArrowRight,
    ShieldCheck,
    PackageCheck,
    Heart,
    Users,
} from "lucide-react";

// ==========================================
// ESTILOS CYBERPUNK: SOBRE NOSOTROS
// Autocontenido (clases er-ab-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const aboutStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-ab {
    font-family: 'Rajdhani', sans-serif;
}

.er-ab-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-ab-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 18px) 0,
        100% 18px,
        100% 100%,
        18px 100%,
        0 calc(100% - 18px)
    );
}

.er-ab-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-ab-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

.er-ab-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.2) 0px,
        rgba(0, 0, 0, 0.2) 1px,
        transparent 1px,
        transparent 3px
    );
}

/* Franjas diagonales del encabezado */
.er-ab-slash {
    transform: skewX(-20deg);
}

/* Título con glitch */
.er-ab-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 3px 0 #ff2a6d, -3px 0 #00f0ff;
    animation: er-ab-skew 5s infinite steps(1);
}

.er-ab-glitch::before,
.er-ab-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-ab-glitch::before {
    color: #00f0ff;
    transform: translate(-3px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-ab-a 3.4s infinite steps(1);
}

.er-ab-glitch::after {
    color: #ff2a6d;
    transform: translate(3px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-ab-b 3.8s infinite steps(1);
}

@keyframes er-ab-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-6px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(4px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-3px, 0); }
}

@keyframes er-ab-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(6px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-4px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(3px, 0); }
}

@keyframes er-ab-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-ab-blink {
    animation: er-ab-blink 1s infinite steps(1);
}

@keyframes er-ab-blink {
    50% { opacity: 0; }
}

/* Marcos de neón: el borde es un degradado con 1px de padding */
.er-ab-frame {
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

.er-ab-frame.is-yellow { --accent: #fcee0a; }
.er-ab-frame.is-cyan   { --accent: #00f0ff; }
.er-ab-frame.is-pink   { --accent: #ff2a6d; }

.er-ab-inner {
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

/* Tarjetas de valores */
.er-ab-value:hover {
    background: var(--accent);
}

.er-ab-value:hover .er-ab-inner {
    box-shadow: inset 0 0 50px color-mix(in srgb, var(--accent) 14%, transparent);
}

.er-ab-icon {
    color: var(--accent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 55%, transparent);
    background: color-mix(in srgb, var(--accent) 8%, transparent);
    transition: background 0.2s;
}

.er-ab-value:hover .er-ab-icon {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
}

.er-ab-code {
    color: var(--accent);
    opacity: 0.7;
}

.er-ab-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    width: 0;
    background: var(--accent);
    box-shadow: 0 0 10px var(--accent);
    transition: width 0.3s;
}

.er-ab-value:hover .er-ab-bar {
    width: 100%;
}

/* Botón principal */
.er-ab-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-ab-btn:hover {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

@media (prefers-reduced-motion: reduce) {
    .er-ab-glitch,
    .er-ab-glitch::before,
    .er-ab-glitch::after,
    .er-ab-blink {
        animation: none;
    }

    .er-ab-frame,
    .er-ab-inner,
    .er-ab-icon,
    .er-ab-bar {
        transition: none;
    }
}
`;

const values = [
    {
        id: 1,
        title: "Pasión por los TCG",
        description:
            "NetRunner nace desde el interés por los juegos de cartas coleccionables y por todo lo que existe alrededor de ellos.",
        icon: Heart,
        tone: "is-yellow",
        code: "VAL.01",
    },
    {
        id: 2,
        title: "Compra con confianza",
        description:
            "Buscamos entregar información clara sobre cada producto para que puedas comprar con seguridad.",
        icon: ShieldCheck,
        tone: "is-cyan",
        code: "VAL.02",
    },
    {
        id: 3,
        title: "Productos protegidos",
        description:
            "Cada pedido debe prepararse pensando en que tus cartas y productos lleguen en buenas condiciones.",
        icon: PackageCheck,
        tone: "is-pink",
        code: "VAL.03",
    },
    {
        id: 4,
        title: "Comunidad",
        description:
            "Queremos construir un espacio para jugadores, coleccionistas y personas que recién comienzan en el mundo TCG.",
        icon: Users,
        tone: "is-yellow",
        code: "VAL.04",
    },
];

export const AboutPage = () => {
    return (
        <div className="er-ab bg-[#07070d] text-white">
            <style>{aboutStyles}</style>

            {/* ================================= */}
            {/* PRESENTACIÓN */}
            {/* ================================= */}

            <section className="relative overflow-hidden border-b border-[#fcee0a]/40 py-16 sm:py-20 lg:py-24">
                {/* Tinte cian a la derecha */}
                <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

                {/* Franjas diagonales */}
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 right-[12%] hidden w-24 md:block"
                >
                    <div className="er-ab-slash h-full w-full border-l border-[#fcee0a]/50 bg-gradient-to-b from-[#fcee0a]/15 to-transparent" />
                </div>

                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 right-[6%] hidden w-8 md:block"
                >
                    <div className="er-ab-slash h-full w-full border-l border-[#00f0ff]/50 bg-gradient-to-b from-[#00f0ff]/15 to-transparent" />
                </div>

                {/* Líneas de escaneo */}
                <div
                    aria-hidden="true"
                    className="er-ab-scan pointer-events-none absolute inset-0"
                />

                <div className="relative mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="max-w-4xl">
                        <div className="mb-4 flex items-center gap-3">
                            <div
                                aria-hidden="true"
                                className="er-ab-hazard h-3 w-16"
                            />

                            <p className="er-ab-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Sobre NetRunner
                            </p>
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-8xl">
                            Más que una tienda.
                            <span className="mt-2 block">
                                <span
                                    className="er-ab-glitch text-[#fcee0a]"
                                    data-text="Un lugar para tu colección."
                                >
                                    Un lugar para tu colección.
                                </span>
                            </span>
                        </h1>

                        <p className="er-ab-mono mt-6 max-w-2xl border-l-2 border-[#00f0ff]/60 pl-4 text-sm leading-7 text-gray-300 sm:text-base">
                            NetRunner es una tienda enfocada en Trading Card
                            Games, creada para jugadores y coleccionistas que
                            buscan descubrir productos, ampliar sus
                            colecciones y encontrar nuevas formas de disfrutar
                            sus juegos favoritos.
                        </p>
                    </div>
                </div>
            </section>

            {/* ================================= */}
            {/* NUESTRA HISTORIA */}
            {/* ================================= */}

            <section className="py-16 sm:py-20">
                <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-12">
                    <div>
                        <p className="er-ab-mono mb-3 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                            // Nuestra idea
                        </p>

                        <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                            Construyendo un espacio para la{" "}
                            <span className="text-[#fcee0a]">comunidad TCG</span>
                        </h2>

                        <div className="mt-6 space-y-5 text-lg leading-7 text-gray-400">
                            <p>
                                NetRunner nace con la idea de crear una tienda
                                especializada en juegos de cartas
                                coleccionables, donde cada producto pueda
                                encontrarse de manera clara y sencilla.
                            </p>

                            <p>
                                Queremos reunir distintos universos TCG en un
                                mismo lugar, permitiendo explorar cartas,
                                expansiones y productos de juegos como Pokémon,
                                Magic: The Gathering, Yu-Gi-Oh! y One Piece.
                            </p>

                            <p>
                                El objetivo es desarrollar una experiencia
                                pensada tanto para coleccionistas como para
                                jugadores que están buscando su próxima carta,
                                producto o expansión.
                            </p>
                        </div>
                    </div>

                    {/* Bloque visual */}
                    <div className="er-ab-frame is-cyan er-ab-cut">
                        <div className="er-ab-inner er-ab-cut min-h-[400px] overflow-hidden">
                            <img
                                src="/img/nosotros.jpg"
                                alt="Comunidad de Trading Card Games"
                                className="absolute inset-0 h-full w-full object-cover opacity-50"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/60 to-transparent" />

                            <div
                                aria-hidden="true"
                                className="er-ab-scan pointer-events-none absolute inset-0"
                            />

                            {/* Corchetes */}
                            <div
                                aria-hidden="true"
                                className="absolute left-5 top-5 h-5 w-5 border-l-2 border-t-2 border-[#fcee0a]"
                            />

                            <div
                                aria-hidden="true"
                                className="absolute right-5 top-5 h-5 w-5 border-r-2 border-t-2 border-[#fcee0a]"
                            />

                            <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                                <p className="er-ab-mono text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    &gt; Descubre · Colecciona · Juega
                                    <span className="er-ab-blink">_</span>
                                </p>

                                <p className="mt-3 max-w-md text-3xl font-bold uppercase leading-none tracking-wide text-white sm:text-4xl">
                                    Cada colección comienza con una carta.
                                </p>
                            </div>

                            <div className="absolute bottom-0 left-0 flex h-1.5 w-full">
                                <div
                                    aria-hidden="true"
                                    className="er-ab-hazard w-32"
                                />

                                <div className="flex-1 bg-[#fcee0a]" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================================= */}
            {/* VALORES */}
            {/* ================================= */}

            <section className="border-y border-[#fcee0a]/30 bg-[#07070d] py-16 sm:py-20">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="mb-10">
                        <p className="er-ab-mono mb-3 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                            // Lo que buscamos
                        </p>

                        <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                            Nuestros valores
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <article
                                    key={value.id}
                                    className={`er-ab-frame er-ab-value er-ab-cut ${value.tone}`}
                                >
                                    <div className="er-ab-inner er-ab-cut p-6">
                                        <span className="er-ab-code er-ab-mono absolute right-6 top-3 text-[9px]">
                                            {value.code}
                                        </span>

                                        <div className="er-ab-icon er-ab-cut-sm mb-6 flex h-12 w-12 items-center justify-center">
                                            <Icon size={24} />
                                        </div>

                                        <h3 className="text-2xl font-bold uppercase leading-tight tracking-wide">
                                            {value.title}
                                        </h3>

                                        <p className="mt-3 text-base leading-6 text-gray-400">
                                            {value.description}
                                        </p>

                                        <div className="er-ab-bar" />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ================================= */}
            {/* CTA */}
            {/* ================================= */}

            <section className="py-16 sm:py-20">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-ab-frame is-yellow er-ab-cut">
                        <div className="er-ab-inner er-ab-cut flex flex-col items-start justify-between gap-8 p-8 sm:p-10 lg:flex-row lg:items-center">
                            <div>
                                <p className="er-ab-mono mb-3 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Explora NetRunner
                                </p>

                                <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                                    Encuentra tu próxima gran carta
                                </h2>

                                <p className="er-ab-mono mt-3 max-w-2xl text-sm leading-6 text-gray-400">
                                    &gt; Descubre los distintos juegos,
                                    productos y expansiones disponibles en
                                    nuestra tienda
                                    <span className="er-ab-blink text-[#fcee0a]">
                                        _
                                    </span>
                                </p>
                            </div>

                            <Link
                                to="/productos"
                                className="er-ab-btn er-ab-cut group inline-flex shrink-0 items-center gap-3 px-7 py-4 text-xl font-bold uppercase tracking-widest"
                            >
                                Explorar productos
                                <ArrowRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
