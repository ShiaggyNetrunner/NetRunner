import {
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    Search,
    ShoppingCart,
    SlidersHorizontal,
    X,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useProducts } from "../hooks/products/useProducts";
import { useCartStore } from "../store/cart.store";

const ITEMS_PER_PAGE = 28;

const isString = (
    value: string | null | undefined
): value is string => {
    return (
        typeof value === "string" &&
        value.length > 0
    );
};

export const ProductPage = () => {
    const {
        products,
        isLoading,
        error,
    } = useProducts();

    // =====================================================
    // CARRITO
    // =====================================================

    const addItem = useCartStore(
        (state) => state.addItem
    );

    // =====================================================
    // FILTROS
    // =====================================================

    const [search, setSearch] =
        useState("");

    const [
        gameFilter,
        setGameFilter,
    ] = useState("all");

    const [
        setFilter,
        setSetFilter,
    ] = useState("all");

    const [
        languageFilter,
        setLanguageFilter,
    ] = useState("all");

    const [
        sortBy,
        setSortBy,
    ] = useState("name-asc");

    const [
        currentPage,
        setCurrentPage,
    ] = useState(1);

    // =====================================================
    // OPCIONES DE FILTROS
    // =====================================================

    const games = useMemo(() => {
        return [
            ...new Set(
                products
                    .map(
                        (product) =>
                            product
                                .sealed_product
                                ?.set?.game
                                ?.name
                    )
                    .filter(isString)
            ),
        ].sort();
    }, [products]);

    const sets = useMemo(() => {
        return [
            ...new Set(
                products
                    .filter((product) => {
                        if (
                            gameFilter ===
                            "all"
                        ) {
                            return true;
                        }

                        return (
                            product
                                .sealed_product
                                ?.set?.game
                                ?.name ===
                            gameFilter
                        );
                    })
                    .map(
                        (product) =>
                            product
                                .sealed_product
                                ?.set?.name
                    )
                    .filter(isString)
            ),
        ].sort();
    }, [products, gameFilter]);

    const languages = useMemo(() => {
        return [
            ...new Set(
                products
                    .map(
                        (product) =>
                            product.language
                    )
                    .filter(isString)
            ),
        ].sort();
    }, [products]);

    // =====================================================
    // FILTRADO Y ORDENAMIENTO
    // =====================================================

    const filteredProducts =
        useMemo(() => {
            const filtered =
                products.filter(
                    (product) => {
                        const sealedProduct =
                            product.sealed_product;

                        const set =
                            sealedProduct?.set;

                        const game =
                            set?.game;

                        const matchesSearch =
                            sealedProduct?.name
                                ?.toLowerCase()
                                .includes(
                                    search.toLowerCase()
                                ) ??
                            false;

                        const matchesGame =
                            gameFilter ===
                                "all" ||
                            game?.name ===
                                gameFilter;

                        const matchesSet =
                            setFilter ===
                                "all" ||
                            set?.name ===
                                setFilter;

                        const matchesLanguage =
                            languageFilter ===
                                "all" ||
                            product.language ===
                                languageFilter;

                        return (
                            matchesSearch &&
                            matchesGame &&
                            matchesSet &&
                            matchesLanguage
                        );
                    }
                );

            return [...filtered].sort(
                (a, b) => {
                    const nameA =
                        a.sealed_product
                            ?.name ?? "";

                    const nameB =
                        b.sealed_product
                            ?.name ?? "";

                    const priceA =
                        Number(a.price);

                    const priceB =
                        Number(b.price);

                    switch (sortBy) {
                        case "name-desc":
                            return nameB.localeCompare(
                                nameA
                            );

                        case "price-asc":
                            return (
                                priceA -
                                priceB
                            );

                        case "price-desc":
                            return (
                                priceB -
                                priceA
                            );

                        default:
                            return nameA.localeCompare(
                                nameB
                            );
                    }
                }
            );
        }, [
            products,
            search,
            gameFilter,
            setFilter,
            languageFilter,
            sortBy,
        ]);

    // =====================================================
    // PAGINACIÓN
    // =====================================================

    const totalPages = Math.ceil(
        filteredProducts.length /
            ITEMS_PER_PAGE
    );

    const startIndex =
        (currentPage - 1) *
        ITEMS_PER_PAGE;

    const paginatedProducts =
        filteredProducts.slice(
            startIndex,
            startIndex + ITEMS_PER_PAGE
        );

    useEffect(() => {
        setCurrentPage(1);
    }, [
        search,
        gameFilter,
        setFilter,
        languageFilter,
        sortBy,
    ]);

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

    // =====================================================
    // ESTADOS
    // =====================================================

    if (isLoading) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="text-sm text-gray-400">
                        Cargando productos...
                    </p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="text-red-400">
                        No se pudieron cargar los
                        productos.
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="min-h-screen bg-[#080B0D] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10">

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        Catálogo NetRunner
                    </p>

                    <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                        Nuestros{" "}
                        <span className="text-yellow-400">
                            productos TCG
                        </span>
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        Explora cajas, sobres, Elite
                        Trainer Box, decks y otros
                        productos de tus juegos
                        favoritos.
                    </p>
                </div>

                {/* ================================= */}
                {/* BUSCADOR */}
                {/* ================================= */}

                <div className="mb-6 flex flex-col gap-4 border border-white/10 bg-[#101416] p-4 lg:flex-row lg:items-center lg:justify-between">

                    <div className="flex w-full items-center gap-3 border border-white/10 bg-[#080B0D] px-4 py-3 lg:max-w-md">

                        <Search
                            size={18}
                            className="shrink-0 text-yellow-400"
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={(event) =>
                                setSearch(
                                    event.target
                                        .value
                                )
                            }
                            placeholder="Buscar producto..."
                            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                        />
                    </div>

                    <div className="flex items-center gap-3">

                        <SlidersHorizontal
                            size={17}
                            className="text-yellow-400"
                        />

                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                            {
                                filteredProducts.length
                            }{" "}
                            {filteredProducts.length ===
                            1
                                ? "resultado"
                                : "resultados"}
                        </p>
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
                            setGameFilter(
                                event.target.value
                            );

                            setSetFilter("all");
                        }}
                        className="border border-white/10 bg-[#101416] px-4 py-3 text-sm text-gray-300 outline-none transition-colors focus:border-yellow-400"
                    >
                        <option value="all">
                            Todos los juegos
                        </option>

                        {games.map((game) => (
                            <option
                                key={game}
                                value={game}
                            >
                                {game}
                            </option>
                        ))}
                    </select>

                    {/* Expansión */}
                    <select
                        value={setFilter}
                        onChange={(event) =>
                            setSetFilter(
                                event.target.value
                            )
                        }
                        className="border border-white/10 bg-[#101416] px-4 py-3 text-sm text-gray-300 outline-none transition-colors focus:border-yellow-400"
                    >
                        <option value="all">
                            Todas las expansiones
                        </option>

                        {sets.map((set) => (
                            <option
                                key={set}
                                value={set}
                            >
                                {set}
                            </option>
                        ))}
                    </select>

                    {/* Idioma */}
                    <select
                        value={languageFilter}
                        onChange={(event) =>
                            setLanguageFilter(
                                event.target.value
                            )
                        }
                        className="border border-white/10 bg-[#101416] px-4 py-3 text-sm text-gray-300 outline-none transition-colors focus:border-yellow-400"
                    >
                        <option value="all">
                            Todos los idiomas
                        </option>

                        {languages.map(
                            (language) => (
                                <option
                                    key={
                                        language
                                    }
                                    value={
                                        language
                                    }
                                >
                                    {
                                        language
                                    }
                                </option>
                            )
                        )}
                    </select>

                    {/* Orden */}
                    <select
                        value={sortBy}
                        onChange={(event) =>
                            setSortBy(
                                event.target.value
                            )
                        }
                        className="border border-white/10 bg-[#101416] px-4 py-3 text-sm text-gray-300 outline-none transition-colors focus:border-yellow-400"
                    >
                        <option value="name-asc">
                            Nombre A-Z
                        </option>

                        <option value="name-desc">
                            Nombre Z-A
                        </option>

                        <option value="price-asc">
                            Menor precio
                        </option>

                        <option value="price-desc">
                            Mayor precio
                        </option>
                    </select>
                </div>

                {/* ================================= */}
                {/* LIMPIAR FILTROS */}
                {/* ================================= */}

                {hasFilters && (
                    <div className="mb-8">

                        <button
                            type="button"
                            onClick={
                                clearFilters
                            }
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400"
                        >
                            <X size={15} />

                            Limpiar filtros
                        </button>
                    </div>
                )}

                {/* ================================= */}
                {/* PRODUCTOS */}
                {/* ================================= */}

                {filteredProducts.length >
                0 ? (
                    <>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {paginatedProducts.map(
                                (product) => {
                                    const sealedProduct =
                                        product.sealed_product;

                                    const set =
                                        sealedProduct
                                            ?.set;

                                    const game =
                                        set?.game;

                                    const name =
                                        sealedProduct
                                            ?.name ??
                                        "Producto TCG";

                                    const image =
                                        sealedProduct
                                            ?.image_url;

                                    const productType =
                                        sealedProduct
                                            ?.type;

                                    const price =
                                        Number(
                                            product.price
                                        );

                                    const isAvailable =
                                        product.stock >
                                        0;

                                    // ============================
                                    // AGREGAR AL CARRITO
                                    // ============================

                                    const handleAddToCart =
                                        () => {
                                            if (
                                                !isAvailable
                                            ) {
                                                return;
                                            }

                                            addItem(
                                                {
                                                    id: product.id,

                                                    name,

                                                    image:
                                                        image ??
                                                        null,

                                                    price,

                                                    stock:
                                                        product.stock,

                                                    type:
                                                        "sealed",

                                                    language:
                                                        product.language,
                                                },
                                                1
                                            );
                                        };

                                    return (
                                        <article
                                            key={
                                                product.id
                                            }
                                            className="group flex flex-col overflow-hidden border border-white/10 bg-[#101416] transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/50 hover:shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
                                        >

                                            {/* Imagen */}
                                            <Link
                                                to={`/productos/${product.id}`}
                                                className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#0B0E10] p-5"
                                            >
                                                {image ? (
                                                    <img
                                                        src={
                                                            image
                                                        }
                                                        alt={
                                                            name
                                                        }
                                                        loading="lazy"
                                                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-gray-600">
                                                        Sin
                                                        imagen
                                                    </span>
                                                )}

                                                {/* Tipo */}
                                                {productType && (
                                                    <span className="absolute left-3 top-3 border border-yellow-400/30 bg-[#080B0D]/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-yellow-400">
                                                        {productType.replaceAll(
                                                            "_",
                                                            " "
                                                        )}
                                                    </span>
                                                )}
                                            </Link>

                                            {/* Información */}
                                            <div className="flex flex-1 flex-col p-5">

                                                {/* Juego */}
                                                {game?.name && (
                                                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-yellow-400">
                                                        {
                                                            game.name
                                                        }
                                                    </p>
                                                )}

                                                {/* Nombre */}
                                                <Link
                                                    to={`/productos/${product.id}`}
                                                >
                                                    <h2 className="text-base font-bold leading-6 text-gray-100 transition-colors hover:text-yellow-400">
                                                        {
                                                            name
                                                        }
                                                    </h2>
                                                </Link>

                                                {/* Expansión */}
                                                {set?.name && (
                                                    <p className="mt-2 text-xs text-gray-400">
                                                        {
                                                            set.name
                                                        }
                                                    </p>
                                                )}

                                                {/* Idioma */}
                                                {product.language && (
                                                    <div className="mt-4">

                                                        <span className="border border-white/10 px-2 py-1 text-[10px] font-bold uppercase text-gray-400">
                                                            {
                                                                product.language
                                                            }
                                                        </span>
                                                    </div>
                                                )}

                                                {/* Precio + carrito */}
                                                <div className="mt-auto flex items-center justify-between gap-4 pt-6">

                                                    <p className="text-xl font-black text-yellow-400">
                                                        {price.toLocaleString(
                                                            "es-CL",
                                                            {
                                                                style:
                                                                    "currency",

                                                                currency:
                                                                    "CLP",

                                                                maximumFractionDigits: 0,
                                                            }
                                                        )}
                                                    </p>

                                                    <button
                                                        type="button"
                                                        onClick={
                                                            handleAddToCart
                                                        }
                                                        aria-label={`Agregar ${name} al carrito`}
                                                        disabled={
                                                            !isAvailable
                                                        }
                                                        className="flex h-11 w-11 items-center justify-center bg-yellow-400 text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500"
                                                    >
                                                        <ShoppingCart
                                                            size={
                                                                19
                                                            }
                                                        />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Línea hover */}
                                            <div className="h-px w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />
                                        </article>
                                    );
                                }
                            )}
                        </div>

                        {/* ================================= */}
                        {/* PAGINACIÓN */}
                        {/* ================================= */}

                        {totalPages > 1 && (
                            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">

                                {/* Anterior */}
                                <button
                                    type="button"
                                    disabled={
                                        currentPage ===
                                        1
                                    }
                                    onClick={() =>
                                        setCurrentPage(
                                            (
                                                page
                                            ) =>
                                                page -
                                                1
                                        )
                                    }
                                    className="border border-white/10 bg-[#101416] px-4 py-2.5 text-sm font-bold text-gray-300 transition-colors hover:border-yellow-400 hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Anterior
                                </button>

                                {/* Páginas */}
                                {Array.from(
                                    {
                                        length:
                                            totalPages,
                                    },
                                    (
                                        _,
                                        index
                                    ) =>
                                        index +
                                        1
                                ).map(
                                    (page) => (
                                        <button
                                            key={
                                                page
                                            }
                                            type="button"
                                            onClick={() =>
                                                setCurrentPage(
                                                    page
                                                )
                                            }
                                            className={`h-10 min-w-10 px-3 text-sm font-bold transition-colors ${
                                                currentPage ===
                                                page
                                                    ? "bg-yellow-400 text-black"
                                                    : "border border-white/10 bg-[#101416] text-gray-300 hover:border-yellow-400 hover:text-yellow-400"
                                            }`}
                                        >
                                            {
                                                page
                                            }
                                        </button>
                                    )
                                )}

                                {/* Siguiente */}
                                <button
                                    type="button"
                                    disabled={
                                        currentPage ===
                                        totalPages
                                    }
                                    onClick={() =>
                                        setCurrentPage(
                                            (
                                                page
                                            ) =>
                                                page +
                                                1
                                        )
                                    }
                                    className="border border-white/10 bg-[#101416] px-4 py-2.5 text-sm font-bold text-gray-300 transition-colors hover:border-yellow-400 hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Siguiente
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="border border-white/10 bg-[#101416] px-6 py-16 text-center">

                        <Search
                            size={30}
                            className="mx-auto mb-4 text-gray-600"
                        />

                        <h2 className="text-lg font-bold text-white">
                            No encontramos productos
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Intenta cambiar o limpiar
                            los filtros.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};