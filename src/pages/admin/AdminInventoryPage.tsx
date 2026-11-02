import { useEffect, useMemo, useState } from "react";

import {
    ArrowDown,
    ArrowUp,
    Boxes,
    History,
    ImageIcon,
    Minus,
    Package,
    Plus,
    Search,
    X,
} from "lucide-react";

import toast from "react-hot-toast";

import { useSearchParams } from "react-router-dom";

import { useAdminProducts } from "../../hooks/admin/products/useAdminProducts";

import { useAdminInventoryMovements } from "../../hooks/admin/inventory/useAdminInventoryMovements";

import { useAdjustAdminStock } from "../../hooks/admin/inventory/useAdjustAdminStock";

export const AdminInventoryPage = () => {
    // =====================================================
    // DATOS
    // =====================================================

    const {
        data: products = [],
        isLoading: isProductsLoading,
        isError: isProductsError,
    } = useAdminProducts();

    const { data: movements = [], isLoading: isMovementsLoading } =
        useAdminInventoryMovements();

    const adjustStock = useAdjustAdminStock();

    // =====================================================
    // FILTROS
    // =====================================================

    const [search, setSearch] = useState("");

    const [stockFilter, setStockFilter] = useState("all");

    const [typeFilter, setTypeFilter] = useState("all");

    // =====================================================
    // AJUSTE
    // =====================================================

    // ?producto=<id> (desde el dashboard) abre el ajuste de
    // ese producto al llegar
    const [searchParams, setSearchParams] = useSearchParams();

    const [selectedProductId, setSelectedProductId] = useState<string | null>(
        () => searchParams.get("producto")
    );

    // Se quita el parámetro para que al recargar no se reabra
    useEffect(() => {
        if (searchParams.has("producto")) {
            setSearchParams({}, { replace: true });
        }
    }, [searchParams, setSearchParams]);

    const [direction, setDirection] = useState<"in" | "out">("in");

    const [quantity, setQuantity] = useState("");

    const [reason, setReason] = useState("");

    const selectedProduct =
        products.find((product) => product.id === selectedProductId) ?? null;

    // =====================================================
    // PRODUCT HELPERS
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

    const getMovementProductName = (movement: (typeof movements)[number]) => {
        if (movement.product?.type === "single") {
            return movement.product?.card?.name ?? "Carta";
        }

        return movement.product?.sealed_product?.name ?? "Producto sellado";
    };

    // =====================================================
    // TIPO DE MOVIMIENTO
    // =====================================================

    const getMovementLabel = (movementType: string, quantityDelta: number) => {
        switch (movementType) {
            case "reservation":
                return {
                    label: "Reserva",
                    className:
                        "bg-[#4d7cff]/10 text-[#7fa0ff] shadow-[inset_0_0_0_1px_rgba(77,124,255,0.5)]",
                };

            case "cancellation":
                return {
                    label: "Cancelación",
                    className:
                        "bg-[#b46cff]/10 text-[#c58fff] shadow-[inset_0_0_0_1px_rgba(180,108,255,0.5)]",
                };

            case "sale":
                return {
                    label: "Venta",
                    className:
                        "bg-[#39ff88]/10 text-[#39ff88] shadow-[inset_0_0_0_1px_rgba(57,255,136,0.5)]",
                };

            case "purchase":
                return {
                    label: "Reposición",
                    className:
                        "bg-[#00f0ff]/10 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)]",
                };

            case "return":
                return {
                    label: "Devolución",
                    className:
                        "bg-[#ff9a1f]/10 text-[#ff9a1f] shadow-[inset_0_0_0_1px_rgba(255,154,31,0.5)]",
                };

            case "manual_adjustment":
                return {
                    label:
                        quantityDelta > 0 ? "Entrada manual" : "Salida manual",
                    className:
                        quantityDelta > 0
                            ? "bg-[#39ff88]/10 text-[#39ff88] shadow-[inset_0_0_0_1px_rgba(57,255,136,0.5)]"
                            : "bg-[#ff2a6d]/10 text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]",
                };

            default:
                return {
                    label: "Movimiento",
                    className:
                        "bg-white/5 text-gray-400 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]",
                };
        }
    };

    // =====================================================
    // ESTADÍSTICAS
    // =====================================================

    const totalProducts = products.length;

    const totalUnits = products.reduce(
        (total, product) => total + product.stock,
        0
    );

    const lowStock = products.filter(
        (product) => product.stock > 0 && product.stock <= 3
    ).length;

    const outOfStock = products.filter((product) => product.stock === 0).length;

    const summaryItems = [
        {
            label: "Productos",
            value: totalProducts,
            icon: Package,
            accent: "er-accent-yellow",
            text: "text-[#fcee0a]",
            code: "INV.01",
        },
        {
            label: "Unidades totales",
            value: totalUnits,
            icon: Boxes,
            accent: "er-accent-cyan",
            text: "text-[#00f0ff]",
            code: "INV.02",
        },
        {
            label: "Stock bajo",
            value: lowStock,
            icon: Boxes,
            accent: "er-accent-yellow",
            text: "text-[#fcee0a]",
            code: "INV.03",
        },
        {
            label: "Sin stock",
            value: outOfStock,
            icon: Boxes,
            accent: "er-accent-pink",
            text: "text-[#ff2a6d]",
            code: "INV.04",
        },
    ];

    // =====================================================
    // FILTRADO
    // =====================================================

    const filteredProducts = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return products.filter((product) => {
            if (typeFilter !== "all" && product.type !== typeFilter) {
                return false;
            }

            if (stockFilter === "out" && product.stock !== 0) {
                return false;
            }

            if (
                stockFilter === "low" &&
                !(product.stock > 0 && product.stock <= 3)
            ) {
                return false;
            }

            if (stockFilter === "available" && product.stock <= 0) {
                return false;
            }

            if (!normalizedSearch) {
                return true;
            }

            const name = getProductName(product).toLowerCase();

            const sku = product.sku?.toLowerCase() ?? "";

            return (
                name.includes(normalizedSearch) || sku.includes(normalizedSearch)
            );
        });
    }, [products, search, typeFilter, stockFilter]);

    // =====================================================
    // ABRIR AJUSTE
    // =====================================================

    const openAdjustment = (
        productId: string,
        selectedDirection: "in" | "out"
    ) => {
        setSelectedProductId(productId);

        setDirection(selectedDirection);

        setQuantity("");
        setReason("");
    };

    const closeAdjustment = () => {
        setSelectedProductId(null);

        setQuantity("");
        setReason("");

        setDirection("in");
    };

    // =====================================================
    // GUARDAR AJUSTE
    // =====================================================

    const handleAdjust = async () => {
        if (!selectedProduct) {
            return;
        }

        const normalizedQuantity = Number(quantity);

        if (!Number.isInteger(normalizedQuantity) || normalizedQuantity <= 0) {
            toast.error("La cantidad debe ser un número entero mayor a 0.");

            return;
        }

        if (reason.trim().length < 3) {
            toast.error("Ingresa el motivo del ajuste.");

            return;
        }

        const quantityDelta =
            direction === "in" ? normalizedQuantity : -normalizedQuantity;

        if (direction === "out" && normalizedQuantity > selectedProduct.stock) {
            toast.error(
                `No puedes descontar más de ${selectedProduct.stock} unidades.`
            );

            return;
        }

        try {
            await adjustStock.mutateAsync({
                productId: selectedProduct.id,
                quantityDelta,
                reason: reason.trim(),
            });

            toast.success(
                direction === "in"
                    ? "Stock agregado correctamente."
                    : "Stock descontado correctamente."
            );

            closeAdjustment();
        } catch (error) {
            console.error(error);

            toast.error("No se pudo ajustar el inventario.");
        }
    };

    // =====================================================
    // FECHA
    // =====================================================

    const formatDate = (value: string) => {
        return new Date(value).toLocaleString("es-CL", {
            dateStyle: "short",
            timeStyle: "short",
        });
    };

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const th =
        "er-mono px-5 py-4 text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const labelClass =
        "er-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const stockColor = (stock: number) =>
        stock === 0
            ? "text-[#ff2a6d]"
            : stock <= 3
              ? "text-[#fcee0a]"
              : "text-white";

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isProductsLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando inventario
                    <span className="er-blink">_</span>
                </p>
            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (isProductsError) {
        return (
            <section className="er-root">

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar el inventario.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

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
                    data-text="Inventario"
                >
                    Inventario
                </h1>

                <p className="er-mono mt-3 text-sm text-gray-400">
                    &gt; Controla las existencias y registra cada movimiento de
                    stock de NetRunner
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
            {/* AJUSTE */}
            {/* ================================= */}

            {selectedProduct && (
                <div
                    className={`er-frame er-cut mb-7 ${
                        direction === "in" ? "er-accent-cyan" : "er-accent-pink"
                    }`}
                >
                    <div className="er-inner er-cut p-6">
                        <div className="flex items-start justify-between gap-5">
                            <div>
                                <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Ajuste de inventario
                                </p>

                                <h2 className="mt-2 text-3xl font-bold uppercase tracking-wide text-white">
                                    {getProductName(selectedProduct)}
                                </h2>

                                <p className="er-mono mt-1 text-xs text-gray-500">
                                    {selectedProduct.sku ?? "Sin SKU"}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeAdjustment}
                                aria-label="Cerrar ajuste"
                                className="text-gray-600 transition-colors hover:text-[#ff2a6d]"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="mt-6 grid gap-5 lg:grid-cols-4">
                            <div>
                                <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                    Stock actual
                                </p>

                                <p
                                    className={`mt-1 text-5xl font-bold ${stockColor(
                                        selectedProduct.stock
                                    )}`}
                                >
                                    {selectedProduct.stock}
                                </p>
                            </div>

                            <label>
                                <span className={labelClass}>Movimiento</span>

                                <select
                                    value={direction}
                                    onChange={(event) =>
                                        setDirection(
                                            event.target.value as "in" | "out"
                                        )
                                    }
                                    className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm uppercase tracking-wider"
                                >
                                    <option value="in">Agregar stock</option>

                                    <option value="out">Descontar stock</option>
                                </select>
                            </label>

                            <label>
                                <span className={labelClass}>Cantidad</span>

                                <input
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={quantity}
                                    onChange={(event) =>
                                        setQuantity(event.target.value)
                                    }
                                    className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm"
                                />
                            </label>

                            <div className="flex items-end">
                                <button
                                    type="button"
                                    onClick={handleAdjust}
                                    disabled={adjustStock.isPending}
                                    className="er-btn-primary er-cut-sm flex w-full items-center justify-center gap-2 px-5 py-3 text-base font-bold uppercase tracking-widest"
                                >
                                    {direction === "in" ? (
                                        <Plus size={15} />
                                    ) : (
                                        <Minus size={15} />
                                    )}

                                    {adjustStock.isPending
                                        ? "Guardando..."
                                        : "Aplicar"}
                                </button>
                            </div>
                        </div>

                        <label className="mt-5 block">
                            <span className={labelClass}>Motivo</span>

                            <textarea
                                value={reason}
                                onChange={(event) =>
                                    setReason(event.target.value)
                                }
                                rows={3}
                                placeholder="Ej: Reposición de proveedor, producto dañado, corrección de inventario..."
                                className="er-input er-mono er-cut-sm mt-2 w-full resize-none px-4 py-3 text-sm"
                            />
                        </label>
                    </div>
                </div>
            )}

            {/* ================================= */}
            {/* FILTROS */}
            {/* ================================= */}

            <div className="er-frame er-accent-cyan er-cut mb-5">
                <div className="er-inner er-cut grid gap-3 p-4 lg:grid-cols-[1fr_220px_220px]">
                    <div className="relative">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00f0ff]/60"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Buscar producto o SKU..."
                            className="er-input er-mono er-cut-sm w-full py-3 pl-10 pr-4 text-sm"
                        />
                    </div>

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
                        value={stockFilter}
                        onChange={(event) => setStockFilter(event.target.value)}
                        className="er-input er-mono er-cut-sm px-4 py-3 text-sm uppercase tracking-wider"
                    >
                        <option value="all">Todo el stock</option>

                        <option value="available">Con stock</option>

                        <option value="low">Stock bajo</option>

                        <option value="out">Sin stock</option>
                    </select>
                </div>
            </div>

            {/* ================================= */}
            {/* PRODUCTOS */}
            {/* ================================= */}

            <div className="er-frame er-accent-yellow er-cut">
                <div className="er-inner er-cut overflow-x-auto">
                    <table className="w-full min-w-[900px]">
                        <thead>
                            <tr className="border-b border-[#fcee0a]/20 bg-[#fcee0a]/[0.03]">
                                <th className={`${th} text-left`}>Producto</th>

                                <th className={`${th} text-left`}>SKU</th>

                                <th className={`${th} text-left`}>Tipo</th>

                                <th className={`${th} text-right`}>Stock</th>

                                <th className={`${th} text-right`}>
                                    Movimiento
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => {
                                    const name = getProductName(product);

                                    const image = getProductImage(product);

                                    return (
                                        <tr
                                            key={product.id}
                                            className="er-row border-b border-white/5 last:border-0"
                                        >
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
                                                            <ImageIcon
                                                                size={20}
                                                                className="text-gray-700"
                                                            />
                                                        )}
                                                    </div>

                                                    <p className="text-base font-semibold uppercase tracking-wide text-gray-200">
                                                        {name}
                                                    </p>
                                                </div>
                                            </td>

                                            <td className="er-mono px-5 py-4 text-xs text-gray-400">
                                                {product.sku ?? "—"}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`er-cut-sm er-mono inline-flex px-3 py-1 text-[10px] uppercase tracking-widest ${
                                                        product.type ===
                                                        "single"
                                                            ? "bg-[#00f0ff]/10 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)]"
                                                            : "bg-[#ff2a6d]/10 text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]"
                                                    }`}
                                                >
                                                    {product.type}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 text-right">
                                                <span
                                                    className={`text-3xl font-bold ${stockColor(
                                                        product.stock
                                                    )}`}
                                                >
                                                    {product.stock}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openAdjustment(
                                                                product.id,
                                                                "in"
                                                            )
                                                        }
                                                        className="er-cut-sm er-mono inline-flex items-center gap-2 px-3 py-2 text-[10px] uppercase tracking-widest text-[#39ff88] shadow-[inset_0_0_0_1px_rgba(57,255,136,0.5)] transition-colors hover:bg-[#39ff88]/10"
                                                    >
                                                        <ArrowUp size={13} />

                                                        Entrada
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openAdjustment(
                                                                product.id,
                                                                "out"
                                                            )
                                                        }
                                                        disabled={
                                                            product.stock === 0
                                                        }
                                                        className="er-cut-sm er-mono inline-flex items-center gap-2 px-3 py-2 text-[10px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)] transition-colors hover:bg-[#ff2a6d]/10 disabled:cursor-not-allowed disabled:opacity-30"
                                                    >
                                                        <ArrowDown size={13} />

                                                        Salida
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-5 py-14 text-center"
                                    >
                                        <Boxes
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
            {/* HISTORIAL */}
            {/* ================================= */}

            <div className="er-frame er-accent-cyan er-cut mt-8">
                <div className="er-inner er-cut">
                    <div className="flex items-center gap-3 border-b border-[#00f0ff]/20 p-5">
                        <History size={18} className="text-[#00f0ff]" />

                        <div>
                            <h2 className="text-xl font-bold uppercase tracking-wider text-white">
                                Últimos movimientos
                            </h2>

                            <p className="er-mono mt-1 text-[11px] text-gray-500">
                                Historial reciente de movimientos de
                                inventario.
                            </p>
                        </div>
                    </div>

                    {isMovementsLoading ? (
                        <p className="er-mono p-6 text-sm text-[#00f0ff]">
                            &gt; Cargando movimientos
                            <span className="er-blink">_</span>
                        </p>
                    ) : movements.length > 0 ? (
                        <div className="divide-y divide-white/5">
                            {movements.map((movement) => {
                                const movementLabel = getMovementLabel(
                                    movement.movement_type,
                                    movement.quantity_delta
                                );

                                return (
                                    <div
                                        key={movement.id}
                                        className="grid gap-5 p-5 transition-colors hover:bg-[#00f0ff]/[0.03] md:grid-cols-[1fr_130px_150px_180px]"
                                    >
                                        {/* PRODUCTO + TIPO */}

                                        <div>
                                            <div className="flex flex-wrap items-center gap-3">
                                                <p className="text-base font-semibold uppercase tracking-wide text-gray-200">
                                                    {getMovementProductName(
                                                        movement
                                                    )}
                                                </p>

                                                <span
                                                    className={`er-cut-sm er-mono px-3 py-1 text-[10px] uppercase tracking-widest ${movementLabel.className}`}
                                                >
                                                    {movementLabel.label}
                                                </span>
                                            </div>

                                            <p className="er-mono mt-2 text-xs text-gray-500">
                                                {movement.reason ??
                                                    "Sin motivo"}
                                            </p>
                                        </div>

                                        {/* CAMBIO */}

                                        <div>
                                            <p className="er-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                                Cambio
                                            </p>

                                            <p
                                                className={`mt-1 text-3xl font-bold ${
                                                    movement.quantity_delta > 0
                                                        ? "text-[#39ff88]"
                                                        : "text-[#ff2a6d]"
                                                }`}
                                            >
                                                {movement.quantity_delta > 0
                                                    ? "+"
                                                    : ""}
                                                {movement.quantity_delta}
                                            </p>
                                        </div>

                                        {/* STOCK */}

                                        <div>
                                            <p className="er-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                                Stock
                                            </p>

                                            <p className="er-mono mt-2 text-sm text-gray-300">
                                                {movement.previous_stock}
                                                {" → "}
                                                {movement.new_stock}
                                            </p>
                                        </div>

                                        {/* FECHA */}

                                        <div>
                                            <p className="er-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                                Fecha
                                            </p>

                                            <p className="er-mono mt-2 text-xs text-gray-500">
                                                {formatDate(movement.created_at)}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="er-mono p-8 text-center text-sm text-gray-500">
                            &gt; Todavía no existen movimientos de inventario
                            <span className="er-blink">_</span>
                        </p>
                    )}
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
