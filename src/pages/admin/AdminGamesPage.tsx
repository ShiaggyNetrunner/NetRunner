import {
    useState,
} from "react";

import {
    ArrowLeft,
    Pencil,
    Plus,
    Save,
    Swords,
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
    useCreateAdminGame,
    useUpdateAdminGame,
} from "../../hooks/admin/catalog/useAdminGameMutations";

const createSlug = (
    value: string
) => {
    return value
        .normalize(
            "NFD"
        )
        .replace(
            /[\u0300-\u036f]/g,
            ""
        )
        .toLowerCase()
        .trim()
        .replace(
            /[^a-z0-9]+/g,
            "-"
        )
        .replace(
            /^-+|-+$/g,
            ""
        );
};

export const AdminGamesPage =
    () => {
        const {
            data: games = [],
            isLoading,
            isError,
        } = useAdminGames();

        const createGame =
            useCreateAdminGame();

        const updateGame =
            useUpdateAdminGame();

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
            name,
            setName,
        ] = useState("");

        const [
            slug,
            setSlug,
        ] = useState("");

        // =====================================================
        // LIMPIAR FORMULARIO
        // =====================================================

        const resetForm =
            () => {
                setName("");
                setSlug("");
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
                    !name.trim()
                ) {
                    toast.error(
                        "Ingresa el nombre del juego."
                    );

                    return;
                }

                const finalSlug =
                    slug.trim() ||
                    createSlug(
                        name
                    );

                if (
                    !finalSlug
                ) {
                    toast.error(
                        "Ingresa un slug válido."
                    );

                    return;
                }

                try {
                    await createGame.mutateAsync({
                        name:
                            name.trim(),

                        slug:
                            finalSlug,
                    });

                    toast.success(
                        "Juego creado correctamente."
                    );

                    resetForm();
                } catch (
                    error
                ) {
                    console.error(
                        error
                    );

                    toast.error(
                        "No se pudo crear el juego."
                    );
                }
            };

        // =====================================================
        // EDITAR
        // =====================================================

        const startEditing =
            (
                game:
                    (typeof games)[number]
            ) => {
                setEditingId(
                    game.id
                );

                setName(
                    game.name
                );

                setSlug(
                    game.slug
                );

                setIsCreating(
                    false
                );
            };

        const handleUpdate =
            async () => {
                if (
                    !editingId ||
                    !name.trim() ||
                    !slug.trim()
                ) {
                    toast.error(
                        "Completa nombre y slug."
                    );

                    return;
                }

                try {
                    await updateGame.mutateAsync({
                        id:
                            editingId,

                        name:
                            name.trim(),

                        slug:
                            createSlug(
                                slug
                            ),
                    });

                    toast.success(
                        "Juego actualizado correctamente."
                    );

                    resetForm();
                } catch (
                    error
                ) {
                    console.error(
                        error
                    );

                    toast.error(
                        "No se pudo actualizar el juego."
                    );
                }
            };

        if (
            isLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando juegos...
                </p>
            );
        }

        if (
            isError
        ) {
            return (
                <div className="border border-red-400/20 bg-red-400/[0.03] p-6 text-sm text-red-400">
                    No pudimos cargar los juegos.
                </div>
            );
        }

        return (
            <section>

                <Link
                    to="/admin/catalogo"
                    className="mb-7 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-500 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft
                        size={15}
                    />

                    Volver al catálogo
                </Link>

                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">

                    <div>

                        <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                            Catálogo
                        </p>

                        <h1 className="mt-2 text-3xl font-black uppercase">
                            Juegos
                        </h1>

                        <p className="mt-3 text-sm text-gray-500">
                            Administra los TCG
                            disponibles en NetRunner.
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
                        className="inline-flex items-center justify-center gap-2 bg-yellow-400 px-5 py-3.5 text-xs font-black uppercase tracking-wider text-black hover:bg-yellow-300"
                    >
                        <Plus
                            size={16}
                        />

                        Nuevo juego
                    </button>

                </div>

                {(isCreating ||
                    editingId) && (
                    <div className="mb-6 border border-yellow-400/20 bg-[#101416] p-6">

                        <div className="flex items-center justify-between gap-4">

                            <h2 className="text-sm font-black uppercase">
                                {editingId
                                    ? "Editar juego"
                                    : "Nuevo juego"}
                            </h2>

                            <button
                                type="button"
                                onClick={
                                    resetForm
                                }
                                className="text-gray-600 hover:text-white"
                            >
                                <X
                                    size={18}
                                />
                            </button>

                        </div>

                        <div className="mt-5 grid gap-4 md:grid-cols-2">

                            <label>

                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Nombre
                                </span>

                                <input
                                    value={
                                        name
                                    }
                                    onChange={(
                                        event
                                    ) => {
                                        const value =
                                            event
                                                .target
                                                .value;

                                        setName(
                                            value
                                        );

                                        if (
                                            !editingId
                                        ) {
                                            setSlug(
                                                createSlug(
                                                    value
                                                )
                                            );
                                        }
                                    }}
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none focus:border-yellow-400/50"
                                />

                            </label>

                            <label>

                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Slug
                                </span>

                                <input
                                    value={
                                        slug
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setSlug(
                                            createSlug(
                                                event
                                                    .target
                                                    .value
                                            )
                                        )
                                    }
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none focus:border-yellow-400/50"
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
                                createGame.isPending ||
                                updateGame.isPending
                            }
                            className="mt-5 inline-flex items-center gap-2 bg-yellow-400 px-5 py-3 text-xs font-black uppercase tracking-wider text-black hover:bg-yellow-300 disabled:bg-gray-700"
                        >
                            <Save
                                size={15}
                            />

                            {editingId
                                ? "Guardar cambios"
                                : "Crear juego"}
                        </button>

                    </div>
                )}

                <div className="overflow-hidden border border-white/10 bg-[#101416]">

                    {games.length >
                    0 ? (
                        <div className="divide-y divide-white/10">

                            {games.map(
                                (
                                    game
                                ) => (
                                    <div
                                        key={
                                            game.id
                                        }
                                        className="flex items-center justify-between gap-5 p-5"
                                    >

                                        <div className="flex min-w-0 items-center gap-4">

                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/10 bg-[#080B0D]">

                                                <Swords
                                                    size={18}
                                                    className="text-yellow-400"
                                                />

                                            </div>

                                            <div className="min-w-0">

                                                <p className="font-bold text-gray-200">
                                                    {
                                                        game.name
                                                    }
                                                </p>

                                                <p className="mt-1 font-mono text-xs text-gray-600">
                                                    /
                                                    {
                                                        game.slug
                                                    }
                                                </p>

                                            </div>

                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                startEditing(
                                                    game
                                                )
                                            }
                                            className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-gray-400 transition-colors hover:border-yellow-400/30 hover:text-yellow-400"
                                        >
                                            <Pencil
                                                size={13}
                                            />

                                            Editar
                                        </button>

                                    </div>
                                )
                            )}

                        </div>
                    ) : (
                        <div className="p-12 text-center">

                            <Swords
                                size={28}
                                className="mx-auto text-gray-800"
                            />

                            <p className="mt-4 text-sm font-bold text-gray-500">
                                No hay juegos registrados
                            </p>

                        </div>
                    )}

                </div>

            </section>
        );
    };