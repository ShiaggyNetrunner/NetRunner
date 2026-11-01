import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import {
    ArrowLeft,
    Minus,
    Plus,
    ShoppingCart,
    ShieldCheck,
    PackageCheck,
} from "lucide-react";

import { useProduct } from "../hooks/products/useProduct";
import { useJsonLd, useSeo } from "../hooks/useSeo";
import { useCartStore } from "../store/cart.store";
import { formatSealedType } from "../utils/sealedType";
import { buildProductJsonLd } from "../utils/seo";
import { formatClp } from "../utils/format";

import { FavoriteButton } from "../components/products/FavoriteButton";
import { NotFoundPage } from "./NotFoundPage";

export const ProductDetailPage = () => {
    const { productId } = useParams<{
        productId: string;
    }>();

    const { product, isLoading, error, isNotFound } = useProduct(productId);

    // =====================================================
    // CARRITO
    // =====================================================

    const addItem = useCartStore((state) => state.addItem);

    // =====================================================
    // ESTADOS
    // =====================================================

    const [quantity, setQuantity] = useState(1);

    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    useEffect(() => {
        setSelectedImage(null);
        setQuantity(1);
    }, [productId]);

    const backLink =
        "nr-hit nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]";

    // =====================================================
    // SEO (antes de los returns: es un hook)
    // =====================================================

    const seoProduct = product?.sealed_product;

    const seoName = [seoProduct?.name, seoProduct?.set?.name]
        .filter(Boolean)
        .join(" ");

    useSeo(
        isLoading
            ? null
            : error || !product
              ? {
                    title: isNotFound
                        ? "Página no encontrada"
                        : "Producto no encontrado",
                    noindex: true,
                }
              : {
                    title: `${seoName || "Producto TCG"} – ${seoProduct?.set?.game?.name ?? "Sellado TCG"}`,
                    description: `Compra ${seoName || "este producto sellado"}${seoProduct?.set?.game?.name ? ` de ${seoProduct.set.game.name}` : ""} a ${formatClp(product.price)} en NetRunner. ${product.stock > 0 ? "Disponible" : "Sin stock por ahora"}, con envío a todo Chile y pago seguro.`,
                    image: seoProduct?.image_url,
                }
    );

    useJsonLd(
        product && seoProduct
            ? buildProductJsonLd({
                  name: seoName || "Producto TCG",
                  description: seoProduct.description,
                  images: [
                      seoProduct.image_url,
                      ...(seoProduct.images ?? []).map((image) => image.image_url),
                  ].filter((image): image is string => Boolean(image)),
                  sku: product.sku,
                  price: Number(product.price),
                  inStock: product.stock > 0,
                  brand: seoProduct.set?.game?.name,
                  condition: "new",
                  listing: { name: "Productos", path: "/productos" },
              })
            : null
    );

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando producto
                        <span className="nr-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // NO EXISTE: la misma 404 del sitio (noindex)
    // =====================================================

    if (isNotFound) {
        return <NotFoundPage />;
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (error || !product) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-pd-frame is-pink nr-cut max-w-xl">
                        <div className="nr-inner nr-cut p-6">
                            <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Error de sistema
                            </p>

                            <p className="mt-2 text-2xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                                No se pudo encontrar el producto.
                            </p>

                            <Link
                                to="/productos"
                                className="nr-mono mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#fcee0a] transition-colors hover:text-white"
                            >
                                <ArrowLeft size={17} />

                                Volver a productos
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // DATOS
    // =====================================================

    const sealedProduct = product.sealed_product;

    const set = sealedProduct?.set;

    const game = set?.game;

    const name = sealedProduct?.name ?? "Producto TCG";

    const mainImage = sealedProduct?.image_url;

    const productType = sealedProduct?.type;

    const description = sealedProduct?.description;

    const additionalImages = sealedProduct?.images ?? [];

    // =====================================================
    // GALERÍA
    // =====================================================

    const galleryImages = [
        ...new Set(
            [
                mainImage,

                ...additionalImages.map((image) => image.image_url),
            ].filter((image): image is string => Boolean(image))
        ),
    ];

    const currentImage = selectedImage ?? galleryImages[0];

    // =====================================================
    // PRECIO / STOCK
    // =====================================================

    const price = Number(product.price);

    const isAvailable = product.stock > 0;

    // =====================================================
    // CANTIDAD
    // =====================================================

    const increaseQuantity = () => {
        if (!isAvailable) {
            return;
        }

        setQuantity((current) => Math.min(current + 1, product.stock));
    };

    const decreaseQuantity = () => {
        setQuantity((current) => Math.max(1, current - 1));
    };

    // =====================================================
    // AGREGAR AL CARRITO
    // =====================================================

    const handleAddToCart = () => {
        if (!isAvailable) {
            return;
        }

        addItem(
            {
                id: product.id,
                name,
                image: mainImage ?? null,
                price,
                stock: product.stock,
                type: "sealed",
                language: product.language,
            },
            quantity
        );
    };

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-10 text-white sm:py-14">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link to="/productos" className={backLink}>
                    <ArrowLeft size={16} />

                    Volver a productos
                </Link>

                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* ================================= */}
                    {/* GALERÍA */}
                    {/* ================================= */}

                    <div>
                        {/* Imagen principal */}
                        <div className="er-pd-frame is-cyan nr-cut">
                            <div className="nr-inner nr-cut relative flex min-h-[420px] items-center justify-center overflow-hidden p-8 sm:min-h-[520px]">
                                {currentImage ? (
                                    <img
                                        src={currentImage}
                                        alt={name}
                                        className="relative max-h-[520px] w-full object-contain"
                                    />
                                ) : (
                                    <p className="nr-mono text-sm text-gray-600">
                                        Sin imagen
                                    </p>
                                )}

                                {/* Líneas de escaneo */}
                                <div
                                    aria-hidden="true"
                                    className="er-pd-scan pointer-events-none absolute inset-0"
                                />

                                {/* Corchete inferior derecho */}
                                <div
                                    aria-hidden="true"
                                    className="absolute bottom-6 right-6 h-5 w-5 border-b-2 border-r-2 border-[#fcee0a]"
                                />

                                {/* Tipo producto */}
                                {productType && (
                                    <span className="nr-cut-sm nr-mono absolute left-5 top-5 bg-[#07070d]/90 px-3 py-1.5 text-xs uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                                        {formatSealedType(productType)}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Miniaturas */}
                        {galleryImages.length > 1 && (
                            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5 lg:grid-cols-6">
                                {galleryImages.map((image, index) => {
                                    const active = currentImage === image;

                                    return (
                                        <button
                                            key={image}
                                            type="button"
                                            onClick={() =>
                                                setSelectedImage(image)
                                            }
                                            aria-label={`Ver imagen ${
                                                index + 1
                                            } de ${name}`}
                                            aria-pressed={active}
                                            className={`nr-thumb nr-cut-sm flex aspect-square items-center justify-center overflow-hidden bg-[#0d0d16] p-2 ${
                                                active ? "is-active" : ""
                                            }`}
                                        >
                                            <img
                                                src={image}
                                                alt={`${name} ${index + 1}`}
                                                className="h-full w-full object-contain"
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* ================================= */}
                    {/* INFORMACIÓN */}
                    {/* ================================= */}

                    <div className="flex flex-col">
                        {/* Juego */}
                        {game?.name && (
                            <div className="mb-3 flex items-center gap-3">
                                <div
                                    aria-hidden="true"
                                    className="nr-hazard h-3 w-12"
                                />

                                <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#00f0ff]">
                                    {game.name}
                                </p>
                            </div>
                        )}

                        {/* Nombre */}
                        <h1 className="text-4xl font-bold uppercase leading-[0.95] tracking-wider sm:text-5xl lg:text-6xl">
                            <span className="nr-glitch" data-text={name}>
                                {name}
                            </span>
                        </h1>

                        {/* Expansión */}
                        {set?.name && (
                            <p className="mt-4 text-xl font-medium uppercase tracking-wide text-gray-300">
                                {set.name}
                            </p>
                        )}

                        {/* SKU */}
                        <p className="nr-mono mt-3 text-xs uppercase tracking-widest text-gray-600">
                            SKU: {product.sku}
                        </p>

                        {/* Precio */}
                        <div className="er-pd-frame is-yellow nr-cut mt-8 w-fit">
                            <div className="nr-inner nr-cut px-6 py-4">
                                <p className="nr-mono text-[12px] uppercase tracking-[0.25em] text-gray-500">
                                    Precio
                                </p>

                                <p className="text-5xl font-bold leading-none text-[#fcee0a] sm:text-6xl">
                                    {formatClp(price)}
                                </p>
                            </div>
                        </div>

                        {/* ================================= */}
                        {/* DESCRIPCIÓN */}
                        {/* ================================= */}

                        {description && (
                            <div className="mt-8">
                                <h2 className="nr-mono mb-3 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Descripción
                                </h2>

                                <p className="max-w-2xl whitespace-pre-line border-l-2 border-[#00f0ff]/60 pl-4 text-lg leading-7 text-gray-300">
                                    {description}
                                </p>
                            </div>
                        )}

                        {/* ================================= */}
                        {/* IDIOMA */}
                        {/* ================================= */}

                        {product.language && (
                            <div className="mt-8">
                                <p className="nr-mono mb-2 text-[12px] uppercase tracking-[0.25em] text-gray-500">
                                    Idioma
                                </p>

                                <span className="nr-cut-sm nr-mono inline-flex bg-[#00f0ff]/10 px-3 py-2 text-xs uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.45)]">
                                    {product.language}
                                </span>
                            </div>
                        )}

                        {/* ================================= */}
                        {/* DISPONIBILIDAD */}
                        {/* ================================= */}

                        <div className="mt-8">
                            <p className="nr-mono mb-2 text-[12px] uppercase tracking-[0.25em] text-gray-500">
                                Disponibilidad
                            </p>

                            <div className="flex items-center gap-2">
                                <span
                                    className={`h-2.5 w-2.5 ${
                                        isAvailable
                                            ? "bg-[#39ff88] shadow-[0_0_8px_#39ff88]"
                                            : "bg-[#ff2a6d] shadow-[0_0_8px_#ff2a6d]"
                                    }`}
                                />

                                <p
                                    className={`nr-mono text-sm uppercase tracking-widest ${
                                        isAvailable
                                            ? "text-[#39ff88]"
                                            : "text-[#ff2a6d]"
                                    }`}
                                >
                                    {isAvailable ? "Disponible" : "Sin stock"}
                                </p>
                            </div>
                        </div>

                        {/* ================================= */}
                        {/* CANTIDAD */}
                        {/* ================================= */}

                        {isAvailable && (
                            <div className="mt-8">
                                <p className="nr-mono mb-3 text-[12px] uppercase tracking-[0.25em] text-gray-500">
                                    Cantidad
                                </p>

                                <div className="nr-qty nr-cut-sm flex w-fit items-center bg-[#07070d]">
                                    {/* Restar */}
                                    <button
                                        type="button"
                                        onClick={decreaseQuantity}
                                        disabled={quantity === 1}
                                        aria-label="Disminuir cantidad"
                                        className="flex h-11 w-11 items-center justify-center text-gray-300 transition-colors hover:text-[#fcee0a] disabled:cursor-not-allowed disabled:opacity-30"
                                    >
                                        <Minus size={17} />
                                    </button>

                                    {/* Cantidad */}
                                    <span className="nr-mono flex h-11 min-w-12 items-center justify-center border-x border-white/10 text-base">
                                        {quantity}
                                    </span>

                                    {/* Sumar */}
                                    <button
                                        type="button"
                                        onClick={increaseQuantity}
                                        disabled={quantity >= product.stock}
                                        aria-label="Aumentar cantidad"
                                        className="flex h-11 w-11 items-center justify-center text-gray-300 transition-colors hover:text-[#fcee0a] disabled:cursor-not-allowed disabled:opacity-30"
                                    >
                                        <Plus size={17} />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ================================= */}
                        {/* AGREGAR AL CARRITO Y FAVORITOS */}
                        {/* ================================= */}

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                disabled={!isAvailable}
                                className="nr-btn nr-cut flex w-full items-center justify-center gap-3 px-7 py-4 text-xl font-bold uppercase tracking-widest sm:w-fit"
                            >
                                <ShoppingCart size={20} />

                                {isAvailable
                                    ? "Agregar al carrito"
                                    : "Producto sin stock"}
                            </button>

                            <FavoriteButton
                                productId={product.id}
                                name={name}
                                variant="full"
                            />
                        </div>

                        {/* ================================= */}
                        {/* BENEFICIOS */}
                        {/* ================================= */}

                        <div className="mt-10 grid gap-4 border-t border-dashed border-[#00f0ff]/25 pt-6 sm:grid-cols-2">
                            {/* Compra segura */}
                            <div className="flex items-start gap-3">
                                <ShieldCheck
                                    size={21}
                                    className="mt-0.5 shrink-0 text-[#fcee0a]"
                                />

                                <div>
                                    <p className="text-lg font-semibold uppercase tracking-wide text-gray-200">
                                        Compra segura
                                    </p>

                                    <p className="nr-mono mt-1 text-xs leading-5 text-gray-500">
                                        Información clara sobre cada producto.
                                    </p>
                                </div>
                            </div>

                            {/* Envío protegido */}
                            <div className="flex items-start gap-3">
                                <PackageCheck
                                    size={21}
                                    className="mt-0.5 shrink-0 text-[#fcee0a]"
                                />

                                <div>
                                    <p className="text-lg font-semibold uppercase tracking-wide text-gray-200">
                                        Envío protegido
                                    </p>

                                    <p className="nr-mono mt-1 text-xs leading-5 text-gray-500">
                                        Preparado para proteger tus productos
                                        TCG.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
