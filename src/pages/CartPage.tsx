import { Link } from "react-router-dom";

import {
    ArrowLeft,
    Minus,
    Plus,
    ShoppingCart,
    Trash2,
} from "lucide-react";

import { useCartStore } from "../store/cart.store";

export const CartPage = () => {
    const items = useCartStore(
        (state) => state.items
    );

    const increaseQuantity = useCartStore(
        (state) => state.increaseQuantity
    );

    const decreaseQuantity = useCartStore(
        (state) => state.decreaseQuantity
    );

    const removeItem = useCartStore(
        (state) => state.removeItem
    );

    const clearCart = useCartStore(
        (state) => state.clearCart
    );

    // =====================================================
    // TOTALES
    // =====================================================

    const totalItems = items.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );

    const subtotal = items.reduce(
        (total, item) =>
            total +
            item.price * item.quantity,
        0
    );

    // =====================================================
    // CARRITO VACÍO
    // =====================================================

    if (items.length === 0) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <div className="flex min-h-[500px] flex-col items-center justify-center text-center">

                        <div className="mb-6 flex h-20 w-20 items-center justify-center border border-white/10 bg-[#101416]">
                            <ShoppingCart
                                size={34}
                                className="text-yellow-400"
                            />
                        </div>

                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Carrito NetRunner
                        </p>

                        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                            Tu carrito está vacío
                        </h1>

                        <p className="mt-4 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
                            Explora nuestro catálogo y encuentra
                            cartas o productos TCG para comenzar
                            tu compra.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">

                            <Link
                                to="/productos"
                                className="inline-flex items-center gap-2 bg-yellow-400 px-6 py-3 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                            >
                                Ver productos
                            </Link>

                            <Link
                                to="/singles"
                                className="inline-flex items-center gap-2 border border-white/10 bg-[#101416] px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-300 transition-colors hover:border-yellow-400 hover:text-yellow-400"
                            >
                                Ver singles
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // CARRITO
    // =====================================================

    return (
        <section className="min-h-screen bg-[#080B0D] py-10 text-white sm:py-14">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                {/* Volver */}
                <Link
                    to="/productos"
                    className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft size={16} />

                    Seguir comprando
                </Link>

                {/* Encabezado */}
                <div className="mb-10 flex flex-col gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">

                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Carrito NetRunner
                        </p>

                        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                            Tu{" "}
                            <span className="text-yellow-400">
                                carrito
                            </span>
                        </h1>

                        <p className="mt-3 text-sm text-gray-400">
                            {totalItems}{" "}
                            {totalItems === 1
                                ? "producto"
                                : "productos"}{" "}
                            en tu carrito.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={clearCart}
                        className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500 transition-colors hover:text-red-400"
                    >
                        <Trash2 size={15} />

                        Vaciar carrito
                    </button>
                </div>

                {/* Contenido */}
                <div className="grid gap-10 lg:grid-cols-[1fr_380px]">

                    {/* ================================= */}
                    {/* PRODUCTOS */}
                    {/* ================================= */}

                    <div className="space-y-4">

                        {items.map((item) => {
                            const itemSubtotal =
                                item.price *
                                item.quantity;

                            const detailPath =
                                item.type ===
                                "single"
                                    ? `/singles/${item.id}`
                                    : `/productos/${item.id}`;

                            return (
                                <article
                                    key={item.id}
                                    className="border border-white/10 bg-[#101416] p-4 sm:p-5"
                                >
                                    <div className="flex flex-col gap-5 sm:flex-row">

                                        {/* Imagen */}
                                        <Link
                                            to={
                                                detailPath
                                            }
                                            className="flex h-44 w-full shrink-0 items-center justify-center overflow-hidden bg-[#0B0E10] p-4 sm:h-40 sm:w-40"
                                        >
                                            {item.image ? (
                                                <img
                                                    src={
                                                        item.image
                                                    }
                                                    alt={
                                                        item.name
                                                    }
                                                    className="h-full w-full object-contain"
                                                />
                                            ) : (
                                                <span className="text-xs text-gray-600">
                                                    Sin imagen
                                                </span>
                                            )}
                                        </Link>

                                        {/* Información */}
                                        <div className="flex min-w-0 flex-1 flex-col">

                                            <div className="flex items-start justify-between gap-4">

                                                <div>
                                                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-yellow-400">
                                                        {item.type ===
                                                        "single"
                                                            ? "Single"
                                                            : "Producto sellado"}
                                                    </p>

                                                    <Link
                                                        to={
                                                            detailPath
                                                        }
                                                    >
                                                        <h2 className="text-lg font-bold leading-6 text-gray-100 transition-colors hover:text-yellow-400">
                                                            {
                                                                item.name
                                                            }
                                                        </h2>
                                                    </Link>

                                                    {item.language && (
                                                        <span className="mt-3 inline-flex border border-white/10 px-2 py-1 text-[10px] font-bold uppercase text-gray-400">
                                                            {
                                                                item.language
                                                            }
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Eliminar */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeItem(
                                                            item.id
                                                        )
                                                    }
                                                    aria-label={`Eliminar ${item.name} del carrito`}
                                                    className="shrink-0 text-gray-600 transition-colors hover:text-red-400"
                                                >
                                                    <Trash2
                                                        size={
                                                            18
                                                        }
                                                    />
                                                </button>
                                            </div>

                                            {/* Precio unitario */}
                                            <p className="mt-5 text-sm text-gray-500">
                                                Precio unitario:{" "}
                                                <span className="font-bold text-gray-300">
                                                    {item.price.toLocaleString(
                                                        "es-CL",
                                                        {
                                                            style:
                                                                "currency",

                                                            currency:
                                                                "CLP",

                                                            maximumFractionDigits: 0,
                                                        }
                                                    )}
                                                </span>
                                            </p>

                                            {/* Cantidad + subtotal */}
                                            <div className="mt-auto flex flex-col gap-4 pt-5 sm:flex-row sm:items-end sm:justify-between">

                                                {/* Cantidad */}
                                                <div>
                                                    <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                                        Cantidad
                                                    </p>

                                                    <div className="flex w-fit items-center border border-white/10 bg-[#080B0D]">

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                decreaseQuantity(
                                                                    item.id
                                                                )
                                                            }
                                                            disabled={
                                                                item.quantity <=
                                                                1
                                                            }
                                                            aria-label="Disminuir cantidad"
                                                            className="flex h-10 w-10 items-center justify-center text-gray-300 transition-colors hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-30"
                                                        >
                                                            <Minus
                                                                size={
                                                                    15
                                                                }
                                                            />
                                                        </button>

                                                        <span className="flex h-10 min-w-11 items-center justify-center border-x border-white/10 text-sm font-bold">
                                                            {
                                                                item.quantity
                                                            }
                                                        </span>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                increaseQuantity(
                                                                    item.id
                                                                )
                                                            }
                                                            disabled={
                                                                item.quantity >=
                                                                item.stock
                                                            }
                                                            aria-label="Aumentar cantidad"
                                                            className="flex h-10 w-10 items-center justify-center text-gray-300 transition-colors hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-30"
                                                        >
                                                            <Plus
                                                                size={
                                                                    15
                                                                }
                                                            />
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Subtotal item */}
                                                <div className="sm:text-right">
                                                    <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                                        Subtotal
                                                    </p>

                                                    <p className="text-xl font-black text-yellow-400">
                                                        {itemSubtotal.toLocaleString(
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
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    {/* ================================= */}
                    {/* RESUMEN */}
                    {/* ================================= */}

                    <aside className="h-fit border border-white/10 bg-[#101416] p-6 lg:sticky lg:top-6">

                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Resumen
                        </p>

                        <h2 className="text-2xl font-black uppercase tracking-tight">
                            Resumen de compra
                        </h2>

                        <div className="mt-6 space-y-4 border-b border-white/10 pb-6">

                            <div className="flex items-center justify-between gap-4 text-sm">
                                <span className="text-gray-400">
                                    Productos
                                </span>

                                <span className="font-bold text-gray-200">
                                    {totalItems}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-4 text-sm">
                                <span className="text-gray-400">
                                    Envío
                                </span>

                                <span className="text-xs font-bold uppercase text-gray-500">
                                    Calculado después
                                </span>
                            </div>
                        </div>

                        <div className="flex items-end justify-between gap-4 py-6">

                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                    Subtotal
                                </p>

                                <p className="mt-1 text-xs text-gray-600">
                                    Sin incluir envío
                                </p>
                            </div>

                            <p className="text-2xl font-black text-yellow-400">
                                {subtotal.toLocaleString(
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
                        </div>

                        <Link
                            to="/checkout"
                            className="flex w-full items-center justify-center gap-2 bg-yellow-400 px-6 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                        >
                            Continuar compra
                        </Link>
                        <p className="mt-4 text-center text-xs leading-5 text-gray-600">
                            El stock será validado nuevamente antes
                            de confirmar la compra.
                        </p>
                    </aside>
                </div>
            </div>
        </section>
    );
};