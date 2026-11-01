import { useEffect, useMemo, useState } from "react";

import { Search, ShoppingCart, SlidersHorizontal, X } from "lucide-react";

import { Link } from "react-router-dom";

import { useSingles } from "../hooks/products/useSingles";
import { useCartStore } from "../store/cart.store";
import { FavoriteButton } from "../components/products/FavoriteButton";
import { formatClp } from "../utils/format";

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
        "er-sg-input nr-mono nr-cut-sm px-4 py-3 text-sm uppercase tracking-wider";

    // =====================================================
    // ESTADOS
    // =====================================================

    if (isLoading) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando cartas
                        <span className="nr-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#ff2a6d]">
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
        <section className="nr-root min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Singles NetRunner
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Cartas{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="individuales"
                        >
                            individuales
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Explora cartas individuales de tus juegos
                        favoritos y encuentra nuevas piezas para tu colección o
                        deck
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                {/* ================================= */}
                {/* BUSCADOR */}
                {/* ================================= */}

                <div className="er-sg-frame is-cyan er-sg-cut mb-6">
                    <div className="nr-inner er-sg-cut flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="nr-searchbox nr-cut-sm flex w-full items-center gap-3 px-4 py-3 lg:max-w-md">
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
                                className="nr-mono w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <SlidersHorizontal
                                size={17}
                                className="text-[#fcee0a]"
                            />

                            <p className="nr-mono text-xs uppercase tracking-widest text-gray-400">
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
                        aria-label="Filtrar por juego"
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
                        aria-label="Filtrar por expansión"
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
                        aria-label="Filtrar por idioma"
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
                        aria-label="Ordenar por"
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
                            className="nr-mono nr-cut-sm inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)] transition-colors hover:bg-[#ff2a6d]/10"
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
                            {paginatedSingles.map((product, index) => {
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
                                            condition: product.condition,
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
                                            <div className="nr-inner er-sg-card-inner er-sg-cut">
                                                {/* Imagen */}
                                                <div className="relative">
                                                    <Link
                                                        to={`/singles/${product.id}`}
                                                        className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#07070d] p-3 sm:p-4"
                                                    >
                                                        {image ? (
                                                            <img
                                                                src={image}
                                                                alt={name}
                                                                loading={index < 4 ? "eager" : "lazy"}
                                                                className="nr-img h-full w-full object-contain"
                                                            />
                                                        ) : (
                                                            <span className="nr-mono text-xs text-gray-600">
                                                                Sin imagen
                                                            </span>
                                                        )}

                                                        {/* Agotado */}
                                                        {!isAvailable && (
                                                            <span className="nr-soldout">
                                                                <span className="nr-soldout-tag nr-cut-sm nr-mono">
                                                                    Agotado
                                                                </span>
                                                            </span>
                                                        )}
                                                    </Link>

                                                    <FavoriteButton
                                                        productId={product.id}
                                                        name={name}
                                                        className="absolute right-3 top-3 z-20"
                                                    />
                                                </div>

                                                {/* Información */}
                                                <div className="flex flex-1 flex-col border-t border-white/5 p-4">
                                                    {/* Juego */}
                                                    {game?.name && (
                                                        <p className="nr-mono mb-2 text-[10px] uppercase tracking-[0.25em] text-[#00f0ff]">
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
                                                            <span className="nr-mono shrink-0 text-xs text-gray-500">
                                                                ({card.number})
                                                            </span>
                                                        )}
                                                    </Link>

                                                    {/* Expansión */}
                                                    <div className="mt-3">
                                                        {set?.name && (
                                                            <p className="nr-mono text-xs text-gray-400">
                                                                {set.name}
                                                            </p>
                                                        )}
                                                    </div>

                                                    {/* Idioma y estado */}
                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        {product.language && (
                                                            <span className="nr-cut-sm nr-mono inline-flex bg-[#00f0ff]/10 px-2 py-1 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
                                                                {product.language}
                                                            </span>
                                                        )}

                                                        {product.condition && (
                                                            <span className="nr-cut-sm nr-mono inline-flex bg-[#fcee0a]/10 px-2 py-1 text-[10px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.4)]">
                                                                {product.condition}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Precio + carrito */}
                                                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                                                        <p className="text-2xl font-bold leading-none text-[#fcee0a]">
                                                            {formatClp(price)}
                                                        </p>

                                                        <div className="flex shrink-0 gap-2">
                                                            <button
                                                                type="button"
                                                                onClick={handleAddToCart}
                                                                aria-label={`Agregar ${name} al carrito`}
                                                                disabled={!isAvailable}
                                                                className="er-sg-cart nr-cut-sm flex h-9 w-9 shrink-0 items-center justify-center"
                                                            >
                                                                <ShoppingCart size={17} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="nr-bar" />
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
                                    className="nr-page nr-cut-sm nr-mono px-4 py-2.5 text-xs uppercase tracking-widest"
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
                                        className={`nr-page nr-cut-sm nr-mono h-10 min-w-10 px-3 text-sm ${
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
                                    className="nr-page nr-cut-sm nr-mono px-4 py-2.5 text-xs uppercase tracking-widest"
                                >
                                    Siguiente
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="er-sg-frame is-yellow er-sg-cut">
                        <div className="nr-inner er-sg-cut px-6 py-16 text-center">
                            <Search
                                size={30}
                                className="mx-auto mb-4 text-gray-600"
                            />

                            <h2 className="text-2xl font-bold uppercase tracking-wider text-white">
                                No encontramos cartas
                            </h2>

                            <p className="nr-mono mt-2 text-sm text-gray-500">
                                &gt; Intenta cambiar o limpiar los filtros
                                <span className="nr-blink text-[#fcee0a]">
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
