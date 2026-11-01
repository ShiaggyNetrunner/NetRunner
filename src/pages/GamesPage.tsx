import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { useGames } from "../hooks/products/useGames";

// ==========================================
// JUEGOS
// Todos los juegos de la tabla games. La portada es la
// imagen del set más nuevo (o de un sellado); si no hay,
// se muestra el nombre del juego como marca de agua.
// ==========================================

const tones = ["is-yellow", "is-cyan", "is-pink"] as const;

export const GamesPage = () => {
    const { games, isLoading, error } = useGames();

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

                {/* Estados */}
                {isLoading ? (
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando juegos
                        <span className="nr-blink">_</span>
                    </p>
                ) : error ? (
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#ff2a6d]">
                        // Error: no pudimos cargar los juegos. Intenta de
                        nuevo en unos minutos.
                    </p>
                ) : games.length === 0 ? (
                    <p className="nr-mono text-sm text-gray-400">
                        &gt; Pronto agregaremos juegos a la tienda
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                ) : (
                    /* Juegos */
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {games.map((game, index) => (
                            <Link
                                key={game.id}
                                to={`/juegos/${game.slug}`}
                                className={`er-games-card er-games-cut group ${tones[index % tones.length]}`}
                            >
                                <div className="er-games-inner er-games-cut">
                                    {/* Imagen */}
                                    {game.cover ? (
                                        <img
                                            src={game.cover}
                                            alt={game.name}
                                            loading={index < 3 ? "eager" : "lazy"}
                                            className="nr-img absolute inset-0 h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span
                                            aria-hidden="true"
                                            className="er-games-watermark absolute -right-4 top-6 select-none whitespace-nowrap text-[7rem] font-bold uppercase leading-none tracking-wider sm:text-[9rem]"
                                        >
                                            {game.name}
                                        </span>
                                    )}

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
                                            Cartas individuales y productos
                                            sellados de {game.name}.
                                        </p>

                                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                                            <div className="er-games-cta nr-mono inline-flex items-center gap-2 text-sm uppercase tracking-widest">
                                                Explorar juego
                                                <ArrowRight
                                                    size={18}
                                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                                />
                                            </div>

                                            <span className="nr-mono text-[11px] uppercase tracking-widest text-gray-500">
                                                {game.setsCount}{" "}
                                                {game.setsCount === 1
                                                    ? "expansión"
                                                    : "expansiones"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Línea inferior */}
                                    <div className="er-games-bar" />
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
