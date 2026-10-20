import { useEffect } from "react";

import {
    Minus,
    Plus,
    ShoppingCart,
    Trash2,
    X,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useCartStore } from "../../store/cart.store";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CartDrawer = ({
    isOpen,
    onClose,
}: CartDrawerProps) => {
    const items = useCartStore(
        (state) => state.items
    );

    const clearCart = useCartStore(
        (state) => state.clearCart
    );

    const removeItem = useCartStore(
        (state) => state.removeItem
    );

    const increaseQuantity = useCartStore(
        (state) => state.increaseQuantity
    );

    const decreaseQuantity = useCartStore(
        (state) => state.decreaseQuantity
    );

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

    useEffect(() => {
        const handleEscape = (
            event: KeyboardEvent
        ) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        if (isOpen) {
            document.body.style.overflow =
                "hidden";

            window.addEventListener(
                "keydown",
                handleEscape
            );
        }

        return () => {
            document.body.style.overflow =
                "";

            window.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, [isOpen, onClose]);

    return (
        <>
            {/* ================================= */}
            {/* FONDO OSCURO */}
            {/* ================================= */}

            <div
                onClick={onClose}
                className={`fixed inset-0 z-[80] bg-black/70 backdrop-blur-[2px] transition-opacity duration-300 ${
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
                className={`fixed right-0 top-0 z-[90] flex h-dvh w-full max-w-[430px] flex-col border-l border-yellow-400/20 bg-[#0B0E10] text-white shadow-[-20px_0_50px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out ${
                    isOpen
                        ? "translate-x-0"
                        : "translate-x-full"
                }`}
            >
                {/* Línea superior */}
                <div className="h-1 shrink-0 bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.5)]" />

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-400">
                            NetRunner
                        </p>

                        <h2 className="mt-1 text-xl font-black uppercase tracking-tight">
                            Tu carrito
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar carrito"
                        className="flex h-10 w-10 items-center justify-center border border-white/10 text-gray-400 transition-colors hover:border-yellow-400/50 hover:text-yellow-400"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* ================================= */}
                {/* RESUMEN SUPERIOR */}
                {/* ================================= */}

                <div className="flex items-center justify-between border-b border-white/10 bg-[#101416] px-5 py-3">

                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Productos
                    </p>

                    <span className="text-sm font-black text-yellow-400">
                        {totalItems}
                    </span>
                </div>

                {/* ================================= */}
                {/* PRODUCTOS */}
                {/* ================================= */}

                <div className="flex-1 overflow-y-auto">

                    {items.length > 0 ? (
                        <div className="divide-y divide-white/10">

                            {items.map((item) => {
                                const detailPath =
                                    item.type ===
                                    "single"
                                        ? `/singles/${item.id}`
                                        : `/productos/${item.id}`;

                                const itemTotal =
                                    item.price *
                                    item.quantity;

                                return (
                                    <div
                                        key={item.id}
                                        className="flex gap-4 px-5 py-5"
                                    >
                                        {/* Imagen */}
                                        <Link
                                            to={detailPath}
                                            onClick={
                                                onClose
                                            }
                                            className="flex h-24 w-24 shrink-0 items-center justify-center bg-[#080B0D] p-2"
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
                                                <span className="text-[10px] text-gray-600">
                                                    Sin imagen
                                                </span>
                                            )}
                                        </Link>

                                        {/* Información */}
                                        <div className="min-w-0 flex-1">

                                            {/* Tipo + eliminar */}
                                            <div className="flex items-start justify-between gap-3">

                                                <div className="min-w-0 flex-1">

                                                    <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.15em] text-yellow-400">
                                                        {item.type ===
                                                        "single"
                                                            ? "Single"
                                                            : "Producto sellado"}
                                                    </p>

                                                    <Link
                                                        to={
                                                            detailPath
                                                        }
                                                        onClick={
                                                            onClose
                                                        }
                                                        className="line-clamp-2 text-sm font-bold leading-5 text-gray-200 transition-colors hover:text-yellow-400"
                                                    >
                                                        {
                                                            item.name
                                                        }
                                                    </Link>
                                                </div>

                                                {/* Eliminar producto */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeItem(
                                                            item.id
                                                        )
                                                    }
                                                    aria-label={`Eliminar ${item.name} del carrito`}
                                                    title="Eliminar producto"
                                                    className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/10 text-gray-500 transition-colors hover:border-red-400/50 hover:text-red-400"
                                                >
                                                    <Trash2
                                                        size={
                                                            14
                                                        }
                                                    />
                                                </button>
                                            </div>

                                            {/* Idioma */}
                                            {item.language && (
                                                <div className="mt-2">

                                                    <span className="border border-white/10 px-2 py-1 text-[9px] font-bold uppercase text-gray-400">
                                                        {
                                                            item.language
                                                        }
                                                    </span>
                                                </div>
                                            )}

                                            {/* ================================= */}
                                            {/* CANTIDAD */}
                                            {/* ================================= */}

                                            <div className="mt-3">

                                                <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-gray-500">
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
                                                        aria-label={`Disminuir cantidad de ${item.name}`}
                                                        className="flex h-8 w-8 items-center justify-center text-gray-300 transition-colors hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-30"
                                                    >
                                                        <Minus
                                                            size={
                                                                13
                                                            }
                                                        />
                                                    </button>

                                                    <span className="flex h-8 min-w-9 items-center justify-center border-x border-white/10 text-xs font-bold text-white">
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
                                                        aria-label={`Aumentar cantidad de ${item.name}`}
                                                        className="flex h-8 w-8 items-center justify-center text-gray-300 transition-colors hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-30"
                                                    >
                                                        <Plus
                                                            size={
                                                                13
                                                            }
                                                        />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Subtotal producto */}
                                            <p className="mt-3 text-sm font-black text-yellow-400">
                                                {itemTotal.toLocaleString(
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
                                );
                            })}
                        </div>
                    ) : (
                        /* ================================= */
                        /* CARRITO VACÍO */
                        /* ================================= */

                        <div className="flex h-full min-h-[350px] flex-col items-center justify-center px-8 text-center">

                            <div className="mb-5 flex h-16 w-16 items-center justify-center border border-white/10 bg-[#101416]">

                                <ShoppingCart
                                    size={28}
                                    className="text-yellow-400"
                                />
                            </div>

                            <h3 className="text-lg font-black uppercase">
                                Carrito vacío
                            </h3>

                            <p className="mt-3 max-w-xs text-sm leading-6 text-gray-500">
                                Todavía no has
                                agregado productos a
                                tu carrito.
                            </p>
                        </div>
                    )}
                </div>

                {/* ================================= */}
                {/* PIE */}
                {/* ================================= */}

                <div className="border-t border-white/10 bg-[#101416] p-5">

                    {/* Subtotal */}
                    <div className="mb-5 flex items-end justify-between gap-4">

                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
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

                    {/* ================================= */}
                    {/* BOTONES */}
                    {/* ================================= */}

                    <div className="grid gap-3">

                        <Link
                            to="/carrito"
                            onClick={onClose}
                            className="flex w-full items-center justify-center bg-yellow-400 px-5 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                        >
                            Ver carrito
                        </Link>

                        <button
                            type="button"
                            onClick={
                                clearCart
                            }
                            disabled={
                                items.length ===
                                0
                            }
                            className="flex w-full items-center justify-center gap-2 border border-white/10 bg-[#080B0D] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:border-red-400/50 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <Trash2
                                size={15}
                            />

                            Vaciar carrito
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};