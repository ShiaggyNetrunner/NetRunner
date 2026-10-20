import { useState } from "react";

import { NavLink } from "react-router-dom";

import {
    Search,
    UserRound,
    Heart,
    ShoppingCart,
} from "lucide-react";

import { navbarLinks } from "../../constants/links";
import { Logo } from "./Logo";
import { CartDrawer } from "./CartDrawer";

import { useCartStore } from "../../store/cart.store";
import { useAuthStore } from "../../store/auth.store";

export const Navbar = () => {
    const [
        isCartOpen,
        setIsCartOpen,
    ] = useState(false);

    // =====================================================
    // AUTENTICACIÓN
    // =====================================================

    const user = useAuthStore(
        (state) => state.user
    );

    const isAuthLoading = useAuthStore(
        (state) => state.isLoading
    );

    // =====================================================
    // CARRITO
    // =====================================================

    const totalItems = useCartStore(
        (state) =>
            state.items.reduce(
                (total, item) =>
                    total + item.quantity,
                0
            )
    );

    return (
        <>
            <header className="relative border-b border-yellow-400/70 bg-[#080B0D] text-white shadow-[0_4px_24px_rgba(245,245,0,0.08)]">

                {/* Línea neón superior */}
                <div className="h-1 bg-yellow-400 shadow-[0_0_12px_#F5F500]" />

                <div className="mx-auto flex min-h-20 max-w-[1600px] items-center justify-between gap-6 px-5 py-4 lg:px-12">

                    {/* ================================= */}
                    {/* LOGO */}
                    {/* ================================= */}

                    <div className="shrink-0">
                        <Logo />
                    </div>

                    {/* ================================= */}
                    {/* NAVEGACIÓN */}
                    {/* ================================= */}

                    <nav className="hidden items-center gap-7 md:flex">
                        {navbarLinks.map(
                            (link) => (
                                <NavLink
                                    key={
                                        link.id
                                    }
                                    to={
                                        link.href
                                    }
                                    className={({
                                        isActive,
                                    }) =>
                                        `py-2 text-sm font-bold uppercase tracking-wider transition-colors duration-200 ${
                                            isActive
                                                ? "text-yellow-300"
                                                : "text-gray-300 hover:text-yellow-300"
                                        }`
                                    }
                                >
                                    {
                                        link.name
                                    }
                                </NavLink>
                            )
                        )}
                    </nav>

                    {/* ================================= */}
                    {/* BÚSQUEDA E ICONOS */}
                    {/* ================================= */}

                    <div className="flex items-center gap-4">

                        {/* Buscador */}
                        <label className="hidden items-center gap-2 rounded-full border border-yellow-400/60 px-3 py-2 transition-colors focus-within:border-yellow-300 lg:flex">

                            <Search
                                size={17}
                                className="text-yellow-300"
                            />

                            <input
                                type="search"
                                placeholder="Estoy buscando..."
                                className="w-32 bg-transparent text-sm text-white outline-none placeholder:text-gray-500 xl:w-40"
                            />
                        </label>

                        {/* ================================= */}
                        {/* CUENTA */}
                        {/* ================================= */}

                        <NavLink
                            to={
                                user
                                    ? "/mi-cuenta"
                                    : "/login"
                            }
                            aria-label={
                                user
                                    ? "Mi cuenta"
                                    : "Iniciar sesión"
                            }
                            className={({ isActive }) =>
                                `relative transition-colors ${
                                    isActive
                                        ? "text-yellow-300"
                                        : "text-gray-300 hover:text-yellow-300"
                                } ${
                                    isAuthLoading
                                        ? "pointer-events-none opacity-50"
                                        : ""
                                }`
                            }
                        >
                            <UserRound
                                size={21}
                            />

                            {/* Indicador de sesión iniciada */}
                            {user && (
                                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-yellow-400" />
                            )}
                        </NavLink>

                        {/* ================================= */}
                        {/* FAVORITOS */}
                        {/* ================================= */}

                        <button
                            type="button"
                            aria-label="Favoritos"
                            className="text-gray-300 transition-colors hover:text-yellow-300"
                        >
                            <Heart
                                size={21}
                            />
                        </button>

                        {/* ================================= */}
                        {/* CARRITO */}
                        {/* ================================= */}

                        <button
                            type="button"
                            onClick={() =>
                                setIsCartOpen(
                                    true
                                )
                            }
                            aria-label={`Carrito con ${totalItems} productos`}
                            aria-expanded={
                                isCartOpen
                            }
                            aria-controls="cart-drawer"
                            className="relative text-gray-300 transition-colors hover:text-yellow-300"
                        >
                            <ShoppingCart
                                size={21}
                            />

                            {totalItems > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-yellow-400 px-1 text-[10px] font-bold text-black">
                                    {totalItems >
                                    99
                                        ? "99+"
                                        : totalItems}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* ================================= */}
            {/* CARRITO LATERAL */}
            {/* ================================= */}

            <CartDrawer
                isOpen={isCartOpen}
                onClose={() =>
                    setIsCartOpen(
                        false
                    )
                }
            />
        </>
    );
};