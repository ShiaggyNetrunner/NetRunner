import {
    useMemo,
    useState,
} from "react";

import {
    ArrowLeft,
    CalendarDays,
    Layers3,
    Pencil,
    Plus,
    Save,
    Search,
    X,
} from "lucide-react";

import {
    Link,
} from "react-router-dom";

import toast from "react-hot-toast";

import {
    useAdminGames,
} from "../../hooks/admin/catalog/useAdminGames";

import {
    useAdminSets,
} from "../../hooks/admin/catalog/useAdminSets";

import {
    useCreateAdminSet,
    useUpdateAdminSet,
} from "../../hooks/admin/catalog/useAdminSetMutations";

export const AdminSetsPage =
    () => {
        // =====================================================
        // DATOS
        // =====================================================

        const {
            data: games = [],
            isLoading:
                isGamesLoading,
        } = useAdminGames();

        const {
            data: sets = [],
            isLoading:
                isSetsLoading,
            isError,
        } = useAdminSets();

        const createSet =
            useCreateAdminSet();

        const updateSet =
            useUpdateAdminSet();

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

        // =====================================================
        // FORMULARIO
        // =====================================================

        const [
            isCreating,
            setIsCreating,
        ] = useState(
            false
        );

        const [
            editingId,
            setEditingId,
        ] = useState<
            string | null
        >(
            null
        );

        const [
            gameId,
            setGameId,
        ] = useState("");

        const [
            name,
            setName,
        ] = useState("");

        const [
            code,
            setCode,
        ] = useState("");

        const [
            releaseDate,
            setReleaseDate,
        ] = useState("");

        // =====================================================
        // LIMPIAR
        // =====================================================

        const resetForm =
            () => {
                setGameId("");
                setName("");
                setCode("");
                setReleaseDate("");

                setEditingId(
                    null
                );

                setIsCreating(
                    false
                );
            };

        // =====================================================
        // CREAR
        // =====================================================

        const handleCreate =
            async () => {
                if (
                    !gameId
                ) {
                    toast.error(
                        "Selecciona un juego."
                    );

                    return;
                }

                if (
                    !name.trim()
                ) {
                    toast.error(
                        "Ingresa el nombre del set."
                    );

                    return;
                }

                try {
                    await createSet.mutateAsync({
                        gameId,

                        name:
                            name.trim(),

                        code:
                            code.trim() ||
                            null,

                        releaseDate:
                            releaseDate ||
                            null,
                    });

                    toast.success(
                        "Set creado correctamente."
                    );

                    resetForm();
                } catch (
                    error
                ) {
                    console.error(
                        error
                    );

                    toast.error(
                        "No se pudo crear el set."
                    );
                }
            };

        // =====================================================
        // EDITAR
        // =====================================================

        const startEditing =
            (
                set:
                    (typeof sets)[number]
            ) => {
                setEditingId(
                    set.id
                );

                setGameId(
                    set.game_id
                );

                setName(
                    set.name
                );

                setCode(
                    set.code ??
                    ""
                );

                setReleaseDate(
                    set.release_date ??
                    ""
                );

                setIsCreating(
                    false
                );
            };

        const handleUpdate =
            async () => {
                if (
                    !editingId
                ) {
                    return;
                }

                if (
                    !gameId
                ) {
                    toast.error(
                        "Selecciona un juego."
                    );

                    return;
                }

                if (
                    !name.trim()
                ) {
                    toast.error(
                        "Ingresa el nombre del set."
                    );

                    return;
                }

                try {
                    await updateSet.mutateAsync({
                        id:
                            editingId,

                        gameId,

                        name:
                            name.trim(),

                        code:
                            code.trim() ||
                            null,

                        releaseDate:
                            releaseDate ||
                            null,
                    });

                    toast.success(
                        "Set actualizado correctamente."
                    );

                    resetForm();
                } catch (
                    error
                ) {
                    console.error(
                        error
                    );

                    toast.error(
                        "No se pudo actualizar el set."
                    );
                }
            };

        // =====================================================
        // FILTROS
        // =====================================================

        const filteredSets =
            useMemo(
                () => {
                    const normalizedSearch =
                        search
                            .trim()
                            .toLowerCase();

                    return sets.filter(
                        (
                            set
                        ) => {
                            if (
                                gameFilter !==
                                    "all" &&
                                set.game_id !==
                                    gameFilter
                            ) {
                                return false;
                            }

                            if (
                                !normalizedSearch
                            ) {
                                return true;
                            }

                            const setName =
                                set.name.toLowerCase();

                            const setCode =
                                set.code
                                    ?.toLowerCase() ??
                                "";

                            const gameName =
                                set.game
                                    ?.name
                                    ?.toLowerCase() ??
                                "";

                            return (
                                setName.includes(
                                    normalizedSearch
                                ) ||
                                setCode.includes(
                                    normalizedSearch
                                ) ||
                                gameName.includes(
                                    normalizedSearch
                                )
                            );
                        }
                    );
                },
                [
                    sets,
                    search,
                    gameFilter,
                ]
            );

        // =====================================================
        // FECHA
        // =====================================================

        const formatDate =
            (
                value:
                    | string
                    | null
            ) => {
                if (
                    !value
                ) {
                    return "Sin fecha";
                }

                return new Date(
                    `${value}T00:00:00`
                ).toLocaleDateString(
                    "es-CL"
                );
            };

        // =====================================================
        // CARGANDO
        // =====================================================

        if (
            isGamesLoading ||
            isSetsLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando sets...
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
                        No pudimos cargar los sets.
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
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/admin/catalogo"
                    className="mb-7 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-500 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft
                        size={15}
                    />

                    Volver al catálogo
                </Link>

                {/* ================================= */}
                {/* HEADER */}
                {/* ================================= */}

                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">

                    <div>

                        <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                            Catálogo
                        </p>

                        <h1 className="mt-2 text-3xl font-black uppercase">
                            Sets
                        </h1>

                        <p className="mt-3 text-sm text-gray-500">
                            Gestiona las expansiones
                            disponibles para cada
                            TCG.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            resetForm();

                            setIsCreating(
                                true
                            );
                        }}
                        className="inline-flex items-center justify-center gap-2 bg-yellow-400 px-5 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                    >
                        <Plus
                            size={16}
                        />

                        Nuevo set
                    </button>

                </div>

                {/* ================================= */}
                {/* FORMULARIO */}
                {/* ================================= */}

                {(isCreating ||
                    editingId) && (
                    <div className="mb-7 border border-yellow-400/20 bg-[#101416] p-6">

                        <div className="flex items-center justify-between">

                            <h2 className="text-sm font-black uppercase">
                                {editingId
                                    ? "Editar set"
                                    : "Nuevo set"}
                            </h2>

                            <button
                                type="button"
                                onClick={
                                    resetForm
                                }
                                className="text-gray-600 transition-colors hover:text-white"
                            >
                                <X
                                    size={18}
                                />
                            </button>

                        </div>

                        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

                            <label>

                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Juego
                                </span>

                                <select
                                    value={
                                        gameId
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setGameId(
                                            event.target.value
                                        )
                                    }
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
                                >
                                    <option value="">
                                        Seleccionar juego...
                                    </option>

                                    {games.map(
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

                            </label>

                            <label>

                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Nombre
                                </span>

                                <input
                                    type="text"
                                    value={
                                        name
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setName(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Ej: Journey Together"
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                />

                            </label>

                            <label>

                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Código
                                </span>

                                <input
                                    type="text"
                                    value={
                                        code
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setCode(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Ej: JTG"
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm uppercase text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                />

                            </label>

                            <label>

                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Lanzamiento
                                </span>

                                <input
                                    type="date"
                                    value={
                                        releaseDate
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setReleaseDate(
                                            event.target.value
                                        )
                                    }
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
                                />

                            </label>

                        </div>

                        <button
                            type="button"
                            onClick={
                                editingId
                                    ? handleUpdate
                                    : handleCreate
                            }
                            disabled={
                                createSet.isPending ||
                                updateSet.isPending
                            }
                            className="mt-5 inline-flex items-center gap-2 bg-yellow-400 px-5 py-3 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:bg-gray-700 disabled:text-gray-500"
                        >
                            <Save
                                size={15}
                            />

                            {editingId
                                ? "Guardar cambios"
                                : "Crear set"}
                        </button>

                    </div>
                )}

                {/* ================================= */}
                {/* FILTROS */}
                {/* ================================= */}

                <div className="mb-5 flex flex-col gap-3 border border-white/10 bg-[#101416] p-4 md:flex-row">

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
                            placeholder="Buscar set, código o juego..."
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

                        {games.map(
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

                </div>

                <p className="mb-3 text-xs text-gray-600">
                    {
                        filteredSets.length
                    }{" "}
                    set
                    {filteredSets.length !==
                    1
                        ? "s"
                        : ""}
                </p>

                {/* ================================= */}
                {/* TABLA */}
                {/* ================================= */}

                <div className="overflow-x-auto border border-white/10 bg-[#101416]">

                    <table className="w-full min-w-[850px]">

                        <thead>

                            <tr className="border-b border-white/10">

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Set
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Juego
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Código
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Lanzamiento
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Acción
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredSets.length >
                            0 ? (
                                filteredSets.map(
                                    (
                                        set
                                    ) => (
                                        <tr
                                            key={
                                                set.id
                                            }
                                            className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
                                        >

                                            <td className="px-5 py-5">

                                                <div className="flex items-center gap-3">

                                                    <Layers3
                                                        size={17}
                                                        className="text-yellow-400"
                                                    />

                                                    <p className="font-bold text-gray-200">
                                                        {
                                                            set.name
                                                        }
                                                    </p>

                                                </div>

                                            </td>

                                            <td className="px-5 py-5 text-sm text-gray-400">
                                                {set.game?.name ??
                                                    "Sin juego"}
                                            </td>

                                            <td className="px-5 py-5">

                                                <span className="font-mono text-xs text-gray-400">
                                                    {set.code ??
                                                        "—"}
                                                </span>

                                            </td>

                                            <td className="px-5 py-5">

                                                <div className="flex items-center gap-2 text-xs text-gray-500">

                                                    <CalendarDays
                                                        size={14}
                                                    />

                                                    {formatDate(
                                                        set.release_date
                                                    )}

                                                </div>

                                            </td>

                                            <td className="px-5 py-5 text-right">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        startEditing(
                                                            set
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-gray-400 transition-colors hover:border-yellow-400/30 hover:text-yellow-400"
                                                >
                                                    <Pencil
                                                        size={13}
                                                    />

                                                    Editar
                                                </button>

                                            </td>

                                        </tr>
                                    )
                                )
                            ) : (
                                <tr>

                                    <td
                                        colSpan={
                                            5
                                        }
                                        className="px-5 py-16 text-center"
                                    >

                                        <Layers3
                                            size={28}
                                            className="mx-auto text-gray-800"
                                        />

                                        <p className="mt-4 text-sm font-bold text-gray-500">
                                            No encontramos sets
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