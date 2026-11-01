import { ArrowLeft, Heart } from "lucide-react";

import { Link } from "react-router-dom";

import { useFavorites } from "../hooks/favorites/useFavorites";

import type { SearchResult } from "../hooks/products/useCatalogSearch";

import { ProductResultCard } from "../components/products/ProductResultCard";

export const FavoritesPage = () => {
    const { favorites, isLoading, isError } = useFavorites();

    // =====================================================
    // FAVORITOS → TARJETAS
    // Un producto inactivo se muestra como agotado
    // =====================================================

    const results: SearchResult[] = favorites.flatMap((favorite) => {
        const product = favorite.product;

        if (!product) {
            return [];
        }

        const isSingle = product.type === "single";

        const set = isSingle
            ? product.card?.set
            : product.sealed_product?.set;

        return [
            {
                id: product.id,
                kind: isSingle ? "single" : "sealed",
                href: isSingle
                    ? `/singles/${product.id}`
                    : `/productos/${product.id}`,
                name:
                    (isSingle
                        ? product.card?.name
                        : product.sealed_product?.name) ?? "Producto TCG",
                detail:
                    isSingle && product.card?.number
                        ? `(${product.card.number})`
                        : null,
                game: set?.game?.name ?? null,
                set: set?.name ?? null,
                image:
                    (isSingle
                        ? product.card?.image_url
                        : product.sealed_product?.image_url) ?? null,
                price: Number(product.price),
                stock: product.active ? product.stock : 0,
                language: product.language,
                condition: product.condition,
            },
        ];
    });

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando favoritos
                        <span className="nr-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/mi-cuenta"
                    className="nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                >
                    <ArrowLeft size={16} />

                    Volver a mi cuenta
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-dashed border-[#00f0ff]/25 pb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Mi cuenta
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Mis{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="favoritos"
                        >
                            favoritos
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Las cartas y productos que guardaste. Toca el
                        corazón para quitarlos de la lista
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                {/* ================================= */}
                {/* CONTENIDO */}
                {/* ================================= */}

                {isError ? (
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#ff2a6d]">
                        // Error: no pudimos cargar tus favoritos. Intenta de
                        nuevo en unos minutos.
                    </p>
                ) : results.length === 0 ? (
                    <div className="er-search-frame is-pink nr-cut h-auto max-w-2xl">
                        <div className="nr-inner nr-cut p-6 sm:p-8">
                            <Heart
                                size={30}
                                className="text-[#ff2a6d]"
                            />

                            <p className="mt-4 text-3xl font-bold uppercase tracking-wider">
                                Aún no tienes favoritos
                            </p>

                            <p className="nr-mono mt-2 text-sm leading-6 text-gray-400">
                                &gt; Toca el corazón en cualquier carta o
                                producto para guardarlo aquí.
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link
                                    to="/singles"
                                    className="nr-btn nr-cut-sm px-5 py-3 text-lg font-bold uppercase tracking-widest"
                                >
                                    Ver singles
                                </Link>

                                <Link
                                    to="/productos"
                                    className="nr-tab nr-cut-sm px-5 py-3 text-lg font-bold uppercase tracking-widest"
                                >
                                    Ver sellados
                                </Link>
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        <p className="nr-mono mb-5 text-xs uppercase tracking-[0.25em] text-gray-500">
                            {results.length}{" "}
                            {results.length === 1
                                ? "producto guardado"
                                : "productos guardados"}
                        </p>

                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                            {results.map((result) => (
                                <ProductResultCard
                                    key={result.id}
                                    result={result}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};
