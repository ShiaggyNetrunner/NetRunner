import { Link } from "react-router-dom";

import {
    ArrowRight,
    ShoppingCart,
} from "lucide-react";

import { useProducts } from "../../hooks/products/useProducts";
import { useCartStore } from "../../store/cart.store";

interface Props {
    title: string;
}

export const ProductGrid = ({
    title,
}: Props) => {
    const {
        products,
        isLoading,
        error,
    } = useProducts();

    const addItem = useCartStore(
        (state) => state.addItem
    );

    // Como getProducts ya viene ordenado por created_at DESC,
    // tomamos solamente los primeros 8.
    const latestProducts =
        products.slice(0, 8);

    if (isLoading) {
        return (
            <section className="bg-[#080B0D] py-10 text-white sm:py-14">
                <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                    <p className="text-center text-sm text-gray-400">
                        Cargando productos...
                    </p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="bg-[#080B0D] py-10 text-white sm:py-14">
                <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                    <p className="text-center text-sm text-red-400">
                        No se pudieron cargar los productos.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-[#080B0D] py-10 text-white sm:py-14">
            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">

                {/* Encabezado */}
                <div className="mb-10 text-center">

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        Descubre tu próxima adquisición
                    </p>

                    <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl lg:text-4xl">
                        {title}
                    </h2>

                    <div className="mx-auto mt-4 h-1 w-16 bg-yellow-400" />
                </div>

                {/* Productos */}
                {latestProducts.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                            {latestProducts.map(
                                (product) => {
                                    const sealedProduct =
                                        product.sealed_product;

                                    const set =
                                        sealedProduct?.set;

                                    const game =
                                        set?.game;

                                    const name =
                                        sealedProduct?.name ??
                                        "Producto TCG";

                                    const image =
                                        sealedProduct?.image_url;

                                    const productType =
                                        sealedProduct?.type;

                                    const price =
                                        Number(
                                            product.price
                                        );

                                    const isAvailable =
                                        product.stock > 0;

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
                                                        Sin imagen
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
                                                    <h3 className="text-base font-bold leading-6 text-gray-100 transition-colors hover:text-yellow-400">
                                                        {
                                                            name
                                                        }
                                                    </h3>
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
                                }
                            )}
                        </div>

                        {/* Ver todos */}
                        <div className="mt-10 flex justify-center">

                            <Link
                                to="/productos"
                                className="group inline-flex items-center gap-2 border border-yellow-400/40 px-6 py-3 text-xs font-bold uppercase tracking-wider text-yellow-400 transition-colors hover:bg-yellow-400 hover:text-black"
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
                    <p className="py-12 text-center text-sm text-gray-400">
                        Próximamente encontrarás nuevos productos en NetRunner.
                    </p>
                )}
            </div>
        </section>
    );
};