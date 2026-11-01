import { ShoppingCart } from "lucide-react";

import { Link } from "react-router-dom";

import { useCartStore } from "../../store/cart.store";

import type { SearchResult } from "../../hooks/products/useCatalogSearch";

import { FavoriteButton } from "./FavoriteButton";
import { formatClp } from "../../utils/format";


// ==========================================
// TARJETA DE PRODUCTO (búsqueda y favoritos)
// Single o sellado, con favorito y carrito
// ==========================================

export const ProductResultCard = ({ result }: { result: SearchResult }) => {
    const addItem = useCartStore((state) => state.addItem);

    const isAvailable = result.stock > 0;

    const isSingle = result.kind === "single";

    const handleAddToCart = () => {
        if (!isAvailable) {
            return;
        }

        addItem(
            {
                id: result.id,
                name: result.name,
                image: result.image,
                price: result.price,
                stock: result.stock,
                type: result.kind,
                language: result.language,
                condition: result.condition ?? null,
            },
            1
        );
    };

    return (
        <article className="nr-card">
            <div
                className={`er-search-frame nr-cut ${
                    isSingle ? "is-cyan" : "is-yellow"
                }`}
            >
                <div className="nr-inner nr-cut flex h-full flex-col">
                    {/* Imagen */}
                    <div className="relative">
                        <Link
                            to={result.href}
                            className={`relative flex items-center justify-center overflow-hidden bg-[#07070d] p-3 sm:p-4 ${
                                isSingle ? "aspect-[3/4]" : "aspect-square"
                            }`}
                        >
                            {result.image ? (
                                <img
                                    src={result.image}
                                    alt={result.name}
                                    loading="lazy"
                                    className="nr-img h-full w-full object-contain"
                                />
                            ) : (
                                <span className="nr-mono text-xs text-gray-600">
                                    Sin imagen
                                </span>
                            )}

                            {/* Tipo */}
                            <span
                                className={`nr-cut-sm nr-mono absolute left-2 top-2 z-10 px-2 py-1 text-[12px] uppercase tracking-widest ${
                                    isSingle
                                        ? "bg-[#07070d]/90 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.6)]"
                                        : "bg-[#07070d]/90 text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.6)]"
                                }`}
                            >
                                {isSingle ? "Single" : "Sellado"}
                            </span>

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
                            productId={result.id}
                            name={result.name}
                            className="absolute right-3 top-3 z-20"
                        />
                    </div>

                    {/* Información */}
                    <div className="flex flex-1 flex-col border-t border-white/5 p-4">
                        {result.game && (
                            <p className="nr-mono mb-2 text-[12px] uppercase tracking-[0.25em] text-[#00f0ff]">
                                {result.game}
                            </p>
                        )}

                        <Link
                            to={result.href}
                            className="flex items-start justify-between gap-2"
                        >
                            <h3 className="text-lg font-semibold uppercase leading-5 tracking-wide text-gray-100 transition-colors hover:text-[#fcee0a]">
                                {result.name}
                            </h3>

                            {result.detail && (
                                <span className="nr-mono shrink-0 text-xs text-gray-500">
                                    {result.detail}
                                </span>
                            )}
                        </Link>

                        {result.set && (
                            <p className="nr-mono mt-3 text-xs text-gray-400">
                                {result.set}
                            </p>
                        )}

                        {(result.language || result.condition) && (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {result.language && (
                                    <span className="nr-cut-sm nr-mono inline-flex bg-[#00f0ff]/10 px-2 py-1 text-[12px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
                                        {result.language}
                                    </span>
                                )}

                                {result.condition && (
                                    <span className="nr-cut-sm nr-mono inline-flex bg-[#fcee0a]/10 px-2 py-1 text-[12px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.4)]">
                                        {result.condition}
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Precio + carrito */}
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                            <p className="text-2xl font-bold leading-none text-[#fcee0a]">
                                {formatClp(result.price)}
                            </p>

                            <div className="flex shrink-0 gap-2">
                                <button
                                    type="button"
                                    onClick={handleAddToCart}
                                    aria-label={`Agregar ${result.name} al carrito`}
                                    disabled={!isAvailable}
                                    className="nr-cart nr-cut-sm flex h-9 w-9 shrink-0 items-center justify-center"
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
};
