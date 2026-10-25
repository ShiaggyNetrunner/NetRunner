import { useState } from "react";

import { NavLink } from "react-router-dom";

import { Search, UserRound, Heart, ShoppingCart } from "lucide-react";

import { navbarLinks } from "../../constants/links";
import { Logo } from "./Logo";
import { CartDrawer } from "./CartDrawer";

import { useCartStore } from "../../store/cart.store";
import { useAuthStore } from "../../store/auth.store";

// ==========================================
// ESTILOS CYBERPUNK: NAVBAR
// Autocontenido (clases er-nav-*) para no chocar con tus estilos.
// Paleta: amarillo #fcee0a · cian #00f0ff · fondo #07070d
// ==========================================

const navbarStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-nav {
    font-family: 'Rajdhani', sans-serif;
}

.er-nav-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

/* Enlaces: barra amarilla que crece desde la izquierda */
.er-nav-link {
    position: relative;
    transition: color 0.15s, text-shadow 0.15s;
}

.er-nav-link::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -2px;
    height: 2px;
    width: 100%;
    background: #fcee0a;
    box-shadow: 0 0 10px rgba(252, 238, 10, 0.7);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.2s;
}

.er-nav-link:hover,
.er-nav-link.is-active {
    color: #fcee0a;
}

.er-nav-link:hover::after,
.er-nav-link.is-active::after {
    transform: scaleX(1);
}

.er-nav-link.is-active {
    text-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
}

/* Buscador: borde cian con esquinas cortadas */
.er-nav-searchwrap {
    transition: filter 0.15s;
}

.er-nav-searchwrap:focus-within {
    filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.5));
}

.er-nav-search {
    padding: 1px;
    background: rgba(0, 240, 255, 0.35);
    clip-path: polygon(
        0 0,
        calc(100% - 10px) 0,
        100% 10px,
        100% 100%,
        10px 100%,
        0 calc(100% - 10px)
    );
    transition: background 0.15s;
}

.er-nav-searchwrap:focus-within .er-nav-search {
    background: #00f0ff;
}

.er-nav-search-inner {
    background: #07070d;
    clip-path: polygon(
        0 0,
        calc(100% - 9px) 0,
        100% 9px,
        100% 100%,
        9px 100%,
        0 calc(100% - 9px)
    );
}

/* Iconos de acciones */
.er-nav-icon {
    position: relative;
    transition: color 0.15s, transform 0.15s, filter 0.15s;
}

.er-nav-icon:hover,
.er-nav-icon.is-active {
    color: #fcee0a;
    transform: translateY(-2px);
    filter: drop-shadow(0 0 8px rgba(252, 238, 10, 0.6));
}

/* Contador del carrito: cuadrado con esquina cortada */
.er-nav-badge {
    clip-path: polygon(
        0 0,
        calc(100% - 4px) 0,
        100% 4px,
        100% 100%,
        4px 100%,
        0 calc(100% - 4px)
    );
}

.er-nav-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

@media (prefers-reduced-motion: reduce) {
    .er-nav-link,
    .er-nav-link::after,
    .er-nav-icon,
    .er-nav-searchwrap {
        transition: none;
    }

    .er-nav-icon:hover,
    .er-nav-icon.is-active {
        transform: none;
    }
}
`;

export const Navbar = () => {
    const [isCartOpen, setIsCartOpen] = useState(false);

    // =====================================================
    // AUTENTICACIÓN
    // =====================================================

    const user = useAuthStore((state) => state.user);

    const isAuthLoading = useAuthStore((state) => state.isLoading);

    // =====================================================
    // CARRITO
    // =====================================================

    const totalItems = useCartStore((state) =>
        state.items.reduce((total, item) => total + item.quantity, 0)
    );

    return (
        <>
            <style>{navbarStyles}</style>

            <header className="er-nav relative border-b border-[#fcee0a]/60 bg-[#07070d] text-white shadow-[0_4px_24px_rgba(252,238,10,0.08)]">
                {/* Línea neón superior */}
                <div className="flex h-1">
                    <div className="flex-1 bg-[#fcee0a] shadow-[0_0_12px_#fcee0a]" />

                    <div className="hidden w-40 bg-[#00f0ff] shadow-[0_0_12px_#00f0ff] sm:block" />

                    <div
                        aria-hidden="true"
                        className="er-nav-hazard hidden w-16 sm:block"
                    />
                </div>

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

                    <nav className="hidden items-center gap-8 md:flex">
                        {navbarLinks.map((link, index) => (
                            <NavLink
                                key={link.id}
                                to={link.href}
                                className={({ isActive }) =>
                                    `er-nav-link flex items-baseline gap-2 py-2 text-lg font-bold uppercase tracking-wider ${
                                        isActive
                                            ? "is-active"
                                            : "text-gray-300"
                                    }`
                                }
                            >
                                <span
                                    aria-hidden="true"
                                    className="er-nav-mono hidden text-[10px] text-[#00f0ff]/70 xl:inline"
                                >
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                {link.name}
                            </NavLink>
                        ))}
                    </nav>

                    {/* ================================= */}
                    {/* BÚSQUEDA E ICONOS */}
                    {/* ================================= */}

                    <div className="flex items-center gap-5">
                        {/* Buscador */}
                        <div className="er-nav-searchwrap hidden lg:block">
                            <label className="er-nav-search flex">
                                <span className="er-nav-search-inner flex items-center gap-2 px-3 py-2">
                                    <Search
                                        size={17}
                                        className="text-[#00f0ff]"
                                    />

                                    <input
                                        type="search"
                                        placeholder="Estoy buscando..."
                                        className="er-nav-mono w-32 bg-transparent text-sm text-white outline-none placeholder:text-gray-500 xl:w-40"
                                    />
                                </span>
                            </label>
                        </div>

                        {/* ================================= */}
                        {/* CUENTA */}
                        {/* ================================= */}

                        <NavLink
                            to={user ? "/mi-cuenta" : "/login"}
                            aria-label={user ? "Mi cuenta" : "Iniciar sesión"}
                            className={({ isActive }) =>
                                `er-nav-icon ${
                                    isActive ? "is-active" : "text-gray-300"
                                } ${
                                    isAuthLoading
                                        ? "pointer-events-none opacity-50"
                                        : ""
                                }`
                            }
                        >
                            <UserRound size={21} />

                            {/* Indicador de sesión iniciada */}
                            {user && (
                                <span className="absolute -right-1 -top-1 h-2 w-2 bg-[#39ff88] shadow-[0_0_6px_#39ff88]" />
                            )}
                        </NavLink>

                        {/* ================================= */}
                        {/* FAVORITOS */}
                        {/* ================================= */}

                        <button
                            type="button"
                            aria-label="Favoritos"
                            className="er-nav-icon text-gray-300"
                        >
                            <Heart size={21} />
                        </button>

                        {/* ================================= */}
                        {/* CARRITO */}
                        {/* ================================= */}

                        <button
                            type="button"
                            onClick={() => setIsCartOpen(true)}
                            aria-label={`Carrito con ${totalItems} productos`}
                            aria-expanded={isCartOpen}
                            aria-controls="cart-drawer"
                            className="er-nav-icon text-gray-300"
                        >
                            <ShoppingCart size={21} />

                            {totalItems > 0 && (
                                <span className="er-nav-badge er-nav-mono absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center bg-[#fcee0a] px-1 text-[10px] font-bold text-black">
                                    {totalItems > 99 ? "99+" : totalItems}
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
                onClose={() => setIsCartOpen(false)}
            />
        </>
    );
};
