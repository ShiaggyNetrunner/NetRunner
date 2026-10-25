import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// ==========================================
// ESTILOS CYBERPUNK: PÁGINA DE JUEGOS
// Autocontenido (clases er-games-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const gamesStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-games {
    font-family: 'Rajdhani', sans-serif;
}

.er-games-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-games-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 24px) 0,
        100% 24px,
        100% 100%,
        24px 100%,
        0 calc(100% - 24px)
    );
}

.er-games-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Título con glitch */
.er-games-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-games-skew 4s infinite steps(1);
}

.er-games-glitch::before,
.er-games-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-games-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-games-a 3s infinite steps(1);
}

.er-games-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-games-b 3.4s infinite steps(1);
}

@keyframes er-games-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-games-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-games-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-games-blink {
    animation: er-games-blink 1s infinite steps(1);
}

@keyframes er-games-blink {
    50% { opacity: 0; }
}

/* Cada tarjeta define su color de acento */
.er-games-card.is-yellow { --accent: #fcee0a; }
.er-games-card.is-cyan   { --accent: #00f0ff; }
.er-games-card.is-pink   { --accent: #ff2a6d; }

/* Marco de neón: el borde es un degradado con 1px de padding */
.er-games-card {
    display: block;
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

.er-games-card:hover {
    background: var(--accent);
}

.er-games-card:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
}

.er-games-inner {
    position: relative;
    min-height: 320px;
    overflow: hidden;
    background: #0d0d16;
}

@media (min-width: 1024px) {
    .er-games-inner {
        min-height: 400px;
    }
}

.er-games-img {
    transition: transform 0.5s;
}

.er-games-card:hover .er-games-img {
    transform: scale(1.05);
}

/* Líneas de escaneo */
.er-games-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.2) 0px,
        rgba(0, 0, 0, 0.2) 1px,
        transparent 1px,
        transparent 3px
    );
}

/* Tinte del color de la tarjeta, aparece al pasar el mouse */
.er-games-tint {
    background: linear-gradient(
        to top,
        color-mix(in srgb, var(--accent) 22%, transparent),
        transparent 60%
    );
    opacity: 0;
    transition: opacity 0.3s;
}

.er-games-card:hover .er-games-tint {
    opacity: 1;
}

.er-games-code {
    color: var(--accent);
    opacity: 0.8;
}

.er-games-eyebrow {
    color: var(--accent);
}

.er-games-cta {
    color: var(--accent);
}

/* Barra inferior que crece al pasar el mouse */
.er-games-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 3px;
    width: 0;
    background: var(--accent);
    box-shadow: 0 0 12px var(--accent);
    transition: width 0.5s;
}

.er-games-card:hover .er-games-bar {
    width: 100%;
}

@media (prefers-reduced-motion: reduce) {
    .er-games-glitch,
    .er-games-glitch::before,
    .er-games-glitch::after,
    .er-games-blink {
        animation: none;
    }

    .er-games-card,
    .er-games-img,
    .er-games-tint,
    .er-games-bar {
        transition: none;
    }

    .er-games-card:hover .er-games-img {
        transform: none;
    }
}
`;

const tcgGames = [
    {
        id: 1,
        name: "Pokémon TCG",
        description:
            "Explora cartas, expansiones, productos y accesorios del mundo Pokémon TCG.",
        image: "/img/brands/etb-pitch-black.jpg",
        href: "/juegos/pokemon-tcg",
        tone: "is-yellow",
    },
    {
        id: 2,
        name: "Magic: The Gathering",
        description:
            "Descubre cartas, colecciones y productos de Magic: The Gathering.",
        image: "/img/brands/etb-pitch-black.jpg",
        href: "/juegos/magic-the-gathering",
        tone: "is-cyan",
    },
    {
        id: 3,
        name: "Yu-Gi-Oh!",
        description:
            "Encuentra cartas, sobres y productos para construir tu próximo deck.",
        image: "/img/brands/etb-pitch-black.jpg",
        href: "/juegos/yu-gi-oh",
        tone: "is-pink",
    },
    {
        id: 4,
        name: "One Piece Card Game",
        description:
            "Navega por cartas y productos del universo One Piece Card Game.",
        image: "/img/brands/etb-pitch-black.jpg",
        href: "/juegos/one-piece-card-game",
        tone: "is-yellow",
    },
];

export const GamesPage = () => {
    return (
        <section className="er-games min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <style>{gamesStyles}</style>

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* Encabezado */}
                <div className="mb-12 max-w-3xl">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="er-games-hazard h-3 w-16"
                        />

                        <p className="er-games-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Explora NetRunner
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Elige tu{" "}
                        <span
                            className="er-games-glitch text-[#fcee0a]"
                            data-text="universo TCG"
                        >
                            universo TCG
                        </span>
                    </h1>

                    <p className="er-games-mono mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Explora nuestros juegos de cartas coleccionables y
                        encuentra cartas, expansiones y productos para ampliar
                        tu colección
                        <span className="er-games-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                {/* Juegos */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {tcgGames.map((game, index) => (
                        <Link
                            key={game.id}
                            to={game.href}
                            className={`er-games-card er-games-cut group ${game.tone}`}
                        >
                            <div className="er-games-inner er-games-cut">
                                {/* Imagen */}
                                <img
                                    src={game.image}
                                    alt={game.name}
                                    className="er-games-img absolute inset-0 h-full w-full object-cover"
                                />

                                {/* Oscurecimiento */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/70 to-[#07070d]/15" />

                                {/* Tinte de color al pasar el mouse */}
                                <div
                                    aria-hidden="true"
                                    className="er-games-tint absolute inset-0"
                                />

                                {/* Líneas de escaneo */}
                                <div
                                    aria-hidden="true"
                                    className="er-games-scan pointer-events-none absolute inset-0"
                                />

                                {/* Código */}
                                <span
                                    aria-hidden="true"
                                    className="er-games-code er-games-mono absolute right-8 top-4 text-[10px] tracking-widest"
                                >
                                    GAME.{String(index + 1).padStart(2, "0")}
                                </span>

                                {/* Contenido */}
                                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                                    <p className="er-games-eyebrow er-games-mono mb-2 text-xs uppercase tracking-[0.3em]">
                                        // Trading Card Game
                                    </p>

                                    <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                                        {game.name}
                                    </h2>

                                    <p className="mt-3 max-w-lg text-lg leading-6 text-gray-300">
                                        {game.description}
                                    </p>

                                    <div className="er-games-cta er-games-mono mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-widest">
                                        Explorar juego
                                        <ArrowRight
                                            size={18}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </div>
                                </div>

                                {/* Línea inferior */}
                                <div className="er-games-bar" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};
