import { Link } from "react-router-dom";

import { ArrowLeft, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";

import { useCartStore } from "../store/cart.store";

// ==========================================
// ESTILOS CYBERPUNK: CARRITO
// Autocontenido (clases er-ct-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const cartPageStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-ct {
    font-family: 'Rajdhani', sans-serif;
}

.er-ct-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-ct-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 18px) 0,
        100% 18px,
        100% 100%,
        18px 100%,
        0 calc(100% - 18px)
    );
}

.er-ct-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-ct-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Título con glitch */
.er-ct-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-ct-skew 4s infinite steps(1);
}

.er-ct-glitch::before,
.er-ct-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-ct-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-ct-a 3s infinite steps(1);
}

.er-ct-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-ct-b 3.4s infinite steps(1);
}

@keyframes er-ct-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-ct-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-ct-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-ct-blink {
    animation: er-ct-blink 1s infinite steps(1);
}

@keyframes er-ct-blink {
    50% { opacity: 0; }
}

/* Marcos de neón: el borde es un degradado con 1px de padding */
.er-ct-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--accent, #fcee0a) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--accent, #fcee0a) 100%
    );
    transition: background 0.2s;
}

.er-ct-frame.is-yellow { --accent: #fcee0a; }
.er-ct-frame.is-cyan   { --accent: #00f0ff; }

.er-ct-inner {
    position: relative;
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

/* Artículo del carrito */
.er-ct-item:hover {
    background: #fcee0a;
}

.er-ct-item:hover .er-ct-inner {
    box-shadow: inset 0 0 50px rgba(252, 238, 10, 0.07);
}

/* Control de cantidad */
.er-ct-qty {
    box-shadow: inset 0 0 0 1px rgba(0, 240, 255, 0.4);
}

/* Botón principal */
.er-ct-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-ct-btn:hover {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

/* Botón secundario */
.er-ct-outline {
    color: #00f0ff;
    box-shadow: inset 0 0 0 1px rgba(0, 240, 255, 0.45);
    transition: background 0.15s, box-shadow 0.15s, color 0.15s;
}

.er-ct-outline:hover {
    background: rgba(0, 240, 255, 0.1);
    box-shadow: inset 0 0 0 1px #00f0ff;
}

/* Botones de eliminar */
.er-ct-remove {
    color: #6b7280;
    transition: color 0.15s;
}

.er-ct-remove:hover {
    color: #ff2a6d;
}

@media (prefers-reduced-motion: reduce) {
    .er-ct-glitch,
    .er-ct-glitch::before,
    .er-ct-glitch::after,
    .er-ct-blink {
        animation: none;
    }

    .er-ct-frame,
    .er-ct-inner {
        transition: none;
    }
}
`;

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
            <section className="er-ct min-h-screen bg-[#07070d] py-16 text-white">
                <style>{cartPageStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                        <div className="er-ct-cut-sm mb-6 flex h-20 w-20 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                            <ShoppingCart size={34} className="text-[#fcee0a]" />
                        </div>

                        <div className="mb-3 flex items-center justify-center gap-3">
                            <div
                                aria-hidden="true"
                                className="er-ct-hazard h-3 w-12"
                            />

                            <p className="er-ct-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Carrito NetRunner
                            </p>

                            <div
                                aria-hidden="true"
                                className="er-ct-hazard h-3 w-12"
                            />
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-none tracking-wider sm:text-6xl">
                            Tu carrito está{" "}
                            <span
                                className="er-ct-glitch text-[#fcee0a]"
                                data-text="vacío"
                            >
                                vacío
                            </span>
                        </h1>

                        <p className="er-ct-mono mt-4 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
                            &gt; Explora nuestro catálogo y encuentra cartas o
                            productos TCG para comenzar tu compra
                            <span className="er-ct-blink text-[#fcee0a]">_</span>
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Link
                                to="/productos"
                                className="er-ct-btn er-ct-cut-sm inline-flex items-center gap-2 px-6 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Ver productos
                            </Link>

                            <Link
                                to="/singles"
                                className="er-ct-outline er-ct-cut-sm er-ct-mono inline-flex items-center gap-2 px-6 py-3.5 text-xs uppercase tracking-widest"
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
        <section className="er-ct min-h-screen bg-[#07070d] py-10 text-white sm:py-14">
            <style>{cartPageStyles}</style>

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* Volver */}
                <Link
                    to="/productos"
                    className="er-ct-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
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
                                className="er-ct-hazard h-3 w-16"
                            />

                            <p className="er-ct-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Carrito NetRunner
                            </p>
                        </div>

                        <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                            Tu{" "}
                            <span
                                className="er-ct-glitch text-[#fcee0a]"
                                data-text="carrito"
                            >
                                carrito
                            </span>
                        </h1>

                        <p className="er-ct-mono mt-3 text-sm text-gray-400">
                            &gt; {totalItems}{" "}
                            {totalItems === 1 ? "producto" : "productos"} en tu
                            carrito
                            <span className="er-ct-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={clearCart}
                        className="er-ct-cut-sm er-ct-mono inline-flex w-fit items-center gap-2 px-4 py-2.5 text-[11px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)] transition-colors hover:bg-[#ff2a6d]/10"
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
                                    className="er-ct-frame er-ct-item is-cyan er-ct-cut"
                                >
                                    <div className="er-ct-inner er-ct-cut p-4 sm:p-5">
                                        <span className="er-ct-mono absolute right-6 top-3 text-[9px] text-gray-600">
                                            ITM.
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <div className="flex flex-col gap-5 sm:flex-row">
                                            {/* Imagen */}
                                            <Link
                                                to={detailPath}
                                                className="er-ct-cut-sm flex h-44 w-full shrink-0 items-center justify-center overflow-hidden bg-[#07070d] p-4 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.25)] transition-shadow hover:shadow-[inset_0_0_0_1px_rgba(252,238,10,0.7)] sm:h-40 sm:w-40"
                                            >
                                                {item.image ? (
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="h-full w-full object-contain"
                                                    />
                                                ) : (
                                                    <span className="er-ct-mono text-xs text-gray-600">
                                                        Sin imagen
                                                    </span>
                                                )}
                                            </Link>

                                            {/* Información */}
                                            <div className="flex min-w-0 flex-1 flex-col">
                                                <div className="flex items-start justify-between gap-4">
                                                    <div>
                                                        <p
                                                            className={`er-ct-mono mb-2 text-[10px] uppercase tracking-[0.2em] ${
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
                                                            <span className="er-ct-cut-sm er-ct-mono mt-3 inline-flex bg-[#00f0ff]/10 px-2 py-1 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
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
                                                <p className="er-ct-mono mt-5 text-sm text-gray-500">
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
                                                        <p className="er-ct-mono mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                            Cantidad
                                                        </p>

                                                        <div className="er-ct-qty er-ct-cut-sm flex w-fit items-center bg-[#07070d]">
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

                                                            <span className="er-ct-mono flex h-10 min-w-11 items-center justify-center border-x border-white/10 text-sm">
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
                                                        <p className="er-ct-mono mb-1 text-[10px] uppercase tracking-[0.2em] text-gray-500">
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
                        <div className="er-ct-frame is-yellow er-ct-cut">
                            <div className="er-ct-inner er-ct-cut p-6">
                                <span className="er-ct-mono absolute right-6 top-3 text-[9px] text-gray-600">
                                    SUM.00
                                </span>

                                <p className="er-ct-mono mb-2 text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Resumen
                                </p>

                                <h2 className="text-3xl font-bold uppercase leading-none tracking-wider">
                                    Resumen de compra
                                </h2>

                                <div className="mt-6 space-y-4 border-b border-dashed border-[#00f0ff]/25 pb-6">
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="er-ct-mono text-xs uppercase tracking-widest text-gray-400">
                                            Productos
                                        </span>

                                        <span className="text-xl font-semibold text-gray-200">
                                            {totalItems}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-4">
                                        <span className="er-ct-mono text-xs uppercase tracking-widest text-gray-400">
                                            Envío
                                        </span>

                                        <span className="er-ct-mono text-[11px] uppercase tracking-widest text-gray-500">
                                            Calculado después
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-end justify-between gap-4 py-6">
                                    <div>
                                        <p className="er-ct-mono text-xs uppercase tracking-widest text-[#fcee0a]">
                                            Subtotal
                                        </p>

                                        <p className="er-ct-mono mt-1 text-[11px] text-gray-600">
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
                                    className="er-ct-btn er-ct-cut-sm flex w-full items-center justify-center gap-2 px-6 py-4 text-xl font-bold uppercase tracking-widest"
                                >
                                    Continuar compra
                                </Link>

                                <p className="er-ct-mono mt-4 text-center text-xs leading-5 text-gray-600">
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
