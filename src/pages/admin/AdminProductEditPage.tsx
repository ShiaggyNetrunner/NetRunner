import { useEffect, useState, type ReactNode } from "react";

import {
    ArrowLeft,
    Box,
    Boxes,
    Check,
    ImageIcon,
    Package,
    Save,
    type LucideIcon,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import toast from "react-hot-toast";

import { useAdminProduct } from "../../hooks/admin/products/useAdminProduct";

import { useUpdateAdminProduct } from "../../hooks/admin/products/useUpdateAdminProduct";

import {
    CARD_CONDITIONS,
    CARD_CONDITION_INFO,
    DEFAULT_CARD_CONDITION,
} from "../../constants/conditions";

// ==========================================
// COMPONENTES DE APOYO
// ==========================================

type Accent = "yellow" | "cyan" | "pink";

const accentText: Record<Accent, string> = {
    yellow: "text-[#fcee0a]",
    cyan: "text-[#00f0ff]",
    pink: "text-[#ff2a6d]",
};

const accentBorder: Record<Accent, string> = {
    yellow: "border-[#fcee0a]/20",
    cyan: "border-[#00f0ff]/20",
    pink: "border-[#ff2a6d]/20",
};

const Panel = ({
    title,
    icon: Icon,
    accent = "cyan",
    code,
    description,
    children,
}: {
    title: string;
    icon?: LucideIcon;
    accent?: Accent;
    code?: string;
    description?: string;
    children: ReactNode;
}) => (
    <div className={`er-frame er-cut er-accent-${accent}`}>
        <div className="er-inner er-cut">
            <div
                className={`flex items-center justify-between border-b ${accentBorder[accent]} px-6 py-4`}
            >
                <div>
                    <div className="flex items-center gap-3">
                        {Icon && (
                            <Icon size={18} className={accentText[accent]} />
                        )}

                        <h2 className="text-xl font-bold uppercase tracking-wider text-white">
                            {title}
                        </h2>
                    </div>

                    {description && (
                        <p className="er-mono mt-1 text-[11px] text-gray-500">
                            {description}
                        </p>
                    )}
                </div>

                {code && (
                    <span className="er-mono text-[9px] text-gray-600">
                        {code}
                    </span>
                )}
            </div>

            <div className="p-6">{children}</div>
        </div>
    </div>
);

const labelClass =
    "er-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

const inputClass = "er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm";

const ReadOnlyField = ({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) => (
    <div>
        <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
            {label}
        </p>

        <div className="mt-1 text-lg font-semibold tracking-wide text-gray-200">
            {children}
        </div>
    </div>
);

export const AdminProductEditPage = () => {
    const { productId } = useParams<{
        productId: string;
    }>();

    const {
        data: product,
        isLoading,
        isError,
    } = useAdminProduct(productId);

    const updateProduct = useUpdateAdminProduct();

    // ==========================================
    // FORMULARIO
    // ==========================================

    const [sku, setSku] = useState("");

    const [language, setLanguage] = useState("");

    const [condition, setCondition] = useState<string>(
        DEFAULT_CARD_CONDITION
    );

    const [price, setPrice] = useState("");

    const [weightGrams, setWeightGrams] = useState("");

    const [lengthCm, setLengthCm] = useState("");

    const [widthCm, setWidthCm] = useState("");

    const [heightCm, setHeightCm] = useState("");

    const [active, setActive] = useState(true);

    // ==========================================
    // CARGAR PRODUCTO EN FORMULARIO
    // ==========================================

    useEffect(() => {
        if (!product) {
            return;
        }

        setSku(product.sku ?? "");

        setLanguage(product.language ?? "");

        setCondition(product.condition ?? DEFAULT_CARD_CONDITION);

        setPrice(String(product.price ?? ""));

        setWeightGrams(
            product.weight_grams !== null ? String(product.weight_grams) : ""
        );

        setLengthCm(
            product.length_cm !== null ? String(product.length_cm) : ""
        );

        setWidthCm(product.width_cm !== null ? String(product.width_cm) : "");

        setHeightCm(
            product.height_cm !== null ? String(product.height_cm) : ""
        );

        setActive(product.active);
    }, [product]);

    // ==========================================
    // CATÁLOGO
    // ==========================================

    const catalogName =
        product?.type === "single"
            ? (product.card?.name ?? "Carta sin nombre")
            : (product?.sealed_product?.name ?? "Producto sellado sin nombre");

    const catalogImage =
        product?.type === "single"
            ? (product.card?.image_url ?? null)
            : (product?.sealed_product?.image_url ?? null);

    const catalogSet =
        product?.type === "single"
            ? (product.card?.set ?? null)
            : (product?.sealed_product?.set ?? null);

    const catalogGame = catalogSet?.game ?? null;

    // ==========================================
    // CONVERTIR NÚMEROS OPCIONALES
    // ==========================================

    const optionalNumber = (value: string) => {
        if (!value.trim()) {
            return null;
        }

        const number = Number(value);

        return Number.isFinite(number) ? number : null;
    };

    // ==========================================
    // GUARDAR
    // ==========================================

    const handleSave = async () => {
        if (!productId) {
            return;
        }

        if (!sku.trim()) {
            toast.error("Ingresa un SKU.");

            return;
        }

        if (!language.trim()) {
            toast.error("Ingresa el idioma.");

            return;
        }

        const normalizedPrice = Number(price);

        if (!Number.isFinite(normalizedPrice) || normalizedPrice <= 0) {
            toast.error("El precio debe ser mayor a 0.");

            return;
        }

        const normalizedWeight = optionalNumber(weightGrams);

        const normalizedLength = optionalNumber(lengthCm);

        const normalizedWidth = optionalNumber(widthCm);

        const normalizedHeight = optionalNumber(heightCm);

        if (
            normalizedWeight !== null &&
            (!Number.isInteger(normalizedWeight) || normalizedWeight <= 0)
        ) {
            toast.error("El peso debe ser un número entero mayor a 0.");

            return;
        }

        if (normalizedLength !== null && normalizedLength <= 0) {
            toast.error("El largo debe ser mayor a 0.");

            return;
        }

        if (normalizedWidth !== null && normalizedWidth <= 0) {
            toast.error("El ancho debe ser mayor a 0.");

            return;
        }

        if (normalizedHeight !== null && normalizedHeight <= 0) {
            toast.error("El alto debe ser mayor a 0.");

            return;
        }

        try {
            await updateProduct.mutateAsync({
                id: productId,
                sku: sku.trim(),
                language: language.trim(),
                ...(product?.type === "single" ? { condition } : {}),
                price: normalizedPrice,
                active,
                weightGrams: normalizedWeight,
                lengthCm: normalizedLength,
                widthCm: normalizedWidth,
                heightCm: normalizedHeight,
            });

            toast.success("Producto actualizado correctamente.");
        } catch (error) {
            console.error("Error actualizando producto:", error);

            toast.error("No se pudo actualizar el producto.");
        }
    };

    // ==========================================
    // CARGANDO
    // ==========================================

    if (isLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando producto
                    <span className="er-blink">_</span>
                </p>
            </section>
        );
    }

    // ==========================================
    // ERROR
    // ==========================================

    if (isError || !product) {
        return (
            <section className="er-root">

                <Link
                    to="/admin/productos"
                    className="er-mono mb-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-500 transition-colors hover:text-[#fcee0a]"
                >
                    <ArrowLeft size={15} />

                    Volver a productos
                </Link>

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar este producto.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    const stockClass =
        product.stock === 0
            ? "text-[#ff2a6d]"
            : product.stock <= 3
              ? "text-[#fcee0a]"
              : "text-white";

    return (
        <section className="er-root">

            {/* ================================= */}
            {/* VOLVER */}
            {/* ================================= */}

            <Link
                to="/admin/productos"
                className="er-mono mb-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-500 transition-colors hover:text-[#fcee0a]"
            >
                <ArrowLeft size={15} />

                Volver a productos
            </Link>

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
                    data-text="Editar producto"
                >
                    Editar producto
                </h1>

                <p className="er-mono mt-3 text-sm text-gray-400">
                    &gt; Gestiona precio, idioma, estado y dimensiones del
                    producto
                    <span className="er-blink text-[#fcee0a]">_</span>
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

                    <Panel
                        title="Información del catálogo"
                        icon={product.type === "single" ? Package : Box}
                        accent="cyan"
                        code="CAT.01"
                        description="Estos datos se modifican desde Catálogo."
                    >
                        <div className="flex flex-col gap-6 sm:flex-row">
                            <div className="er-cut-sm flex h-52 w-44 shrink-0 items-center justify-center bg-[#07070d] p-4 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.25)]">
                                {catalogImage ? (
                                    <img
                                        src={catalogImage}
                                        alt={catalogName}
                                        className="h-full w-full object-contain"
                                    />
                                ) : (
                                    <ImageIcon
                                        size={30}
                                        className="text-gray-700"
                                    />
                                )}
                            </div>

                            <div className="flex-1">
                                <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                    Producto
                                </p>

                                <h3 className="mt-1 text-3xl font-bold uppercase tracking-wide text-white">
                                    {catalogName}
                                </h3>

                                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                                    <ReadOnlyField label="Juego">
                                        <span className="text-[#00f0ff]">
                                            {catalogGame?.name ?? "—"}
                                        </span>
                                    </ReadOnlyField>

                                    <ReadOnlyField label="Set">
                                        {catalogSet?.name ?? "—"}

                                        {catalogSet?.code && (
                                            <p className="er-mono mt-1 text-[10px] text-gray-600">
                                                {catalogSet.code}
                                            </p>
                                        )}
                                    </ReadOnlyField>

                                    <ReadOnlyField label="Tipo">
                                        <span
                                            className={`er-cut-sm er-mono inline-flex px-3 py-1 text-[10px] uppercase tracking-widest ${
                                                product.type === "single"
                                                    ? "bg-[#00f0ff]/10 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)]"
                                                    : "bg-[#ff2a6d]/10 text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]"
                                            }`}
                                        >
                                            {product.type === "single"
                                                ? "Single"
                                                : "Sellado"}
                                        </span>
                                    </ReadOnlyField>

                                    {product.type === "single" &&
                                        product.card?.rarity && (
                                            <ReadOnlyField label="Rareza">
                                                {product.card.rarity}
                                            </ReadOnlyField>
                                        )}
                                </div>
                            </div>
                        </div>
                    </Panel>

                    {/* ================================= */}
                    {/* DATOS COMERCIALES */}
                    {/* ================================= */}

                    <Panel
                        title="Datos comerciales"
                        accent="yellow"
                        code="COM.02"
                    >
                        <div className="grid gap-5 md:grid-cols-2">
                            <label>
                                <span className={labelClass}>SKU</span>

                                <input
                                    type="text"
                                    value={sku}
                                    onChange={(event) =>
                                        setSku(event.target.value)
                                    }
                                    className={inputClass}
                                />
                            </label>

                            <label>
                                <span className={labelClass}>Idioma</span>

                                <select
                                    value={language}
                                    onChange={(event) =>
                                        setLanguage(event.target.value)
                                    }
                                    className={`${inputClass} uppercase tracking-wider`}
                                >
                                    <option value="">Seleccionar...</option>

                                    <option value="ES">Español</option>

                                    <option value="EN">Inglés</option>

                                    <option value="JP">Japonés</option>
                                </select>
                            </label>

                            {/* ESTADO: SOLO SINGLES */}
                            {product.type === "single" && (
                                <label>
                                    <span className={labelClass}>Estado</span>

                                    <select
                                        value={condition}
                                        onChange={(event) =>
                                            setCondition(event.target.value)
                                        }
                                        className={`${inputClass} uppercase tracking-wider`}
                                    >
                                        {CARD_CONDITIONS.map((code) => (
                                            <option key={code} value={code}>
                                                {code} ·{" "}
                                                {CARD_CONDITION_INFO[code].name}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            )}

                            <label>
                                <span className={labelClass}>Precio</span>

                                <input
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={price}
                                    onChange={(event) =>
                                        setPrice(event.target.value)
                                    }
                                    className={inputClass}
                                />
                            </label>

                            {/* STOCK SOLO LECTURA */}

                            <div>
                                <span className={labelClass}>
                                    Stock actual
                                </span>

                                <div className="er-cut-sm mt-2 flex min-h-[46px] items-center justify-between gap-4 bg-[#07070d] px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
                                    <div className="flex items-center gap-3">
                                        <Boxes
                                            size={16}
                                            className="text-[#fcee0a]"
                                        />

                                        <span
                                            className={`text-2xl font-bold ${stockClass}`}
                                        >
                                            {product.stock}
                                        </span>
                                    </div>

                                    <Link
                                        to={`/admin/productos?producto=${product.id}`}
                                        className="er-mono text-[10px] uppercase tracking-widest text-[#fcee0a] transition hover:text-white"
                                    >
                                        Ajustar stock
                                    </Link>
                                </div>

                                <p className="er-mono mt-2 text-[10px] leading-4 text-gray-600">
                                    &gt; El stock se ajusta desde Productos (botones +
                                    y −) para que quede en el historial.
                                </p>
                            </div>
                        </div>
                    </Panel>

                    {/* ================================= */}
                    {/* ENVÍO */}
                    {/* ================================= */}

                    <Panel
                        title="Peso y dimensiones"
                        accent="pink"
                        code="DIM.03"
                        description="Se utilizan para el cálculo de tarifas de envío."
                    >
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                            <label>
                                <span className={labelClass}>Peso (g)</span>

                                <input
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={weightGrams}
                                    onChange={(event) =>
                                        setWeightGrams(event.target.value)
                                    }
                                    placeholder="Ej: 250"
                                    className={inputClass}
                                />
                            </label>

                            <label>
                                <span className={labelClass}>Largo (cm)</span>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={lengthCm}
                                    onChange={(event) =>
                                        setLengthCm(event.target.value)
                                    }
                                    className={inputClass}
                                />
                            </label>

                            <label>
                                <span className={labelClass}>Ancho (cm)</span>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={widthCm}
                                    onChange={(event) =>
                                        setWidthCm(event.target.value)
                                    }
                                    className={inputClass}
                                />
                            </label>

                            <label>
                                <span className={labelClass}>Alto (cm)</span>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={heightCm}
                                    onChange={(event) =>
                                        setHeightCm(event.target.value)
                                    }
                                    className={inputClass}
                                />
                            </label>
                        </div>
                    </Panel>
                </div>

                {/* ================================= */}
                {/* SIDEBAR */}
                {/* ================================= */}

                <aside className="h-fit xl:sticky xl:top-6">
                    <Panel title="Publicación" accent="yellow" code="PUB.04">
                        <label className="er-cut-sm flex cursor-pointer items-center gap-4 bg-[#07070d] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] transition hover:shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                            <input
                                type="checkbox"
                                checked={active}
                                onChange={(event) =>
                                    setActive(event.target.checked)
                                }
                                className="h-4 w-4 accent-[#fcee0a]"
                            />

                            <div>
                                <p className="text-base font-semibold uppercase tracking-wide text-gray-200">
                                    Producto activo
                                </p>

                                <p className="er-mono mt-1 text-[10px] leading-4 text-gray-500">
                                    Controla si el producto está disponible
                                    para la tienda.
                                </p>
                            </div>
                        </label>

                        <div className="er-cut-sm mt-5 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
                            <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                Estado actual
                            </p>

                            <div className="mt-3 flex items-center gap-2">
                                <Check
                                    size={14}
                                    className={
                                        active
                                            ? "text-[#39ff88]"
                                            : "text-gray-700"
                                    }
                                />

                                <p
                                    className={`text-lg font-bold uppercase tracking-wider ${
                                        active
                                            ? "text-[#39ff88]"
                                            : "text-[#ff2a6d]"
                                    }`}
                                >
                                    {active ? "Activo" : "Inactivo"}
                                </p>
                            </div>
                        </div>

                        <div className="er-cut-sm mt-5 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
                            <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                Inventario
                            </p>

                            <div className="mt-3 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Boxes
                                        size={14}
                                        className="text-[#fcee0a]"
                                    />

                                    <p className="text-base font-semibold uppercase tracking-wide text-gray-300">
                                        Stock
                                    </p>
                                </div>

                                <p className={`text-3xl font-bold ${stockClass}`}>
                                    {product.stock}
                                </p>
                            </div>

                            <Link
                                to={`/admin/productos?producto=${product.id}`}
                                className="er-cut-sm er-mono mt-4 flex w-full items-center justify-center px-3 py-2.5 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)] transition-colors hover:bg-[#00f0ff]/10"
                            >
                                Ajustar stock
                            </Link>
                        </div>

                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={updateProduct.isPending}
                            className="er-btn-primary er-cut-sm mt-6 flex w-full items-center justify-center gap-2 px-5 py-4 text-base font-bold uppercase tracking-widest"
                        >
                            <Save size={16} />

                            {updateProduct.isPending
                                ? "Guardando..."
                                : "Guardar cambios"}
                        </button>

                        <p className="er-mono mt-4 break-all text-center text-[9px] text-gray-600">
                            {product.id}
                        </p>
                    </Panel>
                </aside>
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
