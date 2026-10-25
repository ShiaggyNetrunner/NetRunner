import { Link } from "react-router-dom";

import { ArrowRight, ShoppingCart } from "lucide-react";

import { useProducts } from "../../hooks/products/useProducts";
import { useCartStore } from "../../store/cart.store";

// ==========================================
// ESTILOS CYBERPUNK: PRODUCT GRID
// Autocontenido (clases er-pg-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const productGridStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-pg {
    font-family: 'Rajdhani', sans-serif;
}

.er-pg-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-pg-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 16px) 0,
        100% 16px,
        100% 100%,
        16px 100%,
        0 calc(100% - 16px)
    );
}

.er-pg-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-pg-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Tarjeta de producto */
.er-pg-card {
    display: flex;
    flex-direction: column;
    transition: transform 0.25s;
}

.er-pg-card:hover {
    transform: translateY(-4px);
}

/* Marco de neón: el borde es un degradado con 1px de padding */
.er-pg-frame {
    flex: 1;
    padding: 1px;
    background: linear-gradient(
        135deg,
        #fcee0a 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        #00f0ff 100%
    );
    transition: background 0.2s;
}

.er-pg-card:hover .er-pg-frame {
    background: #fcee0a;
}

.er-pg-inner {
    position: relative;
    display: flex;
    height: 100%;
    flex-direction: column;
    overflow: hidden;
    background:
        repeating-linear-gradient(
            0deg,
            rgba(255, 255, 255, 0.015) 0px,
            rgba(255, 255, 255, 0.015) 1px,
            transparent 1px,
            transparent 3px
        ),
        #0d0d16;
    transition: box-shadow 0.2s;
}

.er-pg-card:hover .er-pg-inner {
    box-shadow: inset 0 0 60px rgba(252, 238, 10, 0.1);
}

.er-pg-img {
    transition: transform 0.5s;
}

.er-pg-card:hover .er-pg-img {
    transform: scale(1.05);
}

/* Barra inferior que crece al pasar el mouse */
.er-pg-bar {
    height: 2px;
    width: 0;
    background: #fcee0a;
    box-shadow: 0 0 10px #fcee0a;
    transition: width 0.3s;
}

.er-pg-card:hover .er-pg-bar {
    width: 100%;
}

/* Botón de carrito */
.er-pg-cart {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-pg-cart:hover:not(:disabled) {
    background: #00f0ff;
    box-shadow: 0 0 20px rgba(0, 240, 255, 0.5);
}

.er-pg-cart:disabled {
    background: #2a2a35;
    color: #6b7280;
    cursor: not-allowed;
}

/* Botón "ver todos" */
.er-pg-all {
    color: #fcee0a;
    box-shadow: inset 0 0 0 1px rgba(252, 238, 10, 0.5);
    transition: background 0.15s, color 0.15s, box-shadow 0.15s;
}

.er-pg-all:hover {
    background: #fcee0a;
    color: #000;
    box-shadow: 0 0 22px rgba(252, 238, 10, 0.35);
}

.er-pg-blink {
    animation: er-pg-blink 1s infinite steps(1);
}

@keyframes er-pg-blink {
    50% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
    .er-pg-card,
    .er-pg-frame,
    .er-pg-inner,
    .er-pg-img,
    .er-pg-bar {
        transition: none;
    }

    .er-pg-card:hover,
    .er-pg-card:hover .er-pg-img {
        transform: none;
    }

    .er-pg-blink {
        animation: none;
    }
}
`;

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
            <section className="er-pg bg-[#07070d] py-10 text-white sm:py-14">
                <style>{productGridStyles}</style>

                <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                    <p className="er-pg-mono text-center text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando productos
                        <span className="er-pg-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="er-pg bg-[#07070d] py-10 text-white sm:py-14">
                <style>{productGridStyles}</style>

                <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                    <p className="er-pg-mono text-center text-sm uppercase tracking-widest text-[#ff2a6d]">
                        // Error: no se pudieron cargar los productos
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="er-pg bg-[#07070d] py-10 text-white sm:py-14">
            <style>{productGridStyles}</style>

            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                {/* Encabezado */}
                <div className="mb-10 text-center">
                    <div className="mb-3 flex items-center justify-center gap-3">
                        <div
                            aria-hidden="true"
                            className="er-pg-hazard h-3 w-12"
                        />

                        <p className="er-pg-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Descubre tu próxima adquisición
                        </p>

                        <div
                            aria-hidden="true"
                            className="er-pg-hazard h-3 w-12"
                        />
                    </div>

                    <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl lg:text-6xl">
                        {title}
                    </h2>

                    <div
                        aria-hidden="true"
                        className="er-pg-hazard mx-auto mt-5 h-1.5 w-24"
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
                                        className="er-pg-card"
                                    >
                                        <div className="er-pg-frame er-pg-cut">
                                            <div className="er-pg-inner er-pg-cut">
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
                                                            className="er-pg-img h-full w-full object-contain"
                                                        />
                                                    ) : (
                                                        <span className="er-pg-mono text-sm text-gray-600">
                                                            Sin imagen
                                                        </span>
                                                    )}

                                                    {/* Tipo */}
                                                    {productType && (
                                                        <span className="er-pg-cut-sm er-pg-mono absolute left-3 top-3 bg-[#07070d]/90 px-2 py-1 text-[10px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                                                            {productType.replaceAll(
                                                                "_",
                                                                " "
                                                            )}
                                                        </span>
                                                    )}

                                                    {/* Agotado */}
                                                    {!isAvailable && (
                                                        <span className="er-pg-cut-sm er-pg-mono absolute right-3 top-3 bg-[#ff2a6d]/15 px-2 py-1 text-[10px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.6)]">
                                                            Agotado
                                                        </span>
                                                    )}
                                                </Link>

                                                {/* Información */}
                                                <div className="flex flex-1 flex-col border-t border-white/5 p-5">
                                                    {/* Juego */}
                                                    {game?.name && (
                                                        <p className="er-pg-mono mb-2 text-[10px] uppercase tracking-[0.25em] text-[#00f0ff]">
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
                                                        <p className="er-pg-mono mt-2 text-xs text-gray-500">
                                                            {set.name}
                                                        </p>
                                                    )}

                                                    {/* Idioma */}
                                                    {product.language && (
                                                        <div className="mt-4">
                                                            <span className="er-pg-cut-sm er-pg-mono inline-flex bg-[#00f0ff]/10 px-2 py-1 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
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
                                                            className="er-pg-cart er-pg-cut-sm flex h-11 w-11 shrink-0 items-center justify-center"
                                                        >
                                                            <ShoppingCart size={19} />
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Línea hover */}
                                                <div className="er-pg-bar" />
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
                                className="er-pg-all er-pg-cut-sm er-pg-mono group inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest"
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
                    <p className="er-pg-mono py-12 text-center text-sm text-gray-400">
                        &gt; Próximamente encontrarás nuevos productos en
                        NetRunner
                        <span className="er-pg-blink text-[#fcee0a]">_</span>
                    </p>
                )}
            </div>
        </section>
    );
};
