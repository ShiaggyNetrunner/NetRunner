import {
    useMemo,
    useState,
} from "react";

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

import {
    useAdminProducts,
} from "../../hooks/admin/products/useAdminProducts";

import {
    useAdminInventoryMovements,
} from "../../hooks/admin/inventory/useAdminInventoryMovements";

import {
    useAdjustAdminStock,
} from "../../hooks/admin/inventory/useAdjustAdminStock";

export const AdminInventoryPage =
    () => {
        // =====================================================
        // DATOS
        // =====================================================

        const {
            data: products = [],
            isLoading:
                isProductsLoading,
            isError:
                isProductsError,
        } =
            useAdminProducts();

        const {
            data: movements = [],
            isLoading:
                isMovementsLoading,
        } =
            useAdminInventoryMovements();

        const adjustStock =
            useAdjustAdminStock();

        // =====================================================
        // FILTROS
        // =====================================================

        const [
            search,
            setSearch,
        ] = useState("");

        const [
            stockFilter,
            setStockFilter,
        ] = useState(
            "all"
        );

        const [
            typeFilter,
            setTypeFilter,
        ] = useState(
            "all"
        );

        // =====================================================
        // AJUSTE
        // =====================================================

        const [
            selectedProductId,
            setSelectedProductId,
        ] = useState<
            string | null
        >(
            null
        );

        const [
            direction,
            setDirection,
        ] = useState<
            "in" | "out"
        >(
            "in"
        );

        const [
            quantity,
            setQuantity,
        ] = useState("");

        const [
            reason,
            setReason,
        ] = useState("");

        const selectedProduct =
            products.find(
                (
                    product
                ) =>
                    product.id ===
                    selectedProductId
            ) ?? null;

        // =====================================================
        // PRODUCT HELPERS
        // =====================================================

        const getProductName = (
            product:
                (typeof products)[number]
        ) => {
            if (
                product.type ===
                "single"
            ) {
                return (
                    product.card
                        ?.name ??
                    "Carta sin nombre"
                );
            }

            return (
                product
                    .sealed_product
                    ?.name ??
                "Producto sellado sin nombre"
            );
        };

        const getProductImage = (
            product:
                (typeof products)[number]
        ) => {
            if (
                product.type ===
                "single"
            ) {
                return (
                    product.card
                        ?.image_url ??
                    null
                );
            }

            return (
                product
                    .sealed_product
                    ?.image_url ??
                null
            );
        };

        const getMovementProductName = (
            movement:
                (typeof movements)[number]
        ) => {
            if (
                movement.product
                    ?.type ===
                "single"
            ) {
                return (
                    movement.product
                        ?.card
                        ?.name ??
                    "Carta"
                );
            }

            return (
                movement.product
                    ?.sealed_product
                    ?.name ??
                "Producto sellado"
            );
        };

        // =====================================================
        // TIPO DE MOVIMIENTO
        // =====================================================

        const getMovementLabel = (
            movementType: string,
            quantityDelta: number
        ) => {
            switch (
                movementType
            ) {
                case "reservation":
                    return {
                        label:
                            "Reserva",

                        className:
                            "border-blue-400/20 bg-blue-400/5 text-blue-400",
                    };

                case "cancellation":
                    return {
                        label:
                            "Cancelación",

                        className:
                            "border-purple-400/20 bg-purple-400/5 text-purple-400",
                    };

                case "sale":
                    return {
                        label:
                            "Venta",

                        className:
                            "border-green-400/20 bg-green-400/5 text-green-400",
                    };

                case "purchase":
                    return {
                        label:
                            "Reposición",

                        className:
                            "border-cyan-400/20 bg-cyan-400/5 text-cyan-400",
                    };

                case "return":
                    return {
                        label:
                            "Devolución",

                        className:
                            "border-orange-400/20 bg-orange-400/5 text-orange-400",
                    };

                case "manual_adjustment":
                    return {
                        label:
                            quantityDelta >
                            0
                                ? "Entrada manual"
                                : "Salida manual",

                        className:
                            quantityDelta >
                            0
                                ? "border-green-400/20 bg-green-400/5 text-green-400"
                                : "border-red-400/20 bg-red-400/5 text-red-400",
                    };

                default:
                    return {
                        label:
                            "Movimiento",

                        className:
                            "border-white/10 bg-white/[0.02] text-gray-400",
                    };
            }
        };

        // =====================================================
        // ESTADÍSTICAS
        // =====================================================

        const totalProducts =
            products.length;

        const totalUnits =
            products.reduce(
                (
                    total,
                    product
                ) =>
                    total +
                    product.stock,
                0
            );

        const lowStock =
            products.filter(
                (
                    product
                ) =>
                    product.stock >
                        0 &&
                    product.stock <=
                        3
            ).length;

        const outOfStock =
            products.filter(
                (
                    product
                ) =>
                    product.stock ===
                    0
            ).length;

        // =====================================================
        // FILTRADO
        // =====================================================

        const filteredProducts =
            useMemo(
                () => {
                    const normalizedSearch =
                        search
                            .trim()
                            .toLowerCase();

                    return products.filter(
                        (
                            product
                        ) => {
                            if (
                                typeFilter !==
                                    "all" &&
                                product.type !==
                                    typeFilter
                            ) {
                                return false;
                            }

                            if (
                                stockFilter ===
                                    "out" &&
                                product.stock !==
                                    0
                            ) {
                                return false;
                            }

                            if (
                                stockFilter ===
                                    "low" &&
                                !(
                                    product.stock >
                                        0 &&
                                    product.stock <=
                                        3
                                )
                            ) {
                                return false;
                            }

                            if (
                                stockFilter ===
                                    "available" &&
                                product.stock <=
                                    0
                            ) {
                                return false;
                            }

                            if (
                                !normalizedSearch
                            ) {
                                return true;
                            }

                            const name =
                                getProductName(
                                    product
                                ).toLowerCase();

                            const sku =
                                product.sku
                                    ?.toLowerCase() ??
                                "";

                            return (
                                name.includes(
                                    normalizedSearch
                                ) ||
                                sku.includes(
                                    normalizedSearch
                                )
                            );
                        }
                    );
                },
                [
                    products,
                    search,
                    typeFilter,
                    stockFilter,
                ]
            );

        // =====================================================
        // ABRIR AJUSTE
        // =====================================================

        const openAdjustment =
            (
                productId: string,
                selectedDirection:
                    | "in"
                    | "out"
            ) => {
                setSelectedProductId(
                    productId
                );

                setDirection(
                    selectedDirection
                );

                setQuantity("");
                setReason("");
            };

        const closeAdjustment =
            () => {
                setSelectedProductId(
                    null
                );

                setQuantity("");
                setReason("");

                setDirection(
                    "in"
                );
            };

        // =====================================================
        // GUARDAR AJUSTE
        // =====================================================

        const handleAdjust =
            async () => {
                if (
                    !selectedProduct
                ) {
                    return;
                }

                const normalizedQuantity =
                    Number(
                        quantity
                    );

                if (
                    !Number.isInteger(
                        normalizedQuantity
                    ) ||
                    normalizedQuantity <=
                        0
                ) {
                    toast.error(
                        "La cantidad debe ser un número entero mayor a 0."
                    );

                    return;
                }

                if (
                    reason.trim()
                        .length <
                    3
                ) {
                    toast.error(
                        "Ingresa el motivo del ajuste."
                    );

                    return;
                }

                const quantityDelta =
                    direction ===
                    "in"
                        ? normalizedQuantity
                        : -normalizedQuantity;

                if (
                    direction ===
                        "out" &&
                    normalizedQuantity >
                        selectedProduct.stock
                ) {
                    toast.error(
                        `No puedes descontar más de ${selectedProduct.stock} unidades.`
                    );

                    return;
                }

                try {
                    await adjustStock.mutateAsync({
                        productId:
                            selectedProduct.id,

                        quantityDelta,

                        reason:
                            reason.trim(),
                    });

                    toast.success(
                        direction ===
                            "in"
                            ? "Stock agregado correctamente."
                            : "Stock descontado correctamente."
                    );

                    closeAdjustment();
                } catch (
                    error
                ) {
                    console.error(
                        error
                    );

                    toast.error(
                        "No se pudo ajustar el inventario."
                    );
                }
            };

        // =====================================================
        // FECHA
        // =====================================================

        const formatDate =
            (
                value: string
            ) => {
                return new Date(
                    value
                ).toLocaleString(
                    "es-CL",
                    {
                        dateStyle:
                            "short",

                        timeStyle:
                            "short",
                    }
                );
            };

        // =====================================================
        // CARGANDO
        // =====================================================

        if (
            isProductsLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando inventario...
                </p>
            );
        }

        // =====================================================
        // ERROR
        // =====================================================

        if (
            isProductsError
        ) {
            return (
                <div className="border border-red-400/20 bg-red-400/[0.03] p-6">

                    <p className="text-sm font-bold text-red-400">
                        No pudimos cargar el inventario.
                    </p>

                </div>
            );
        }

        return (
            <section>

                {/* ================================= */}
                {/* HEADER */}
                {/* ================================= */}

                <div className="mb-8">

                    <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                        Administración
                    </p>

                    <h1 className="mt-2 text-3xl font-black uppercase">
                        Inventario
                    </h1>

                    <p className="mt-3 text-sm text-gray-500">
                        Controla las existencias y
                        registra cada movimiento de
                        stock de NetRunner.
                    </p>

                </div>

                {/* ================================= */}
                {/* RESUMEN */}
                {/* ================================= */}

                <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <Package
                            size={19}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Productos
                        </p>

                        <p className="mt-2 text-2xl font-black text-white">
                            {
                                totalProducts
                            }
                        </p>

                    </div>

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <Boxes
                            size={19}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Unidades totales
                        </p>

                        <p className="mt-2 text-2xl font-black text-white">
                            {
                                totalUnits
                            }
                        </p>

                    </div>

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <Boxes
                            size={19}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Stock bajo
                        </p>

                        <p className="mt-2 text-2xl font-black text-yellow-400">
                            {
                                lowStock
                            }
                        </p>

                    </div>

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <Boxes
                            size={19}
                            className="text-red-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Sin stock
                        </p>

                        <p className="mt-2 text-2xl font-black text-red-400">
                            {
                                outOfStock
                            }
                        </p>

                    </div>

                </div>

                {/* ================================= */}
                {/* AJUSTE */}
                {/* ================================= */}

                {selectedProduct && (
                    <div className="mb-7 border border-yellow-400/30 bg-[#101416] p-6">

                        <div className="flex items-start justify-between gap-5">

                            <div>

                                <p className="text-[10px] font-black uppercase tracking-wider text-yellow-400">
                                    Ajuste de inventario
                                </p>

                                <h2 className="mt-2 text-lg font-black text-white">
                                    {getProductName(
                                        selectedProduct
                                    )}
                                </h2>

                                <p className="mt-1 font-mono text-xs text-gray-600">
                                    {selectedProduct.sku ??
                                        "Sin SKU"}
                                </p>

                            </div>

                            <button
                                type="button"
                                onClick={
                                    closeAdjustment
                                }
                                className="text-gray-600 hover:text-white"
                            >
                                <X
                                    size={18}
                                />
                            </button>

                        </div>

                        <div className="mt-6 grid gap-5 lg:grid-cols-4">

                            <div>

                                <p className="text-[10px] font-black uppercase text-gray-600">
                                    Stock actual
                                </p>

                                <p className="mt-2 text-3xl font-black text-white">
                                    {
                                        selectedProduct.stock
                                    }
                                </p>

                            </div>

                            <label>

                                <span className="text-[10px] font-black uppercase text-gray-500">
                                    Movimiento
                                </span>

                                <select
                                    value={
                                        direction
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setDirection(
                                            event.target
                                                .value as
                                                | "in"
                                                | "out"
                                        )
                                    }
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
                                >
                                    <option value="in">
                                        Agregar stock
                                    </option>

                                    <option value="out">
                                        Descontar stock
                                    </option>

                                </select>

                            </label>

                            <label>

                                <span className="text-[10px] font-black uppercase text-gray-500">
                                    Cantidad
                                </span>

                                <input
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={
                                        quantity
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setQuantity(
                                            event.target.value
                                        )
                                    }
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none focus:border-yellow-400/50"
                                />

                            </label>

                            <div className="flex items-end">

                                <button
                                    type="button"
                                    onClick={
                                        handleAdjust
                                    }
                                    disabled={
                                        adjustStock.isPending
                                    }
                                    className="flex w-full items-center justify-center gap-2 bg-yellow-400 px-5 py-3 text-xs font-black uppercase tracking-wider text-black hover:bg-yellow-300 disabled:bg-gray-700"
                                >
                                    {direction ===
                                    "in" ? (
                                        <Plus
                                            size={15}
                                        />
                                    ) : (
                                        <Minus
                                            size={15}
                                        />
                                    )}

                                    {adjustStock.isPending
                                        ? "Guardando..."
                                        : "Aplicar"}
                                </button>

                            </div>

                        </div>

                        <label className="mt-5 block">

                            <span className="text-[10px] font-black uppercase text-gray-500">
                                Motivo
                            </span>

                            <textarea
                                value={
                                    reason
                                }
                                onChange={(
                                    event
                                ) =>
                                    setReason(
                                        event.target.value
                                    )
                                }
                                rows={3}
                                placeholder="Ej: Reposición de proveedor, producto dañado, corrección de inventario..."
                                className="mt-2 w-full resize-none border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                            />

                        </label>

                    </div>
                )}

                {/* ================================= */}
                {/* FILTROS */}
                {/* ================================= */}

                <div className="mb-5 grid gap-3 border border-white/10 bg-[#101416] p-4 lg:grid-cols-[1fr_220px_220px]">

                    <div className="relative">

                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600"
                        />

                        <input
                            type="text"
                            value={
                                search
                            }
                            onChange={(
                                event
                            ) =>
                                setSearch(
                                    event.target.value
                                )
                            }
                            placeholder="Buscar producto o SKU..."
                            className="w-full border border-white/10 bg-[#080B0D] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                        />

                    </div>

                    <select
                        value={
                            typeFilter
                        }
                        onChange={(
                            event
                        ) =>
                            setTypeFilter(
                                event.target.value
                            )
                        }
                        className="border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
                    >
                        <option value="all">
                            Todos los tipos
                        </option>

                        <option value="single">
                            Singles
                        </option>

                        <option value="sealed">
                            Sellados
                        </option>

                    </select>

                    <select
                        value={
                            stockFilter
                        }
                        onChange={(
                            event
                        ) =>
                            setStockFilter(
                                event.target.value
                            )
                        }
                        className="border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
                    >
                        <option value="all">
                            Todo el stock
                        </option>

                        <option value="available">
                            Con stock
                        </option>

                        <option value="low">
                            Stock bajo
                        </option>

                        <option value="out">
                            Sin stock
                        </option>

                    </select>

                </div>

                {/* ================================= */}
                {/* PRODUCTOS */}
                {/* ================================= */}

                <div className="overflow-x-auto border border-white/10 bg-[#101416]">

                    <table className="w-full min-w-[900px]">

                        <thead>

                            <tr className="border-b border-white/10">

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Producto
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    SKU
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Tipo
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Stock
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Movimiento
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredProducts.length >
                            0 ? (
                                filteredProducts.map(
                                    (
                                        product
                                    ) => {
                                        const name =
                                            getProductName(
                                                product
                                            );

                                        const image =
                                            getProductImage(
                                                product
                                            );

                                        return (
                                            <tr
                                                key={
                                                    product.id
                                                }
                                                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
                                            >

                                                <td className="px-5 py-4">

                                                    <div className="flex items-center gap-4">

                                                        <div className="flex h-16 w-16 items-center justify-center bg-[#080B0D] p-2">

                                                            {image ? (
                                                                <img
                                                                    src={
                                                                        image
                                                                    }
                                                                    alt={
                                                                        name
                                                                    }
                                                                    className="h-full w-full object-contain"
                                                                />
                                                            ) : (
                                                                <ImageIcon
                                                                    size={20}
                                                                    className="text-gray-700"
                                                                />
                                                            )}

                                                        </div>

                                                        <p className="text-sm font-bold text-gray-200">
                                                            {
                                                                name
                                                            }
                                                        </p>

                                                    </div>

                                                </td>

                                                <td className="px-5 py-4 font-mono text-xs text-gray-400">
                                                    {product.sku ??
                                                        "—"}
                                                </td>

                                                <td className="px-5 py-4 text-xs uppercase text-gray-400">
                                                    {
                                                        product.type
                                                    }
                                                </td>

                                                <td className="px-5 py-4 text-right">

                                                    <span
                                                        className={`text-lg font-black ${
                                                            product.stock ===
                                                            0
                                                                ? "text-red-400"
                                                                : product.stock <=
                                                                    3
                                                                  ? "text-yellow-400"
                                                                  : "text-white"
                                                        }`}
                                                    >
                                                        {
                                                            product.stock
                                                        }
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
                                                            className="inline-flex items-center gap-2 border border-green-400/20 px-3 py-2 text-[10px] font-black uppercase text-green-400 hover:bg-green-400/5"
                                                        >
                                                            <ArrowUp
                                                                size={13}
                                                            />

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
                                                                product.stock ===
                                                                0
                                                            }
                                                            className="inline-flex items-center gap-2 border border-red-400/20 px-3 py-2 text-[10px] font-black uppercase text-red-400 hover:bg-red-400/5 disabled:cursor-not-allowed disabled:opacity-30"
                                                        >
                                                            <ArrowDown
                                                                size={13}
                                                            />

                                                            Salida
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>
                                        );
                                    }
                                )
                            ) : (
                                <tr>

                                    <td
                                        colSpan={
                                            5
                                        }
                                        className="px-5 py-14 text-center"
                                    >

                                        <Boxes
                                            size={28}
                                            className="mx-auto text-gray-800"
                                        />

                                        <p className="mt-4 text-sm font-bold text-gray-500">
                                            No encontramos productos
                                        </p>

                                    </td>

                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

                {/* ================================= */}
                {/* HISTORIAL */}
                {/* ================================= */}

                <div className="mt-8 border border-white/10 bg-[#101416]">

                    <div className="flex items-center gap-3 border-b border-white/10 p-5">

                        <History
                            size={18}
                            className="text-yellow-400"
                        />

                        <div>

                            <h2 className="text-sm font-black uppercase">
                                Últimos movimientos
                            </h2>

                            <p className="mt-1 text-xs text-gray-600">
                                Historial reciente de movimientos de inventario.
                            </p>

                        </div>

                    </div>

                    {isMovementsLoading ? (
                        <p className="p-6 text-sm text-gray-600">
                            Cargando movimientos...
                        </p>
                    ) : movements.length >
                      0 ? (
                        <div className="divide-y divide-white/5">

                            {movements.map(
                                (
                                    movement
                                ) => {
                                    const movementLabel =
                                        getMovementLabel(
                                            movement.movement_type,
                                            movement.quantity_delta
                                        );

                                    return (
                                        <div
                                            key={
                                                movement.id
                                            }
                                            className="grid gap-5 p-5 md:grid-cols-[1fr_130px_150px_180px]"
                                        >

                                            {/* PRODUCTO + TIPO */}

                                            <div>

                                                <div className="flex flex-wrap items-center gap-3">

                                                    <p className="text-sm font-bold text-gray-300">
                                                        {getMovementProductName(
                                                            movement
                                                        )}
                                                    </p>

                                                    <span
                                                        className={`border px-2 py-1 text-[9px] font-black uppercase tracking-wider ${movementLabel.className}`}
                                                    >
                                                        {
                                                            movementLabel.label
                                                        }
                                                    </span>

                                                </div>

                                                <p className="mt-2 text-xs text-gray-600">
                                                    {movement.reason ??
                                                        "Sin motivo"}
                                                </p>

                                            </div>

                                            {/* CAMBIO */}

                                            <div>

                                                <p className="text-[9px] font-black uppercase tracking-wider text-gray-700">
                                                    Cambio
                                                </p>

                                                <p
                                                    className={`mt-2 text-sm font-black ${
                                                        movement.quantity_delta >
                                                        0
                                                            ? "text-green-400"
                                                            : "text-red-400"
                                                    }`}
                                                >
                                                    {movement.quantity_delta >
                                                    0
                                                        ? "+"
                                                        : ""}
                                                    {
                                                        movement.quantity_delta
                                                    }
                                                </p>

                                            </div>

                                            {/* STOCK */}

                                            <div>

                                                <p className="text-[9px] font-black uppercase tracking-wider text-gray-700">
                                                    Stock
                                                </p>

                                                <p className="mt-2 font-mono text-xs text-gray-400">
                                                    {
                                                        movement.previous_stock
                                                    }
                                                    {" → "}
                                                    {
                                                        movement.new_stock
                                                    }
                                                </p>

                                            </div>

                                            {/* FECHA */}

                                            <div>

                                                <p className="text-[9px] font-black uppercase tracking-wider text-gray-700">
                                                    Fecha
                                                </p>

                                                <p className="mt-2 text-xs text-gray-600">
                                                    {formatDate(
                                                        movement.created_at
                                                    )}
                                                </p>

                                            </div>

                                        </div>
                                    );
                                }
                            )}

                        </div>
                    ) : (
                        <p className="p-8 text-center text-sm text-gray-600">
                            Todavía no existen movimientos de inventario.
                        </p>
                    )}

                </div>

            </section>
        );
    };