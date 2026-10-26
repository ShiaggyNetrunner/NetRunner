import { Link } from "react-router-dom";

import { ArrowLeft, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";

import { useCartStore } from "../store/cart.store";

export const CartPage = () => {
    const items = useCartStore((state) => state.items);

    const increaseQuantity = useCartStore((state) => state.increaseQuantity);

    const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);

    const removeItem = useCartStore((state) => state.removeItem);

    const clearCart = useCartStore((state) => state.clearCart);

    // =====================================================
    // TOTALES
    // =====================================================

    const totalItems = items.reduce((total, item) => total + item.quantity, 0);

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // =====================================================
    // CARRITO VACÍO
    // =====================================================

    if (items.length === 0) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                        <div className="nr-cut-sm mb-6 flex h-20 w-20 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                            <ShoppingCart size={34} className="text-[#fcee0a]" />
                        </div>

                        <div className="mb-3 flex items-center justify-center gap-3">
                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-12"
                            />

                            <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Carrito NetRunner
                            </p>

                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-12"
                            />
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-none tracking-wider sm:text-6xl">
                            Tu carrito está{" "}
                            <span
                                className="nr-glitch text-[#fcee0a]"
                                data-text="vacío"
                            >
                                vacío
                            </span>
                        </h1>

                        <p className="nr-mono mt-4 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
                            &gt; Explora nuestro catálogo y encuentra cartas o
                            productos TCG para comenzar tu compra
                            <span className="nr-blink text-[#fcee0a]">_</span>
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Link
                                to="/productos"
                                className="er-ct-btn nr-cut-sm inline-flex items-center gap-2 px-6 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Ver productos
                            </Link>

                            <Link
                                to="/singles"
                                className="er-ct-outline nr-cut-sm nr-mono inline-flex items-center gap-2 px-6 py-3.5 text-xs uppercase tracking-widest"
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
        <section className="nr-root min-h-screen bg-[#07070d] py-10 text-white sm:py-14">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* Volver */}
                <Link
                    to="/productos"
                    className="nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                >
                    <ArrowLeft size={16} />

                    Seguir comprando
                </Link>

                {/* Encabezado */}
                <div className="mb-10 flex flex-col gap-5 border-b border-dashed border-[#00f0ff]/25 pb-8 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-16"
                            />

                            <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Carrito NetRunner
                            </p>
                        </div>

                        <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                            Tu{" "}
                            <span
                                className="nr-glitch text-[#fcee0a]"
                                data-text="carrito"
                            >
                                carrito
                            </span>
                        </h1>

                        <p className="nr-mono mt-3 text-sm text-gray-400">
                            &gt; {totalItems}{" "}
                            {totalItems === 1 ? "producto" : "productos"} en tu
                            carrito
                            <span className="nr-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={clearCart}
                        className="nr-cut-sm nr-mono inline-flex w-fit items-center gap-2 px-4 py-2.5 text-[11px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)] transition-colors hover:bg-[#ff2a6d]/10"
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
                        {items.map((item, index) => {
                            const itemSubtotal = item.price * item.quantity;

                            const detailPath =
                                item.type === "single"
                                    ? `/singles/${item.id}`
                                    : `/productos/${item.id}`;

                            return (
                                <article
                                    key={item.id}
                                    className="er-ct-frame er-ct-item is-cyan nr-cut"
                                >
                                    <div className="er-ct-inner nr-cut p-4 sm:p-5">
                                        <span className="nr-mono absolute right-6 top-3 text-[9px] text-gray-600">
                                            ITM.
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <div className="flex flex-col gap-5 sm:flex-row">
                                            {/* Imagen */}
                                            <Link
                                                to={detailPath}
                                                className="nr-cut-sm flex h-44 w-full shrink-0 items-center justify-center overflow-hidden bg-[#07070d] p-4 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.25)] transition-shadow hover:shadow-[inset_0_0_0_1px_rgba(252,238,10,0.7)] sm:h-40 sm:w-40"
                                            >
                                                {item.image ? (
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="h-full w-full object-contain"
                                                    />
                                                ) : (
                                                    <span className="nr-mono text-xs text-gray-600">
                                                        Sin imagen
                                                    </span>
                                                )}
                                            </Link>

                                            {/* Información */}
                                            <div className="flex min-w-0 flex-1 flex-col">
                                                <div className="flex items-start justify-between gap-4">
                                                    <div>
                                                        <p
                                                            className={`nr-mono mb-2 text-[10px] uppercase tracking-[0.2em] ${
                                                                item.type ===
                                                                "single"
                                                                    ? "text-[#00f0ff]"
                                                                    : "text-[#ff2a6d]"
                                                            }`}
                                                        >
                                                            {item.type ===
                                                            "single"
                                                                ? "Single"
                                                                : "Producto sellado"}
                                                        </p>

                                                        <Link to={detailPath}>
                                                            <h2 className="text-2xl font-semibold uppercase leading-6 tracking-wide text-gray-100 transition-colors hover:text-[#fcee0a]">
                                                                {item.name}
                                                            </h2>
                                                        </Link>

                                                        {item.language && (
                                                            <span className="nr-cut-sm nr-mono mt-3 inline-flex bg-[#00f0ff]/10 px-2 py-1 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
                                                                {item.language}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Eliminar */}
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeItem(item.id)
                                                        }
                                                        aria-label={`Eliminar ${item.name} del carrito`}
                                                        className="er-ct-remove mt-6 shrink-0 sm:mt-0"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>

                                                {/* Precio unitario */}
                                                <p className="nr-mono mt-5 text-sm text-gray-500">
                                                    Precio unitario:{" "}
                                                    <span className="text-gray-300">
                                                        {item.price.toLocaleString(
                                                            "es-CL",
                                                            {
                                                                style: "currency",
                                                                currency: "CLP",
                                                                maximumFractionDigits: 0,
                                                            }
                                                        )}
                                                    </span>
                                                </p>

                                                {/* Cantidad + subtotal */}
                                                <div className="mt-auto flex flex-col gap-4 pt-5 sm:flex-row sm:items-end sm:justify-between">
                                                    {/* Cantidad */}
                                                    <div>
                                                        <p className="nr-mono mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                            Cantidad
                                                        </p>

                                                        <div className="nr-qty nr-cut-sm flex w-fit items-center bg-[#07070d]">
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
                                                                className="flex h-10 w-10 items-center justify-center text-gray-300 transition-colors hover:text-[#fcee0a] disabled:cursor-not-allowed disabled:opacity-30"
                                                            >
                                                                <Minus
                                                                    size={15}
                                                                />
                                                            </button>

                                                            <span className="nr-mono flex h-10 min-w-11 items-center justify-center border-x border-white/10 text-sm">
                                                                {item.quantity}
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
                                                                className="flex h-10 w-10 items-center justify-center text-gray-300 transition-colors hover:text-[#fcee0a] disabled:cursor-not-allowed disabled:opacity-30"
                                                            >
                                                                <Plus
                                                                    size={15}
                                                                />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Subtotal item */}
                                                    <div className="sm:text-right">
                                                        <p className="nr-mono mb-1 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                            Subtotal
                                                        </p>

                                                        <p className="text-3xl font-bold leading-none text-[#fcee0a]">
                                                            {itemSubtotal.toLocaleString(
                                                                "es-CL",
                                                                {
                                                                    style: "currency",
                                                                    currency: "CLP",
                                                                    maximumFractionDigits: 0,
                                                                }
                                                            )}
                                                        </p>
                                                    </div>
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

                    <aside className="h-fit lg:sticky lg:top-6">
                        <div className="er-ct-frame is-yellow nr-cut">
                            <div className="er-ct-inner nr-cut p-6">
                                <span className="nr-mono absolute right-6 top-3 text-[9px] text-gray-600">
                                    SUM.00
                                </span>

                                <p className="nr-mono mb-2 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Resumen
                                </p>

                                <h2 className="text-3xl font-bold uppercase leading-none tracking-wider">
                                    Resumen de compra
                                </h2>

                                <div className="mt-6 space-y-4 border-b border-dashed border-[#00f0ff]/25 pb-6">
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="nr-mono text-xs uppercase tracking-widest text-gray-400">
                                            Productos
                                        </span>

                                        <span className="text-xl font-semibold text-gray-200">
                                            {totalItems}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-4">
                                        <span className="nr-mono text-xs uppercase tracking-widest text-gray-400">
                                            Envío
                                        </span>

                                        <span className="nr-mono text-[11px] uppercase tracking-widest text-gray-500">
                                            Calculado después
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-end justify-between gap-4 py-6">
                                    <div>
                                        <p className="nr-mono text-xs uppercase tracking-widest text-[#fcee0a]">
                                            Subtotal
                                        </p>

                                        <p className="nr-mono mt-1 text-[11px] text-gray-600">
                                            Sin incluir envío
                                        </p>
                                    </div>

                                    <p className="text-4xl font-bold leading-none text-[#fcee0a]">
                                        {subtotal.toLocaleString("es-CL", {
                                            style: "currency",
                                            currency: "CLP",
                                            maximumFractionDigits: 0,
                                        })}
                                    </p>
                                </div>

                                <Link
                                    to="/checkout"
                                    className="er-ct-btn nr-cut-sm flex w-full items-center justify-center gap-2 px-6 py-4 text-xl font-bold uppercase tracking-widest"
                                >
                                    Continuar compra
                                </Link>

                                <p className="nr-mono mt-4 text-center text-xs leading-5 text-gray-600">
                                    &gt; El stock será validado nuevamente antes
                                    de confirmar la compra
                                </p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
};
