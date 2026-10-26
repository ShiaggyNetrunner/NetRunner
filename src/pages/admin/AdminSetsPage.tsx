import { useMemo, useState } from "react";

import {
    ArrowLeft,
    CalendarDays,
    ImageIcon,
    Layers3,
    Pencil,
    Plus,
    Save,
    Search,
    X,
} from "lucide-react";

import { Link } from "react-router-dom";

import toast from "react-hot-toast";

import { AdminImagePickerButton } from "../../components/admin/storage/AdminImagePickerButton";

import { useAdminGames } from "../../hooks/admin/catalog/useAdminGames";

import { useAdminSets } from "../../hooks/admin/catalog/useAdminSets";

import {
    useCreateAdminSet,
    useUpdateAdminSet,
} from "../../hooks/admin/catalog/useAdminSetMutations";

export const AdminSetsPage = () => {
    // =====================================================
    // DATOS
    // =====================================================

    const { data: games = [], isLoading: isGamesLoading } = useAdminGames();

    const { data: sets = [], isLoading: isSetsLoading, isError } = useAdminSets();

    const createSet = useCreateAdminSet();

    const updateSet = useUpdateAdminSet();

    // =====================================================
    // FILTROS
    // =====================================================

    const [search, setSearch] = useState("");

    const [gameFilter, setGameFilter] = useState("all");

    // =====================================================
    // FORMULARIO
    // =====================================================

    const [isCreating, setIsCreating] = useState(false);

    const [editingId, setEditingId] = useState<string | null>(null);

    const [gameId, setGameId] = useState("");

    const [name, setName] = useState("");

    const [code, setCode] = useState("");

    const [releaseDate, setReleaseDate] = useState("");

    const [imageUrl, setImageUrl] = useState("");

    // =====================================================
    // LIMPIAR
    // =====================================================

    const resetForm = () => {
        setGameId("");
        setName("");
        setCode("");
        setReleaseDate("");
        setImageUrl("");

        setEditingId(null);

        setIsCreating(false);
    };

    // =====================================================
    // CREAR
    // =====================================================

    const handleCreate = async () => {
        if (!gameId) {
            toast.error("Selecciona un juego.");

            return;
        }

        if (!name.trim()) {
            toast.error("Ingresa el nombre del set.");

            return;
        }

        try {
            await createSet.mutateAsync({
                gameId,
                name: name.trim(),
                code: code.trim() || null,
                releaseDate: releaseDate || null,
                imageUrl: imageUrl.trim() || null,
            });

            toast.success("Set creado correctamente.");

            resetForm();
        } catch (error) {
            console.error(error);

            toast.error("No se pudo crear el set.");
        }
    };

    // =====================================================
    // EDITAR
    // =====================================================

    const startEditing = (set: (typeof sets)[number]) => {
        setEditingId(set.id);

        setGameId(set.game_id);

        setName(set.name);

        setCode(set.code ?? "");

        setReleaseDate(set.release_date ?? "");

        setImageUrl(set.image_url ?? "");

        setIsCreating(false);
    };

    const handleUpdate = async () => {
        if (!editingId) {
            return;
        }

        if (!gameId) {
            toast.error("Selecciona un juego.");

            return;
        }

        if (!name.trim()) {
            toast.error("Ingresa el nombre del set.");

            return;
        }

        try {
            await updateSet.mutateAsync({
                id: editingId,
                gameId,
                name: name.trim(),
                code: code.trim() || null,
                releaseDate: releaseDate || null,
                imageUrl: imageUrl.trim() || null,
            });

            toast.success("Set actualizado correctamente.");

            resetForm();
        } catch (error) {
            console.error(error);

            toast.error("No se pudo actualizar el set.");
        }
    };

    // =====================================================
    // FILTROS
    // =====================================================

    const filteredSets = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return sets.filter((set) => {
            if (gameFilter !== "all" && set.game_id !== gameFilter) {
                return false;
            }

            if (!normalizedSearch) {
                return true;
            }

            const setName = set.name.toLowerCase();

            const setCode = set.code?.toLowerCase() ?? "";

            const gameName = set.game?.name?.toLowerCase() ?? "";

            return (
                setName.includes(normalizedSearch) ||
                setCode.includes(normalizedSearch) ||
                gameName.includes(normalizedSearch)
            );
        });
    }, [sets, search, gameFilter]);

    // =====================================================
    // FECHA
    // =====================================================

    const formatDate = (value: string | null) => {
        if (!value) {
            return "Sin fecha";
        }

        return new Date(`${value}T00:00:00`).toLocaleDateString("es-CL");
    };

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const th =
        "er-mono px-5 py-4 text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const labelClass =
        "er-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const backLink =
        "er-mono mb-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-500 transition-colors hover:text-[#fcee0a]";

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isGamesLoading || isSetsLoading) {
        return (
            <section className="er-root">

                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando sets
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
                            No pudimos cargar los sets.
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
                        data-text="Sets"
                    >
                        Sets
                    </h1>

                    <p className="er-mono mt-3 text-sm text-gray-400">
                        &gt; Gestiona las expansiones disponibles para cada TCG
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

                    Nuevo set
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
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // {editingId ? "Modo edición" : "Nuevo registro"}
                                </p>

                                <h2 className="mt-1 text-2xl font-bold uppercase tracking-wider text-white">
                                    {editingId ? "Editar set" : "Nuevo set"}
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

                        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                            <label>
                                <span className={labelClass}>Juego</span>

                                <select
                                    value={gameId}
                                    onChange={(event) =>
                                        setGameId(event.target.value)
                                    }
                                    className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm uppercase tracking-wider"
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
                                <span className={labelClass}>Nombre</span>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(event) =>
                                        setName(event.target.value)
                                    }
                                    placeholder="Ej: Journey Together"
                                    className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm"
                                />
                            </label>

                            <label>
                                <span className={labelClass}>Código</span>

                                <input
                                    type="text"
                                    value={code}
                                    onChange={(event) =>
                                        setCode(event.target.value)
                                    }
                                    placeholder="Ej: JTG"
                                    className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm uppercase"
                                />
                            </label>

                            <label>
                                <span className={labelClass}>Lanzamiento</span>

                                <input
                                    type="date"
                                    value={releaseDate}
                                    onChange={(event) =>
                                        setReleaseDate(event.target.value)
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
                                    &gt; Se muestra en el Home, en "Explora el universo" del juego
                                </span>
                            </label>

                            <div className="er-cut-sm flex h-28 w-24 shrink-0 items-center justify-center bg-[#07070d] p-2 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                                {imageUrl.trim() ? (
                                    <img
                                        src={imageUrl.trim()}
                                        alt="Vista previa del set"
                                        className="h-full w-full object-contain"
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
                                createSet.isPending || updateSet.isPending
                            }
                            className="er-btn-primary er-cut-sm mt-5 inline-flex items-center gap-2 px-5 py-3 text-base font-bold uppercase tracking-widest"
                        >
                            <Save size={15} />

                            {editingId ? "Guardar cambios" : "Crear set"}
                        </button>
                    </div>
                </div>
            )}

            {/* ================================= */}
            {/* FILTROS */}
            {/* ================================= */}

            <div className="er-frame er-accent-cyan er-cut mb-5">
                <div className="er-inner er-cut flex flex-col gap-3 p-4 md:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00f0ff]/60"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Buscar set, código o juego..."
                            className="er-input er-mono er-cut-sm w-full py-3 pl-10 pr-4 text-sm"
                        />
                    </div>

                    <select
                        value={gameFilter}
                        onChange={(event) => setGameFilter(event.target.value)}
                        className="er-input er-mono er-cut-sm px-4 py-3 text-sm uppercase tracking-wider"
                    >
                        <option value="all">Todos los juegos</option>

                        {games.map((game) => (
                            <option key={game.id} value={game.id}>
                                {game.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <p className="er-mono mb-3 text-[11px] uppercase tracking-widest text-gray-500">
                &gt; {filteredSets.length} set
                {filteredSets.length !== 1 ? "s" : ""} encontrado
                {filteredSets.length !== 1 ? "s" : ""}
            </p>

            {/* ================================= */}
            {/* TABLA */}
            {/* ================================= */}

            <div className="er-frame er-accent-yellow er-cut">
                <div className="er-inner er-cut overflow-x-auto">
                    <table className="w-full min-w-[850px]">
                        <thead>
                            <tr className="border-b border-[#fcee0a]/20 bg-[#fcee0a]/[0.03]">
                                <th className={`${th} text-left`}>Set</th>

                                <th className={`${th} text-left`}>Juego</th>

                                <th className={`${th} text-left`}>Código</th>

                                <th className={`${th} text-left`}>
                                    Lanzamiento
                                </th>

                                <th className={`${th} text-right`}>Acción</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredSets.length > 0 ? (
                                filteredSets.map((set) => (
                                    <tr
                                        key={set.id}
                                        className="er-row border-b border-white/5 last:border-0"
                                    >
                                        <td className="px-5 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="er-cut-sm flex h-16 w-14 shrink-0 items-center justify-center bg-[#07070d] p-1.5 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                                                    {set.image_url ? (
                                                        <img
                                                            src={set.image_url}
                                                            alt={set.name}
                                                            className="h-full w-full object-contain"
                                                        />
                                                    ) : (
                                                        <Layers3
                                                            size={18}
                                                            className="text-[#fcee0a]"
                                                        />
                                                    )}
                                                </div>

                                                <p className="text-xl font-semibold uppercase tracking-wide text-gray-100">
                                                    {set.name}
                                                </p>
                                            </div>
                                        </td>

                                        <td className="px-5 py-5">
                                            <p className="text-sm font-semibold uppercase tracking-wide text-[#00f0ff]">
                                                {set.game?.name ?? "Sin juego"}
                                            </p>
                                        </td>

                                        <td className="px-5 py-5">
                                            <span className="er-mono text-xs text-gray-400">
                                                {set.code ?? "—"}
                                            </span>
                                        </td>

                                        <td className="px-5 py-5">
                                            <div className="er-mono flex items-center gap-2 text-xs text-gray-500">
                                                <CalendarDays size={14} />

                                                {formatDate(set.release_date)}
                                            </div>
                                        </td>

                                        <td className="px-5 py-5 text-right">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    startEditing(set)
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
                                        colSpan={5}
                                        className="px-5 py-16 text-center"
                                    >
                                        <Layers3
                                            size={30}
                                            className="mx-auto text-gray-700"
                                        />

                                        <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                                            No encontramos sets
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
