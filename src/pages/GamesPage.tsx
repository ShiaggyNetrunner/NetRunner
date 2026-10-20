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
    },
    {
        id: 2,
        name: "Magic: The Gathering",
        description:
            "Descubre cartas, colecciones y productos de Magic: The Gathering.",
        image: "/img/brands/etb-pitch-black.jpg",
        href: "/juegos/magic-the-gathering",
    },
    {
        id: 3,
        name: "Yu-Gi-Oh!",
        description:
            "Encuentra cartas, sobres y productos para construir tu próximo deck.",
        image: "/img/brands/etb-pitch-black.jpg",
        href: "/juegos/yu-gi-oh",
    },
    {
        id: 4,
        name: "One Piece Card Game",
        description:
            "Navega por cartas y productos del universo One Piece Card Game.",
        image: "/img/brands/etb-pitch-black.jpg",
        href: "/juegos/one-piece-card-game",
    },
];

export const GamesPage = () => {
    return (
        <section className="min-h-screen bg-[#080B0D] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                {/* Encabezado */}
                <div className="mb-12 max-w-3xl">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        Explora NetRunner
                    </p>

                    <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                        Elige tu{" "}
                        <span className="text-yellow-400">
                            universo TCG
                        </span>
                    </h1>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        Explora nuestros juegos de cartas coleccionables y
                        encuentra cartas, expansiones y productos para ampliar
                        tu colección.
                    </p>
                </div>

                {/* Juegos */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {tcgGames.map((game) => (
                        <Link
                            key={game.id}
                            to={game.href}
                            className="group relative min-h-[320px] overflow-hidden border border-white/10 bg-[#101416] transition-all duration-300 hover:border-yellow-400/60 lg:min-h-[400px]"
                        >
                            {/* Imagen */}
                            <img
                                src={game.image}
                                alt={game.name}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Oscurecimiento */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#080B0D] via-[#080B0D]/65 to-[#080B0D]/15" />

                            {/* Brillo */}
                            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-yellow-400/0 blur-3xl transition-colors duration-500 group-hover:bg-yellow-400/10" />

                            {/* Contenido */}
                            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                                    Trading Card Game
                                </p>

                                <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                    {game.name}
                                </h2>

                                <p className="mt-3 max-w-lg text-sm leading-6 text-gray-300">
                                    {game.description}
                                </p>

                                <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-yellow-400">
                                    Explorar juego

                                    <ArrowRight
                                        size={18}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </div>
                            </div>

                            {/* Línea inferior */}
                            <div className="absolute bottom-0 left-0 h-1 w-0 bg-yellow-400 transition-all duration-500 group-hover:w-full" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};