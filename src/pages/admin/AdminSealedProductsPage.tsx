import { useEffect, useMemo, useState } from "react";

import {
    ArrowLeft,
    Box,
    ExternalLink,
    ImageIcon,
    Pencil,
    Plus,
    Save,
    Search,
    X,
} from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";

import toast from "react-hot-toast";

import { AdminInitialStockField } from "../../components/admin/inventory/AdminInitialStockField";
import { useInitialStock } from "../../hooks/admin/inventory/useInitialStock";
import { AdminSkuField } from "../../components/admin/AdminSkuField";
import { useAdminProducts } from "../../hooks/admin/products/useAdminProducts";
import { buildSealedSku, makeUniqueSku } from "../../utils/sku";
import { AdminImagePickerButton } from "../../components/admin/storage/AdminImagePickerButton";
import { AdminGalleryEditor } from "../../components/admin/AdminGalleryEditor";
import { AdminFormSection } from "../../components/admin/AdminFormSection";

import type { SealedCommercialData } from "../../actions/admin/catalog/createAdminSealedProduct";

import { useAdminGames } from "../../hooks/admin/catalog/useAdminGames";

import { useAdminSets } from "../../hooks/admin/catalog/useAdminSets";

import { useAdminSealedProducts } from "../../hooks/admin/catalog/useAdminSealedProducts";

import {
    useCreateAdminSealedProduct,
    useCreateSealedCommercialProduct,
    useUpdateAdminSealedProduct,
} from "../../hooks/admin/catalog/useAdminSealedProductMutations";

// Los errores de Supabase no siempre son instancias de Error
const getErrorMessage = (error: unknown, fallback: string) => {
    if (error instanceof Error) {
        return error.message;
    }

    if (
        typeof error === "object" &&
        error !== null &&
        "message" in error &&
        typeof error.message === "string"
    ) {
        return error.message;
    }

    return fallback;
};

export const AdminSealedProductsPage = () => {
    const { data: games = [], isLoading: isGamesLoading } = useAdminGames();

    const { data: sets = [], isLoading: isSetsLoading } = useAdminSets();

    const {
        data: sealedProducts = [],
        isLoading: isSealedLoading,
        isError,
    } = useAdminSealedProducts();

    const createSealed = useCreateAdminSealedProduct();

    const updateSealed = useUpdateAdminSealedProduct();

    const createCommercial = useCreateSealedCommercialProduct();

    const {
        initialStock,
        setInitialStock,
        parseInitialStock,
        loadInitialStock,
        isLoadingStock,
    } = useInitialStock();

    const [search, setSearch] = useState("");

    const [gameFilter, setGameFilter] = useState("all");

    const [setFilter, setSetFilter] = useState("all");

    // ?nuevo=1 (Acciones rápidas del dashboard) abre el
    // formulario de creación al llegar
    const [searchParams, setSearchParams] = useSearchParams();

    const [isCreating, setIsCreating] = useState(
        () => searchParams.get("nuevo") === "1"
    );

    // Se quita el parámetro para que al recargar no se reabra
    useEffect(() => {
        if (searchParams.has("nuevo")) {
            setSearchParams({}, { replace: true });
        }
    }, [searchParams, setSearchParams]);

    const [editingId, setEditingId] = useState<string | null>(null);

    const [gameId, setGameId] = useState("");

    const [setId, setSetId] = useState("");

    const [name, setName] = useState("");

    const [type, setType] = useState("");

    const [imageUrl, setImageUrl] = useState("");

    const [galleryImages, setGalleryImages] = useState<string[]>([]);

    const [description, setDescription] = useState("");

    // ==========================================
    // PRODUCTO COMERCIAL
    // ==========================================

    const [sku, setSku] = useState("");

    const [language, setLanguage] = useState("ES");

    const [price, setPrice] = useState("");

    const [weightGrams, setWeightGrams] = useState("");

    const [lengthCm, setLengthCm] = useState("");

    const [widthCm, setWidthCm] = useState("");

    const [heightCm, setHeightCm] = useState("");

    const [active, setActive] = useState(true);

    // ==========================================
    // SKU AUTOMÁTICO (hasta que se edite a mano)
    // ==========================================

    const { data: allProducts = [] } = useAdminProducts();

    const [skuTouched, setSkuTouched] = useState(false);

    const autoSku = useMemo(() => {
        const game = games.find((item) => item.id === gameId);

        const set = sets.find((item) => item.id === setId);

        if (!game || !set) {
            return "";
        }

        return makeUniqueSku(
            buildSealedSku({ game, set, type, language }),
            allProducts.map((product) => product.sku)
        );
    }, [games, sets, gameId, setId, type, language, allProducts]);

    const effectiveSku = skuTouched ? sku : autoSku;

    // Producto en tienda del sellado que se está editando (si ya tiene)
    const editingStoreProduct = editingId
        ? (sealedProducts.find((product) => product.id === editingId)
              ?.products?.[0] ?? null)
        : null;

    const needsCommercial = !editingId || !editingStoreProduct;

    const availableSets = useMemo(() => {
        if (!gameId) {
            return [];
        }

        return sets.filter((set) => set.game_id === gameId);
    }, [sets, gameId]);

    const filterSets = useMemo(() => {
        if (gameFilter === "all") {
            return sets;
        }

        return sets.filter((set) => set.game_id === gameFilter);
    }, [sets, gameFilter]);

    const resetForm = () => {
        setInitialStock("");
        setSkuTouched(false);
        setGameId("");
        setSetId("");
        setName("");
        setType("");
        setImageUrl("");
        setGalleryImages([]);
        setDescription("");

        setSku("");
        setLanguage("ES");
        setPrice("");
        setWeightGrams("");
        setLengthCm("");
        setWidthCm("");
        setHeightCm("");
        setActive(true);

        setEditingId(null);

        setIsCreating(false);
    };

    // Mismas reglas que en Cartas; devuelve null si algo falta
    const validateCommercial = (): SealedCommercialData | null => {
        if (!effectiveSku.trim()) {
            toast.error("Ingresa el SKU del producto.");
            return null;
        }

        if (!language) {
            toast.error("Selecciona el idioma.");
            return null;
        }

        const normalizedPrice = Number(price);
        const normalizedWeight = Number(weightGrams);
        const normalizedLength = Number(lengthCm);
        const normalizedWidth = Number(widthCm);
        const normalizedHeight = Number(heightCm);

        if (!Number.isFinite(normalizedPrice) || normalizedPrice <= 0) {
            toast.error("El precio debe ser mayor a 0.");
            return null;
        }

        if (!Number.isInteger(normalizedWeight) || normalizedWeight <= 0) {
            toast.error("El peso debe ser un número entero mayor a 0.");
            return null;
        }

        if (!Number.isFinite(normalizedLength) || normalizedLength <= 0) {
            toast.error("El largo debe ser mayor a 0.");
            return null;
        }

        if (!Number.isFinite(normalizedWidth) || normalizedWidth <= 0) {
            toast.error("El ancho debe ser mayor a 0.");
            return null;
        }

        if (!Number.isFinite(normalizedHeight) || normalizedHeight <= 0) {
            toast.error("El alto debe ser mayor a 0.");
            return null;
        }

        return {
            sku: effectiveSku.trim(),
            language,
            price: normalizedPrice,
            weightGrams: normalizedWeight,
            lengthCm: normalizedLength,
            widthCm: normalizedWidth,
            heightCm: normalizedHeight,
            active,
        };
    };

    const handleCreate = async () => {
        if (!gameId) {
            toast.error("Selecciona un juego.");
            return;
        }

        if (!setId) {
            toast.error("Selecciona un set.");
            return;
        }

        if (!name.trim()) {
            toast.error("Ingresa el nombre del producto.");
            return;
        }

        if (!type.trim()) {
            toast.error("Selecciona el tipo de producto.");
            return;
        }

        const commercial = validateCommercial();

        if (!commercial) {
            return;
        }

        const stockQuantity = parseInitialStock();

        if (stockQuantity === null) {
            return;
        }

        try {
            const created = await createSealed.mutateAsync({
                setId,
                name: name.trim(),
                type: type.trim(),
                imageUrl: imageUrl.trim() || null,
                description: description.trim() || null,
                galleryImages,
                commercial,
            });

            const stockLoaded = await loadInitialStock(
                created.product_id,
                stockQuantity
            );

            if (stockLoaded) {
                toast.success(
                    stockQuantity > 0
                        ? `Sellado creado con ${stockQuantity} en stock.`
                        : "Sellado y producto creados (sin stock)."
                );
            }

            resetForm();
        } catch (error) {
            console.error(error);

            toast.error(
                getErrorMessage(error, "No se pudo crear el producto sellado.")
            );
        }
    };

    const startEditing = (product: (typeof sealedProducts)[number]) => {
        setEditingId(product.id);

        setGameId(product.set?.game_id ?? "");

        setSetId(product.set_id);

        setName(product.name);

        setType(product.type);

        setImageUrl(product.image_url ?? "");

        setGalleryImages(
            [...(product.images ?? [])]
                .sort((a, b) => a.sort_order - b.sort_order)
                .map((image) => image.image_url)
        );

        setDescription(product.description ?? "");

        setIsCreating(false);
    };

    const handleUpdate = async () => {
        if (!editingId) {
            return;
        }

        if (!setId) {
            toast.error("Selecciona un set.");
            return;
        }

        if (!name.trim()) {
            toast.error("Ingresa el nombre del producto.");
            return;
        }

        if (!type.trim()) {
            toast.error("Selecciona el tipo de producto.");
            return;
        }

        // Si aún no tiene producto en la tienda, se crea al guardar
        const commercial = needsCommercial ? validateCommercial() : null;

        if (needsCommercial && !commercial) {
            return;
        }

        const stockQuantity = commercial ? parseInitialStock() : 0;

        if (stockQuantity === null) {
            return;
        }

        try {
            await updateSealed.mutateAsync({
                id: editingId,
                setId,
                name: name.trim(),
                type: type.trim(),
                imageUrl: imageUrl.trim() || null,
                description: description.trim() || null,
                galleryImages,
            });

            let stockLoaded = true;

            if (commercial) {
                const createdProduct = await createCommercial.mutateAsync({
                    sealedProductId: editingId,
                    commercial,
                });

                stockLoaded = await loadInitialStock(
                    createdProduct.id,
                    stockQuantity
                );
            }

            if (stockLoaded) {
                toast.success(
                    commercial
                        ? "Sellado actualizado y producto creado correctamente."
                        : "Producto sellado actualizado correctamente."
                );
            }

            resetForm();
        } catch (error) {
            console.error(error);

            toast.error(
                getErrorMessage(
                    error,
                    "No se pudo actualizar el producto sellado."
                )
            );
        }
    };

    const handleGameChange = (value: string) => {
        setGameId(value);
        setSetId("");
    };

    const filteredProducts = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return sealedProducts.filter((product) => {
            const productGameId = product.set?.game_id ?? "";

            if (gameFilter !== "all" && productGameId !== gameFilter) {
                return false;
            }

            if (setFilter !== "all" && product.set_id !== setFilter) {
                return false;
            }

            if (!normalizedSearch) {
                return true;
            }

            const productName = product.name.toLowerCase();

            const productType = product.type.toLowerCase();

            const setName = product.set?.name?.toLowerCase() ?? "";

            const gameName = product.set?.game?.name?.toLowerCase() ?? "";

            return (
                productName.includes(normalizedSearch) ||
                productType.includes(normalizedSearch) ||
                setName.includes(normalizedSearch) ||
                gameName.includes(normalizedSearch)
            );
        });
    }, [sealedProducts, search, gameFilter, setFilter]);

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const th =
        "er-mono px-5 py-4 text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const labelClass =
        "er-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const backLink =
        "er-mono mb-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-500 transition-colors hover:text-[#fcee0a]";

    const selectClass =
        "er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm uppercase tracking-wider";

    const inputClass = "er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm";

    if (isGamesLoading || isSetsLoading || isSealedLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando productos sellados
                    <span className="er-blink">_</span>
                </p>
            </section>
        );
    }

    if (isError) {
        return (
            <section className="er-root">

                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar los productos sellados.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="er-root">

            {/* ================================= */}
            {/* VOLVER */}
            {/* ================================= */}

            <Link to="/admin/catalogo" className={backLink}>
                <ArrowLeft size={15} />
                Volver al catálogo
            </Link>

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="er-hazard h-3 w-16" />

                        <p className="er-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            NetRunner // Catálogo
                        </p>
                    </div>

                    <h1
                        className="er-glitch mt-3 text-5xl font-bold uppercase tracking-wider text-white sm:text-6xl"
                        data-text="Sellados"
                    >
                        Sellados
                    </h1>

                    <p className="er-mono mt-3 text-sm text-gray-400">
                        &gt; Gestiona ETB, booster boxes, decks y otros
                        productos sellados
                        <span className="er-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        resetForm();
                        setIsCreating(true);
                    }}
                    className="er-btn-primary er-cut-sm inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-bold uppercase tracking-widest"
                >
                    <Plus size={16} />
                    Nuevo sellado
                </button>
            </div>

            {/* ================================= */}
            {/* FORMULARIO */}
            {/* ================================= */}

            {(isCreating || editingId) && (
                <div
                    className={`er-frame er-cut mb-7 ${
                        editingId ? "er-accent-cyan" : "er-accent-yellow"
                    }`}
                >
                    <div className="er-inner er-cut p-6">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // {editingId ? "Modo edición" : "Nuevo registro"}
                                </p>

                                <h2 className="mt-1 text-2xl font-bold uppercase tracking-wider text-white">
                                    {editingId
                                        ? "Editar producto sellado"
                                        : "Nuevo producto sellado"}
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={resetForm}
                                aria-label="Cerrar formulario"
                                className="text-gray-600 transition-colors hover:text-[#ff2a6d]"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            <label>
                                <span className={labelClass}>Juego</span>

                                <select
                                    value={gameId}
                                    onChange={(event) =>
                                        handleGameChange(event.target.value)
                                    }
                                    className={selectClass}
                                >
                                    <option value="">
                                        Seleccionar juego...
                                    </option>

                                    {games.map((game) => (
                                        <option key={game.id} value={game.id}>
                                            {game.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                <span className={labelClass}>Set</span>

                                <select
                                    value={setId}
                                    onChange={(event) =>
                                        setSetId(event.target.value)
                                    }
                                    disabled={!gameId}
                                    className={selectClass}
                                >
                                    <option value="">
                                        Seleccionar set...
                                    </option>

                                    {availableSets.map((set) => (
                                        <option key={set.id} value={set.id}>
                                            {set.name}
                                            {set.code ? ` (${set.code})` : ""}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                <span className={labelClass}>Nombre</span>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(event) =>
                                        setName(event.target.value)
                                    }
                                    placeholder="Ej: Elite Trainer Box"
                                    className={inputClass}
                                />
                            </label>

                            <label>
                                <span className={labelClass}>Tipo</span>

                                <select
                                    value={type}
                                    onChange={(event) =>
                                        setType(event.target.value)
                                    }
                                    className={selectClass}
                                >
                                    <option value="">
                                        Seleccionar tipo...
                                    </option>
                                    <option value="Elite Trainer Box">
                                        Elite Trainer Box
                                    </option>
                                    <option value="Booster Box">
                                        Booster Box
                                    </option>
                                    <option value="Booster Pack">
                                        Booster Pack
                                    </option>
                                    <option value="Booster Bundle">
                                        Booster Bundle
                                    </option>
                                    <option value="Deck">Deck</option>
                                    <option value="Collection">
                                        Collection
                                    </option>
                                    <option value="Tin">Tin</option>
                                    <option value="Blister">Blister</option>
                                    <option value="Other">Otro</option>
                                </select>
                            </label>

                            <label className="md:col-span-2">
                                <span className={labelClass}>URL portada</span>

                                <div className="flex gap-2">
                                    <input
                                        type="url"
                                        value={imageUrl}
                                        onChange={(event) =>
                                            setImageUrl(event.target.value)
                                        }
                                        placeholder="https://..."
                                        className={inputClass}
                                    />

                                    <AdminImagePickerButton
                                        onSelect={setImageUrl}
                                        className="mt-2"
                                    />
                                </div>
                            </label>
                        </div>

                        <label className="mt-5 block">
                            <span className={labelClass}>Descripción</span>

                            <textarea
                                value={description}
                                onChange={(event) =>
                                    setDescription(event.target.value)
                                }
                                rows={4}
                                placeholder="Descripción opcional..."
                                className={`${inputClass} resize-none`}
                            />
                        </label>

                        <AdminGalleryEditor
                            coverImageUrl={imageUrl}
                            coverAlt={name}
                            images={galleryImages}
                            onChange={setGalleryImages}
                        />

                        {/* ================================= */}
                        {/* PRODUCTO EN TIENDA */}
                        {/* ================================= */}

                        {editingStoreProduct ? (
                            <AdminFormSection
                                title="Producto en tienda"
                                description="Este sellado ya tiene su producto comercial. Precio, stock y estado se editan en Productos."
                                code="COM.03"
                            >
                                <div className="er-cut-sm mt-5 flex flex-col gap-4 bg-[#00f0ff]/[0.04] p-4 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.3)] sm:flex-row sm:items-center sm:justify-between">
                                    <p className="er-mono text-xs uppercase tracking-widest text-gray-300">
                                        SKU {editingStoreProduct.sku} · $
                                        {Number(
                                            editingStoreProduct.price
                                        ).toLocaleString("es-CL")}{" "}
                                        · Stock {editingStoreProduct.stock} ·{" "}
                                        {editingStoreProduct.active
                                            ? "Activo"
                                            : "Inactivo"}
                                    </p>

                                    <Link
                                        to={`/admin/productos/${editingStoreProduct.id}/editar`}
                                        className="er-cut-sm er-mono inline-flex items-center justify-center gap-2 bg-[#00f0ff] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#fcee0a]"
                                    >
                                        <ExternalLink size={13} />
                                        Editar producto
                                    </Link>
                                </div>
                            </AdminFormSection>
                        ) : (
                            <>
                                <AdminFormSection
                                    title="Datos comerciales"
                                    description={
                                        editingId
                                            ? "Este sellado aún no está en la tienda. Al guardar se creará su producto comercial."
                                            : "Al crear el sellado también se creará automáticamente su producto comercial."
                                    }
                                    code="COM.03"
                                >
                                    {editingId && (
                                        <p className="er-cut-sm er-mono mt-4 inline-flex bg-[#ff2a6d]/10 px-3 py-1 text-[10px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]">
                                            Sin producto en tienda
                                        </p>
                                    )}

                                    <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                                        <AdminSkuField
                                            value={effectiveSku}
                                            isAuto={!skuTouched}
                                            onChange={(value) => {
                                                setSku(value);
                                                setSkuTouched(true);
                                            }}
                                            onRegenerate={() => setSkuTouched(false)}
                                            labelClass={labelClass}
                                            inputClass={inputClass}
                                        />

                                        <label>
                                            <span className={labelClass}>Idioma</span>

                                            <select
                                                value={language}
                                                onChange={(event) =>
                                                    setLanguage(event.target.value)
                                                }
                                                className={selectClass}
                                            >
                                                <option value="ES">Español</option>
                                                <option value="EN">Inglés</option>
                                                <option value="JP">Japonés</option>
                                            </select>
                                        </label>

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
                                                placeholder="Ej: 24990"
                                                className={inputClass}
                                            />
                                        </label>
                                    </div>
                                </AdminFormSection>

                                <AdminFormSection
                                    title="Peso y dimensiones"
                                    description="Estos datos son obligatorios para que Chilenvíos pueda cotizar el despacho."
                                    code="DIM.04"
                                >
                                    <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
                                                placeholder="Ej: 450"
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
                                                placeholder="Ej: 15"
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
                                                placeholder="Ej: 10"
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
                                                placeholder="Ej: 5"
                                                className={inputClass}
                                            />
                                        </label>
                                    </div>
                                </AdminFormSection>

                                <AdminFormSection title="Publicación" code="PUB.05">
                                    <label className="er-cut-sm mt-5 flex max-w-md cursor-pointer items-center gap-4 bg-[#07070d] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] transition hover:shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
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
                                                El producto podrá mostrarse en
                                                la tienda cuando tenga stock.
                                            </p>
                                        </div>
                                    </label>

                                    <AdminInitialStockField
                                        value={initialStock}
                                        onChange={setInitialStock}
                                    />
                                </AdminFormSection>
                            </>
                        )}

                        <button
                            type="button"
                            onClick={editingId ? handleUpdate : handleCreate}
                            disabled={
                                createSealed.isPending ||
                                updateSealed.isPending ||
                                createCommercial.isPending ||
                                isLoadingStock
                            }
                            className="er-btn-primary er-cut-sm mt-7 inline-flex items-center gap-2 px-5 py-3 text-base font-bold uppercase tracking-widest"
                        >
                            <Save size={15} />

                            {editingId
                                ? updateSealed.isPending ||
                                  createCommercial.isPending
                                    ? "Guardando..."
                                    : "Guardar cambios"
                                : createSealed.isPending
                                  ? "Creando..."
                                  : "Crear sellado y producto"}
                        </button>
                    </div>
                </div>
            )}

            {/* ================================= */}
            {/* FILTROS */}
            {/* ================================= */}

            <div className="er-frame er-accent-cyan er-cut mb-5">
                <div className="er-inner er-cut grid gap-3 p-4 lg:grid-cols-[1fr_220px_260px]">
                    <div className="relative">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00f0ff]/60"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Buscar nombre, tipo, set..."
                            className="er-input er-mono er-cut-sm w-full py-3 pl-10 pr-4 text-sm"
                        />
                    </div>

                    <select
                        value={gameFilter}
                        onChange={(event) => {
                            setGameFilter(event.target.value);
                            setSetFilter("all");
                        }}
                        className="er-input er-mono er-cut-sm px-4 py-3 text-sm uppercase tracking-wider"
                    >
                        <option value="all">Todos los juegos</option>

                        {games.map((game) => (
                            <option key={game.id} value={game.id}>
                                {game.name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={setFilter}
                        onChange={(event) => setSetFilter(event.target.value)}
                        className="er-input er-mono er-cut-sm px-4 py-3 text-sm uppercase tracking-wider"
                    >
                        <option value="all">Todos los sets</option>

                        {filterSets.map((set) => (
                            <option key={set.id} value={set.id}>
                                {set.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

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
                    <table className="w-full min-w-[950px]">
                        <thead>
                            <tr className="border-b border-[#fcee0a]/20 bg-[#fcee0a]/[0.03]">
                                <th className={`${th} text-left`}>Producto</th>

                                <th className={`${th} text-left`}>Juego</th>

                                <th className={`${th} text-left`}>Set</th>

                                <th className={`${th} text-left`}>Tipo</th>

                                <th className={`${th} text-left`}>Tienda</th>

                                <th className={`${th} text-right`}>Acción</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => (
                                    <tr
                                        key={product.id}
                                        className="er-row border-b border-white/5 last:border-0"
                                    >
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="er-cut-sm flex h-20 w-20 shrink-0 items-center justify-center bg-[#07070d] p-2 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                                                    {product.image_url ? (
                                                        <img
                                                            src={
                                                                product.image_url
                                                            }
                                                            alt={product.name}
                                                            className="h-full w-full object-contain"
                                                        />
                                                    ) : (
                                                        <ImageIcon
                                                            size={20}
                                                            className="text-gray-700"
                                                        />
                                                    )}
                                                </div>

                                                <div>
                                                    <p className="text-xl font-semibold uppercase tracking-wide text-gray-100">
                                                        {product.name}
                                                    </p>

                                                    <p className="er-mono mt-1 text-[10px] uppercase tracking-widest text-gray-600">
                                                        {product.images
                                                            ?.length ?? 0}{" "}
                                                        {(product.images
                                                            ?.length ?? 0) === 1
                                                            ? "foto adicional"
                                                            : "fotos adicionales"}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <p className="text-sm font-semibold uppercase tracking-wide text-[#00f0ff]">
                                                {product.set?.game?.name ?? "—"}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-base font-medium text-gray-300">
                                            {product.set?.name ?? "—"}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="er-cut-sm er-mono inline-flex bg-[#ff2a6d]/10 px-3 py-1 text-[10px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]">
                                                {product.type}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            {product.products?.[0] ? (
                                                <div>
                                                    <p className="text-base font-semibold text-[#fcee0a]">
                                                        $
                                                        {Number(
                                                            product.products[0]
                                                                .price
                                                        ).toLocaleString(
                                                            "es-CL"
                                                        )}
                                                    </p>

                                                    <p className="er-mono mt-1 text-[10px] uppercase tracking-widest text-gray-500">
                                                        Stock{" "}
                                                        {
                                                            product.products[0]
                                                                .stock
                                                        }
                                                        {!product.products[0]
                                                            .active &&
                                                            " · Inactivo"}
                                                    </p>
                                                </div>
                                            ) : (
                                                <span className="er-cut-sm er-mono inline-flex bg-[#ff2a6d]/10 px-3 py-1 text-[10px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]">
                                                    Sin producto
                                                </span>
                                            )}
                                        </td>

                                        <td className="px-5 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    startEditing(product)
                                                }
                                                className="er-cut-sm er-mono inline-flex items-center gap-2 bg-[#fcee0a] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#00f0ff]"
                                            >
                                                <Pencil size={13} />
                                                Editar
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-5 py-16 text-center"
                                    >
                                        <Box
                                            size={30}
                                            className="mx-auto text-gray-700"
                                        />

                                        <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                                            No encontramos productos sellados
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
