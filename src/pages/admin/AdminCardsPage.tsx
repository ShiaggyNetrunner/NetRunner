import {
    useMemo,
    useState,
} from "react";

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
    useAdminCards,
} from "../../hooks/admin/catalog/useAdminCards";

import {
    useCreateAdminCard,
    useUpdateAdminCard,
} from "../../hooks/admin/catalog/useAdminCardMutations";

export const AdminCardsPage =
    () => {
        const {
            data: games = [],
            isLoading:
                isGamesLoading,
        } = useAdminGames();

        const {
            data: sets = [],
            isLoading:
                isSetsLoading,
        } = useAdminSets();

        const {
            data: cards = [],
            isLoading:
                isCardsLoading,
            isError,
        } = useAdminCards();

        const createCard =
            useCreateAdminCard();

        const updateCard =
            useUpdateAdminCard();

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
            setFilter,
            setSetFilter,
        ] = useState(
            "all"
        );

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
            setId,
            setSetId,
        ] = useState("");

        const [
            name,
            setName,
        ] = useState("");

        const [
            number,
            setNumber,
        ] = useState("");

        const [
            rarity,
            setRarity,
        ] = useState("");

        const [
            imageUrl,
            setImageUrl,
        ] = useState("");

        const [
            galleryImages,
            setGalleryImages,
        ] = useState<
            string[]
        >([]);

        const [
            description,
            setDescription,
        ] = useState("");

        const availableSets =
            useMemo(
                () => {
                    if (
                        !gameId
                    ) {
                        return [];
                    }

                    return sets.filter(
                        (
                            set
                        ) =>
                            set.game_id ===
                            gameId
                    );
                },
                [
                    sets,
                    gameId,
                ]
            );

        const filterSets =
            useMemo(
                () => {
                    if (
                        gameFilter ===
                        "all"
                    ) {
                        return sets;
                    }

                    return sets.filter(
                        (
                            set
                        ) =>
                            set.game_id ===
                            gameFilter
                    );
                },
                [
                    sets,
                    gameFilter,
                ]
            );

        const resetForm =
            () => {
                setGameId("");
                setSetId("");
                setName("");
                setNumber("");
                setRarity("");
                setImageUrl("");
                setGalleryImages(
                    []
                );
                setDescription("");

                setEditingId(
                    null
                );

                setIsCreating(
                    false
                );
            };

        const addGalleryImage =
            () => {
                setGalleryImages(
                    (
                        current
                    ) => [
                        ...current,
                        "",
                    ]
                );
            };

        const updateGalleryImage =
            (
                index: number,
                value: string
            ) => {
                setGalleryImages(
                    (
                        current
                    ) =>
                        current.map(
                            (
                                image,
                                imageIndex
                            ) =>
                                imageIndex ===
                                index
                                    ? value
                                    : image
                        )
                );
            };

        const removeGalleryImage =
            (
                index: number
            ) => {
                setGalleryImages(
                    (
                        current
                    ) =>
                        current.filter(
                            (
                                _,
                                imageIndex
                            ) =>
                                imageIndex !==
                                index
                        )
                );
            };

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
                    !setId
                ) {
                    toast.error(
                        "Selecciona un set."
                    );

                    return;
                }

                if (
                    !name.trim()
                ) {
                    toast.error(
                        "Ingresa el nombre de la carta."
                    );

                    return;
                }

                try {
                    await createCard.mutateAsync({
                        setId,

                        name:
                            name.trim(),

                        number:
                            number.trim() ||
                            null,

                        rarity:
                            rarity.trim() ||
                            null,

                        imageUrl:
                            imageUrl.trim() ||
                            null,

                        description:
                            description.trim() ||
                            null,

                        galleryImages,
                    });

                    toast.success(
                        "Carta creada correctamente."
                    );

                    resetForm();
                } catch (
                    error
                ) {
                    console.error(
                        error
                    );

                    toast.error(
                        "No se pudo crear la carta."
                    );
                }
            };

        const startEditing =
            (
                card:
                    (typeof cards)[number]
            ) => {
                setEditingId(
                    card.id
                );

                setGameId(
                    card.set
                        ?.game_id ??
                        ""
                );

                setSetId(
                    card.set_id
                );

                setName(
                    card.name
                );

                setNumber(
                    card.number ??
                    ""
                );

                setRarity(
                    card.rarity ??
                    ""
                );

                setImageUrl(
                    card.image_url ??
                    ""
                );

                setGalleryImages(
                    [
                        ...(card.images ??
                            []),
                    ]
                        .sort(
                            (
                                a,
                                b
                            ) =>
                                a.sort_order -
                                b.sort_order
                        )
                        .map(
                            (
                                image
                            ) =>
                                image.image_url
                        )
                );

                setDescription(
                    card.description ??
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
                    !setId
                ) {
                    toast.error(
                        "Selecciona un set."
                    );

                    return;
                }

                if (
                    !name.trim()
                ) {
                    toast.error(
                        "Ingresa el nombre de la carta."
                    );

                    return;
                }

                try {
                    await updateCard.mutateAsync({
                        id:
                            editingId,

                        setId,

                        name:
                            name.trim(),

                        number:
                            number.trim() ||
                            null,

                        rarity:
                            rarity.trim() ||
                            null,

                        imageUrl:
                            imageUrl.trim() ||
                            null,

                        description:
                            description.trim() ||
                            null,

                        galleryImages,
                    });

                    toast.success(
                        "Carta actualizada correctamente."
                    );

                    resetForm();
                } catch (
                    error
                ) {
                    console.error(
                        error
                    );

                    toast.error(
                        "No se pudo actualizar la carta."
                    );
                }
            };

        const handleGameChange =
            (
                value: string
            ) => {
                setGameId(
                    value
                );

                setSetId("");
            };

        const filteredCards =
            useMemo(
                () => {
                    const normalizedSearch =
                        search
                            .trim()
                            .toLowerCase();

                    return cards.filter(
                        (
                            card
                        ) => {
                            const cardGameId =
                                card.set
                                    ?.game_id ??
                                "";

                            if (
                                gameFilter !==
                                    "all" &&
                                cardGameId !==
                                    gameFilter
                            ) {
                                return false;
                            }

                            if (
                                setFilter !==
                                    "all" &&
                                card.set_id !==
                                    setFilter
                            ) {
                                return false;
                            }

                            if (
                                !normalizedSearch
                            ) {
                                return true;
                            }

                            const cardName =
                                card.name.toLowerCase();

                            const cardNumber =
                                card.number
                                    ?.toLowerCase() ??
                                "";

                            const cardRarity =
                                card.rarity
                                    ?.toLowerCase() ??
                                "";

                            const setName =
                                card.set
                                    ?.name
                                    ?.toLowerCase() ??
                                "";

                            const gameName =
                                card.set
                                    ?.game
                                    ?.name
                                    ?.toLowerCase() ??
                                "";

                            return (
                                cardName.includes(
                                    normalizedSearch
                                ) ||
                                cardNumber.includes(
                                    normalizedSearch
                                ) ||
                                cardRarity.includes(
                                    normalizedSearch
                                ) ||
                                setName.includes(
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
                    cards,
                    search,
                    gameFilter,
                    setFilter,
                ]
            );

        if (
            isGamesLoading ||
            isSetsLoading ||
            isCardsLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando cartas...
                </p>
            );
        }

        if (
            isError
        ) {
            return (
                <div className="border border-red-400/20 bg-red-400/[0.03] p-6">

                    <p className="text-sm font-bold text-red-400">
                        No pudimos cargar las cartas.
                    </p>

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
                            Cartas
                        </h1>

                        <p className="mt-3 text-sm text-gray-500">
                            Gestiona las cartas
                            disponibles en cada
                            expansión.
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

                        Nueva carta
                    </button>

                </div>

                {(isCreating ||
                    editingId) && (
                    <div className="mb-7 border border-yellow-400/20 bg-[#101416] p-6">

                        <div className="flex items-center justify-between gap-4">

                            <h2 className="text-sm font-black uppercase">
                                {editingId
                                    ? "Editar carta"
                                    : "Nueva carta"}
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

                        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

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
                                        handleGameChange(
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
                                    Set
                                </span>

                                <select
                                    value={
                                        setId
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setSetId(
                                            event.target.value
                                        )
                                    }
                                    disabled={
                                        !gameId
                                    }
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none disabled:opacity-40 focus:border-yellow-400/50"
                                >
                                    <option value="">
                                        Seleccionar set...
                                    </option>

                                    {availableSets.map(
                                        (
                                            set
                                        ) => (
                                            <option
                                                key={
                                                    set.id
                                                }
                                                value={
                                                    set.id
                                                }
                                            >
                                                {set.name}
                                                {set.code
                                                    ? ` (${set.code})`
                                                    : ""}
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
                                    placeholder="Ej: Charizard ex"
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                />
                            </label>

                            <label>
                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Número
                                </span>

                                <input
                                    type="text"
                                    value={
                                        number
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setNumber(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Ej: 125/197"
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                />
                            </label>

                            <label>
                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Rareza
                                </span>

                                <input
                                    type="text"
                                    value={
                                        rarity
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setRarity(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Ej: Double Rare"
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                />
                            </label>

                            <label>
                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    URL portada
                                </span>

                                <input
                                    type="url"
                                    value={
                                        imageUrl
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setImageUrl(
                                            event.target.value
                                        )
                                    }
                                    placeholder="https://..."
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                />
                            </label>

                        </div>

                        <label className="mt-5 block">

                            <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                Descripción
                            </span>

                            <textarea
                                value={
                                    description
                                }
                                onChange={(
                                    event
                                ) =>
                                    setDescription(
                                        event.target.value
                                    )
                                }
                                rows={4}
                                placeholder="Descripción opcional de la carta..."
                                className="mt-2 w-full resize-none border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                            />

                        </label>

                        <div className="mt-7 border-t border-white/10 pt-6">

                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                                <div>

                                    <p className="text-xs font-black uppercase tracking-wider text-gray-300">
                                        Imágenes
                                    </p>

                                    <p className="mt-1 text-xs text-gray-600">
                                        La portada se usa como imagen principal. La galería aparecerá en el detalle del producto.
                                    </p>

                                </div>

                                <button
                                    type="button"
                                    onClick={
                                        addGalleryImage
                                    }
                                    className="inline-flex items-center justify-center gap-2 border border-yellow-400/30 px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-yellow-400 transition-colors hover:bg-yellow-400 hover:text-black"
                                >
                                    <Plus
                                        size={14}
                                    />

                                    Agregar imagen
                                </button>

                            </div>

                            <div className="mt-5 grid gap-5 lg:grid-cols-[220px_1fr]">

                                <div>

                                    <p className="mb-2 text-[10px] font-black uppercase tracking-wider text-gray-600">
                                        Portada
                                    </p>

                                    <div className="flex h-72 items-center justify-center border border-white/10 bg-[#080B0D] p-4">

                                        {imageUrl ? (
                                            <img
                                                src={
                                                    imageUrl
                                                }
                                                alt={
                                                    name ||
                                                    "Portada"
                                                }
                                                className="h-full w-full object-contain"
                                            />
                                        ) : (
                                            <ImageIcon
                                                size={28}
                                                className="text-gray-800"
                                            />
                                        )}

                                    </div>

                                </div>

                                <div>

                                    <p className="mb-2 text-[10px] font-black uppercase tracking-wider text-gray-600">
                                        Galería
                                    </p>

                                    {galleryImages.length >
                                    0 ? (
                                        <div className="grid gap-4 md:grid-cols-2">

                                            {galleryImages.map(
                                                (
                                                    galleryImage,
                                                    index
                                                ) => (
                                                    <div
                                                        key={
                                                            index
                                                        }
                                                        className="border border-white/10 bg-[#080B0D] p-3"
                                                    >

                                                        <div className="flex h-40 items-center justify-center border border-white/5 bg-[#0B0E10] p-3">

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
                                                                    className="text-gray-800"
                                                                />
                                                            )}

                                                        </div>

                                                        <input
                                                            type="url"
                                                            value={
                                                                galleryImage
                                                            }
                                                            onChange={(
                                                                event
                                                            ) =>
                                                                updateGalleryImage(
                                                                    index,
                                                                    event.target.value
                                                                )
                                                            }
                                                            placeholder="https://..."
                                                            className="mt-3 w-full border border-white/10 bg-[#101416] px-3 py-2.5 text-xs text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removeGalleryImage(
                                                                    index
                                                                )
                                                            }
                                                            className="mt-3 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-red-400 hover:text-red-300"
                                                        >
                                                            <Trash2
                                                                size={13}
                                                            />

                                                            Eliminar
                                                        </button>

                                                    </div>
                                                )
                                            )}

                                        </div>
                                    ) : (
                                        <div className="flex min-h-40 items-center justify-center border border-dashed border-white/10 bg-[#080B0D] p-6 text-center">

                                            <p className="text-xs text-gray-700">
                                                No hay imágenes adicionales.
                                            </p>

                                        </div>
                                    )}

                                </div>

                            </div>

                        </div>

                        <button
                            type="button"
                            onClick={
                                editingId
                                    ? handleUpdate
                                    : handleCreate
                            }
                            disabled={
                                createCard.isPending ||
                                updateCard.isPending
                            }
                            className="mt-6 inline-flex items-center gap-2 bg-yellow-400 px-5 py-3 text-xs font-black uppercase tracking-wider text-black hover:bg-yellow-300 disabled:bg-gray-700 disabled:text-gray-500"
                        >
                            <Save
                                size={15}
                            />

                            {editingId
                                ? "Guardar cambios"
                                : "Crear carta"}
                        </button>

                    </div>
                )}

                <div className="mb-5 grid gap-3 border border-white/10 bg-[#101416] p-4 lg:grid-cols-[1fr_220px_260px]">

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
                            placeholder="Buscar carta, número, rareza..."
                            className="w-full border border-white/10 bg-[#080B0D] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                        />

                    </div>

                    <select
                        value={
                            gameFilter
                        }
                        onChange={(
                            event
                        ) => {
                            setGameFilter(
                                event.target.value
                            );

                            setSetFilter(
                                "all"
                            );
                        }}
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

                    <select
                        value={
                            setFilter
                        }
                        onChange={(
                            event
                        ) =>
                            setSetFilter(
                                event.target.value
                            )
                        }
                        className="border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
                    >
                        <option value="all">
                            Todos los sets
                        </option>

                        {filterSets.map(
                            (
                                set
                            ) => (
                                <option
                                    key={
                                        set.id
                                    }
                                    value={
                                        set.id
                                    }
                                >
                                    {
                                        set.name
                                    }
                                </option>
                            )
                        )}
                    </select>

                </div>

                <p className="mb-3 text-xs text-gray-600">
                    {
                        filteredCards.length
                    }{" "}
                    carta
                    {filteredCards.length !==
                    1
                        ? "s"
                        : ""}
                </p>

                <div className="overflow-x-auto border border-white/10 bg-[#101416]">

                    <table className="w-full min-w-[1000px]">

                        <thead>

                            <tr className="border-b border-white/10">

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Carta
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Juego
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Set
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Número
                                </th>

                                <th className="px-5 py-4 text-left text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Rareza
                                </th>

                                <th className="px-5 py-4 text-right text-[10px] font-black uppercase tracking-wider text-gray-600">
                                    Acción
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredCards.length >
                            0 ? (
                                filteredCards.map(
                                    (
                                        card
                                    ) => (
                                        <tr
                                            key={
                                                card.id
                                            }
                                            className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
                                        >

                                            <td className="px-5 py-4">

                                                <div className="flex items-center gap-4">

                                                    <div className="flex h-20 w-16 shrink-0 items-center justify-center bg-[#080B0D] p-2">

                                                        {card.image_url ? (
                                                            <img
                                                                src={
                                                                    card.image_url
                                                                }
                                                                alt={
                                                                    card.name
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

                                                    <div>

                                                        <p className="text-sm font-bold text-gray-200">
                                                            {
                                                                card.name
                                                            }
                                                        </p>

                                                        <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-gray-700">
                                                            {(card.images?.length ??
                                                                0)}{" "}
                                                            foto
                                                            {(card.images?.length ??
                                                                0) !==
                                                            1
                                                                ? "s adicionales"
                                                                : " adicional"}
                                                        </p>

                                                    </div>

                                                </div>

                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-400">
                                                {card.set
                                                    ?.game
                                                    ?.name ??
                                                    "—"}
                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-400">
                                                {card.set
                                                    ?.name ??
                                                    "—"}
                                            </td>

                                            <td className="px-5 py-4 font-mono text-xs text-gray-400">
                                                {card.number ??
                                                    "—"}
                                            </td>

                                            <td className="px-5 py-4">

                                                <span className="border border-white/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-gray-400">
                                                    {card.rarity ??
                                                        "Sin rareza"}
                                                </span>

                                            </td>

                                            <td className="px-5 py-4 text-right">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        startEditing(
                                                            card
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
                                            6
                                        }
                                        className="px-5 py-16 text-center"
                                    >

                                        <CreditCard
                                            size={28}
                                            className="mx-auto text-gray-800"
                                        />

                                        <p className="mt-4 text-sm font-bold text-gray-500">
                                            No encontramos cartas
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