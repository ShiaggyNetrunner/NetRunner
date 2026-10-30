import { useEffect, useMemo, useState } from "react";

import { Search, ShoppingCart, SlidersHorizontal, X } from "lucide-react";

import { Link } from "react-router-dom";

import { useProducts } from "../hooks/products/useProducts";
import { useCartStore } from "../store/cart.store";
import { formatSealedType } from "../utils/sealedType";
import { FavoriteButton } from "../components/products/FavoriteButton";

const ITEMS_PER_PAGE = 28;

const isString = (value: string | null | undefined): value is string => {
    return typeof value === "string" && value.length > 0;
};

export const ProductPage = () => {
    const { products, isLoading, error } = useProducts();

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
                products
                    .map((product) => product.sealed_product?.set?.game?.name)
                    .filter(isString)
            ),
        ].sort();
    }, [products]);

    const sets = useMemo(() => {
        return [
            ...new Set(
                products
                    .filter((product) => {
                        if (gameFilter === "all") {
                            return true;
                        }

                        return (
                            product.sealed_product?.set?.game?.name ===
                            gameFilter
                        );
                    })
                    .map((product) => product.sealed_product?.set?.name)
                    .filter(isString)
            ),
        ].sort();
    }, [products, gameFilter]);

    const languages = useMemo(() => {
        return [
            ...new Set(
                products.map((product) => product.language).filter(isString)
            ),
        ].sort();
    }, [products]);

    // =====================================================
    // FILTRADO Y ORDENAMIENTO
    // =====================================================

    const filteredProducts = useMemo(() => {
        const filtered = products.filter((product) => {
            const sealedProduct = product.sealed_product;

            const set = sealedProduct?.set;

            const game = set?.game;

            const matchesSearch =
                sealedProduct?.name
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) ?? false;

            const matchesGame = gameFilter === "all" || game?.name === gameFilter;

            const matchesSet = setFilter === "all" || set?.name === setFilter;

            const matchesLanguage =
                languageFilter === "all" || product.language === languageFilter;

            return matchesSearch && matchesGame && matchesSet && matchesLanguage;
        });

        return [...filtered].sort((a, b) => {
            const nameA = a.sealed_product?.name ?? "";

            const nameB = b.sealed_product?.name ?? "";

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
    }, [products, search, gameFilter, setFilter, languageFilter, sortBy]);

    // =====================================================
    // PAGINACIÓN
    // =====================================================

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const paginatedProducts = filteredProducts.slice(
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
        "er-pp-input nr-mono nr-cut-sm px-4 py-3 text-sm uppercase tracking-wider";

    // =====================================================
    // ESTADOS
    // =====================================================

    if (isLoading) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando productos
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
                        // Error: no se pudieron cargar los productos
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
                            Catálogo NetRunner
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Nuestros{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="productos TCG"
                        >
                            productos TCG
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Explora cajas, sobres, Elite Trainer Box, decks y
                        otros productos de tus juegos favoritos
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                {/* ================================= */}
                {/* BUSCADOR */}
                {/* ================================= */}

                <div className="er-pp-frame is-cyan er-pp-cut mb-6">
                    <div className="nr-inner er-pp-cut flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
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
                                placeholder="Buscar producto..."
                                className="nr-mono w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <SlidersHorizontal
                                size={17}
                                className="text-[#fcee0a]"
                            />

                            <p className="nr-mono text-xs uppercase tracking-widest text-gray-400">
                                &gt; {filteredProducts.length}{" "}
                                {filteredProducts.length === 1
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
                {/* PRODUCTOS */}
                {/* ================================= */}

                {filteredProducts.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {paginatedProducts.map((product) => {
                                const sealedProduct = product.sealed_product;

                                const set = sealedProduct?.set;

                                const game = set?.game;

                                const name = sealedProduct?.name ?? "Producto TCG";

                                const image = sealedProduct?.image_url;

                                const productType = sealedProduct?.type;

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
                                            type: "sealed",
                                            language: product.language,
                                        },
                                        1
                                    );
                                };

                                return (
                                    <article
                                        key={product.id}
                                        className="er-pp-card"
                                    >
                                        <div className="er-pp-frame er-pp-cut">
                                            <div className="nr-inner er-pp-card-inner er-pp-cut">
                                                {/* Imagen */}
                                                <div className="relative">
                                                    <Link
                                                        to={`/productos/${product.id}`}
                                                        className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#07070d] p-5"
                                                    >
                                                        {image ? (
                                                            <img
                                                                src={image}
                                                                alt={name}
                                                                loading="lazy"
                                                                className="nr-img h-full w-full object-contain"
                                                            />
                                                        ) : (
                                                            <span className="nr-mono text-sm text-gray-600">
                                                                Sin imagen
                                                            </span>
                                                        )}

                                                        {/* Tipo */}
                                                        {productType && (
                                                            <span className="nr-cut-sm nr-mono absolute left-3 top-3 bg-[#07070d]/90 px-2 py-1 text-[10px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                                                                {formatSealedType(productType)}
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
                                                        size="md"
                                                        className="absolute right-3 top-3 z-20"
                                                    />
                                                </div>

                                                {/* Información */}
                                                <div className="flex flex-1 flex-col border-t border-white/5 p-5">
                                                    {/* Juego */}
                                                    {game?.name && (
                                                        <p className="nr-mono mb-2 text-[10px] uppercase tracking-[0.25em] text-[#00f0ff]">
                                                            {game.name}
                                                        </p>
                                                    )}

                                                    {/* Nombre */}
                                                    <Link
                                                        to={`/productos/${product.id}`}
                                                    >
                                                        <h2 className="text-xl font-semibold uppercase leading-6 tracking-wide text-gray-100 transition-colors hover:text-[#fcee0a]">
                                                            {name}
                                                        </h2>
                                                    </Link>

                                                    {/* Expansión */}
                                                    {set?.name && (
                                                        <p className="nr-mono mt-2 text-xs text-gray-500">
                                                            {set.name}
                                                        </p>
                                                    )}

                                                    {/* Idioma */}
                                                    {product.language && (
                                                        <div className="mt-4">
                                                            <span className="nr-cut-sm nr-mono inline-flex bg-[#00f0ff]/10 px-2 py-1 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
                                                                {product.language}
                                                            </span>
                                                        </div>
                                                    )}

                                                    {/* Precio + carrito */}
                                                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                                                        <p className="text-3xl font-bold leading-none text-[#fcee0a]">
                                                            {price.toLocaleString(
                                                                "es-CL",
                                                                {
                                                                    style: "currency",
                                                                    currency: "CLP",
                                                                    maximumFractionDigits: 0,
                                                                }
                                                            )}
                                                        </p>

                                                        <div className="flex shrink-0 gap-2">
                                                            <button
                                                                type="button"
                                                                onClick={handleAddToCart}
                                                                aria-label={`Agregar ${name} al carrito`}
                                                                disabled={!isAvailable}
                                                                className="nr-cart nr-cut-sm flex h-11 w-11 shrink-0 items-center justify-center"
                                                            >
                                                                <ShoppingCart size={19} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Línea hover */}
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
                    <div className="er-pp-frame is-yellow er-pp-cut">
                        <div className="nr-inner er-pp-cut px-6 py-16 text-center">
                            <Search
                                size={30}
                                className="mx-auto mb-4 text-gray-600"
                            />

                            <h2 className="text-2xl font-bold uppercase tracking-wider text-white">
                                No encontramos productos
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
