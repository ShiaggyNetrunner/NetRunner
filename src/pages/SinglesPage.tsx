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

import { useSingles } from "../hooks/products/useSingles";
import { useCartStore } from "../store/cart.store";

const ITEMS_PER_PAGE = 50;

const isString = (
    value: string | null | undefined
): value is string => {
    return (
        typeof value === "string" &&
        value.length > 0
    );
};

export const SinglesPage = () => {
    const {
        singles,
        isLoading,
        error,
    } = useSingles();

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
                singles
                    .map(
                        (product) =>
                            product.card?.set?.game
                                ?.name
                    )
                    .filter(isString)
            ),
        ].sort();
    }, [singles]);

    const sets = useMemo(() => {
        return [
            ...new Set(
                singles
                    .filter((product) => {
                        if (
                            gameFilter === "all"
                        ) {
                            return true;
                        }

                        return (
                            product.card?.set?.game
                                ?.name ===
                            gameFilter
                        );
                    })
                    .map(
                        (product) =>
                            product.card?.set
                                ?.name
                    )
                    .filter(isString)
            ),
        ].sort();
    }, [singles, gameFilter]);

    const languages = useMemo(() => {
        return [
            ...new Set(
                singles
                    .map(
                        (product) =>
                            product.language
                    )
                    .filter(isString)
            ),
        ].sort();
    }, [singles]);

    // =====================================================
    // FILTRADO Y ORDENAMIENTO
    // =====================================================

    const filteredSingles =
        useMemo(() => {
            const filtered =
                singles.filter(
                    (product) => {
                        const card =
                            product.card;

                        const set =
                            card?.set;

                        const game =
                            set?.game;

                        const searchValue =
                            search.toLowerCase();

                        const matchesSearch =
                            card?.name
                                ?.toLowerCase()
                                .includes(
                                    searchValue
                                ) ||
                            card?.number
                                ?.toLowerCase()
                                .includes(
                                    searchValue
                                );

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
                        a.card?.name ?? "";

                    const nameB =
                        b.card?.name ?? "";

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
            singles,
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
        filteredSingles.length /
            ITEMS_PER_PAGE
    );

    const startIndex =
        (currentPage - 1) *
        ITEMS_PER_PAGE;

    const paginatedSingles =
        filteredSingles.slice(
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
                        Cargando cartas...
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
                        Error al cargar las
                        cartas: {error.message}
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
                        Singles NetRunner
                    </p>

                    <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                        Cartas{" "}
                        <span className="text-yellow-400">
                            individuales
                        </span>
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        Explora cartas individuales
                        de tus juegos favoritos y
                        encuentra nuevas piezas para
                        tu colección o deck.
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
                            placeholder="Buscar carta..."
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
                                filteredSingles.length
                            }{" "}
                            {filteredSingles.length ===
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
                {/* SINGLES */}
                {/* ================================= */}

                {filteredSingles.length >
                0 ? (
                    <>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

                            {paginatedSingles.map(
                                (product) => {
                                    const card =
                                        product.card;

                                    const set =
                                        card?.set;

                                    const game =
                                        set?.game;

                                    const name =
                                        card?.name ??
                                        "Carta TCG";

                                    const image =
                                        card?.image_url;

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
                                                        "single",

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
                                                to={`/singles/${product.id}`}
                                                className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#0B0E10] p-3 sm:p-4"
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
                                                    <span className="text-xs text-gray-600">
                                                        Sin
                                                        imagen
                                                    </span>
                                                )}
                                            </Link>

                                            {/* Información */}
                                            <div className="flex flex-1 flex-col p-4">

                                                {/* Juego */}
                                                {game?.name && (
                                                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-yellow-400">
                                                        {
                                                            game.name
                                                        }
                                                    </p>
                                                )}

                                                {/* Nombre + número */}
                                                <Link
                                                    to={`/singles/${product.id}`}
                                                    className="flex items-start justify-between gap-2"
                                                >
                                                    <h2 className="text-sm font-bold leading-5 text-gray-100 transition-colors hover:text-yellow-400">
                                                        {
                                                            name
                                                        }
                                                    </h2>

                                                    {card?.number && (
                                                        <span className="shrink-0 text-xs font-medium text-gray-500">
                                                            (
                                                            {
                                                                card.number
                                                            }
                                                            )
                                                        </span>
                                                    )}
                                                </Link>

                                                {/* Expansión */}
                                                <div className="mt-3">

                                                    {set?.name && (
                                                        <p className="text-xs font-medium text-gray-300">
                                                            {
                                                                set.name
                                                            }
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Idioma */}
                                                <div className="mt-4 flex flex-wrap gap-2">

                                                    {product.language && (
                                                        <span className="border border-white/10 px-2 py-1 text-[10px] font-bold uppercase text-gray-400">
                                                            {
                                                                product.language
                                                            }
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Precio + carrito */}
                                                <div className="mt-auto flex items-center justify-between gap-3 pt-4">

                                                    <p className="text-lg font-black text-yellow-400">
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
                                                        className="flex h-9 w-9 shrink-0 items-center justify-center bg-yellow-400 text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500"
                                                    >
                                                        <ShoppingCart
                                                            size={
                                                                17
                                                            }
                                                        />
                                                    </button>
                                                </div>
                                            </div>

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
                            No encontramos cartas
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