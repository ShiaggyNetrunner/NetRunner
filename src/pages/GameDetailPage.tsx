import { ArrowLeft, ArrowRight, ShoppingCart } from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { useGameCatalog } from "../hooks/products/useGameCatalog";
import { useCartStore } from "../store/cart.store";

export const GameDetailPage = () => {
    const { gameSlug } = useParams<{
        gameSlug: string;
    }>();

    const { game, singles, products, isLoading, error } =
        useGameCatalog(gameSlug);

    // =====================================================
    // CARRITO
    // =====================================================

    const addItem = useCartStore((state) => state.addItem);

    // =====================================================
    // SEGURIDAD: MÁXIMO 20 DE CADA UNO
    // =====================================================

    const latestProducts = products.slice(0, 20);

    const latestSingles = singles.slice(0, 20);

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const backLink =
        "nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]";

    const allLinkDesktop =
        "er-gd-all nr-mono hidden items-center gap-2 text-xs uppercase tracking-widest text-gray-400 sm:flex";

    const allLinkMobile =
        "er-gd-all nr-mono mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-400 sm:hidden";

    // =====================================================
    // ESTADOS
    // =====================================================

    if (isLoading) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando catálogo
                        <span className="nr-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    if (error || !game) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-gd-frame er-gd-cut max-w-xl [--frame-a:#ff2a6d] [--frame-b:#ff2a6d]">
                        <div className="nr-inner er-gd-cut p-6">
                            <p className="nr-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Error de sistema
                            </p>

                            <p className="mt-2 text-2xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                                No se pudo encontrar el juego.
                            </p>

                            <Link
                                to="/juegos"
                                className="nr-mono mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#fcee0a] transition-colors hover:text-white"
                            >
                                <ArrowLeft size={16} />

                                Volver a juegos
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-10 text-white sm:py-14">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link to="/juegos" className={backLink}>
                    <ArrowLeft size={16} />

                    Volver a juegos
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-14 border-b border-dashed border-[#00f0ff]/25 pb-10">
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
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text={game.name}
                        >
                            {game.name}
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Explora los últimos productos sellados y cartas
                        individuales disponibles de {game.name}
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>

                    {/* Contadores */}
                    <div className="mt-6 flex flex-wrap gap-3">
                        <span className="nr-cut-sm nr-mono bg-[#fcee0a]/10 px-3 py-2 text-xs uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                            {latestProducts.length}{" "}
                            {latestProducts.length === 1
                                ? "producto"
                                : "productos"}
                        </span>

                        <span className="nr-cut-sm nr-mono bg-[#00f0ff]/10 px-3 py-2 text-xs uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)]">
                            {latestSingles.length}{" "}
                            {latestSingles.length === 1 ? "single" : "singles"}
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
                            <p className="nr-mono mb-2 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                // Últimos productos
                            </p>

                            <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                                Productos sellados
                            </h2>
                        </div>

                        <Link to="/productos" className={allLinkDesktop}>
                            Ver todos
                            <ArrowRight size={15} />
                        </Link>
                    </div>

                    {/* Productos */}
                    {latestProducts.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {latestProducts.map((product) => {
                                const sealed = product.sealed_product;

                                const name = sealed?.name ?? "Producto TCG";

                                const image = sealed?.image_url;

                                const price = Number(product.price);

                                const isAvailable = product.stock > 0;

                                // ============================
                                // AGREGAR PRODUCTO SELLADO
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
                                        className="er-gd-card"
                                    >
                                        <div className="er-gd-frame er-gd-cut">
                                            <div className="nr-inner er-gd-card-inner er-gd-cut">
                                                {/* Imagen */}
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
                                                    {sealed?.type && (
                                                        <span className="nr-cut-sm nr-mono absolute left-3 top-3 bg-[#07070d]/90 px-2 py-1 text-[10px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                                                            {sealed.type.replaceAll(
                                                                "_",
                                                                " "
                                                            )}
                                                        </span>
                                                    )}

                                                    {/* Agotado */}
                                                    {!isAvailable && (
                                                        <span className="nr-cut-sm nr-mono absolute right-3 top-3 bg-[#ff2a6d]/15 px-2 py-1 text-[10px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.6)]">
                                                            Agotado
                                                        </span>
                                                    )}
                                                </Link>

                                                {/* Información */}
                                                <div className="flex flex-1 flex-col border-t border-white/5 p-5">
                                                    {/* Nombre */}
                                                    <Link
                                                        to={`/productos/${product.id}`}
                                                    >
                                                        <h3 className="text-xl font-semibold uppercase leading-6 tracking-wide text-gray-100 transition-colors hover:text-[#fcee0a]">
                                                            {name}
                                                        </h3>
                                                    </Link>

                                                    {/* Expansión */}
                                                    {sealed?.set?.name && (
                                                        <p className="nr-mono mt-2 text-xs text-gray-500">
                                                            {sealed.set.name}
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
                                                    <div className="mt-auto flex items-center justify-between gap-4 pt-6">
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

                                                {/* Línea hover */}
                                                <div className="nr-bar" />
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="er-gd-frame is-yellow er-gd-cut">
                            <div className="nr-inner er-gd-cut px-6 py-14 text-center">
                                <p className="nr-mono text-sm text-gray-400">
                                    &gt; No hay productos disponibles de{" "}
                                    {game.name}
                                    <span className="nr-blink text-[#fcee0a]">
                                        _
                                    </span>
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Ver todos móvil */}
                    {latestProducts.length > 0 && (
                        <Link to="/productos" className={allLinkMobile}>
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
                            <p className="nr-mono mb-2 text-[11px] uppercase tracking-[0.3em] text-[#00f0ff]">
                                // Últimos singles
                            </p>

                            <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                                Cartas individuales
                            </h2>
                        </div>

                        <Link to="/singles" className={allLinkDesktop}>
                            Ver todos
                            <ArrowRight size={15} />
                        </Link>
                    </div>

                    {/* Singles */}
                    {latestSingles.length > 0 ? (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                            {latestSingles.map((product) => {
                                const card = product.card;

                                const name = card?.name ?? "Carta TCG";

                                const image = card?.image_url;

                                const price = Number(product.price);

                                const isAvailable = product.stock > 0;

                                // ============================
                                // AGREGAR SINGLE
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
                                        className="er-gd-card"
                                    >
                                        <div className="er-gd-frame er-gd-cut">
                                            <div className="nr-inner er-gd-card-inner er-gd-cut">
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
                                                            className="nr-img h-full w-full object-contain"
                                                        />
                                                    ) : (
                                                        <span className="nr-mono text-xs text-gray-600">
                                                            Sin imagen
                                                        </span>
                                                    )}

                                                    {/* Agotado */}
                                                    {!isAvailable && (
                                                        <span className="nr-cut-sm nr-mono absolute right-2 top-2 bg-[#ff2a6d]/15 px-2 py-1 text-[10px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.6)]">
                                                            Agotado
                                                        </span>
                                                    )}
                                                </Link>

                                                {/* Información */}
                                                <div className="flex flex-1 flex-col border-t border-white/5 p-4">
                                                    {/* Nombre + número */}
                                                    <Link
                                                        to={`/singles/${product.id}`}
                                                        className="flex items-start justify-between gap-2"
                                                    >
                                                        <h3 className="text-lg font-semibold uppercase leading-5 tracking-wide text-gray-100 transition-colors hover:text-[#fcee0a]">
                                                            {name}
                                                        </h3>

                                                        {card?.number && (
                                                            <span className="nr-mono shrink-0 text-xs text-gray-500">
                                                                ({card.number})
                                                            </span>
                                                        )}
                                                    </Link>

                                                    {/* Expansión */}
                                                    {card?.set?.name && (
                                                        <p className="nr-mono mt-3 text-xs text-gray-400">
                                                            {card.set.name}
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
                                                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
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
                                                            className="nr-cart nr-cut-sm flex h-9 w-9 shrink-0 items-center justify-center"
                                                        >
                                                            <ShoppingCart size={17} />
                                                        </button>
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
                    ) : (
                        <div className="er-gd-frame is-cyan er-gd-cut">
                            <div className="nr-inner er-gd-cut px-6 py-14 text-center">
                                <p className="nr-mono text-sm text-gray-400">
                                    &gt; No hay singles disponibles de{" "}
                                    {game.name}
                                    <span className="nr-blink text-[#fcee0a]">
                                        _
                                    </span>
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Ver todos móvil */}
                    {latestSingles.length > 0 && (
                        <Link to="/singles" className={allLinkMobile}>
                            Ver todos los singles
                            <ArrowRight size={15} />
                        </Link>
                    )}
                </section>
            </div>
        </section>
    );
};
