import { useEffect, useMemo, useState } from "react";

import { Search, ShoppingCart, SlidersHorizontal, X } from "lucide-react";

import { Link } from "react-router-dom";

import { useSingles } from "../hooks/products/useSingles";
import { useCartStore } from "../store/cart.store";

// ==========================================
// ESTILOS CYBERPUNK: PÁGINA DE SINGLES
// Autocontenido (clases er-sg-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const singlesStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-sg {
    font-family: 'Rajdhani', sans-serif;
}

.er-sg-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-sg-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 14px) 0,
        100% 14px,
        100% 100%,
        14px 100%,
        0 calc(100% - 14px)
    );
}

.er-sg-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-sg-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Título con glitch */
.er-sg-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-sg-skew 4s infinite steps(1);
}

.er-sg-glitch::before,
.er-sg-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-sg-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-sg-a 3s infinite steps(1);
}

.er-sg-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-sg-b 3.4s infinite steps(1);
}

@keyframes er-sg-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-sg-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-sg-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-sg-blink {
    animation: er-sg-blink 1s infinite steps(1);
}

@keyframes er-sg-blink {
    50% { opacity: 0; }
}

/* Marcos de neón: el borde es un degradado con 1px de padding */
.er-sg-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--frame-a, #fcee0a) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--frame-b, #00f0ff) 100%
    );
    transition: background 0.2s;
}

.er-sg-frame.is-cyan {
    --frame-a: #00f0ff;
    --frame-b: #00f0ff;
}

.er-sg-frame.is-yellow {
    --frame-a: #fcee0a;
    --frame-b: #fcee0a;
}

.er-sg-inner {
    background:
        repeating-linear-gradient(
            0deg,
            rgba(255, 255, 255, 0.015) 0px,
            rgba(255, 255, 255, 0.015) 1px,
            transparent 1px,
            transparent 3px
        ),
        #0d0d16;
}

/* Inputs y selects */
.er-sg-input {
    background: #07070d;
    border: 1px solid rgba(0, 240, 255, 0.3);
    color: #fff;
    outline: none;
    color-scheme: dark;
    transition: border-color 0.15s, box-shadow 0.15s;
}

.er-sg-input:focus,
.er-sg-searchbox:focus-within {
    border-color: #00f0ff;
    box-shadow: 0 0 0 1px #00f0ff, 0 0 14px rgba(0, 240, 255, 0.25);
}

.er-sg-searchbox {
    background: #07070d;
    border: 1px solid rgba(0, 240, 255, 0.3);
    transition: border-color 0.15s, box-shadow 0.15s;
}

.er-sg-input::placeholder {
    color: #4b5563;
}

/* Tarjeta de carta */
.er-sg-card {
    display: flex;
    flex-direction: column;
    transition: transform 0.25s;
}

.er-sg-card:hover {
    transform: translateY(-4px);
}

.er-sg-card:hover .er-sg-frame {
    background: #fcee0a;
}

.er-sg-card .er-sg-frame {
    flex: 1;
}

.er-sg-card-inner {
    position: relative;
    display: flex;
    height: 100%;
    flex-direction: column;
    overflow: hidden;
    transition: box-shadow 0.2s;
}

.er-sg-card:hover .er-sg-card-inner {
    box-shadow: inset 0 0 50px rgba(252, 238, 10, 0.1);
}

.er-sg-img {
    transition: transform 0.5s;
}

.er-sg-card:hover .er-sg-img {
    transform: scale(1.05);
}

.er-sg-bar {
    height: 2px;
    width: 0;
    background: #fcee0a;
    box-shadow: 0 0 10px #fcee0a;
    transition: width 0.3s;
}

.er-sg-card:hover .er-sg-bar {
    width: 100%;
}

/* Botón de carrito */
.er-sg-cart {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-sg-cart:hover:not(:disabled) {
    background: #00f0ff;
    box-shadow: 0 0 18px rgba(0, 240, 255, 0.5);
}

.er-sg-cart:disabled {
    background: #2a2a35;
    color: #6b7280;
    cursor: not-allowed;
}

/* Paginación */
.er-sg-page {
    color: #d1d5db;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.15);
    transition: background 0.15s, color 0.15s, box-shadow 0.15s;
}

.er-sg-page:hover:not(:disabled) {
    color: #fcee0a;
    box-shadow: inset 0 0 0 1px #fcee0a;
}

.er-sg-page.is-active {
    background: #fcee0a;
    color: #000;
    box-shadow: 0 0 16px rgba(252, 238, 10, 0.4);
}

.er-sg-page:disabled {
    cursor: not-allowed;
    opacity: 0.35;
}

@media (prefers-reduced-motion: reduce) {
    .er-sg-glitch,
    .er-sg-glitch::before,
    .er-sg-glitch::after,
    .er-sg-blink {
        animation: none;
    }

    .er-sg-card,
    .er-sg-frame,
    .er-sg-card-inner,
    .er-sg-img,
    .er-sg-bar {
        transition: none;
    }

    .er-sg-card:hover,
    .er-sg-card:hover .er-sg-img {
        transform: none;
    }
}
`;

const ITEMS_PER_PAGE = 50;

const isString = (value: string | null | undefined): value is string => {
    return typeof value === "string" && value.length > 0;
};

export const SinglesPage = () => {
    const { singles, isLoading, error } = useSingles();

    // =====================================================
    // CARRITO
    // =====================================================

    const addItem = useCartStore((state) => state.addItem);

    // =====================================================
    // FILTROS
    // =====================================================

    const [search, setSearch] = useState("");

    const [gameFilter, setGameFilter] = useState("all");

    const [setFilter, setSetFilter] = useState("all");

    const [languageFilter, setLanguageFilter] = useState("all");

    const [sortBy, setSortBy] = useState("name-asc");

    const [currentPage, setCurrentPage] = useState(1);

    // =====================================================
    // OPCIONES DE FILTROS
    // =====================================================

    const games = useMemo(() => {
        return [
            ...new Set(
                singles
                    .map((product) => product.card?.set?.game?.name)
                    .filter(isString)
            ),
        ].sort();
    }, [singles]);

    const sets = useMemo(() => {
        return [
            ...new Set(
                singles
                    .filter((product) => {
                        if (gameFilter === "all") {
                            return true;
                        }

                        return product.card?.set?.game?.name === gameFilter;
                    })
                    .map((product) => product.card?.set?.name)
                    .filter(isString)
            ),
        ].sort();
    }, [singles, gameFilter]);

    const languages = useMemo(() => {
        return [
            ...new Set(
                singles.map((product) => product.language).filter(isString)
            ),
        ].sort();
    }, [singles]);

    // =====================================================
    // FILTRADO Y ORDENAMIENTO
    // =====================================================

    const filteredSingles = useMemo(() => {
        const filtered = singles.filter((product) => {
            const card = product.card;

            const set = card?.set;

            const game = set?.game;

            const searchValue = search.toLowerCase();

            const matchesSearch =
                card?.name?.toLowerCase().includes(searchValue) ||
                card?.number?.toLowerCase().includes(searchValue);

            const matchesGame = gameFilter === "all" || game?.name === gameFilter;

            const matchesSet = setFilter === "all" || set?.name === setFilter;

            const matchesLanguage =
                languageFilter === "all" || product.language === languageFilter;

            return matchesSearch && matchesGame && matchesSet && matchesLanguage;
        });

        return [...filtered].sort((a, b) => {
            const nameA = a.card?.name ?? "";

            const nameB = b.card?.name ?? "";

            const priceA = Number(a.price);

            const priceB = Number(b.price);

            switch (sortBy) {
                case "name-desc":
                    return nameB.localeCompare(nameA);

                case "price-asc":
                    return priceA - priceB;

                case "price-desc":
                    return priceB - priceA;

                default:
                    return nameA.localeCompare(nameB);
            }
        });
    }, [singles, search, gameFilter, setFilter, languageFilter, sortBy]);

    // =====================================================
    // PAGINACIÓN
    // =====================================================

    const totalPages = Math.ceil(filteredSingles.length / ITEMS_PER_PAGE);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const paginatedSingles = filteredSingles.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [search, gameFilter, setFilter, languageFilter, sortBy]);

    // =====================================================
    // LIMPIAR FILTROS
    // =====================================================

    const hasFilters =
        search !== "" ||
        gameFilter !== "all" ||
        setFilter !== "all" ||
        languageFilter !== "all";

    const clearFilters = () => {
        setSearch("");
        setGameFilter("all");
        setSetFilter("all");
        setLanguageFilter("all");
    };

    const selectClass =
        "er-sg-input er-sg-mono er-sg-cut-sm px-4 py-3 text-sm uppercase tracking-wider";

    // =====================================================
    // ESTADOS
    // =====================================================

    if (isLoading) {
        return (
            <section className="er-sg min-h-screen bg-[#07070d] py-16 text-white">
                <style>{singlesStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="er-sg-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando cartas
                        <span className="er-sg-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="er-sg min-h-screen bg-[#07070d] py-16 text-white">
                <style>{singlesStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="er-sg-mono text-sm uppercase tracking-widest text-[#ff2a6d]">
                        // Error al cargar las cartas: {error.message}
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="er-sg min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <style>{singlesStyles}</style>

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="er-sg-hazard h-3 w-16"
                        />

                        <p className="er-sg-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Singles NetRunner
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Cartas{" "}
                        <span
                            className="er-sg-glitch text-[#fcee0a]"
                            data-text="individuales"
                        >
                            individuales
                        </span>
                    </h1>

                    <p className="er-sg-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Explora cartas individuales de tus juegos
                        favoritos y encuentra nuevas piezas para tu colección o
                        deck
                        <span className="er-sg-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                {/* ================================= */}
                {/* BUSCADOR */}
                {/* ================================= */}

                <div className="er-sg-frame is-cyan er-sg-cut mb-6">
                    <div className="er-sg-inner er-sg-cut flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="er-sg-searchbox er-sg-cut-sm flex w-full items-center gap-3 px-4 py-3 lg:max-w-md">
                            <Search
                                size={18}
                                className="shrink-0 text-[#00f0ff]"
                            />

                            <input
                                type="search"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Buscar carta..."
                                className="er-sg-mono w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <SlidersHorizontal
                                size={17}
                                className="text-[#fcee0a]"
                            />

                            <p className="er-sg-mono text-xs uppercase tracking-widest text-gray-400">
                                &gt; {filteredSingles.length}{" "}
                                {filteredSingles.length === 1
                                    ? "resultado"
                                    : "resultados"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* ================================= */}
                {/* FILTROS */}
                {/* ================================= */}

                <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Juego */}
                    <select
                        value={gameFilter}
                        onChange={(event) => {
                            setGameFilter(event.target.value);

                            setSetFilter("all");
                        }}
                        className={selectClass}
                    >
                        <option value="all">Todos los juegos</option>

                        {games.map((game) => (
                            <option key={game} value={game}>
                                {game}
                            </option>
                        ))}
                    </select>

                    {/* Expansión */}
                    <select
                        value={setFilter}
                        onChange={(event) => setSetFilter(event.target.value)}
                        className={selectClass}
                    >
                        <option value="all">Todas las expansiones</option>

                        {sets.map((set) => (
                            <option key={set} value={set}>
                                {set}
                            </option>
                        ))}
                    </select>

                    {/* Idioma */}
                    <select
                        value={languageFilter}
                        onChange={(event) =>
                            setLanguageFilter(event.target.value)
                        }
                        className={selectClass}
                    >
                        <option value="all">Todos los idiomas</option>

                        {languages.map((language) => (
                            <option key={language} value={language}>
                                {language}
                            </option>
                        ))}
                    </select>

                    {/* Orden */}
                    <select
                        value={sortBy}
                        onChange={(event) => setSortBy(event.target.value)}
                        className={selectClass}
                    >
                        <option value="name-asc">Nombre A-Z</option>

                        <option value="name-desc">Nombre Z-A</option>

                        <option value="price-asc">Menor precio</option>

                        <option value="price-desc">Mayor precio</option>
                    </select>
                </div>

                {/* ================================= */}
                {/* LIMPIAR FILTROS */}
                {/* ================================= */}

                {hasFilters && (
                    <div className="mb-8">
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="er-sg-mono er-sg-cut-sm inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)] transition-colors hover:bg-[#ff2a6d]/10"
                        >
                            <X size={15} />

                            Limpiar filtros
                        </button>
                    </div>
                )}

                {/* ================================= */}
                {/* SINGLES */}
                {/* ================================= */}

                {filteredSingles.length > 0 ? (
                    <>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                            {paginatedSingles.map((product) => {
                                const card = product.card;

                                const set = card?.set;

                                const game = set?.game;

                                const name = card?.name ?? "Carta TCG";

                                const image = card?.image_url;

                                const price = Number(product.price);

                                const isAvailable = product.stock > 0;

                                // ============================
                                // AGREGAR AL CARRITO
                                // ============================

                                const handleAddToCart = () => {
                                    if (!isAvailable) {
                                        return;
                                    }

                                    addItem(
                                        {
                                            id: product.id,
                                            name,
                                            image: image ?? null,
                                            price,
                                            stock: product.stock,
                                            type: "single",
                                            language: product.language,
                                        },
                                        1
                                    );
                                };

                                return (
                                    <article
                                        key={product.id}
                                        className="er-sg-card"
                                    >
                                        <div className="er-sg-frame er-sg-cut">
                                            <div className="er-sg-inner er-sg-card-inner er-sg-cut">
                                                {/* Imagen */}
                                                <Link
                                                    to={`/singles/${product.id}`}
                                                    className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#07070d] p-3 sm:p-4"
                                                >
                                                    {image ? (
                                                        <img
                                                            src={image}
                                                            alt={name}
                                                            loading="lazy"
                                                            className="er-sg-img h-full w-full object-contain"
                                                        />
                                                    ) : (
                                                        <span className="er-sg-mono text-xs text-gray-600">
                                                            Sin imagen
                                                        </span>
                                                    )}

                                                    {/* Agotado */}
                                                    {!isAvailable && (
                                                        <span className="er-sg-cut-sm er-sg-mono absolute right-2 top-2 bg-[#ff2a6d]/15 px-2 py-1 text-[10px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.6)]">
                                                            Agotado
                                                        </span>
                                                    )}
                                                </Link>

                                                {/* Información */}
                                                <div className="flex flex-1 flex-col border-t border-white/5 p-4">
                                                    {/* Juego */}
                                                    {game?.name && (
                                                        <p className="er-sg-mono mb-2 text-[10px] uppercase tracking-[0.25em] text-[#00f0ff]">
                                                            {game.name}
                                                        </p>
                                                    )}

                                                    {/* Nombre + número */}
                                                    <Link
                                                        to={`/singles/${product.id}`}
                                                        className="flex items-start justify-between gap-2"
                                                    >
                                                        <h2 className="text-lg font-semibold uppercase leading-5 tracking-wide text-gray-100 transition-colors hover:text-[#fcee0a]">
                                                            {name}
                                                        </h2>

                                                        {card?.number && (
                                                            <span className="er-sg-mono shrink-0 text-xs text-gray-500">
                                                                ({card.number})
                                                            </span>
                                                        )}
                                                    </Link>

                                                    {/* Expansión */}
                                                    <div className="mt-3">
                                                        {set?.name && (
                                                            <p className="er-sg-mono text-xs text-gray-400">
                                                                {set.name}
                                                            </p>
                                                        )}
                                                    </div>

                                                    {/* Idioma */}
                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        {product.language && (
                                                            <span className="er-sg-cut-sm er-sg-mono inline-flex bg-[#00f0ff]/10 px-2 py-1 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
                                                                {product.language}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Precio + carrito */}
                                                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                                                        <p className="text-2xl font-bold leading-none text-[#fcee0a]">
                                                            {price.toLocaleString(
                                                                "es-CL",
                                                                {
                                                                    style: "currency",
                                                                    currency: "CLP",
                                                                    maximumFractionDigits: 0,
                                                                }
                                                            )}
                                                        </p>

                                                        <button
                                                            type="button"
                                                            onClick={handleAddToCart}
                                                            aria-label={`Agregar ${name} al carrito`}
                                                            disabled={!isAvailable}
                                                            className="er-sg-cart er-sg-cut-sm flex h-9 w-9 shrink-0 items-center justify-center"
                                                        >
                                                            <ShoppingCart size={17} />
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="er-sg-bar" />
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        {/* ================================= */}
                        {/* PAGINACIÓN */}
                        {/* ================================= */}

                        {totalPages > 1 && (
                            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                                {/* Anterior */}
                                <button
                                    type="button"
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        setCurrentPage((page) => page - 1)
                                    }
                                    className="er-sg-page er-sg-cut-sm er-sg-mono px-4 py-2.5 text-xs uppercase tracking-widest"
                                >
                                    Anterior
                                </button>

                                {/* Páginas */}
                                {Array.from(
                                    { length: totalPages },
                                    (_, index) => index + 1
                                ).map((page) => (
                                    <button
                                        key={page}
                                        type="button"
                                        onClick={() => setCurrentPage(page)}
                                        aria-current={
                                            currentPage === page
                                                ? "page"
                                                : undefined
                                        }
                                        className={`er-sg-page er-sg-cut-sm er-sg-mono h-10 min-w-10 px-3 text-sm ${
                                            currentPage === page
                                                ? "is-active"
                                                : ""
                                        }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                {/* Siguiente */}
                                <button
                                    type="button"
                                    disabled={currentPage === totalPages}
                                    onClick={() =>
                                        setCurrentPage((page) => page + 1)
                                    }
                                    className="er-sg-page er-sg-cut-sm er-sg-mono px-4 py-2.5 text-xs uppercase tracking-widest"
                                >
                                    Siguiente
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="er-sg-frame is-yellow er-sg-cut">
                        <div className="er-sg-inner er-sg-cut px-6 py-16 text-center">
                            <Search
                                size={30}
                                className="mx-auto mb-4 text-gray-600"
                            />

                            <h2 className="text-2xl font-bold uppercase tracking-wider text-white">
                                No encontramos cartas
                            </h2>

                            <p className="er-sg-mono mt-2 text-sm text-gray-500">
                                &gt; Intenta cambiar o limpiar los filtros
                                <span className="er-sg-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};
