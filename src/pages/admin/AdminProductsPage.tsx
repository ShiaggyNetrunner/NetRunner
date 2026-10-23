import {
    useMemo,
    useState,
} from "react";

import {
    Boxes,
    Package,
    Pencil,
    Search,
} from "lucide-react";

import {
    Link,
} from "react-router-dom";

import {
    useAdminProducts,
} from "../../hooks/admin/products/useAdminProducts";

export const AdminProductsPage =
    () => {
        // =====================================================
        // PRODUCTOS
        // =====================================================

        const {
            data: products = [],
            isLoading,
            isError,
        } = useAdminProducts();

        // =====================================================
        // FILTROS
        // =====================================================

        const [
            search,
            setSearch,
        ] = useState("");

        const [
            gameFilter,
            setGameFilter,
        ] = useState(
            "all"
        );

        const [
            typeFilter,
            setTypeFilter,
        ] = useState(
            "all"
        );

        const [
            statusFilter,
            setStatusFilter,
        ] = useState(
            "all"
        );

        // =====================================================
        // MONEDA
        // =====================================================

        const formatCurrency = (
            value:
                | number
                | string
                | null
                | undefined
        ) => {
            return Number(
                value ?? 0
            ).toLocaleString(
                "es-CL",
                {
                    style:
                        "currency",

                    currency:
                        "CLP",

                    maximumFractionDigits:
                        0,
                }
            );
        };

        // =====================================================
        // NOMBRE + IMAGEN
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

        const getProductGame = (
            product:
                (typeof products)[number]
        ) => {
            if (
                product.type ===
                "single"
            ) {
                return (
                    product.card
                        ?.set
                        ?.game ??
                    null
                );
            }

            return (
                product
                    .sealed_product
                    ?.set
                    ?.game ??
                null
            );
        };

        const getProductSet = (
            product:
                (typeof products)[number]
        ) => {
            if (
                product.type ===
                "single"
            ) {
                return (
                    product.card
                        ?.set ??
                    null
                );
            }

            return (
                product
                    .sealed_product
                    ?.set ??
                null
            );
        };

        const availableGames =
            useMemo(
                () => {
                    const gamesMap =
                        new Map<
                            string,
                            {
                                id: string;
                                name: string;
                            }
                        >();

                    products.forEach(
                        (
                            product
                        ) => {
                            const game =
                                getProductGame(
                                    product
                                );

                            if (game) {
                                gamesMap.set(
                                    game.id,
                                    {
                                        id:
                                            game.id,
                                        name:
                                            game.name,
                                    }
                                );
                            }
                        }
                    );

                    return Array.from(
                        gamesMap.values()
                    ).sort(
                        (
                            a,
                            b
                        ) =>
                            a.name.localeCompare(
                                b.name
                            )
                    );
                },
                [
                    products,
                ]
            );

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
                            const game =
                                getProductGame(
                                    product
                                );

                            const matchesGame =
                                gameFilter ===
                                    "all" ||
                                game?.id ===
                                    gameFilter;

                            const matchesType =
                                typeFilter ===
                                    "all" ||
                                product.type ===
                                    typeFilter;

                            const matchesStatus =
                                statusFilter ===
                                    "all" ||
                                (
                                    statusFilter ===
                                        "active" &&
                                    product.active
                                ) ||
                                (
                                    statusFilter ===
                                        "inactive" &&
                                    !product.active
                                );

                            if (
                                !matchesGame ||
                                !matchesType ||
                                !matchesStatus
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

                            const language =
                                product.language
                                    ?.toLowerCase() ??
                                "";

                            return (
                                name.includes(
                                    normalizedSearch
                                ) ||
                                sku.includes(
                                    normalizedSearch
                                ) ||
                                language.includes(
                                    normalizedSearch
                                )
                            );
                        }
                    );
                },
                [
                    products,
                    search,
                    gameFilter,
                    typeFilter,
                    statusFilter,
                ]
            );

        // =====================================================
        // ESTADÍSTICAS
        // =====================================================

        const totalProducts =
            products.length;

        const activeProducts =
            products.filter(
                (
                    product
                ) =>
                    product.active
            ).length;

        const lowStockProducts =
            products.filter(
                (
                    product
                ) =>
                    product.stock >
                        0 &&
                    product.stock <=
                        3
            ).length;

        const outOfStockProducts =
            products.filter(
                (
                    product
                ) =>
                    product.stock ===
                    0
            ).length;

        // =====================================================
        // CARGANDO
        // =====================================================

        if (
            isLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando productos...
                </p>
            );
        }

        // =====================================================
        // ERROR
        // =====================================================

        if (
            isError
        ) {
            return (
                <div className="border border-red-400/20 bg-red-400/[0.03] p-6">

                    <p className="text-sm font-bold text-red-400">
                        No pudimos cargar los productos.
                    </p>

                    <p className="mt-2 text-xs text-gray-600">
                        Revisa la consola y las políticas RLS de Supabase.
                    </p>

                </div>
            );
        }

        // =====================================================
        // PÁGINA
        // =====================================================

        return (
            <section>

                {/* ================================= */}
                {/* HEADER */}
                {/* ================================= */}

                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">

                    <div>

                        <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                            Administración
                        </p>

                        <h1 className="mt-2 text-3xl font-black uppercase">
                            Productos
                        </h1>

                        <p className="mt-3 text-sm text-gray-500">
                            Gestiona los productos
                            disponibles en NetRunner.
                        </p>

                    </div>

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
                            Total productos
                        </p>

                        <p className="mt-2 text-2xl font-black">
                            {
                                totalProducts
                            }
                        </p>

                    </div>

                    <div className="border border-white/10 bg-[#101416] p-5">

                        <Package
                            size={19}
                            className="text-yellow-400"
                        />

                        <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-gray-600">
                            Activos
                        </p>

                        <p className="mt-2 text-2xl font-black">
                            {
                                activeProducts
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
                                lowStockProducts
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
                                outOfStockProducts
                            }
                        </p>

                    </div>

                </div>

                {/* ================================= */}
                {/* FILTROS */}
                {/* ================================= */}

                <div className="mb-5 grid gap-3 border border-white/10 bg-[#101416] p-4 lg:grid-cols-[1fr_220px_220px_220px]">

                    <div className="relative flex-1">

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
                            placeholder="Buscar por nombre, SKU o idioma..."
                            className="w-full border border-white/10 bg-[#080B0D] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                        />

                    </div>

                    <select
                        value={
                            gameFilter
                        }
                        onChange={(
                            event
                        ) =>
                            setGameFilter(
                                event.target.value
                            )
                        }
                        className="border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
                    >
                        <option value="all">
                            Todos los juegos
                        </option>

                        {availableGames.map(
                            (
                                game
                            ) => (
                                <option
                                    key={
                                        game.id
                                    }
                                    value={
                                        game.id
                                    }
                                >
                                    {
                                        game.name
                                    }
                                </option>
                            )
                        )}
                    </select>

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
                            statusFilter
                        }
                        onChange={(
                            event
                        ) =>
                            setStatusFilter(
                                event.target.value
                            )
                        }
                        className="border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
                    >
                        <option value="all">
                            Todos los estados
                        </option>

                        <option value="active">
                            Activos
                        </option>

                        <option value="inactive">
                            Inactivos
                        </option>
                    </select>

                </div>

                {/* ================================= */}
                {/* CANTIDAD */}
                {/* ================================= */}

                <p className="mb-3 text-xs text-gray-600">
                    {
                        filteredProducts.length
                    }{" "}
                    producto
                    {filteredProducts.length !==
                    1
                        ? "s"
                        : ""}
                </p>

                {/* ================================= */}
                {/* TABLA */}
                {/* ================================= */}

                <div className="overflow-x-auto border border-white/10 bg-[#101416]">

                    <table className="w-full min-w-[1350px] border-collapse">

                        <thead>

                            <tr className="border-b border-white/10 bg-white/[0.01]">

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Producto
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Juego
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Set
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    SKU
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Tipo
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Idioma
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Precio
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Stock
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Estado
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Acción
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

                                        const game =
                                            getProductGame(
                                                product
                                            );

                                        const set =
                                            getProductSet(
                                                product
                                            );

                                        return (
                                            <tr
                                                key={
                                                    product.id
                                                }
                                                className="border-b border-white/5 transition-colors last:border-b-0 hover:bg-white/[0.02]"
                                            >

                                                {/* PRODUCTO */}

                                                <td className="px-5 py-4">

                                                    <div className="flex items-center gap-4">

                                                        <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#080B0D] p-2">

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
                                                                <Package
                                                                    size={20}
                                                                    className="text-gray-700"
                                                                />
                                                            )}

                                                        </div>

                                                        <div className="min-w-0">

                                                            <p className="max-w-[300px] truncate text-sm font-bold text-gray-200">
                                                                {
                                                                    name
                                                                }
                                                            </p>

                                                            <p className="mt-1 font-mono text-[9px] text-gray-700">
                                                                {product.id
                                                                    .slice(
                                                                        0,
                                                                        8
                                                                    )
                                                                    .toUpperCase()}
                                                            </p>

                                                        </div>

                                                    </div>

                                                </td>

                                                {/* JUEGO */}

                                                <td className="px-5 py-4">

                                                    <p className="text-xs font-bold text-gray-300">
                                                        {game?.name ??
                                                            "—"}
                                                    </p>

                                                </td>

                                                {/* SET */}

                                                <td className="px-5 py-4">

                                                    <p className="text-xs text-gray-400">
                                                        {set?.name ??
                                                            "—"}
                                                    </p>

                                                    {set?.code && (
                                                        <p className="mt-1 font-mono text-[9px] text-gray-700">
                                                            {
                                                                set.code
                                                            }
                                                        </p>
                                                    )}

                                                </td>

                                                {/* SKU */}

                                                <td className="px-5 py-4">

                                                    <p className="font-mono text-xs text-gray-400">
                                                        {product.sku ??
                                                            "—"}
                                                    </p>

                                                </td>

                                                {/* TIPO */}

                                                <td className="px-5 py-4">

                                                    <span className="border border-white/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-gray-400">

                                                        {product.type ===
                                                        "single"
                                                            ? "Single"
                                                            : "Sellado"}

                                                    </span>

                                                </td>

                                                {/* IDIOMA */}

                                                <td className="px-5 py-4">

                                                    <p className="text-xs uppercase text-gray-400">
                                                        {product.language ??
                                                            "—"}
                                                    </p>

                                                </td>

                                                {/* PRECIO */}

                                                <td className="px-5 py-4 text-right">

                                                    <p className="text-sm font-black text-yellow-400">
                                                        {formatCurrency(
                                                            product.price
                                                        )}
                                                    </p>

                                                </td>

                                                {/* STOCK */}

                                                <td className="px-5 py-4 text-right">

                                                    <p
                                                        className={`text-sm font-black ${
                                                            product.stock ===
                                                            0
                                                                ? "text-red-400"
                                                                : product.stock <=
                                                                    3
                                                                  ? "text-yellow-400"
                                                                  : "text-gray-300"
                                                        }`}
                                                    >
                                                        {
                                                            product.stock
                                                        }
                                                    </p>

                                                </td>

                                                {/* ESTADO */}

                                                <td className="px-5 py-4">

                                                    <span
                                                        className={`inline-flex border px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ${
                                                            product.active
                                                                ? "border-green-400/20 bg-green-400/5 text-green-300"
                                                                : "border-red-400/20 bg-red-400/5 text-red-400"
                                                        }`}
                                                    >
                                                        {product.active
                                                            ? "Activo"
                                                            : "Inactivo"}
                                                    </span>

                                                </td>

                                                {/* ACCIÓN */}

                                                <td className="px-5 py-4 text-right">

                                                    <Link
                                                        to={`/admin/productos/${product.id}/editar`}
                                                        className="inline-flex items-center gap-2 border border-yellow-400/30 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-yellow-400 transition-colors hover:bg-yellow-400 hover:text-black"
                                                    >
                                                        <Pencil
                                                            size={13}
                                                        />

                                                        Editar
                                                    </Link>

                                                </td>

                                            </tr>
                                        );
                                    }
                                )
                            ) : (
                                <tr>

                                    <td
                                        colSpan={
                                            10
                                        }
                                        className="px-5 py-16 text-center"
                                    >

                                        <Package
                                            size={28}
                                            className="mx-auto text-gray-800"
                                        />

                                        <p className="mt-4 text-sm font-bold text-gray-500">
                                            No encontramos productos
                                        </p>

                                        <p className="mt-2 text-xs text-gray-700">
                                            Prueba con otros filtros.
                                        </p>

                                    </td>

                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </section>
        );
    };