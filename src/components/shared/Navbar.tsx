import {
    useEffect,
    useState,
    type FocusEvent,
    type FormEvent,
    type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import { NavLink, useLocation, useNavigate } from "react-router-dom";

import {
    Search,
    UserRound,
    Heart,
    ShoppingCart,
    Menu,
    X,
} from "lucide-react";

import { navbarLinks } from "../../constants/links";
import { Logo } from "./Logo";
import { CartDrawer } from "./CartDrawer";
import { SearchSuggestions } from "./SearchSuggestions";

import { useCartStore } from "../../store/cart.store";
import { useAuthStore } from "../../store/auth.store";
import { useFavorites } from "../../hooks/favorites/useFavorites";

export const Navbar = () => {
    const [isCartOpen, setIsCartOpen] = useState(false);

    // =====================================================
    // MENÚ MÓVIL
    // Se cierra al cambiar de página o con Escape
    // =====================================================

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const { pathname } = useLocation();

    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (!isMenuOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isMenuOpen]);

    // =====================================================
    // BÚSQUEDA
    // Lleva a /buscar?q=... (escritorio y menú móvil)
    // =====================================================

    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState("");

    const [isSearchFocused, setIsSearchFocused] = useState(false);

    // Las sugerencias aparecen desde la segunda letra
    const hasSuggestions = searchTerm.trim().length >= 2;

    const resetSearch = () => {
        setSearchTerm("");
        setIsSearchFocused(false);
        setIsMenuOpen(false);
    };

    const handleSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const value = searchTerm.trim();

        if (!value) {
            return;
        }

        navigate(`/buscar?q=${encodeURIComponent(value)}`);

        resetSearch();

        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
    };

    // Cerrar sugerencias cuando el foco sale del buscador
    const handleSearchBlur = (event: FocusEvent<HTMLFormElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setIsSearchFocused(false);
        }
    };

    // Escape cierra; las flechas recorren campo → sugerencias
    const handleSearchKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
        if (event.key === "Escape") {
            setIsSearchFocused(false);
            return;
        }

        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
            return;
        }

        const container = event.currentTarget;

        const input = container.querySelector<HTMLInputElement>(
            'input[type="search"]'
        );

        const items = Array.from(
            container.querySelectorAll<HTMLElement>("[data-suggest-item]")
        );

        if (!input || items.length === 0) {
            return;
        }

        event.preventDefault();

        const current = items.indexOf(document.activeElement as HTMLElement);

        if (event.key === "ArrowDown") {
            items[Math.min(current + 1, items.length - 1)].focus();
            return;
        }

        // ArrowUp: desde la primera sugerencia vuelve al campo
        if (current <= 0) {
            input.focus();
        } else {
            items[current - 1].focus();
        }
    };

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

    // =====================================================
    // FAVORITOS
    // =====================================================

    const { favoritesCount } = useFavorites();

    return (
        <>
            <header className="nr-root relative z-40 border-b border-[#fcee0a]/60 bg-[#07070d] text-white shadow-[0_4px_24px_rgba(252,238,10,0.08)]">
                {/* Línea neón superior */}
                <div className="flex h-1">
                    <div className="flex-1 bg-[#fcee0a] shadow-[0_0_12px_#fcee0a]" />

                    <div className="hidden w-40 bg-[#00f0ff] shadow-[0_0_12px_#00f0ff] sm:block" />

                    <div
                        aria-hidden="true"
                        className="nr-hazard hidden w-16 sm:block"
                    />
                </div>

                <div className="mx-auto flex min-h-20 max-w-[1600px] items-center justify-between gap-3 px-5 py-4 sm:gap-6 lg:px-12">
                    {/* ================================= */}
                    {/* LOGO */}
                    {/* ================================= */}

                    <div className="shrink-0">
                        <Logo />
                    </div>

                    {/* ================================= */}
                    {/* NAVEGACIÓN */}
                    {/* ================================= */}

                    <nav className="hidden items-center gap-6 xl:flex 2xl:gap-8">
                        {navbarLinks.map((link, index) => (
                            <NavLink
                                key={link.id}
                                to={link.href}
                                className={({ isActive }) =>
                                    `er-nav-link flex items-baseline gap-2 whitespace-nowrap py-2 text-lg font-bold uppercase tracking-wider ${
                                        isActive
                                            ? "is-active"
                                            : "text-gray-300"
                                    }`
                                }
                            >
                                <span
                                    aria-hidden="true"
                                    className="nr-mono hidden text-[10px] text-[#00f0ff]/70 2xl:inline"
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

                    <div className="flex items-center gap-3.5 sm:gap-5">
                        {/* Buscador */}
                        <form
                            role="search"
                            onSubmit={handleSearch}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={handleSearchBlur}
                            onKeyDown={handleSearchKeyDown}
                            className="er-nav-searchwrap relative hidden xl:block"
                        >
                            <label className="er-nav-search flex">
                                <span className="er-nav-search-inner flex items-center gap-2 px-3 py-2">
                                    <Search
                                        size={17}
                                        className="text-[#00f0ff]"
                                    />

                                    <input
                                        type="search"
                                        value={searchTerm}
                                        onChange={(event) =>
                                            setSearchTerm(event.target.value)
                                        }
                                        placeholder="Estoy buscando..."
                                        aria-label="Buscar productos"
                                        autoComplete="off"
                                        className="nr-mono w-32 bg-transparent text-sm text-white outline-none placeholder:text-gray-500 xl:w-40"
                                    />
                                </span>
                            </label>

                            {/* Sugerencias */}
                            {isSearchFocused && hasSuggestions && (
                                <div className="absolute right-0 top-full z-50 mt-2 w-[26rem]">
                                    <SearchSuggestions
                                        query={searchTerm}
                                        onSelect={resetSearch}
                                    />
                                </div>
                            )}
                        </form>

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

                        <NavLink
                            to={user ? "/mi-cuenta/favoritos" : "/login"}
                            aria-label={
                                user
                                    ? `Favoritos: ${favoritesCount} guardados`
                                    : "Favoritos (inicia sesión)"
                            }
                            className={({ isActive }) =>
                                `er-nav-icon ${
                                    isActive && user
                                        ? "is-active"
                                        : "text-gray-300"
                                }`
                            }
                        >
                            <Heart size={21} />

                            {user && favoritesCount > 0 && (
                                <span className="er-nav-badge nr-mono absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center bg-[#ff2a6d] px-1 text-[10px] font-bold text-black">
                                    {favoritesCount > 99 ? "99+" : favoritesCount}
                                </span>
                            )}
                        </NavLink>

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
                                <span className="er-nav-badge nr-mono absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center bg-[#fcee0a] px-1 text-[10px] font-bold text-black">
                                    {totalItems > 99 ? "99+" : totalItems}
                                </span>
                            )}
                        </button>

                        {/* ================================= */}
                        {/* MENÚ MÓVIL (BOTÓN) */}
                        {/* ================================= */}

                        <button
                            type="button"
                            onClick={() => setIsMenuOpen((current) => !current)}
                            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                            className={`er-nav-icon xl:hidden ${
                                isMenuOpen ? "is-active" : "text-gray-300"
                            }`}
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* ================================= */}
                {/* MENÚ MÓVIL (PANEL) */}
                {/* ================================= */}

                {isMenuOpen && (
                    <div
                        id="mobile-menu"
                        className="er-nav-menu absolute inset-x-0 top-full border-b border-[#fcee0a]/60 bg-[#07070d] shadow-[0_12px_40px_rgba(0,0,0,0.6)] xl:hidden"
                    >
                        <div className="mx-auto max-w-[1600px] px-5 pb-6 pt-5 lg:px-12">
                            {/* Buscador + sugerencias (las flechas recorren ambos) */}
                            <div onKeyDown={handleSearchKeyDown}>
                                <form
                                    role="search"
                                    onSubmit={handleSearch}
                                    className="er-nav-searchwrap"
                                >
                                    <label className="er-nav-search flex">
                                        <span className="er-nav-search-inner flex w-full items-center gap-2 px-3 py-3">
                                            <Search
                                                size={17}
                                                className="text-[#00f0ff]"
                                            />

                                            <input
                                                type="search"
                                                value={searchTerm}
                                                onChange={(event) =>
                                                    setSearchTerm(event.target.value)
                                                }
                                                placeholder="Estoy buscando..."
                                                aria-label="Buscar productos"
                                                enterKeyHint="search"
                                                autoComplete="off"
                                                className="nr-mono w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                                            />
                                        </span>
                                    </label>
                                </form>

                                {/* Sugerencias */}
                                {hasSuggestions && (
                                    <div className="mt-3">
                                        <SearchSuggestions
                                            query={searchTerm}
                                            onSelect={resetSearch}
                                        />
                                    </div>
                                )}
                            </div>

                            <p className="nr-mono mb-2 mt-6 text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                // Navegación
                            </p>

                            <nav className="flex flex-col">
                                {navbarLinks.map((link, index) => (
                                    <NavLink
                                        key={link.id}
                                        to={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `er-nav-mlink flex items-baseline gap-3 border-b border-dashed border-white/10 py-3 pl-3 text-2xl font-bold uppercase tracking-wider ${
                                                isActive ? "is-active" : ""
                                            }`
                                        }
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="nr-mono text-[11px] text-[#00f0ff]/70"
                                        >
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        {link.name}
                                    </NavLink>
                                ))}
                            </nav>

                            <div className="mt-5 flex items-center justify-between gap-4">
                                <div
                                    aria-hidden="true"
                                    className="nr-hazard h-2 w-24"
                                />

                                <p className="nr-mono text-[10px] uppercase tracking-[0.2em] text-gray-600">
                                    NetRunner // Menú
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* Fondo oscuro detrás del menú móvil: al tocarlo se cierra */}
            {isMenuOpen && (
                <div
                    aria-hidden="true"
                    onClick={() => setIsMenuOpen(false)}
                    className="fixed inset-0 z-30 bg-black/60 xl:hidden"
                />
            )}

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
