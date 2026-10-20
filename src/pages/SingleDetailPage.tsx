import {
    useEffect,
    useState,
} from "react";

import {
    Link,
    useParams,
} from "react-router-dom";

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

export const SingleDetailPage = () => {
    const { singleId } = useParams<{
        singleId: string;
    }>();

    const {
        single,
        isLoading,
        error,
    } = useSingle(singleId);

    // =====================================================
    // CARRITO
    // =====================================================

    const addItem = useCartStore(
        (state) => state.addItem
    );

    // =====================================================
    // ESTADOS
    // =====================================================

    const [quantity, setQuantity] =
        useState(1);

    const [
        selectedImage,
        setSelectedImage,
    ] = useState<string | null>(null);

    useEffect(() => {
        setSelectedImage(null);
        setQuantity(1);
    }, [singleId]);

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="text-sm text-gray-400">
                        Cargando carta...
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
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="text-red-400">
                        No se pudo encontrar la carta.
                    </p>

                    <Link
                        to="/singles"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-yellow-400 transition-colors hover:text-yellow-300"
                    >
                        <ArrowLeft size={17} />

                        Volver a singles
                    </Link>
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

    const name =
        card?.name ?? "Carta TCG";

    const mainImage =
        card?.image_url;

    const description =
        card?.description;

    const additionalImages =
        card?.images ?? [];

    // =====================================================
    // GALERÍA
    // =====================================================

    const galleryImages = [
        ...new Set(
            [
                mainImage,

                ...additionalImages.map(
                    (image) =>
                        image.image_url
                ),
            ].filter(
                (
                    image
                ): image is string =>
                    Boolean(image)
            )
        ),
    ];

    const currentImage =
        selectedImage ??
        galleryImages[0];

    // =====================================================
    // PRECIO / STOCK
    // =====================================================

    const price =
        Number(single.price);

    const isAvailable =
        single.stock > 0;

    // =====================================================
    // CANTIDAD
    // =====================================================

    const increaseQuantity = () => {
        if (!isAvailable) {
            return;
        }

        setQuantity((current) =>
            Math.min(
                current + 1,
                single.stock
            )
        );
    };

    const decreaseQuantity = () => {
        setQuantity((current) =>
            Math.max(
                1,
                current - 1
            )
        );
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

                image:
                    mainImage ?? null,

                price,

                stock:
                    single.stock,

                type:
                    "single",

                language:
                    single.language,
            },
            quantity
        );
    };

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
                    to="/singles"
                    className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft size={16} />

                    Volver a singles
                </Link>

                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

                    {/* ================================= */}
                    {/* GALERÍA */}
                    {/* ================================= */}

                    <div>

                        {/* Imagen principal */}
                        <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden border border-white/10 bg-[#0B0E10] p-6 sm:min-h-[620px] sm:p-10">

                            {currentImage ? (
                                <img
                                    src={currentImage}
                                    alt={name}
                                    className="max-h-[600px] w-full object-contain"
                                />
                            ) : (
                                <p className="text-sm text-gray-600">
                                    Sin imagen
                                </p>
                            )}
                        </div>

                        {/* Miniaturas */}
                        {galleryImages.length > 1 && (
                            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5 lg:grid-cols-6">

                                {galleryImages.map(
                                    (
                                        image,
                                        index
                                    ) => {
                                        const active =
                                            currentImage ===
                                            image;

                                        return (
                                            <button
                                                key={image}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedImage(
                                                        image
                                                    )
                                                }
                                                aria-label={`Ver imagen ${
                                                    index + 1
                                                } de ${name}`}
                                                className={`flex aspect-[3/4] items-center justify-center overflow-hidden border bg-[#0B0E10] p-2 transition-colors ${
                                                    active
                                                        ? "border-yellow-400"
                                                        : "border-white/10 hover:border-yellow-400/50"
                                                }`}
                                            >
                                                <img
                                                    src={image}
                                                    alt={`${name} ${
                                                        index + 1
                                                    }`}
                                                    className="h-full w-full object-contain"
                                                />
                                            </button>
                                        );
                                    }
                                )}
                            </div>
                        )}
                    </div>

                    {/* ================================= */}
                    {/* INFORMACIÓN */}
                    {/* ================================= */}

                    <div className="flex flex-col">

                        {/* Juego */}
                        {game?.name && (
                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                                {game.name}
                            </p>
                        )}

                        {/* Nombre + número */}
                        <div className="flex flex-wrap items-start justify-between gap-4">

                            <h1 className="text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                                {name}
                            </h1>

                            {card?.number && (
                                <span className="mt-2 shrink-0 text-sm font-bold text-gray-500">
                                    ({card.number})
                                </span>
                            )}
                        </div>

                        {/* Expansión */}
                        {set?.name && (
                            <p className="mt-4 text-base font-medium text-gray-400">
                                {set.name}
                            </p>
                        )}

                        {/* SKU */}
                        <p className="mt-3 text-xs uppercase tracking-wider text-gray-600">
                            SKU: {single.sku}
                        </p>

                        {/* Precio */}
                        <p className="mt-8 text-3xl font-black text-yellow-400 sm:text-4xl">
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

                        {/* ================================= */}
                        {/* DESCRIPCIÓN */}
                        {/* ================================= */}

                        {description && (
                            <div className="mt-8">

                                <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-gray-400">
                                    Descripción
                                </h2>

                                <p className="max-w-2xl whitespace-pre-line text-sm leading-7 text-gray-400 sm:text-base">
                                    {description}
                                </p>
                            </div>
                        )}

                        {/* ================================= */}
                        {/* IDIOMA */}
                        {/* ================================= */}

                        {single.language && (
                            <div className="mt-8">

                                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                    Idioma
                                </p>

                                <span className="inline-flex border border-white/10 bg-[#101416] px-3 py-2 text-xs font-bold uppercase text-gray-300">
                                    {single.language}
                                </span>
                            </div>
                        )}

                        {/* ================================= */}
                        {/* DISPONIBILIDAD */}
                        {/* ================================= */}

                        <div className="mt-8">

                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                                Disponibilidad
                            </p>

                            <div className="flex items-center gap-2">

                                <span
                                    className={`h-2 w-2 rounded-full ${
                                        isAvailable
                                            ? "bg-green-400"
                                            : "bg-red-400"
                                    }`}
                                />

                                <p
                                    className={`text-sm font-bold ${
                                        isAvailable
                                            ? "text-green-400"
                                            : "text-red-400"
                                    }`}
                                >
                                    {isAvailable
                                        ? "Disponible"
                                        : "Sin stock"}
                                </p>
                            </div>
                        </div>

                        {/* ================================= */}
                        {/* CANTIDAD */}
                        {/* ================================= */}

                        {isAvailable && (
                            <div className="mt-8">

                                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
                                    Cantidad
                                </p>

                                <div className="flex w-fit items-center border border-white/10 bg-[#101416]">

                                    {/* Restar */}
                                    <button
                                        type="button"
                                        onClick={
                                            decreaseQuantity
                                        }
                                        disabled={
                                            quantity === 1
                                        }
                                        aria-label="Disminuir cantidad"
                                        className="flex h-11 w-11 items-center justify-center text-gray-300 transition-colors hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-30"
                                    >
                                        <Minus size={17} />
                                    </button>

                                    {/* Cantidad */}
                                    <span className="flex h-11 min-w-12 items-center justify-center border-x border-white/10 text-sm font-bold">
                                        {quantity}
                                    </span>

                                    {/* Sumar */}
                                    <button
                                        type="button"
                                        onClick={
                                            increaseQuantity
                                        }
                                        disabled={
                                            quantity >=
                                            single.stock
                                        }
                                        aria-label="Aumentar cantidad"
                                        className="flex h-11 w-11 items-center justify-center text-gray-300 transition-colors hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-30"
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
                            onClick={
                                handleAddToCart
                            }
                            disabled={
                                !isAvailable
                            }
                            className="mt-8 flex w-full items-center justify-center gap-3 bg-yellow-400 px-7 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500 sm:w-fit"
                        >
                            <ShoppingCart size={20} />

                            {isAvailable
                                ? "Agregar al carrito"
                                : "Carta sin stock"}
                        </button>

                        {/* ================================= */}
                        {/* INFORMACIÓN ADICIONAL */}
                        {/* ================================= */}

                        <div className="mt-10 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">

                            <div className="flex items-start gap-3">

                                <ShieldCheck
                                    size={21}
                                    className="mt-0.5 shrink-0 text-yellow-400"
                                />

                                <div>
                                    <p className="text-sm font-bold text-gray-200">
                                        Producto verificado
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-gray-500">
                                        Información detallada de la carta.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">

                                <PackageCheck
                                    size={21}
                                    className="mt-0.5 shrink-0 text-yellow-400"
                                />

                                <div>
                                    <p className="text-sm font-bold text-gray-200">
                                        Envío protegido
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-gray-500">
                                        Empaque pensado para proteger tus cartas TCG.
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