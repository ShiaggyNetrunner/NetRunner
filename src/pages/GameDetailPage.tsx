import {
    ArrowLeft,
    ArrowRight,
    ShoppingCart,
} from "lucide-react";

import {
    Link,
    useParams,
} from "react-router-dom";

import { useGameCatalog } from "../hooks/products/useGameCatalog";
import { useCartStore } from "../store/cart.store";

export const GameDetailPage = () => {
    const { gameSlug } = useParams<{
        gameSlug: string;
    }>();

    const {
        game,
        singles,
        products,
        isLoading,
        error,
    } = useGameCatalog(gameSlug);

    // =====================================================
    // CARRITO
    // =====================================================

    const addItem = useCartStore(
        (state) => state.addItem
    );

    // =====================================================
    // SEGURIDAD: MÁXIMO 20 DE CADA UNO
    // =====================================================

    const latestProducts =
        products.slice(0, 20);

    const latestSingles =
        singles.slice(0, 20);

    // =====================================================
    // ESTADOS
    // =====================================================

    if (isLoading) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="text-sm text-gray-400">
                        Cargando catálogo...
                    </p>
                </div>
            </section>
        );
    }

    if (error || !game) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <p className="text-red-400">
                        No se pudo encontrar el juego.
                    </p>

                    <Link
                        to="/juegos"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-yellow-400 transition-colors hover:text-yellow-300"
                    >
                        <ArrowLeft size={16} />

                        Volver a juegos
                    </Link>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="min-h-screen bg-[#080B0D] py-10 text-white sm:py-14">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/juegos"
                    className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft size={16} />

                    Volver a juegos
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-14 border-b border-white/10 pb-10">

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        Catálogo NetRunner
                    </p>

                    <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                        {game.name}
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        Explora los últimos productos sellados y cartas
                        individuales disponibles de {game.name}.
                    </p>

                    {/* Contadores */}
                    <div className="mt-6 flex flex-wrap gap-3">

                        <span className="border border-white/10 bg-[#101416] px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                            {latestProducts.length}{" "}
                            {latestProducts.length === 1
                                ? "producto"
                                : "productos"}
                        </span>

                        <span className="border border-white/10 bg-[#101416] px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                            {latestSingles.length}{" "}
                            {latestSingles.length === 1
                                ? "single"
                                : "singles"}
                        </span>
                    </div>
                </div>

                {/* ================================= */}
                {/* PRODUCTOS SELLADOS */}
                {/* ================================= */}

                <section className="mb-20">

                    {/* Encabezado sección */}
                    <div className="mb-7 flex items-end justify-between gap-4">

                        <div>
                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                                Últimos productos
                            </p>

                            <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                Productos sellados
                            </h2>
                        </div>

                        <Link
                            to="/productos"
                            className="hidden items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400 sm:flex"
                        >
                            Ver todos

                            <ArrowRight size={15} />
                        </Link>
                    </div>

                    {/* Productos */}
                    {latestProducts.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {latestProducts.map((product) => {
                                const sealed =
                                    product.sealed_product;

                                const name =
                                    sealed?.name ??
                                    "Producto TCG";

                                const image =
                                    sealed?.image_url;

                                const price =
                                    Number(
                                        product.price
                                    );

                                const isAvailable =
                                    product.stock > 0;

                                // ============================
                                // AGREGAR PRODUCTO SELLADO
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
                                        key={product.id}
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
                                                    Sin imagen
                                                </span>
                                            )}

                                            {/* Tipo */}
                                            {sealed?.type && (
                                                <span className="absolute left-3 top-3 border border-yellow-400/30 bg-[#080B0D]/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-yellow-400">
                                                    {sealed.type.replaceAll(
                                                        "_",
                                                        " "
                                                    )}
                                                </span>
                                            )}
                                        </Link>

                                        {/* Información */}
                                        <div className="flex flex-1 flex-col p-5">

                                            {/* Nombre */}
                                            <Link
                                                to={`/productos/${product.id}`}
                                            >
                                                <h3 className="text-base font-bold leading-6 text-gray-100 transition-colors hover:text-yellow-400">
                                                    {name}
                                                </h3>
                                            </Link>

                                            {/* Expansión */}
                                            {sealed?.set?.name && (
                                                <p className="mt-2 text-xs text-gray-400">
                                                    {
                                                        sealed
                                                            .set
                                                            .name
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
                                                    className="flex h-11 w-11 shrink-0 items-center justify-center bg-yellow-400 text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500"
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
                            })}
                        </div>
                    ) : (
                        <div className="border border-white/10 bg-[#101416] px-6 py-14 text-center">
                            <p className="text-sm text-gray-400">
                                No hay productos disponibles de{" "}
                                {game.name}.
                            </p>
                        </div>
                    )}

                    {/* Ver todos móvil */}
                    {latestProducts.length > 0 && (
                        <Link
                            to="/productos"
                            className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400 sm:hidden"
                        >
                            Ver todos los productos

                            <ArrowRight size={15} />
                        </Link>
                    )}
                </section>

                {/* ================================= */}
                {/* SINGLES */}
                {/* ================================= */}

                <section>

                    {/* Encabezado sección */}
                    <div className="mb-7 flex items-end justify-between gap-4">

                        <div>
                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                                Últimos singles
                            </p>

                            <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                Cartas individuales
                            </h2>
                        </div>

                        <Link
                            to="/singles"
                            className="hidden items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400 sm:flex"
                        >
                            Ver todos

                            <ArrowRight size={15} />
                        </Link>
                    </div>

                    {/* Singles */}
                    {latestSingles.length > 0 ? (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

                            {latestSingles.map((product) => {
                                const card =
                                    product.card;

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
                                    product.stock > 0;

                                // ============================
                                // AGREGAR SINGLE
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
                                        key={product.id}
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
                                                    Sin imagen
                                                </span>
                                            )}
                                        </Link>

                                        {/* Información */}
                                        <div className="flex flex-1 flex-col p-4">

                                            {/* Nombre + número */}
                                            <Link
                                                to={`/singles/${product.id}`}
                                                className="flex items-start justify-between gap-2"
                                            >
                                                <h3 className="text-sm font-bold leading-5 text-gray-100 transition-colors hover:text-yellow-400">
                                                    {name}
                                                </h3>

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
                                            {card?.set?.name && (
                                                <p className="mt-3 text-xs font-medium text-gray-400">
                                                    {
                                                        card
                                                            .set
                                                            .name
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
                                            <div className="mt-auto flex items-center justify-between gap-3 pt-5">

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

                                        {/* Línea hover */}
                                        <div className="h-px w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="border border-white/10 bg-[#101416] px-6 py-14 text-center">
                            <p className="text-sm text-gray-400">
                                No hay singles disponibles de{" "}
                                {game.name}.
                            </p>
                        </div>
                    )}

                    {/* Ver todos móvil */}
                    {latestSingles.length > 0 && (
                        <Link
                            to="/singles"
                            className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400 sm:hidden"
                        >
                            Ver todos los singles

                            <ArrowRight size={15} />
                        </Link>
                    )}
                </section>
            </div>
        </section>
    );
};