import { useMemo, useState } from "react";

import { Boxes, Package, Pencil, RotateCcw, Search, Trash2 } from "lucide-react";

import toast from "react-hot-toast";

import { Link } from "react-router-dom";

import { useAdminProducts } from "../../hooks/admin/products/useAdminProducts";
import { useSetAdminProductActive } from "../../hooks/admin/products/useSetAdminProductActive";
import { formatClp } from "../../utils/format";

export const AdminProductsPage = () => {
    // =====================================================
    // PRODUCTOS
    // =====================================================

    const { data: products = [], isLoading, isError } = useAdminProducts();

    // =====================================================
    // QUITAR / REACTIVAR
    // No se borran (tienen historial de inventario y pedidos):
    // se desactivan y dejan de aparecer en la tienda.
    // =====================================================

    const setActive = useSetAdminProductActive();

    const [confirmId, setConfirmId] = useState<string | null>(null);

    const handleSetActive = async (id: string, active: boolean) => {
        try {
            await setActive.mutateAsync({ id, active });

            toast.success(
                active
                    ? "Producto de vuelta a la venta."
                    : "Producto quitado de la venta."
            );
        } catch {
            toast.error("No se pudo actualizar el producto.");
        } finally {
            setConfirmId(null);
        }
    };

    // =====================================================
    // FILTROS
    // =====================================================

    const [search, setSearch] = useState("");

    const [gameFilter, setGameFilter] = useState("all");

    const [typeFilter, setTypeFilter] = useState("all");

    const [statusFilter, setStatusFilter] = useState("all");

    // =====================================================
    // NOMBRE + IMAGEN
    // =====================================================

    const getProductName = (product: (typeof products)[number]) => {
        if (product.type === "single") {
            return product.card?.name ?? "Carta sin nombre";
        }

        return product.sealed_product?.name ?? "Producto sellado sin nombre";
    };

    const getProductImage = (product: (typeof products)[number]) => {
        if (product.type === "single") {
            return product.card?.image_url ?? null;
        }

        return product.sealed_product?.image_url ?? null;
    };

    const getProductGame = (product: (typeof products)[number]) => {
        if (product.type === "single") {
            return product.card?.set?.game ?? null;
        }

        return product.sealed_product?.set?.game ?? null;
    };

    const getProductSet = (product: (typeof products)[number]) => {
        if (product.type === "single") {
            return product.card?.set ?? null;
        }

        return product.sealed_product?.set ?? null;
    };

    const availableGames = useMemo(() => {
        const gamesMap = new Map<string, { id: string; name: string }>();

        products.forEach((product) => {
            const game = getProductGame(product);

            if (game) {
                gamesMap.set(game.id, {
                    id: game.id,
                    name: game.name,
                });
            }
        });

        return Array.from(gamesMap.values()).sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }, [products]);

    // =====================================================
    // FILTRADO
    // =====================================================

    const filteredProducts = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return products.filter((product) => {
            const game = getProductGame(product);

            const matchesGame = gameFilter === "all" || game?.id === gameFilter;

            const matchesType =
                typeFilter === "all" || product.type === typeFilter;

            const matchesStatus =
                statusFilter === "all" ||
                (statusFilter === "active" && product.active) ||
                (statusFilter === "inactive" && !product.active);

            if (!matchesGame || !matchesType || !matchesStatus) {
                return false;
            }

            if (!normalizedSearch) {
                return true;
            }

            const name = getProductName(product).toLowerCase();

            const sku = product.sku?.toLowerCase() ?? "";

            const language = product.language?.toLowerCase() ?? "";

            return (
                name.includes(normalizedSearch) ||
                sku.includes(normalizedSearch) ||
                language.includes(normalizedSearch)
            );
        });
    }, [products, search, gameFilter, typeFilter, statusFilter]);

    // =====================================================
    // ESTADÍSTICAS
    // =====================================================

    const totalProducts = products.length;

    const activeProducts = products.filter((product) => product.active).length;

    const lowStockProducts = products.filter(
        (product) => product.stock > 0 && product.stock <= 3
    ).length;

    const outOfStockProducts = products.filter(
        (product) => product.stock === 0
    ).length;

    const summaryItems = [
        {
            label: "Total productos",
            value: totalProducts,
            icon: Package,
            accent: "er-accent-yellow",
            text: "text-[#fcee0a]",
            code: "PRD.01",
        },
        {
            label: "Activos",
            value: activeProducts,
            icon: Package,
            accent: "er-accent-cyan",
            text: "text-[#00f0ff]",
            code: "PRD.02",
        },
        {
            label: "Stock bajo",
            value: lowStockProducts,
            icon: Boxes,
            accent: "er-accent-yellow",
            text: "text-[#fcee0a]",
            code: "INV.03",
        },
        {
            label: "Sin stock",
            value: outOfStockProducts,
            icon: Boxes,
            accent: "er-accent-pink",
            text: "text-[#ff2a6d]",
            code: "INV.04",
        },
    ];

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const th =
        "er-mono px-5 py-4 text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70";

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando productos
                    <span className="er-blink">_</span>
                </p>
            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (isError) {
        return (
            <section className="er-root">

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar los productos.
                        </p>

                        <p className="er-mono mt-2 text-xs text-gray-500">
                            Revisa la consola y las políticas RLS de Supabase.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="er-root">

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div className="mb-8">
                <div className="flex items-center gap-3">
                    <div className="er-hazard h-3 w-16" />

                    <p className="er-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                        NetRunner // Administración
                    </p>
                </div>

                <h1
                    className="er-glitch mt-3 text-5xl font-bold uppercase tracking-wider text-white sm:text-6xl"
                    data-text="Productos"
                >
                    Productos
                </h1>

                <p className="er-mono mt-3 text-sm text-gray-400">
                    &gt; Gestiona los productos disponibles en NetRunner
                    <span className="er-blink text-[#fcee0a]">_</span>
                </p>
            </div>

            {/* ================================= */}
            {/* RESUMEN */}
            {/* ================================= */}

            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {summaryItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.label}
                            className={`er-frame er-cut ${item.accent}`}
                        >
                            <div className="er-inner er-cut p-5">
                                <div className="flex items-center justify-between">
                                    <Icon size={20} className={item.text} />

                                    <span className="er-mono text-[9px] text-gray-600">
                                        {item.code}
                                    </span>
                                </div>

                                <p className="er-mono mt-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                    {item.label}
                                </p>

                                <p
                                    className={`mt-1 text-4xl font-bold ${item.text}`}
                                >
                                    {item.value}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ================================= */}
            {/* FILTROS */}
            {/* ================================= */}

            <div className="er-frame er-accent-cyan er-cut mb-5">
                <div className="er-inner er-cut grid gap-3 p-4 lg:grid-cols-[1fr_220px_220px_220px]">
                    <div className="relative flex-1">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00f0ff]/60"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Buscar por nombre, SKU o idioma..."
                            className="er-input er-mono er-cut-sm w-full py-3 pl-10 pr-4 text-sm"
                        />
                    </div>

                    <select
                        value={gameFilter}
                        onChange={(event) => setGameFilter(event.target.value)}
                        className="er-input er-mono er-cut-sm px-4 py-3 text-sm uppercase tracking-wider"
                    >
                        <option value="all">Todos los juegos</option>

                        {availableGames.map((game) => (
                            <option key={game.id} value={game.id}>
                                {game.name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={typeFilter}
                        onChange={(event) => setTypeFilter(event.target.value)}
                        className="er-input er-mono er-cut-sm px-4 py-3 text-sm uppercase tracking-wider"
                    >
                        <option value="all">Todos los tipos</option>

                        <option value="single">Singles</option>

                        <option value="sealed">Sellados</option>
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(event.target.value)
                        }
                        className="er-input er-mono er-cut-sm px-4 py-3 text-sm uppercase tracking-wider"
                    >
                        <option value="all">Todos los estados</option>

                        <option value="active">Activos</option>

                        <option value="inactive">Inactivos</option>
                    </select>
                </div>
            </div>

            {/* ================================= */}
            {/* CANTIDAD */}
            {/* ================================= */}

            <p className="er-mono mb-3 text-[11px] uppercase tracking-widest text-gray-500">
                &gt; {filteredProducts.length} producto
                {filteredProducts.length !== 1 ? "s" : ""} encontrado
                {filteredProducts.length !== 1 ? "s" : ""}
            </p>

            {/* ================================= */}
            {/* TABLA */}
            {/* ================================= */}

            <div className="er-frame er-accent-yellow er-cut">
                <div className="er-inner er-cut overflow-x-auto">
                    <table className="w-full min-w-[1350px] border-collapse">
                        <thead>
                            <tr className="border-b border-[#fcee0a]/20 bg-[#fcee0a]/[0.03]">
                                <th className={`${th} text-left`}>Producto</th>

                                <th className={`${th} text-left`}>Juego</th>

                                <th className={`${th} text-left`}>Set</th>

                                <th className={`${th} text-left`}>SKU</th>

                                <th className={`${th} text-left`}>Tipo</th>

                                <th className={`${th} text-left`}>Idioma</th>

                                <th className={`${th} text-left`}>Condición</th>

                                <th className={`${th} text-right`}>Precio</th>

                                <th className={`${th} text-right`}>Stock</th>

                                <th className={`${th} text-left`}>Estado</th>

                                <th className={`${th} text-right`}>Acción</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => {
                                    const name = getProductName(product);

                                    const image = getProductImage(product);

                                    const game = getProductGame(product);

                                    const set = getProductSet(product);

                                    return (
                                        <tr
                                            key={product.id}
                                            className="er-row border-b border-white/5 last:border-b-0"
                                        >
                                            {/* PRODUCTO */}

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="er-cut-sm flex h-16 w-16 shrink-0 items-center justify-center bg-[#07070d] p-2 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                                                        {image ? (
                                                            <img
                                                                src={image}
                                                                alt={name}
                                                                className="h-full w-full object-contain"
                                                            />
                                                        ) : (
                                                            <Package
                                                                size={20}
                                                                className="text-gray-700"
                                                            />
                                                        )}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="max-w-[300px] truncate text-base font-semibold uppercase tracking-wide text-gray-200">
                                                            {name}
                                                        </p>

                                                        <p className="er-mono mt-1 text-[10px] text-gray-600">
                                                            {product.id
                                                                .slice(0, 8)
                                                                .toUpperCase()}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* JUEGO */}

                                            <td className="px-5 py-4">
                                                <p className="text-sm font-semibold uppercase tracking-wide text-[#00f0ff]">
                                                    {game?.name ?? "—"}
                                                </p>
                                            </td>

                                            {/* SET */}

                                            <td className="px-5 py-4">
                                                <p className="text-sm font-medium text-gray-300">
                                                    {set?.name ?? "—"}
                                                </p>

                                                {set?.code && (
                                                    <p className="er-mono mt-1 text-[10px] text-gray-600">
                                                        {set.code}
                                                    </p>
                                                )}
                                            </td>

                                            {/* SKU */}

                                            <td className="px-5 py-4">
                                                <p className="er-mono text-xs text-gray-400">
                                                    {product.sku ?? "—"}
                                                </p>
                                            </td>

                                            {/* TIPO */}

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`er-cut-sm er-mono inline-flex px-3 py-1 text-[10px] uppercase tracking-widest ${
                                                        product.type ===
                                                        "single"
                                                            ? "bg-[#00f0ff]/10 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)]"
                                                            : "bg-[#ff2a6d]/10 text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]"
                                                    }`}
                                                >
                                                    {product.type === "single"
                                                        ? "Single"
                                                        : "Sellado"}
                                                </span>
                                            </td>

                                            {/* IDIOMA */}

                                            <td className="px-5 py-4">
                                                <p className="er-mono text-xs uppercase text-gray-400">
                                                    {product.language ?? "—"}
                                                </p>
                                            </td>

                                            {/* CONDICIÓN (solo singles) */}

                                            <td className="px-5 py-4">
                                                <p className="er-mono text-xs uppercase text-gray-400">
                                                    {product.condition ?? "—"}
                                                </p>
                                            </td>

                                            {/* PRECIO */}

                                            <td className="px-5 py-4 text-right">
                                                <p className="text-xl font-bold text-[#fcee0a]">
                                                    {formatClp(
                                                        product.price
                                                    )}
                                                </p>
                                            </td>

                                            {/* STOCK */}

                                            <td className="px-5 py-4 text-right">
                                                <p
                                                    className={`text-2xl font-bold ${
                                                        product.stock === 0
                                                            ? "text-[#ff2a6d]"
                                                            : product.stock <= 3
                                                              ? "text-[#fcee0a]"
                                                              : "text-gray-300"
                                                    }`}
                                                >
                                                    {product.stock}
                                                </p>
                                            </td>

                                            {/* ESTADO */}

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`er-cut-sm er-mono inline-flex px-3 py-1 text-[10px] uppercase tracking-widest ${
                                                        product.active
                                                            ? "bg-[#39ff88]/10 text-[#39ff88] shadow-[inset_0_0_0_1px_rgba(57,255,136,0.5)]"
                                                            : "bg-[#ff2a6d]/10 text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]"
                                                    }`}
                                                >
                                                    {product.active
                                                        ? "Activo"
                                                        : "Inactivo"}
                                                </span>
                                            </td>

                                            {/* ACCIÓN */}

                                            <td className="px-5 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    {confirmId === product.id ? (
                                                        <span className="flex items-center gap-2">
                                                            <span className="er-mono whitespace-nowrap text-[10px] uppercase tracking-widest text-[#ff2a6d]">
                                                                ¿Quitar de la venta?
                                                            </span>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleSetActive(
                                                                        product.id,
                                                                        false
                                                                    )
                                                                }
                                                                disabled={
                                                                    setActive.isPending
                                                                }
                                                                className="er-cut-sm er-mono bg-[#ff2a6d] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black disabled:opacity-50"
                                                            >
                                                                Sí
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setConfirmId(
                                                                        null
                                                                    )
                                                                }
                                                                className="er-mono px-1.5 py-1.5 text-[10px] uppercase tracking-widest text-gray-500 hover:text-white"
                                                            >
                                                                No
                                                            </button>
                                                        </span>
                                                    ) : product.active ? (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setConfirmId(
                                                                    product.id
                                                                )
                                                            }
                                                            className="er-mono inline-flex items-center gap-2 whitespace-nowrap px-2 py-1.5 text-[10px] uppercase tracking-widest text-[#ff2a6d] transition-colors hover:text-white"
                                                        >
                                                            <Trash2 size={13} />
                                                            Quitar
                                                        </button>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleSetActive(
                                                                    product.id,
                                                                    true
                                                                )
                                                            }
                                                            disabled={
                                                                setActive.isPending
                                                            }
                                                            className="er-mono inline-flex items-center gap-2 whitespace-nowrap px-2 py-1.5 text-[10px] uppercase tracking-widest text-[#39ff88] transition-colors hover:text-white disabled:opacity-50"
                                                        >
                                                            <RotateCcw size={13} />
                                                            Reactivar
                                                        </button>
                                                    )}

                                                    <Link
                                                        to={`/admin/productos/${product.id}/editar`}
                                                        className="er-cut-sm er-mono inline-flex items-center gap-2 bg-[#fcee0a] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#00f0ff]"
                                                    >
                                                        <Pencil size={13} />

                                                        Editar
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td
                                        colSpan={11}
                                        className="px-5 py-16 text-center"
                                    >
                                        <Package
                                            size={30}
                                            className="mx-auto text-gray-700"
                                        />

                                        <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                                            No encontramos productos
                                        </p>

                                        <p className="er-mono mt-2 text-xs text-gray-600">
                                            &gt; Prueba con otros filtros
                                            <span className="er-blink">_</span>
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ================================= */}
            {/* FRANJA INFERIOR */}
            {/* ================================= */}

            <div className="mt-8 flex items-center gap-3">
                <div className="er-hazard h-2 w-24" />

                <div className="h-px flex-1 bg-gradient-to-r from-[#fcee0a]/40 to-transparent" />

                <p className="er-mono text-[9px] uppercase tracking-[0.3em] text-gray-600">
                    NetRunner · Night City Ops
                </p>
            </div>
        </section>
    );
};
