import {
    useMemo,
    useState,
} from "react";

import {
    ArrowLeft,
    Box,
    ImageIcon,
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
    AdminGalleryEditor,
} from "../../components/admin/AdminGalleryEditor";

import {
    useAdminGames,
} from "../../hooks/admin/catalog/useAdminGames";

import {
    useAdminSets,
} from "../../hooks/admin/catalog/useAdminSets";

import {
    useAdminSealedProducts,
} from "../../hooks/admin/catalog/useAdminSealedProducts";

import {
    useCreateAdminSealedProduct,
    useUpdateAdminSealedProduct,
} from "../../hooks/admin/catalog/useAdminSealedProductMutations";

export const AdminSealedProductsPage =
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
            data: sealedProducts = [],
            isLoading:
                isSealedLoading,
            isError,
        } = useAdminSealedProducts();

        const createSealed =
            useCreateAdminSealedProduct();

        const updateSealed =
            useUpdateAdminSealedProduct();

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
            type,
            setType,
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
                setType("");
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
                        "Ingresa el nombre del producto."
                    );
                    return;
                }

                if (
                    !type.trim()
                ) {
                    toast.error(
                        "Selecciona el tipo de producto."
                    );
                    return;
                }

                try {
                    await createSealed.mutateAsync({
                        setId,
                        name:
                            name.trim(),
                        type:
                            type.trim(),
                        imageUrl:
                            imageUrl.trim() ||
                            null,
                        description:
                            description.trim() ||
                            null,
                        galleryImages,
                    });

                    toast.success(
                        "Producto sellado creado correctamente."
                    );

                    resetForm();
                } catch (
                    error
                ) {
                    console.error(
                        error
                    );

                    toast.error(
                        "No se pudo crear el producto sellado."
                    );
                }
            };

        const startEditing =
            (
                product:
                    (typeof sealedProducts)[number]
            ) => {
                setEditingId(
                    product.id
                );

                setGameId(
                    product.set
                        ?.game_id ??
                        ""
                );

                setSetId(
                    product.set_id
                );

                setName(
                    product.name
                );

                setType(
                    product.type
                );

                setImageUrl(
                    product.image_url ??
                    ""
                );

                setGalleryImages(
                    [
                        ...(product.images ??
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
                    product.description ??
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
                        "Ingresa el nombre del producto."
                    );
                    return;
                }

                if (
                    !type.trim()
                ) {
                    toast.error(
                        "Selecciona el tipo de producto."
                    );
                    return;
                }

                try {
                    await updateSealed.mutateAsync({
                        id:
                            editingId,
                        setId,
                        name:
                            name.trim(),
                        type:
                            type.trim(),
                        imageUrl:
                            imageUrl.trim() ||
                            null,
                        description:
                            description.trim() ||
                            null,
                        galleryImages,
                    });

                    toast.success(
                        "Producto sellado actualizado correctamente."
                    );

                    resetForm();
                } catch (
                    error
                ) {
                    console.error(
                        error
                    );

                    toast.error(
                        "No se pudo actualizar el producto sellado."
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

        const filteredProducts =
            useMemo(
                () => {
                    const normalizedSearch =
                        search
                            .trim()
                            .toLowerCase();

                    return sealedProducts.filter(
                        (
                            product
                        ) => {
                            const productGameId =
                                product.set
                                    ?.game_id ??
                                "";

                            if (
                                gameFilter !==
                                    "all" &&
                                productGameId !==
                                    gameFilter
                            ) {
                                return false;
                            }

                            if (
                                setFilter !==
                                    "all" &&
                                product.set_id !==
                                    setFilter
                            ) {
                                return false;
                            }

                            if (
                                !normalizedSearch
                            ) {
                                return true;
                            }

                            const productName =
                                product.name.toLowerCase();

                            const productType =
                                product.type.toLowerCase();

                            const setName =
                                product.set
                                    ?.name
                                    ?.toLowerCase() ??
                                "";

                            const gameName =
                                product.set
                                    ?.game
                                    ?.name
                                    ?.toLowerCase() ??
                                "";

                            return (
                                productName.includes(
                                    normalizedSearch
                                ) ||
                                productType.includes(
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
                    sealedProducts,
                    search,
                    gameFilter,
                    setFilter,
                ]
            );

        if (
            isGamesLoading ||
            isSetsLoading ||
            isSealedLoading
        ) {
            return (
                <p className="text-sm text-gray-500">
                    Cargando productos sellados...
                </p>
            );
        }

        if (
            isError
        ) {
            return (
                <div className="border border-red-400/20 bg-red-400/[0.03] p-6">
                    <p className="text-sm font-bold text-red-400">
                        No pudimos cargar los productos sellados.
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
                    <ArrowLeft size={15} />
                    Volver al catálogo
                </Link>

                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                            Catálogo
                        </p>

                        <h1 className="mt-2 text-3xl font-black uppercase">
                            Sellados
                        </h1>

                        <p className="mt-3 text-sm text-gray-500">
                            Gestiona ETB, booster boxes, decks y otros productos sellados.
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
                        <Plus size={16} />
                        Nuevo sellado
                    </button>
                </div>

                {(isCreating ||
                    editingId) && (
                    <div className="mb-7 border border-yellow-400/20 bg-[#101416] p-6">

                        <div className="flex items-center justify-between gap-4">
                            <h2 className="text-sm font-black uppercase">
                                {editingId
                                    ? "Editar producto sellado"
                                    : "Nuevo producto sellado"}
                            </h2>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="text-gray-600 hover:text-white"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            <label>
                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Juego
                                </span>

                                <select
                                    value={gameId}
                                    onChange={(event) =>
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
                                                key={game.id}
                                                value={game.id}
                                            >
                                                {game.name}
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
                                    value={setId}
                                    onChange={(event) =>
                                        setSetId(
                                            event.target.value
                                        )
                                    }
                                    disabled={!gameId}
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
                                                key={set.id}
                                                value={set.id}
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
                                    value={name}
                                    onChange={(event) =>
                                        setName(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Ej: Elite Trainer Box"
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                />
                            </label>

                            <label>
                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    Tipo
                                </span>

                                <select
                                    value={type}
                                    onChange={(event) =>
                                        setType(
                                            event.target.value
                                        )
                                    }
                                    className="mt-2 w-full border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-gray-300 outline-none focus:border-yellow-400/50"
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
                                    <option value="Booster Bundle">
                                        Booster Bundle
                                    </option>
                                    <option value="Deck">
                                        Deck
                                    </option>
                                    <option value="Collection">
                                        Collection
                                    </option>
                                    <option value="Tin">
                                        Tin
                                    </option>
                                    <option value="Blister">
                                        Blister
                                    </option>
                                    <option value="Other">
                                        Otro
                                    </option>
                                </select>
                            </label>

                            <label className="md:col-span-2">
                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                                    URL portada
                                </span>

                                <input
                                    type="url"
                                    value={imageUrl}
                                    onChange={(event) =>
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
                                value={description}
                                onChange={(event) =>
                                    setDescription(
                                        event.target.value
                                    )
                                }
                                rows={4}
                                placeholder="Descripción opcional..."
                                className="mt-2 w-full resize-none border border-white/10 bg-[#080B0D] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                            />
                        </label>

                        <AdminGalleryEditor
                            coverImageUrl={imageUrl}
                            coverAlt={name}
                            images={galleryImages}
                            onChange={setGalleryImages}
                        />

                        <button
                            type="button"
                            onClick={
                                editingId
                                    ? handleUpdate
                                    : handleCreate
                            }
                            disabled={
                                createSealed.isPending ||
                                updateSealed.isPending
                            }
                            className="mt-6 inline-flex items-center gap-2 bg-yellow-400 px-5 py-3 text-xs font-black uppercase tracking-wider text-black hover:bg-yellow-300 disabled:bg-gray-700 disabled:text-gray-500"
                        >
                            <Save size={15} />

                            {editingId
                                ? "Guardar cambios"
                                : "Crear sellado"}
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
                            value={search}
                            onChange={(event) =>
                                setSearch(
                                    event.target.value
                                )
                            }
                            placeholder="Buscar nombre, tipo, set..."
                            className="w-full border border-white/10 bg-[#080B0D] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                        />
                    </div>

                    <select
                        value={gameFilter}
                        onChange={(event) => {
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
                                    key={game.id}
                                    value={game.id}
                                >
                                    {game.name}
                                </option>
                            )
                        )}
                    </select>

                    <select
                        value={setFilter}
                        onChange={(event) =>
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
                                    key={set.id}
                                    value={set.id}
                                >
                                    {set.name}
                                </option>
                            )
                        )}
                    </select>
                </div>

                <p className="mb-3 text-xs text-gray-600">
                    {filteredProducts.length}{" "}
                    producto
                    {filteredProducts.length !==
                    1
                        ? "s"
                        : ""}
                </p>

                <div className="overflow-x-auto border border-white/10 bg-[#101416]">
                    <table className="w-full min-w-[950px]">
                        <thead>
                            <tr className="border-b border-white/10">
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
                                    Tipo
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
                                    ) => (
                                        <tr
                                            key={product.id}
                                            className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
                                        >
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#080B0D] p-2">
                                                        {product.image_url ? (
                                                            <img
                                                                src={product.image_url}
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
                                                        <p className="text-sm font-bold text-gray-200">
                                                            {product.name}
                                                        </p>

                                                        <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-gray-700">
                                                            {product.images?.length ?? 0}{" "}
                                                            {(product.images?.length ?? 0) === 1
                                                                ? "foto adicional"
                                                                : "fotos adicionales"}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-400">
                                                {product.set?.game?.name ?? "—"}
                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-400">
                                                {product.set?.name ?? "—"}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className="border border-white/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-gray-400">
                                                    {product.type}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 text-right">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        startEditing(
                                                            product
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-gray-400 transition-colors hover:border-yellow-400/30 hover:text-yellow-400"
                                                >
                                                    <Pencil size={13} />
                                                    Editar
                                                </button>
                                            </td>
                                        </tr>
                                    )
                                )
                            ) : (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-5 py-16 text-center"
                                    >
                                        <Box
                                            size={28}
                                            className="mx-auto text-gray-800"
                                        />

                                        <p className="mt-4 text-sm font-bold text-gray-500">
                                            No encontramos productos sellados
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
