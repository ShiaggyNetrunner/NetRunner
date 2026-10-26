import { useState } from "react";

import {
    ArrowLeft,
    ImageIcon,
    Pencil,
    Plus,
    Save,
    Swords,
    X,
} from "lucide-react";

import { Link } from "react-router-dom";

import toast from "react-hot-toast";

import { AdminImagePickerButton } from "../../components/admin/storage/AdminImagePickerButton";

import { useAdminGames } from "../../hooks/admin/catalog/useAdminGames";

import {
    useCreateAdminGame,
    useUpdateAdminGame,
} from "../../hooks/admin/catalog/useAdminGameMutations";

const createSlug = (value: string) => {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

export const AdminGamesPage = () => {
    const { data: games = [], isLoading, isError } = useAdminGames();

    const createGame = useCreateAdminGame();

    const updateGame = useUpdateAdminGame();

    const [isCreating, setIsCreating] = useState(false);

    const [editingId, setEditingId] = useState<string | null>(null);

    const [name, setName] = useState("");

    const [slug, setSlug] = useState("");

    const [imageUrl, setImageUrl] = useState("");

    // =====================================================
    // LIMPIAR FORMULARIO
    // =====================================================

    const resetForm = () => {
        setName("");
        setSlug("");
        setImageUrl("");
        setEditingId(null);
        setIsCreating(false);
    };

    // =====================================================
    // CREAR
    // =====================================================

    const handleCreate = async () => {
        if (!name.trim()) {
            toast.error("Ingresa el nombre del juego.");

            return;
        }

        const finalSlug = slug.trim() || createSlug(name);

        if (!finalSlug) {
            toast.error("Ingresa un slug válido.");

            return;
        }

        try {
            await createGame.mutateAsync({
                name: name.trim(),
                slug: finalSlug,
                imageUrl: imageUrl.trim() || null,
            });

            toast.success("Juego creado correctamente.");

            resetForm();
        } catch (error) {
            console.error(error);

            toast.error("No se pudo crear el juego.");
        }
    };

    // =====================================================
    // EDITAR
    // =====================================================

    const startEditing = (game: (typeof games)[number]) => {
        setEditingId(game.id);

        setName(game.name);

        setSlug(game.slug);

        setImageUrl(game.image_url ?? "");

        setIsCreating(false);
    };

    const handleUpdate = async () => {
        if (!editingId || !name.trim() || !slug.trim()) {
            toast.error("Completa nombre y slug.");

            return;
        }

        try {
            await updateGame.mutateAsync({
                id: editingId,
                name: name.trim(),
                slug: createSlug(slug),
                imageUrl: imageUrl.trim() || null,
            });

            toast.success("Juego actualizado correctamente.");

            resetForm();
        } catch (error) {
            console.error(error);

            toast.error("No se pudo actualizar el juego.");
        }
    };

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const labelClass =
        "er-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const backLink =
        "er-mono mb-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-500 transition-colors hover:text-[#fcee0a]";

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando juegos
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
                            No pudimos cargar los juegos.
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
                        data-text="Juegos"
                    >
                        Juegos
                    </h1>

                    <p className="er-mono mt-3 text-sm text-gray-400">
                        &gt; Administra los TCG disponibles en NetRunner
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

                    Nuevo juego
                </button>
            </div>

            {/* ================================= */}
            {/* FORMULARIO */}
            {/* ================================= */}

            {(isCreating || editingId) && (
                <div
                    className={`er-frame er-cut mb-6 ${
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
                                    {editingId ? "Editar juego" : "Nuevo juego"}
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

                        <div className="mt-5 grid gap-4 md:grid-cols-2">
                            <label>
                                <span className={labelClass}>Nombre</span>

                                <input
                                    value={name}
                                    onChange={(event) => {
                                        const value = event.target.value;

                                        setName(value);

                                        if (!editingId) {
                                            setSlug(createSlug(value));
                                        }
                                    }}
                                    className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm"
                                />
                            </label>

                            <label>
                                <span className={labelClass}>Slug</span>

                                <input
                                    value={slug}
                                    onChange={(event) =>
                                        setSlug(createSlug(event.target.value))
                                    }
                                    className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm"
                                />
                            </label>
                        </div>

                        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end">
                            <label className="flex-1">
                                <span className={labelClass}>URL imagen</span>

                                <div className="flex gap-2">
                                    <input
                                        type="url"
                                        value={imageUrl}
                                        onChange={(event) =>
                                            setImageUrl(event.target.value)
                                        }
                                        placeholder="https://..."
                                        className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm"
                                    />

                                    <AdminImagePickerButton
                                        onSelect={setImageUrl}
                                        className="mt-2"
                                    />
                                </div>

                                <span className="er-mono mt-2 block text-[10px] text-gray-600">
                                    &gt; Portada del juego en /juegos. Usa una imagen horizontal (ej: 1600×900)
                                </span>
                            </label>

                            <div className="er-cut-sm flex h-24 w-40 shrink-0 items-center justify-center overflow-hidden bg-[#07070d] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                                {imageUrl.trim() ? (
                                    <img
                                        src={imageUrl.trim()}
                                        alt="Vista previa del juego"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <ImageIcon
                                        size={20}
                                        className="text-gray-700"
                                    />
                                )}
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={editingId ? handleUpdate : handleCreate}
                            disabled={
                                createGame.isPending || updateGame.isPending
                            }
                            className="er-btn-primary er-cut-sm mt-5 inline-flex items-center gap-2 px-5 py-3 text-base font-bold uppercase tracking-widest"
                        >
                            <Save size={15} />

                            {editingId ? "Guardar cambios" : "Crear juego"}
                        </button>
                    </div>
                </div>
            )}

            {/* ================================= */}
            {/* LISTADO */}
            {/* ================================= */}

            <div className="er-frame er-accent-yellow er-cut">
                <div className="er-inner er-cut overflow-hidden">
                    {games.length > 0 ? (
                        <div className="divide-y divide-white/5">
                            {games.map((game) => (
                                <div
                                    key={game.id}
                                    className="er-row flex items-center justify-between gap-5 p-5"
                                >
                                    <div className="flex min-w-0 items-center gap-4">
                                        <div className="er-cut-sm flex h-12 w-20 shrink-0 items-center justify-center overflow-hidden bg-[#07070d] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.35)]">
                                            {game.image_url ? (
                                                <img
                                                    src={game.image_url}
                                                    alt={game.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <Swords
                                                    size={20}
                                                    className="text-[#fcee0a]"
                                                />
                                            )}
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xl font-semibold uppercase tracking-wide text-gray-100">
                                                {game.name}
                                            </p>

                                            <p className="er-mono mt-1 text-xs text-[#00f0ff]/70">
                                                /{game.slug}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => startEditing(game)}
                                        className="er-cut-sm er-mono inline-flex items-center gap-2 bg-[#fcee0a] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#00f0ff]"
                                    >
                                        <Pencil size={13} />

                                        Editar
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-12 text-center">
                            <Swords
                                size={30}
                                className="mx-auto text-gray-700"
                            />

                            <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                                No hay juegos registrados
                            </p>

                            <p className="er-mono mt-2 text-xs text-gray-600">
                                &gt; Crea el primero con "Nuevo juego"
                                <span className="er-blink">_</span>
                            </p>
                        </div>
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
