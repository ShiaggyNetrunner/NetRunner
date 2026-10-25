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

import { useSingle } from "../hooks/products/useSingle";
import { useCartStore } from "../store/cart.store";

// ==========================================
// ESTILOS CYBERPUNK: DETALLE DE SINGLE
// Autocontenido (clases er-sd-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const detailStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-sd {
    font-family: 'Rajdhani', sans-serif;
}

.er-sd-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-sd-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 18px) 0,
        100% 18px,
        100% 100%,
        18px 100%,
        0 calc(100% - 18px)
    );
}

.er-sd-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-sd-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Marcos de neón: el borde es un degradado con 1px de padding */
.er-sd-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--accent) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--accent) 100%
    );
}

.er-sd-frame.is-yellow { --accent: #fcee0a; }
.er-sd-frame.is-cyan   { --accent: #00f0ff; }
.er-sd-frame.is-pink   { --accent: #ff2a6d; }

.er-sd-inner {
    background:
        repeating-linear-gradient(
            0deg,
            rgba(255, 255, 255, 0.015) 0px,
            rgba(255, 255, 255, 0.015) 1px,
            transparent 1px,
            transparent 3px
        ),
        #0d0d16;
}

/* Título con glitch */
.er-sd-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-sd-skew 4s infinite steps(1);
}

.er-sd-glitch::before,
.er-sd-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-sd-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-sd-a 3s infinite steps(1);
}

.er-sd-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-sd-b 3.4s infinite steps(1);
}

@keyframes er-sd-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-sd-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-sd-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-sd-blink {
    animation: er-sd-blink 1s infinite steps(1);
}

@keyframes er-sd-blink {
    50% { opacity: 0; }
}

/* Líneas de escaneo sobre la imagen principal */
.er-sd-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.18) 0px,
        rgba(0, 0, 0, 0.18) 1px,
        transparent 1px,
        transparent 3px
    );
}

/* Miniaturas */
.er-sd-thumb {
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.15);
    transition: box-shadow 0.15s;
}

.er-sd-thumb:hover {
    box-shadow: inset 0 0 0 1px rgba(252, 238, 10, 0.6);
}

.er-sd-thumb.is-active {
    box-shadow: inset 0 0 0 2px #fcee0a, 0 0 14px rgba(252, 238, 10, 0.35);
}

/* Botones de cantidad */
.er-sd-qty {
    box-shadow: inset 0 0 0 1px rgba(0, 240, 255, 0.4);
}

/* Botón principal */
.er-sd-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-sd-btn:hover:not(:disabled) {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

.er-sd-btn:disabled {
    background: #2a2a35;
    color: #6b7280;
    cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
    .er-sd-glitch,
    .er-sd-glitch::before,
    .er-sd-glitch::after,
    .er-sd-blink {
        animation: none;
    }
}
`;

export const SingleDetailPage = () => {
    const { singleId } = useParams<{
        singleId: string;
    }>();

    const { single, isLoading, error } = useSingle(singleId);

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
    }, [singleId]);

    const backLink =
        "er-sd-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]";

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="er-sd min-h-screen bg-[#07070d] py-16 text-white">
                <style>{detailStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="er-sd-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando carta
                        <span className="er-sd-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (error || !single) {
        return (
            <section className="er-sd min-h-screen bg-[#07070d] py-16 text-white">
                <style>{detailStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-sd-frame is-pink er-sd-cut max-w-xl">
                        <div className="er-sd-inner er-sd-cut p-6">
                            <p className="er-sd-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Error de sistema
                            </p>

                            <p className="mt-2 text-2xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                                No se pudo encontrar la carta.
                            </p>

                            <Link
                                to="/singles"
                                className="er-sd-mono mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#fcee0a] transition-colors hover:text-white"
                            >
                                <ArrowLeft size={17} />

                                Volver a singles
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

    const card = single.card;
    const set = card?.set;
    const game = set?.game;

    const name = card?.name ?? "Carta TCG";

    const mainImage = card?.image_url;

    const description = card?.description;

    const additionalImages = card?.images ?? [];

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

    const price = Number(single.price);

    const isAvailable = single.stock > 0;

    // =====================================================
    // CANTIDAD
    // =====================================================

    const increaseQuantity = () => {
        if (!isAvailable) {
            return;
        }

        setQuantity((current) => Math.min(current + 1, single.stock));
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
                id: single.id,
                name,
                image: mainImage ?? null,
                price,
                stock: single.stock,
                type: "single",
                language: single.language,
            },
            quantity
        );
    };

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="er-sd min-h-screen bg-[#07070d] py-10 text-white sm:py-14">
            <style>{detailStyles}</style>

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link to="/singles" className={backLink}>
                    <ArrowLeft size={16} />

                    Volver a singles
                </Link>

                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* ================================= */}
                    {/* GALERÍA */}
                    {/* ================================= */}

                    <div>
                        {/* Imagen principal */}
                        <div className="er-sd-frame is-cyan er-sd-cut">
                            <div className="er-sd-inner er-sd-cut relative flex min-h-[520px] items-center justify-center overflow-hidden p-6 sm:min-h-[620px] sm:p-10">
                                {currentImage ? (
                                    <img
                                        src={currentImage}
                                        alt={name}
                                        className="relative max-h-[600px] w-full object-contain"
                                    />
                                ) : (
                                    <p className="er-sd-mono text-sm text-gray-600">
                                        Sin imagen
                                    </p>
                                )}

                                {/* Líneas de escaneo */}
                                <div
                                    aria-hidden="true"
                                    className="er-sd-scan pointer-events-none absolute inset-0"
                                />

                                {/* Corchetes de esquina */}
                                <div
                                    aria-hidden="true"
                                    className="absolute left-6 top-6 h-5 w-5 border-l-2 border-t-2 border-[#fcee0a]"
                                />

                                <div
                                    aria-hidden="true"
                                    className="absolute bottom-6 right-6 h-5 w-5 border-b-2 border-r-2 border-[#fcee0a]"
                                />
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
                                            className={`er-sd-thumb er-sd-cut-sm flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#0d0d16] p-2 ${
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
                                    className="er-sd-hazard h-3 w-12"
                                />

                                <p className="er-sd-mono text-[11px] uppercase tracking-[0.35em] text-[#00f0ff]">
                                    {game.name}
                                </p>
                            </div>
                        )}

                        {/* Nombre + número */}
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <h1 className="text-4xl font-bold uppercase leading-[0.95] tracking-wider sm:text-5xl lg:text-6xl">
                                <span
                                    className="er-sd-glitch"
                                    data-text={name}
                                >
                                    {name}
                                </span>
                            </h1>

                            {card?.number && (
                                <span className="er-sd-mono mt-2 shrink-0 text-sm text-gray-500">
                                    ({card.number})
                                </span>
                            )}
                        </div>

                        {/* Expansión */}
                        {set?.name && (
                            <p className="mt-4 text-xl font-medium uppercase tracking-wide text-gray-300">
                                {set.name}
                            </p>
                        )}

                        {/* SKU */}
                        <p className="er-sd-mono mt-3 text-xs uppercase tracking-widest text-gray-600">
                            SKU: {single.sku}
                        </p>

                        {/* Precio */}
                        <div className="er-sd-frame is-yellow er-sd-cut mt-8 w-fit">
                            <div className="er-sd-inner er-sd-cut px-6 py-4">
                                <p className="er-sd-mono text-[10px] uppercase tracking-[0.25em] text-gray-500">
                                    Precio
                                </p>

                                <p className="text-5xl font-bold leading-none text-[#fcee0a] sm:text-6xl">
                                    {price.toLocaleString("es-CL", {
                                        style: "currency",
                                        currency: "CLP",
                                        maximumFractionDigits: 0,
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* ================================= */}
                        {/* DESCRIPCIÓN */}
                        {/* ================================= */}

                        {description && (
                            <div className="mt-8">
                                <h2 className="er-sd-mono mb-3 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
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

                        {single.language && (
                            <div className="mt-8">
                                <p className="er-sd-mono mb-2 text-[10px] uppercase tracking-[0.25em] text-gray-500">
                                    Idioma
                                </p>

                                <span className="er-sd-cut-sm er-sd-mono inline-flex bg-[#00f0ff]/10 px-3 py-2 text-xs uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.45)]">
                                    {single.language}
                                </span>
                            </div>
                        )}

                        {/* ================================= */}
                        {/* DISPONIBILIDAD */}
                        {/* ================================= */}

                        <div className="mt-8">
                            <p className="er-sd-mono mb-2 text-[10px] uppercase tracking-[0.25em] text-gray-500">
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
                                    className={`er-sd-mono text-sm uppercase tracking-widest ${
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
                                <p className="er-sd-mono mb-3 text-[10px] uppercase tracking-[0.25em] text-gray-500">
                                    Cantidad
                                </p>

                                <div className="er-sd-qty er-sd-cut-sm flex w-fit items-center bg-[#07070d]">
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
                                    <span className="er-sd-mono flex h-11 min-w-12 items-center justify-center border-x border-white/10 text-base">
                                        {quantity}
                                    </span>

                                    {/* Sumar */}
                                    <button
                                        type="button"
                                        onClick={increaseQuantity}
                                        disabled={quantity >= single.stock}
                                        aria-label="Aumentar cantidad"
                                        className="flex h-11 w-11 items-center justify-center text-gray-300 transition-colors hover:text-[#fcee0a] disabled:cursor-not-allowed disabled:opacity-30"
                                    >
                                        <Plus size={17} />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ================================= */}
                        {/* AGREGAR AL CARRITO */}
                        {/* ================================= */}

                        <button
                            type="button"
                            onClick={handleAddToCart}
                            disabled={!isAvailable}
                            className="er-sd-btn er-sd-cut mt-8 flex w-full items-center justify-center gap-3 px-7 py-4 text-xl font-bold uppercase tracking-widest sm:w-fit"
                        >
                            <ShoppingCart size={20} />

                            {isAvailable
                                ? "Agregar al carrito"
                                : "Carta sin stock"}
                        </button>

                        {/* ================================= */}
                        {/* INFORMACIÓN ADICIONAL */}
                        {/* ================================= */}

                        <div className="mt-10 grid gap-4 border-t border-dashed border-[#00f0ff]/25 pt-6 sm:grid-cols-2">
                            <div className="flex items-start gap-3">
                                <ShieldCheck
                                    size={21}
                                    className="mt-0.5 shrink-0 text-[#fcee0a]"
                                />

                                <div>
                                    <p className="text-lg font-semibold uppercase tracking-wide text-gray-200">
                                        Producto verificado
                                    </p>

                                    <p className="er-sd-mono mt-1 text-xs leading-5 text-gray-500">
                                        Información detallada de la carta.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <PackageCheck
                                    size={21}
                                    className="mt-0.5 shrink-0 text-[#fcee0a]"
                                />

                                <div>
                                    <p className="text-lg font-semibold uppercase tracking-wide text-gray-200">
                                        Envío protegido
                                    </p>

                                    <p className="er-sd-mono mt-1 text-xs leading-5 text-gray-500">
                                        Empaque pensado para proteger tus
                                        cartas TCG.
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
