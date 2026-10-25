import { useEffect } from "react";

import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";

import { Link } from "react-router-dom";

import { useCartStore } from "../../store/cart.store";

// ==========================================
// ESTILOS CYBERPUNK: CARRITO LATERAL
// Autocontenido (clases er-cart-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const cartStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-cart {
    font-family: 'Rajdhani', sans-serif;
}

.er-cart-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

/* Esquina superior izquierda cortada */
.er-cart-panel {
    clip-path: polygon(
        28px 0,
        100% 0,
        100% 100%,
        0 100%,
        0 28px
    );
}

.er-cart-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-cart-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

.er-cart-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(255, 255, 255, 0.015) 0px,
        rgba(255, 255, 255, 0.015) 1px,
        transparent 1px,
        transparent 3px
    );
}

.er-cart-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-cart-btn:hover {
    background: #00f0ff;
    box-shadow: 0 0 22px rgba(0, 240, 255, 0.45);
}

.er-cart-blink {
    animation: er-cart-blink 1s infinite steps(1);
}

@keyframes er-cart-blink {
    50% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
    .er-cart-blink {
        animation: none;
    }
}
`;

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
    const items = useCartStore((state) => state.items);

    const clearCart = useCartStore((state) => state.clearCart);

    const removeItem = useCartStore((state) => state.removeItem);

    const increaseQuantity = useCartStore((state) => state.increaseQuantity);

    const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);

    const totalItems = items.reduce((total, item) => total + item.quantity, 0);

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        if (isOpen) {
            document.body.style.overflow = "hidden";

            window.addEventListener("keydown", handleEscape);
        }

        return () => {
            document.body.style.overflow = "";

            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, onClose]);

    return (
        <>
            <style>{cartStyles}</style>

            {/* ================================= */}
            {/* FONDO OSCURO */}
            {/* ================================= */}

            <div
                onClick={onClose}
                className={`fixed inset-0 z-[80] bg-black/75 backdrop-blur-[2px] transition-opacity duration-300 ${
                    isOpen
                        ? "pointer-events-auto opacity-100"
                        : "pointer-events-none opacity-0"
                }`}
            />

            {/* ================================= */}
            {/* DRAWER */}
            {/* ================================= */}

            <aside
                id="cart-drawer"
                aria-hidden={!isOpen}
                className={`er-cart er-cart-panel fixed right-0 top-0 z-[90] flex h-dvh w-full max-w-[430px] flex-col border-l border-[#fcee0a]/40 bg-[#07070d] text-white transition-transform duration-300 ease-out ${
                    isOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                {/* Línea superior */}
                <div className="flex h-1 shrink-0">
                    <div className="flex-1 bg-[#fcee0a] shadow-[0_0_12px_#fcee0a]" />

                    <div className="w-16 bg-[#00f0ff] shadow-[0_0_12px_#00f0ff]" />

                    <div
                        aria-hidden="true"
                        className="er-cart-hazard w-10"
                    />
                </div>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
                    <div>
                        <p className="er-cart-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                            // NetRunner
                        </p>

                        <h2 className="mt-1 text-3xl font-bold uppercase leading-none tracking-wider">
                            Tu carrito
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar carrito"
                        className="er-cart-cut-sm flex h-10 w-10 items-center justify-center text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)] transition-colors hover:bg-[#ff2a6d]/10 hover:text-[#ff2a6d]"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* ================================= */}
                {/* RESUMEN SUPERIOR */}
                {/* ================================= */}

                <div className="flex items-center justify-between border-b border-white/10 bg-[#0d0d16] px-5 py-3">
                    <p className="er-cart-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">
                        &gt; Productos
                    </p>

                    <span className="text-2xl font-bold leading-none text-[#fcee0a]">
                        {totalItems}
                    </span>
                </div>

                {/* ================================= */}
                {/* PRODUCTOS */}
                {/* ================================= */}

                <div className="er-cart-scan flex-1 overflow-y-auto">
                    {items.length > 0 ? (
                        <div className="divide-y divide-white/5">
                            {items.map((item) => {
                                const detailPath =
                                    item.type === "single"
                                        ? `/singles/${item.id}`
                                        : `/productos/${item.id}`;

                                const itemTotal = item.price * item.quantity;

                                return (
                                    <div
                                        key={item.id}
                                        className="flex gap-4 px-5 py-5 transition-colors hover:bg-[#fcee0a]/[0.03]"
                                    >
                                        {/* Imagen */}
                                        <Link
                                            to={detailPath}
                                            onClick={onClose}
                                            className="er-cart-cut-sm flex h-24 w-24 shrink-0 items-center justify-center bg-[#07070d] p-2 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.25)] transition-shadow hover:shadow-[inset_0_0_0_1px_rgba(252,238,10,0.7)]"
                                        >
                                            {item.image ? (
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="h-full w-full object-contain"
                                                />
                                            ) : (
                                                <span className="er-cart-mono text-[10px] text-gray-600">
                                                    Sin imagen
                                                </span>
                                            )}
                                        </Link>

                                        {/* Información */}
                                        <div className="min-w-0 flex-1">
                                            {/* Tipo + eliminar */}
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="min-w-0 flex-1">
                                                    <p
                                                        className={`er-cart-mono mb-1 text-[10px] uppercase tracking-[0.2em] ${
                                                            item.type ===
                                                            "single"
                                                                ? "text-[#00f0ff]"
                                                                : "text-[#ff2a6d]"
                                                        }`}
                                                    >
                                                        {item.type === "single"
                                                            ? "Single"
                                                            : "Producto sellado"}
                                                    </p>

                                                    <Link
                                                        to={detailPath}
                                                        onClick={onClose}
                                                        className="line-clamp-2 text-lg font-semibold uppercase leading-5 tracking-wide text-gray-100 transition-colors hover:text-[#fcee0a]"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                </div>

                                                {/* Eliminar producto */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeItem(item.id)
                                                    }
                                                    aria-label={`Eliminar ${item.name} del carrito`}
                                                    title="Eliminar producto"
                                                    className="er-cart-cut-sm flex h-8 w-8 shrink-0 items-center justify-center text-gray-500 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)] transition-colors hover:bg-[#ff2a6d]/10 hover:text-[#ff2a6d] hover:shadow-[inset_0_0_0_1px_rgba(255,42,109,0.6)]"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>

                                            {/* Idioma */}
                                            {item.language && (
                                                <div className="mt-2">
                                                    <span className="er-cart-cut-sm er-cart-mono inline-flex bg-[#00f0ff]/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
                                                        {item.language}
                                                    </span>
                                                </div>
                                            )}

                                            {/* ================================= */}
                                            {/* CANTIDAD */}
                                            {/* ================================= */}

                                            <div className="mt-3">
                                                <p className="er-cart-mono mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                    Cantidad
                                                </p>

                                                <div className="er-cart-cut-sm flex w-fit items-center bg-[#07070d] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            decreaseQuantity(
                                                                item.id
                                                            )
                                                        }
                                                        disabled={
                                                            item.quantity <= 1
                                                        }
                                                        aria-label={`Disminuir cantidad de ${item.name}`}
                                                        className="flex h-8 w-8 items-center justify-center text-gray-300 transition-colors hover:text-[#fcee0a] disabled:cursor-not-allowed disabled:opacity-30"
                                                    >
                                                        <Minus size={13} />
                                                    </button>

                                                    <span className="er-cart-mono flex h-8 min-w-9 items-center justify-center border-x border-white/10 text-sm text-white">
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
                                                        aria-label={`Aumentar cantidad de ${item.name}`}
                                                        className="flex h-8 w-8 items-center justify-center text-gray-300 transition-colors hover:text-[#fcee0a] disabled:cursor-not-allowed disabled:opacity-30"
                                                    >
                                                        <Plus size={13} />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Subtotal producto */}
                                            <p className="mt-3 text-2xl font-bold leading-none text-[#fcee0a]">
                                                {itemTotal.toLocaleString(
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
                                );
                            })}
                        </div>
                    ) : (
                        /* ================================= */
                        /* CARRITO VACÍO */
                        /* ================================= */

                        <div className="flex h-full min-h-[350px] flex-col items-center justify-center px-8 text-center">
                            <div className="er-cart-cut-sm mb-5 flex h-16 w-16 items-center justify-center bg-[#0d0d16] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.45)]">
                                <ShoppingCart
                                    size={28}
                                    className="text-[#fcee0a]"
                                />
                            </div>

                            <h3 className="text-2xl font-bold uppercase tracking-wider">
                                Carrito vacío
                            </h3>

                            <p className="er-cart-mono mt-3 max-w-xs text-sm leading-6 text-gray-500">
                                &gt; Todavía no has agregado productos a tu
                                carrito
                                <span className="er-cart-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>
                        </div>
                    )}
                </div>

                {/* ================================= */}
                {/* PIE */}
                {/* ================================= */}

                <div className="border-t border-[#fcee0a]/30 bg-[#0d0d16] p-5">
                    {/* Subtotal */}
                    <div className="mb-5 flex items-end justify-between gap-4">
                        <div>
                            <p className="er-cart-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                                Subtotal
                            </p>

                            <p className="er-cart-mono mt-1 text-[11px] text-gray-600">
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

                    {/* ================================= */}
                    {/* BOTONES */}
                    {/* ================================= */}

                    <div className="grid gap-3">
                        <Link
                            to="/carrito"
                            onClick={onClose}
                            className="er-cart-btn er-cart-cut-sm flex w-full items-center justify-center px-5 py-3.5 text-lg font-bold uppercase tracking-widest"
                        >
                            Ver carrito
                        </Link>

                        <button
                            type="button"
                            onClick={clearCart}
                            disabled={items.length === 0}
                            className="er-cart-cut-sm er-cart-mono flex w-full items-center justify-center gap-2 px-5 py-3 text-[11px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)] transition-colors hover:bg-[#ff2a6d]/10 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <Trash2 size={15} />

                            Vaciar carrito
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};
