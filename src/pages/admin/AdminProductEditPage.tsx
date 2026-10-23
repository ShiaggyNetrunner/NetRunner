import {
    useEffect,
    useState,
} from "react";

import {
    ArrowLeft,
    Box,
    Boxes,
    Check,
    ImageIcon,
    Package,
    Save,
} from "lucide-react";

import {
    Link,
    useParams,
} from "react-router-dom";

import toast from "react-hot-toast";

import {
    useAdminProduct,
} from "../../hooks/admin/products/useAdminProduct";

import {
    useUpdateAdminProduct,
} from "../../hooks/admin/products/useUpdateAdminProduct";

export const AdminProductEditPage =
    () => {
        const {
            productId,
        } = useParams<{
            productId: string;
        }>();

        const {
            data: product,
            isLoading,
            isError,
        } =
            useAdminProduct(
                productId
            );

        const updateProduct =
            useUpdateAdminProduct();

        // ==========================================
        // FORMULARIO
        // ==========================================

        const [
            sku,
            setSku,
        ] = useState("");

        const [
            language,
            setLanguage,
        ] = useState("");

        const [
            price,
            setPrice,
        ] = useState("");

        const [
            weightGrams,
            setWeightGrams,
        ] = useState("");

        const [
            lengthCm,
            setLengthCm,
        ] = useState("");

        const [
            widthCm,
            setWidthCm,
        ] = useState("");

        const [
            heightCm,
            setHeightCm,
        ] = useState("");

        const [
            active,
            setActive,
        ] = useState(
            true
        );

        // ==========================================
        // CARGAR PRODUCTO EN FORMULARIO
        // ==========================================

        useEffect(
            () => {
                if (
                    !product
                ) {
                    return;
                }

                setSku(
                    product.sku ??
                    ""
                );

                setLanguage(
                    product.language ??
                    ""
                );

                setPrice(
                    String(
                        product.price ??
                        ""
                    )
                );

                setWeightGrams(
                    product.weight_grams !==
                    null
                        ? String(
                              product.weight_grams
                          )
                        : ""
                );

                setLengthCm(
                    product.length_cm !==
                    null
                        ? String(
                              product.length_cm
                          )
                        : ""
                );

                setWidthCm(
                    product.width_cm !==
                    null
                        ? String(
                              product.width_cm
                          )
                        : ""
                );

                setHeightCm(
                    product.height_cm !==
                    null
                        ? String(
                              product.height_cm
                          )
                        : ""
                );

                setActive(
                    product.active
                );
            },
            [
                product,
            ]
        );

        // ==========================================
        // CATÁLOGO
        // ==========================================

        const catalogName =
            product?.type ===
            "single"
                ? product.card
                      ?.name ??
                  "Carta sin nombre"
                : product
                      ?.sealed_product
                      ?.name ??
                  "Producto sellado sin nombre";

        const catalogImage =
            product?.type ===
            "single"
                ? product.card
                      ?.image_url ??
                  null
                : product
                      ?.sealed_product
                      ?.image_url ??
                  null;

        const catalogSet =
            product?.type ===
            "single"
                ? product.card
                      ?.set ??
                  null
                : product
                      ?.sealed_product
                      ?.set ??
                  null;

        const catalogGame =
            catalogSet
                ?.game ??
            null;

        // ==========================================
        // CONVERTIR NÚMEROS OPCIONALES
        // ==========================================

        const optionalNumber =
            (
                value: string
            ) => {
                if (
                    !value.trim()
                ) {
                    return null;
                }

                const number =
                    Number(
                        value
                    );

                return Number.isFinite(
                    number
                )
                    ? number
                    : null;
            };

        // ==========================================
        // GUARDAR
        // ==========================================

        const handleSave =
            async () => {
                if (
                    !productId
                ) {
                    return;
                }

                if (
                    !sku.trim()
                ) {
                    toast.error(
                        "Ingresa un SKU."
                    );

                    return;
                }

                if (
                    !language.trim()
                ) {
                    toast.error(
                        "Ingresa el idioma."
                    );

                    return;
                }

                const normalizedPrice =
                    Number(
                        price
                    );

                if (
                    !Number.isFinite(
                        normalizedPrice
                    ) ||
                    normalizedPrice <=
                        0
                ) {
                    toast.error(
                        "El precio debe ser mayor a 0."
                    );

                    return;
                }

                const normalizedWeight =
                    optionalNumber(
                        weightGrams
                    );

                const normalizedLength =
                    optionalNumber(
                        lengthCm
                    );

                const normalizedWidth =
                    optionalNumber(
                        widthCm
                    );

                const normalizedHeight =
                    optionalNumber(
                        heightCm
                    );

                if (
                    normalizedWeight !==
                        null &&
                    (!Number.isInteger(
                        normalizedWeight
                    ) ||
                        normalizedWeight <=
                            0)
                ) {
                    toast.error(
                        "El peso debe ser un número entero mayor a 0."
                    );

                    return;
                }

                if (
                    normalizedLength !==
                        null &&
                    normalizedLength <=
                        0
                ) {
                    toast.error(
                        "El largo debe ser mayor a 0."
                    );

                    return;
                }

                if (
                    normalizedWidth !==
                        null &&
                    normalizedWidth <=
                        0
                ) {
                    toast.error(
                        "El ancho debe ser mayor a 0."
                    );

                    return;
                }

                if (
                    normalizedHeight !==
                        null &&
                    normalizedHeight <=
                        0
                ) {
                    toast.error(
                        "El alto debe ser mayor a 0."
                    );

                    return;
                }

                try {
                    await updateProduct.mutateAsync({
                        id:
                            productId,

                        sku:
                            sku.trim(),

                        language:
                            language.trim(),

                        price:
                            normalizedPrice,

                        active,

                        weightGrams:
                            normalizedWeight,

                        lengthCm:
                            normalizedLength,

                        widthCm:
                            normalizedWidth,

                        heightCm:
                            normalizedHeight,
                    });

                    toast.success(
                        "Producto actualizado correctamente."
                    );
                } catch (
                    error
                ) {
                    console.error(
                        "Error actualizando producto:",
                        error
                    );

                    toast.error(
                        "No se pudo actualizar el producto."
                    );
                }
            };

        // ==========================================
        // CARGANDO
        // ==========================================

        if (
            isLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando producto...
                </p>
            );
        }

        // ==========================================
        // ERROR
        // ==========================================

        if (
            isError ||
            !product
        ) {
            return (
                <section>

                    <Link
                        to="/admin/productos"
                        className="mb-7 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-500 transition-colors hover:text-yellow-400"
                    >
                        <ArrowLeft
                            size={15}
                        />

                        Volver a productos
                    </Link>

                    <div className="border border-red-400/20 bg-red-400/[0.03] p-6">

                        <p className="text-sm font-bold text-red-400">
                            No pudimos cargar este producto.
                        </p>

                    </div>

                </section>
            );
        }

        return (
            <section>

                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/admin/productos"
                    className="mb-7 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-500 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft
                        size={15}
                    />

                    Volver a productos
                </Link>

                {/* ================================= */}
                {/* HEADER */}
                {/* ================================= */}

                <div className="mb-8">

                    <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                        Administración
                    </p>

                    <h1 className="mt-2 text-3xl font-black uppercase">
                        Editar producto
                    </h1>

                    <p className="mt-3 text-sm text-gray-500">
                        Gestiona precio, idioma,
                        estado y dimensiones del
                        producto.
                    </p>

                </div>

                <div className="grid gap-7 xl:grid-cols-[1fr_340px]">

                    {/* ================================= */}
                    {/* IZQUIERDA */}
                    {/* ================================= */}

                    <div className="space-y-6">

                        {/* ================================= */}
                        {/* CATÁLOGO */}
                        {/* ================================= */}

                        <div className="border border-white/10 bg-[#101416] p-6">

                            <div className="flex items-center gap-2">

                                {product.type ===
                                "single" ? (
                                    <Package
                                        size={18}
                                        className="text-yellow-400"
                                    />
                                ) : (
                                    <Box
                                        size={18}
                                        className="text-yellow-400"
                                    />
                                )}

                                <h2 className="text-sm font-black uppercase">
                                    Información del catálogo
                                </h2>

                            </div>

                            <p className="mt-2 text-xs text-gray-600">
                                Estos datos se modifican
                                desde Catálogo.
                            </p>

                            <div className="mt-6 flex flex-col gap-6 sm:flex-row">

                                <div className="flex h-52 w-44 shrink-0 items-center justify-center border border-white/10 bg-[#080B0D] p-4">

                                    {catalogImage ? (
                                        <img
                                            src={
                                                catalogImage
                                            }
                                            alt={
                                                catalogName
                                            }
                                            className="h-full w-full object-contain"
                                        />
                                    ) : (
                                        <ImageIcon
                                            size={30}
                                            className="text-gray-800"
                                        />
                                    )}

                                </div>

                                <div className="flex-1">

                                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                        Producto
                                    </p>

                                    <h3 className="mt-2 text-xl font-black text-white">
                                        {
                                            catalogName
                                        }
                                    </h3>

                                    <div className="mt-6 grid gap-5 sm:grid-cols-2">

                                        <div>

                                            <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                Juego
                                            </p>

                                            <p className="mt-2 text-sm font-bold text-gray-300">
                                                {catalogGame
                                                    ?.name ??
                                                    "—"}
                                            </p>

                                        </div>

                                        <div>

                                            <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                Set
                                            </p>

                                            <p className="mt-2 text-sm font-bold text-gray-300">
                                                {catalogSet
                                                    ?.name ??
                                                    "—"}
                                            </p>

                                            {catalogSet?.code && (
                                                <p className="mt-1 font-mono text-[10px] text-gray-600">
                                                    {
                                                        catalogSet.code
                                                    }
                                                </p>
                                            )}

                                        </div>

                                        <div>

                                            <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                Tipo
                                            </p>

                                            <p className="mt-2 text-sm font-bold uppercase text-gray-300">
                                                {product.type ===
                                                "single"
                                                    ? "Single"
                                                    : "Sellado"}
                                            </p>

                                        </div>

                                        {product.type ===
                                            "single" &&
                                            product.card
                                                ?.rarity && (
                                                <div>

                                                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                                        Rareza
                                                    </p>

                                                    <p className="mt-2 text-sm font-bold text-gray-300">
                                                        {
                                                            product
                                                                .card
                                                                .rarity
                                                        }
                                                    </p>

                                                </div>
                                            )}

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* ================================= */}
                        {/* DATOS COMERCIALES */}
                        {/* ================================= */}

                        <div className="border border-white/10 bg-[#101416] p-6">

                            <h2 className="text-sm font-black uppercase">
                                Datos comerciales
                            </h2>

                            <div className="mt-6 grid gap-5 md:grid-cols-2">

                                <label>

                                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                        SKU
                                    </span>

                                    <input
                                        type="text"
                                        value={
                                            sku
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setSku(
                                                event.target.value
                                            )
                                        }
                                        className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none focus:border-yellow-400/50"
                                    />

                                </label>

                                <label>

                                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                        Idioma
                                    </span>

                                    <select
                                        value={
                                            language
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setLanguage(
                                                event.target.value
                                            )
                                        }
                                        className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
                                    >

                                        <option value="">
                                            Seleccionar...
                                        </option>

                                        <option value="ES">
                                            Español
                                        </option>

                                        <option value="EN">
                                            Inglés
                                        </option>

                                        <option value="JP">
                                            Japonés
                                        </option>

                                    </select>

                                </label>

                                <label>

                                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                        Precio
                                    </span>

                                    <input
                                        type="number"
                                        min="1"
                                        step="1"
                                        value={
                                            price
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setPrice(
                                                event.target.value
                                            )
                                        }
                                        className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none focus:border-yellow-400/50"
                                    />

                                </label>

                                {/* STOCK SOLO LECTURA */}

                                <div>

                                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                        Stock actual
                                    </span>

                                    <div className="mt-2 flex min-h-[46px] items-center justify-between gap-4 border border-white/10 bg-[#080B0D] px-4 py-3">

                                        <div className="flex items-center gap-3">

                                            <Boxes
                                                size={16}
                                                className="text-yellow-400"
                                            />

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

                                        </div>

                                        <Link
                                            to="/admin/inventario"
                                            className="text-[9px] font-black uppercase tracking-wider text-yellow-400 hover:text-yellow-300"
                                        >
                                            Gestionar inventario
                                        </Link>

                                    </div>

                                    <p className="mt-2 text-[10px] leading-4 text-gray-700">
                                        El stock solo puede modificarse desde Inventario para mantener el historial.
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* ================================= */}
                        {/* ENVÍO */}
                        {/* ================================= */}

                        <div className="border border-white/10 bg-[#101416] p-6">

                            <h2 className="text-sm font-black uppercase">
                                Peso y dimensiones
                            </h2>

                            <p className="mt-2 text-xs leading-5 text-gray-600">
                                Se utilizan para el
                                cálculo de tarifas de
                                envío.
                            </p>

                            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

                                <label>

                                    <span className="text-[10px] font-black uppercase text-gray-500">
                                        Peso (g)
                                    </span>

                                    <input
                                        type="number"
                                        min="1"
                                        step="1"
                                        value={
                                            weightGrams
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setWeightGrams(
                                                event.target.value
                                            )
                                        }
                                        placeholder="Ej: 250"
                                        className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                    />

                                </label>

                                <label>

                                    <span className="text-[10px] font-black uppercase text-gray-500">
                                        Largo (cm)
                                    </span>

                                    <input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={
                                            lengthCm
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setLengthCm(
                                                event.target.value
                                            )
                                        }
                                        className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none focus:border-yellow-400/50"
                                    />

                                </label>

                                <label>

                                    <span className="text-[10px] font-black uppercase text-gray-500">
                                        Ancho (cm)
                                    </span>

                                    <input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={
                                            widthCm
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setWidthCm(
                                                event.target.value
                                            )
                                        }
                                        className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none focus:border-yellow-400/50"
                                    />

                                </label>

                                <label>

                                    <span className="text-[10px] font-black uppercase text-gray-500">
                                        Alto (cm)
                                    </span>

                                    <input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={
                                            heightCm
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setHeightCm(
                                                event.target.value
                                            )
                                        }
                                        className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none focus:border-yellow-400/50"
                                    />

                                </label>

                            </div>

                        </div>

                    </div>

                    {/* ================================= */}
                    {/* SIDEBAR */}
                    {/* ================================= */}

                    <aside className="h-fit border border-yellow-400/20 bg-[#101416] p-6 xl:sticky xl:top-6">

                        <h2 className="text-sm font-black uppercase">
                            Publicación
                        </h2>

                        <label className="mt-5 flex cursor-pointer items-center gap-4 border border-white/10 bg-[#080B0D] p-4">

                            <input
                                type="checkbox"
                                checked={
                                    active
                                }
                                onChange={(
                                    event
                                ) =>
                                    setActive(
                                        event.target.checked
                                    )
                                }
                                className="h-4 w-4 accent-yellow-400"
                            />

                            <div>

                                <p className="text-xs font-black uppercase text-gray-300">
                                    Producto activo
                                </p>

                                <p className="mt-1 text-[10px] leading-4 text-gray-600">
                                    Controla si el producto
                                    está disponible para la
                                    tienda.
                                </p>

                            </div>

                        </label>

                        <div className="mt-5 border border-white/10 p-4">

                            <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Estado actual
                            </p>

                            <div className="mt-3 flex items-center gap-2">

                                <Check
                                    size={14}
                                    className={
                                        active
                                            ? "text-green-400"
                                            : "text-gray-700"
                                    }
                                />

                                <p
                                    className={`text-xs font-black uppercase ${
                                        active
                                            ? "text-green-400"
                                            : "text-red-400"
                                    }`}
                                >
                                    {active
                                        ? "Activo"
                                        : "Inactivo"}
                                </p>

                            </div>

                        </div>

                        <div className="mt-5 border border-white/10 p-4">

                            <p className="text-[10px] font-black uppercase tracking-wider text-gray-600">
                                Inventario
                            </p>

                            <div className="mt-3 flex items-center justify-between">

                                <div className="flex items-center gap-2">

                                    <Boxes
                                        size={14}
                                        className="text-yellow-400"
                                    />

                                    <p className="text-xs font-bold text-gray-300">
                                        Stock
                                    </p>

                                </div>

                                <p
                                    className={`text-sm font-black ${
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
                                </p>

                            </div>

                            <Link
                                to="/admin/inventario"
                                className="mt-4 flex w-full items-center justify-center border border-yellow-400/20 px-3 py-2.5 text-[9px] font-black uppercase tracking-wider text-yellow-400 transition-colors hover:bg-yellow-400 hover:text-black"
                            >
                                Ir a inventario
                            </Link>

                        </div>

                        <button
                            type="button"
                            onClick={
                                handleSave
                            }
                            disabled={
                                updateProduct.isPending
                            }
                            className="mt-6 flex w-full items-center justify-center gap-2 bg-yellow-400 px-5 py-4 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:bg-gray-700 disabled:text-gray-500"
                        >
                            <Save
                                size={16}
                            />

                            {updateProduct.isPending
                                ? "Guardando..."
                                : "Guardar cambios"}
                        </button>

                        <p className="mt-4 text-center font-mono text-[9px] text-gray-700">
                            {product.id}
                        </p>

                    </aside>

                </div>

            </section>
        );
    };