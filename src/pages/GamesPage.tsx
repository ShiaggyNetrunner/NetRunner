import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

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
        <section className="nr-root min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* Encabezado */}
                <div className="mb-12 max-w-3xl">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Explora NetRunner
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Elige tu{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="universo TCG"
                        >
                            universo TCG
                        </span>
                    </h1>

                    <p className="nr-mono mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Explora nuestros juegos de cartas coleccionables y
                        encuentra cartas, expansiones y productos para ampliar
                        tu colección
                        <span className="nr-blink text-[#fcee0a]">_</span>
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
                                    className="nr-img absolute inset-0 h-full w-full object-cover"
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
                                    className="nr-scan pointer-events-none absolute inset-0"
                                />

                                {/* Código */}
                                <span
                                    aria-hidden="true"
                                    className="er-games-code nr-mono absolute right-8 top-4 text-[10px] tracking-widest"
                                >
                                    GAME.{String(index + 1).padStart(2, "0")}
                                </span>

                                {/* Contenido */}
                                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                                    <p className="er-games-eyebrow nr-mono mb-2 text-xs uppercase tracking-[0.3em]">
                                        // Trading Card Game
                                    </p>

                                    <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                                        {game.name}
                                    </h2>

                                    <p className="mt-3 max-w-lg text-lg leading-6 text-gray-300">
                                        {game.description}
                                    </p>

                                    <div className="er-games-cta nr-mono mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-widest">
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
