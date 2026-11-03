import { useEffect, useMemo, useState } from "react";

import {
    ArrowLeft,
    CreditCard,
    ImageIcon,
    Pencil,
    Plus,
    Save,
    Search,
    Trash2,
    X,
} from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";

import toast from "react-hot-toast";

import { AdminInitialStockField } from "../../components/admin/inventory/AdminInitialStockField";
import { useInitialStock } from "../../hooks/admin/inventory/useInitialStock";
import { AdminSkuField } from "../../components/admin/AdminSkuField";
import { stockColor } from "../../components/admin/inventory/stockColor";
import { formatClp } from "../../utils/format";
import { useAdminProducts } from "../../hooks/admin/products/useAdminProducts";
import { buildSingleSku, makeUniqueSku } from "../../utils/sku";
import { AdminImagePickerButton } from "../../components/admin/storage/AdminImagePickerButton";
import { AdminFormSection as FormSection } from "../../components/admin/AdminFormSection";
import {
    CARD_CONDITIONS,
    CARD_CONDITION_INFO,
    DEFAULT_CARD_CONDITION,
} from "../../constants/conditions";

import { useAdminGames } from "../../hooks/admin/catalog/useAdminGames";

import { useAdminSets } from "../../hooks/admin/catalog/useAdminSets";

import { useAdminCards } from "../../hooks/admin/catalog/useAdminCards";

import {
    useCreateAdminCard,
    useUpdateAdminCard,
} from "../../hooks/admin/catalog/useAdminCardMutations";

export const AdminCardsPage = () => {
    const { data: games = [], isLoading: isGamesLoading } = useAdminGames();

    const { data: sets = [], isLoading: isSetsLoading } = useAdminSets();

    const {
        data: cards = [],
        isLoading: isCardsLoading,
        isError,
    } = useAdminCards();

    const createCard = useCreateAdminCard();

    const updateCard = useUpdateAdminCard();

    // ==========================================
    // FILTROS
    // ==========================================

    const [search, setSearch] = useState("");

    const [gameFilter, setGameFilter] = useState("all");

    const [setFilter, setSetFilter] = useState("all");

    // ==========================================
    // FORMULARIO
    // ==========================================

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

    const [number, setNumber] = useState("");

    const [rarity, setRarity] = useState("");

    const [imageUrl, setImageUrl] = useState("");

    const [galleryImages, setGalleryImages] = useState<string[]>([]);

    const [description, setDescription] = useState("");

    // ==========================================
    // PRODUCTO COMERCIAL
    // ==========================================

    const [sku, setSku] = useState("");

    const [language, setLanguage] = useState("ES");

    const [condition, setCondition] = useState<string>(
        DEFAULT_CARD_CONDITION
    );

    const [price, setPrice] = useState("");

    const [weightGrams, setWeightGrams] = useState("");

    const [lengthCm, setLengthCm] = useState("");

    const [widthCm, setWidthCm] = useState("");

    const [heightCm, setHeightCm] = useState("");

    const [active, setActive] = useState(true);

    const {
        initialStock,
        setInitialStock,
        parseInitialStock,
        loadInitialStock,
        isLoadingStock,
    } = useInitialStock();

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
            buildSingleSku({ game, set, number, language, condition }),
            allProducts.map((product) => product.sku)
        );
    }, [games, sets, gameId, setId, number, language, condition, allProducts]);

    const effectiveSku = skuTouched ? sku : autoSku;

    // ==========================================
    // SETS
    // ==========================================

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

    // ==========================================
    // RESET
    // ==========================================

    const resetForm = () => {
        setInitialStock("");
        setSkuTouched(false);
        setGameId("");
        setSetId("");
        setName("");
        setNumber("");
        setRarity("");
        setImageUrl("");

        setGalleryImages([]);

        setDescription("");

        setSku("");

        setLanguage("ES");

        setCondition(DEFAULT_CARD_CONDITION);

        setPrice("");

        setWeightGrams("");
        setLengthCm("");
        setWidthCm("");
        setHeightCm("");

        setActive(true);

        setEditingId(null);

        setIsCreating(false);
    };

    // ==========================================
    // GALERÍA
    // ==========================================

    const addGalleryImage = () => {
        setGalleryImages((current) => [...current, ""]);
    };

    const updateGalleryImage = (index: number, value: string) => {
        setGalleryImages((current) =>
            current.map((image, imageIndex) =>
                imageIndex === index ? value : image
            )
        );
    };

    const removeGalleryImage = (index: number) => {
        setGalleryImages((current) =>
            current.filter((_, imageIndex) => imageIndex !== index)
        );
    };

    // ==========================================
    // CREAR
    // ==========================================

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
            toast.error("Ingresa el nombre de la carta.");

            return;
        }

        if (!effectiveSku.trim()) {
            toast.error("Ingresa el SKU del producto.");

            return;
        }

        if (!language) {
            toast.error("Selecciona el idioma.");

            return;
        }

        const normalizedPrice = Number(price);

        const normalizedWeight = Number(weightGrams);

        const normalizedLength = Number(lengthCm);

        const normalizedWidth = Number(widthCm);

        const normalizedHeight = Number(heightCm);

        if (!Number.isFinite(normalizedPrice) || normalizedPrice <= 0) {
            toast.error("El precio debe ser mayor a 0.");

            return;
        }

        if (!Number.isInteger(normalizedWeight) || normalizedWeight <= 0) {
            toast.error("El peso debe ser un número entero mayor a 0.");

            return;
        }

        if (!Number.isFinite(normalizedLength) || normalizedLength <= 0) {
            toast.error("El largo debe ser mayor a 0.");

            return;
        }

        if (!Number.isFinite(normalizedWidth) || normalizedWidth <= 0) {
            toast.error("El ancho debe ser mayor a 0.");

            return;
        }

        if (!Number.isFinite(normalizedHeight) || normalizedHeight <= 0) {
            toast.error("El alto debe ser mayor a 0.");

            return;
        }

        const stockQuantity = parseInitialStock();

        if (stockQuantity === null) {
            return;
        }

        try {
            const created = await createCard.mutateAsync({
                setId,
                name: name.trim(),
                number: number.trim() || null,
                rarity: rarity.trim() || null,
                imageUrl: imageUrl.trim() || null,
                description: description.trim() || null,
                galleryImages,
                sku: effectiveSku.trim(),
                language,
                condition,
                price: normalizedPrice,
                weightGrams: normalizedWeight,
                lengthCm: normalizedLength,
                widthCm: normalizedWidth,
                heightCm: normalizedHeight,
                active,
            });

            const stockLoaded = await loadInitialStock(
                created.product_id,
                stockQuantity
            );

            if (stockLoaded) {
                toast.success(
                    stockQuantity > 0
                        ? `Carta creada con ${stockQuantity} en stock.`
                        : "Carta y producto creados (sin stock)."
                );
            }

            resetForm();
        } catch (error) {
            console.error("Error creando carta:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "No se pudo crear la carta."
            );
        }
    };

    // ==========================================
    // EDITAR
    // ==========================================

    const startEditing = (card: (typeof cards)[number]) => {
        setEditingId(card.id);

        setGameId(card.set?.game_id ?? "");

        setSetId(card.set_id);

        setName(card.name);

        setNumber(card.number ?? "");

        setRarity(card.rarity ?? "");

        setImageUrl(card.image_url ?? "");

        setGalleryImages(
            [...(card.images ?? [])]
                .sort((a, b) => a.sort_order - b.sort_order)
                .map((image) => image.image_url)
        );

        setDescription(card.description ?? "");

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
            toast.error("Ingresa el nombre de la carta.");

            return;
        }

        try {
            await updateCard.mutateAsync({
                id: editingId,
                setId,
                name: name.trim(),
                number: number.trim() || null,
                rarity: rarity.trim() || null,
                imageUrl: imageUrl.trim() || null,
                description: description.trim() || null,
                galleryImages,
            });

            toast.success("Carta actualizada correctamente.");

            resetForm();
        } catch (error) {
            console.error(error);

            toast.error("No se pudo actualizar la carta.");
        }
    };

    // ==========================================
    // JUEGO
    // ==========================================

    const handleGameChange = (value: string) => {
        setGameId(value);

        setSetId("");
    };

    // ==========================================
    // FILTRAR CARTAS
    // ==========================================

    const filteredCards = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return cards.filter((card) => {
            const cardGameId = card.set?.game_id ?? "";

            if (gameFilter !== "all" && cardGameId !== gameFilter) {
                return false;
            }

            if (setFilter !== "all" && card.set_id !== setFilter) {
                return false;
            }

            if (!normalizedSearch) {
                return true;
            }

            const cardName = card.name.toLowerCase();

            const cardNumber = card.number?.toLowerCase() ?? "";

            const cardRarity = card.rarity?.toLowerCase() ?? "";

            const setName = card.set?.name?.toLowerCase() ?? "";

            const gameName = card.set?.game?.name?.toLowerCase() ?? "";

            return (
                cardName.includes(normalizedSearch) ||
                cardNumber.includes(normalizedSearch) ||
                cardRarity.includes(normalizedSearch) ||
                setName.includes(normalizedSearch) ||
                gameName.includes(normalizedSearch)
            );
        });
    }, [cards, search, gameFilter, setFilter]);

    // ==========================================
    // CLASES REUTILIZABLES
    // ==========================================

    const th =
        "er-mono px-5 py-4 text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const labelClass =
        "er-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const backLink =
        "er-mono mb-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-500 transition-colors hover:text-[#fcee0a]";

    const inputClass = "er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm";

    const selectClass = `${inputClass} uppercase tracking-wider`;

    // ==========================================
    // LOADING
    // ==========================================

    if (isGamesLoading || isSetsLoading || isCardsLoading) {
        return (
            <section className="er-root">
                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando cartas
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
                            No pudimos cargar las cartas.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="er-root">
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
                        data-text="Cartas"
                    >
                        Cartas
                    </h1>

                    <p className="er-mono mt-3 text-sm text-gray-400">
                        &gt; Gestiona las cartas disponibles en cada expansión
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

                    Nueva carta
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
                                    {editingId ? "Editar carta" : "Nueva carta"}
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

                        {/* ================================= */}
                        {/* DATOS CATÁLOGO */}
                        {/* ================================= */}

                        <FormSection
                            first
                            title="Datos de la carta"
                            description="Información propia de la carta dentro del catálogo."
                            code="CRD.01"
                        >
                            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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
                                            <option
                                                key={game.id}
                                                value={game.id}
                                            >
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

                                                {set.code
                                                    ? ` (${set.code})`
                                                    : ""}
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
                                        placeholder="Ej: Charizard ex"
                                        className={inputClass}
                                    />
                                </label>

                                <label>
                                    <span className={labelClass}>Número</span>

                                    <input
                                        type="text"
                                        value={number}
                                        onChange={(event) =>
                                            setNumber(event.target.value)
                                        }
                                        placeholder="Ej: 125/197"
                                        className={inputClass}
                                    />
                                </label>

                                <label>
                                    <span className={labelClass}>Rareza</span>

                                    <input
                                        type="text"
                                        value={rarity}
                                        onChange={(event) =>
                                            setRarity(event.target.value)
                                        }
                                        placeholder="Ej: Double Rare"
                                        className={inputClass}
                                    />
                                </label>

                                <label>
                                    <span className={labelClass}>
                                        URL portada
                                    </span>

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
                                    placeholder="Descripción opcional de la carta..."
                                    className={`${inputClass} resize-none`}
                                />
                            </label>
                        </FormSection>

                        {/* ================================= */}
                        {/* IMÁGENES */}
                        {/* ================================= */}

                        <FormSection
                            title="Imágenes"
                            description="La portada se usa como imagen principal. La galería aparecerá en el detalle del producto."
                            code="IMG.02"
                        >
                            <div className="mt-4 flex justify-end">
                                <button
                                    type="button"
                                    onClick={addGalleryImage}
                                    className="er-cut-sm er-mono inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)] transition-colors hover:bg-[#00f0ff]/10"
                                >
                                    <Plus size={14} />

                                    Agregar imagen
                                </button>
                            </div>

                            <div className="mt-5 grid gap-5 lg:grid-cols-[220px_1fr]">
                                <div>
                                    <p className="er-mono mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                        Portada
                                    </p>

                                    <div className="er-cut-sm flex h-72 items-center justify-center bg-[#07070d] p-4 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.35)]">
                                        {imageUrl ? (
                                            <img
                                                src={imageUrl}
                                                alt={name || "Portada"}
                                                className="h-full w-full object-contain"
                                            />
                                        ) : (
                                            <ImageIcon
                                                size={28}
                                                className="text-gray-700"
                                            />
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <p className="er-mono mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                        Galería
                                    </p>

                                    {galleryImages.length > 0 ? (
                                        <div className="grid gap-4 md:grid-cols-2">
                                            {galleryImages.map(
                                                (galleryImage, index) => (
                                                    <div
                                                        key={index}
                                                        className="er-cut-sm bg-[#07070d] p-3 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]"
                                                    >
                                                        <div className="flex h-40 items-center justify-center bg-[#0b0b14] p-3">
                                                            {galleryImage ? (
                                                                <img
                                                                    src={
                                                                        galleryImage
                                                                    }
                                                                    alt={`${name || "Carta"} ${index + 2}`}
                                                                    className="h-full w-full object-contain"
                                                                />
                                                            ) : (
                                                                <ImageIcon
                                                                    size={24}
                                                                    className="text-gray-700"
                                                                />
                                                            )}
                                                        </div>

                                                        <div className="mt-3 flex gap-2">
                                                            <input
                                                                type="url"
                                                                value={galleryImage}
                                                                onChange={(event) =>
                                                                    updateGalleryImage(
                                                                        index,
                                                                        event.target
                                                                            .value
                                                                    )
                                                                }
                                                                placeholder="https://..."
                                                                className="er-input er-mono er-cut-sm w-full min-w-0 px-3 py-2.5 text-xs"
                                                            />

                                                            <AdminImagePickerButton
                                                                label=""
                                                                onSelect={(url) =>
                                                                    updateGalleryImage(
                                                                        index,
                                                                        url
                                                                    )
                                                                }
                                                                className="px-3"
                                                            />
                                                        </div>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removeGalleryImage(
                                                                    index
                                                                )
                                                            }
                                                            className="er-mono mt-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#ff2a6d] transition-colors hover:text-white"
                                                        >
                                                            <Trash2 size={13} />

                                                            Eliminar
                                                        </button>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    ) : (
                                        <div className="flex min-h-40 items-center justify-center border border-dashed border-[#00f0ff]/25 bg-[#07070d] p-6 text-center">
                                            <p className="er-mono text-xs text-gray-600">
                                                &gt; No hay imágenes adicionales
                                                <span className="er-blink">
                                                    _
                                                </span>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </FormSection>

                        {/* ================================= */}
                        {/* PRODUCTO COMERCIAL */}
                        {/* SOLO CREACIÓN */}
                        {/* ================================= */}

                        {!editingId && (
                            <>
                                <FormSection
                                    title="Datos comerciales"
                                    description="Al crear la carta también se creará automáticamente su producto comercial."
                                    code="COM.03"
                                >
                                    <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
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
                                            <span className={labelClass}>
                                                Idioma
                                            </span>

                                            <select
                                                value={language}
                                                onChange={(event) =>
                                                    setLanguage(
                                                        event.target.value
                                                    )
                                                }
                                                className={selectClass}
                                            >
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
                                            <span className={labelClass}>
                                                Estado
                                            </span>

                                            <select
                                                value={condition}
                                                onChange={(event) =>
                                                    setCondition(
                                                        event.target.value
                                                    )
                                                }
                                                className={selectClass}
                                            >
                                                {CARD_CONDITIONS.map(
                                                    (code) => (
                                                        <option
                                                            key={code}
                                                            value={code}
                                                        >
                                                            {code} ·{" "}
                                                            {
                                                                CARD_CONDITION_INFO[
                                                                    code
                                                                ].name
                                                            }
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </label>

                                        <label>
                                            <span className={labelClass}>
                                                Precio
                                            </span>

                                            <input
                                                type="number"
                                                min="1"
                                                step="1"
                                                value={price}
                                                onChange={(event) =>
                                                    setPrice(event.target.value)
                                                }
                                                placeholder="Ej: 15990"
                                                className={inputClass}
                                            />
                                        </label>
                                    </div>
                                </FormSection>

                                {/* ================================= */}
                                {/* ENVÍO */}
                                {/* ================================= */}

                                <FormSection
                                    title="Peso y dimensiones"
                                    description="Estos datos son obligatorios para que Chilenvíos pueda cotizar el despacho."
                                    code="DIM.04"
                                >
                                    <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                                        <label>
                                            <span className={labelClass}>
                                                Peso (g)
                                            </span>

                                            <input
                                                type="number"
                                                min="1"
                                                step="1"
                                                value={weightGrams}
                                                onChange={(event) =>
                                                    setWeightGrams(
                                                        event.target.value
                                                    )
                                                }
                                                placeholder="Ej: 25"
                                                className={inputClass}
                                            />
                                        </label>

                                        <label>
                                            <span className={labelClass}>
                                                Largo (cm)
                                            </span>

                                            <input
                                                type="number"
                                                min="0.01"
                                                step="0.01"
                                                value={lengthCm}
                                                onChange={(event) =>
                                                    setLengthCm(
                                                        event.target.value
                                                    )
                                                }
                                                placeholder="Ej: 12"
                                                className={inputClass}
                                            />
                                        </label>

                                        <label>
                                            <span className={labelClass}>
                                                Ancho (cm)
                                            </span>

                                            <input
                                                type="number"
                                                min="0.01"
                                                step="0.01"
                                                value={widthCm}
                                                onChange={(event) =>
                                                    setWidthCm(
                                                        event.target.value
                                                    )
                                                }
                                                placeholder="Ej: 9"
                                                className={inputClass}
                                            />
                                        </label>

                                        <label>
                                            <span className={labelClass}>
                                                Alto (cm)
                                            </span>

                                            <input
                                                type="number"
                                                min="0.01"
                                                step="0.01"
                                                value={heightCm}
                                                onChange={(event) =>
                                                    setHeightCm(
                                                        event.target.value
                                                    )
                                                }
                                                placeholder="Ej: 1"
                                                className={inputClass}
                                            />
                                        </label>
                                    </div>
                                </FormSection>

                                {/* ================================= */}
                                {/* PUBLICACIÓN */}
                                {/* ================================= */}

                                <FormSection title="Publicación" code="PUB.05">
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
                                </FormSection>
                            </>
                        )}

                        {/* ================================= */}
                        {/* BOTÓN */}
                        {/* ================================= */}

                        <button
                            type="button"
                            onClick={editingId ? handleUpdate : handleCreate}
                            disabled={
                                createCard.isPending ||
                                updateCard.isPending ||
                                isLoadingStock
                            }
                            className="er-btn-primary er-cut-sm mt-7 inline-flex items-center gap-2 px-5 py-3 text-base font-bold uppercase tracking-widest"
                        >
                            <Save size={15} />

                            {editingId
                                ? updateCard.isPending
                                    ? "Guardando..."
                                    : "Guardar cambios"
                                : createCard.isPending
                                  ? "Creando..."
                                  : "Crear carta y producto"}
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
                            placeholder="Buscar carta, número, rareza..."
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
                &gt; {filteredCards.length} carta
                {filteredCards.length !== 1 ? "s" : ""} encontrada
                {filteredCards.length !== 1 ? "s" : ""}
            </p>

            {/* ================================= */}
            {/* TABLA */}
            {/* ================================= */}

            <div className="er-frame er-accent-yellow er-cut">
                <div className="er-inner er-cut overflow-x-auto">
                    <table className="w-full min-w-[1150px]">
                        <thead>
                            <tr className="border-b border-[#fcee0a]/20 bg-[#fcee0a]/[0.03]">
                                <th className={`${th} text-left`}>Carta</th>

                                <th className={`${th} text-left`}>Juego</th>

                                <th className={`${th} text-left`}>Set</th>

                                <th className={`${th} text-left`}>Número</th>

                                <th className={`${th} text-left`}>Rareza</th>

                                <th className={`${th} text-left`}>Tienda</th>

                                <th className={`${th} text-right`}>Acción</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCards.length > 0 ? (
                                filteredCards.map((card) => (
                                    <tr
                                        key={card.id}
                                        className="er-row border-b border-white/5 last:border-0"
                                    >
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="er-cut-sm flex h-20 w-16 shrink-0 items-center justify-center bg-[#07070d] p-2 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                                                    {card.image_url ? (
                                                        <img
                                                            src={card.image_url}
                                                            alt={card.name}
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
                                                        {card.name}
                                                    </p>

                                                    <p className="er-mono mt-1 text-[10px] uppercase tracking-widest text-gray-600">
                                                        {card.images?.length ??
                                                            0}{" "}
                                                        foto
                                                        {(card.images?.length ??
                                                            0) !== 1
                                                            ? "s adicionales"
                                                            : " adicional"}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <p className="text-sm font-semibold uppercase tracking-wide text-[#00f0ff]">
                                                {card.set?.game?.name ?? "—"}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-base font-medium text-gray-300">
                                            {card.set?.name ?? "—"}
                                        </td>

                                        <td className="er-mono px-5 py-4 text-xs text-gray-400">
                                            {card.number ?? "—"}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="er-cut-sm er-mono inline-flex bg-[#ff2a6d]/10 px-3 py-1 text-[10px] uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]">
                                                {card.rarity ?? "Sin rareza"}
                                            </span>
                                        </td>

                                        {/* TIENDA: precio y stock de cada producto de la carta */}

                                        <td className="px-5 py-4">
                                            {card.products?.length ? (
                                                <div className="space-y-2">
                                                    {card.products.map(
                                                        (product) => (
                                                            <Link
                                                                key={product.id}
                                                                to={`/admin/productos/${product.id}/editar`}
                                                                title="Editar producto"
                                                                className="group block"
                                                            >
                                                                <p className="text-base font-semibold text-[#fcee0a] transition-colors group-hover:text-white">
                                                                    {formatClp(
                                                                        product.price
                                                                    )}
                                                                </p>

                                                                <p className="er-mono mt-0.5 text-[10px] uppercase tracking-widest text-gray-500">
                                                                    {[
                                                                        product.condition,
                                                                        product.language,
                                                                    ]
                                                                        .filter(
                                                                            Boolean
                                                                        )
                                                                        .join(
                                                                            " · "
                                                                        )}
                                                                    {" · "}
                                                                    <span
                                                                        className={stockColor(
                                                                            product.stock
                                                                        )}
                                                                    >
                                                                        Stock{" "}
                                                                        {
                                                                            product.stock
                                                                        }
                                                                    </span>
                                                                    {!product.active &&
                                                                        " · Inactivo"}
                                                                </p>
                                                            </Link>
                                                        )
                                                    )}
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
                                                    startEditing(card)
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
                                        colSpan={7}
                                        className="px-5 py-16 text-center"
                                    >
                                        <CreditCard
                                            size={30}
                                            className="mx-auto text-gray-700"
                                        />

                                        <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                                            No encontramos cartas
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
