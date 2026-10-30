import { Link } from "react-router-dom";

import { ArrowRight, ShoppingCart } from "lucide-react";

import { useProducts } from "../../hooks/products/useProducts";
import { useCartStore } from "../../store/cart.store";
import { formatSealedType } from "../../utils/sealedType";
import { FavoriteButton } from "../products/FavoriteButton";

interface Props {
    title: string;
}

export const ProductGrid = ({ title }: Props) => {
    const { products, isLoading, error } = useProducts();

    const addItem = useCartStore((state) => state.addItem);

    // Como getProducts ya viene ordenado por created_at DESC,
    // tomamos solamente los primeros 8.
    const latestProducts = products.slice(0, 8);

    if (isLoading) {
        return (
            <section className="nr-root bg-[#07070d] py-10 text-white sm:py-14">
                <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-center text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando productos
                        <span className="nr-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="nr-root bg-[#07070d] py-10 text-white sm:py-14">
                <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-center text-sm uppercase tracking-widest text-[#ff2a6d]">
                        // Error: no se pudieron cargar los productos
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="nr-root bg-[#07070d] py-10 text-white sm:py-14">
            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                {/* Encabezado */}
                <div className="mb-10 text-center">
                    <div className="mb-3 flex items-center justify-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-12"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Descubre tu próxima adquisición
                        </p>

                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-12"
                        />
                    </div>

                    <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl lg:text-6xl">
                        {title}
                    </h2>

                    <div
                        aria-hidden="true"
                        className="nr-hazard mx-auto mt-5 h-1.5 w-24"
                    />
                </div>

                {/* Productos */}
                {latestProducts.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {latestProducts.map((product) => {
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
                                        className="nr-card"
                                    >
                                        <div className="er-pg-frame er-pg-cut">
                                            <div className="er-pg-inner er-pg-cut">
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
                                                        <h3 className="text-xl font-semibold uppercase leading-6 tracking-wide text-gray-100 transition-colors hover:text-[#fcee0a]">
                                                            {name}
                                                        </h3>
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

                        {/* Ver todos */}
                        <div className="mt-10 flex justify-center">
                            <Link
                                to="/productos"
                                className="er-pg-all nr-cut-sm nr-mono group inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest"
                            >
                                Ver todos los productos
                                <ArrowRight
                                    size={16}
                                    className="transition-transform duration-200 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </>
                ) : (
                    <p className="nr-mono py-12 text-center text-sm text-gray-400">
                        &gt; Próximamente encontrarás nuevos productos en
                        NetRunner
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                )}
            </div>
        </section>
    );
};
