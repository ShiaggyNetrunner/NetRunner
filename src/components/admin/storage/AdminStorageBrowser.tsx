import {
    useEffect,
    useMemo,
    useRef,
    useState,
    type ChangeEvent,
    type DragEvent,
    type FormEvent,
} from "react";

import {
    Check,
    ChevronRight,
    Copy,
    FileIcon,
    Folder,
    FolderPlus,
    HardDrive,
    Lock,
    RefreshCw,
    Search,
    Trash2,
    Upload,
    X,
} from "lucide-react";

import toast from "react-hot-toast";

import {
    useCreateStorageFolder,
    useDeleteStorageFiles,
    useRefreshStorageFolder,
    useStorageBuckets,
    useStorageEntries,
    useUploadStorageFile,
} from "../../../hooks/admin/storage/useAdminStorage";

import type { StorageEntry } from "../../../actions/admin/storage/adminStorage";

// ==========================================
// EXPLORADOR DE STORAGE
// Sin onSelect: página de la galería (copiar URL, borrar).
// Con onSelect: selector para rellenar un campo de URL.
// ==========================================

interface AdminStorageBrowserProps {
    onSelect?: (url: string) => void;
}

interface UploadStatus {
    name: string;
    status: "uploading" | "done" | "error";
}

const LAST_BUCKET_KEY = "nr-admin-storage-bucket";

const readLastBucket = () => {
    try {
        return localStorage.getItem(LAST_BUCKET_KEY);
    } catch {
        return null;
    }
};

const saveLastBucket = (bucket: string) => {
    try {
        localStorage.setItem(LAST_BUCKET_KEY, bucket);
    } catch {
        // Sin almacenamiento local: se usa el primer bucket
    }
};

const formatSize = (bytes: number | null) => {
    if (bytes === null) {
        return "—";
    }

    if (bytes < 1024) {
        return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(0)} KB`;
    }

    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

const isImage = (entry: StorageEntry) =>
    entry.mimeType?.startsWith("image/") ||
    /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(entry.name);

export const AdminStorageBrowser = ({ onSelect }: AdminStorageBrowserProps) => {
    const isPicker = Boolean(onSelect);

    // =====================================================
    // BUCKET Y CARPETA
    // =====================================================

    const {
        data: buckets = [],
        isLoading: isBucketsLoading,
        isError: isBucketsError,
    } = useStorageBuckets();

    const [bucketId, setBucketId] = useState<string | null>(null);

    const [folder, setFolder] = useState("");

    const bucket = buckets.find((item) => item.id === bucketId) ?? null;

    // Al cargar, abre el último bucket usado (o el primero público)
    useEffect(() => {
        if (bucketId || buckets.length === 0) {
            return;
        }

        const last = readLastBucket();

        const initial =
            buckets.find((item) => item.id === last) ??
            buckets.find((item) => item.isPublic) ??
            buckets[0];

        setBucketId(initial.id);
    }, [buckets, bucketId]);

    const changeBucket = (id: string) => {
        setBucketId(id);
        setFolder("");
        setSearch("");
        setConfirmPath(null);
        saveLastBucket(id);
    };

    const openFolder = (path: string) => {
        setFolder(path);
        setSearch("");
        setConfirmPath(null);
    };

    const breadcrumbs = folder ? folder.split("/") : [];

    // =====================================================
    // ARCHIVOS
    // =====================================================

    const {
        data: entries = [],
        isLoading: isEntriesLoading,
        isError: isEntriesError,
        isFetching,
    } = useStorageEntries(bucket?.id ?? null, folder, bucket?.isPublic ?? true);

    const [search, setSearch] = useState("");

    const filteredEntries = useMemo(() => {
        const term = search.trim().toLowerCase();

        if (!term) {
            return entries;
        }

        return entries.filter((entry) =>
            entry.name.toLowerCase().includes(term)
        );
    }, [entries, search]);

    const fileCount = entries.filter((entry) => !entry.isFolder).length;

    // =====================================================
    // SUBIR
    // =====================================================

    const fileInputRef = useRef<HTMLInputElement>(null);

    const uploadFile = useUploadStorageFile();

    const refreshFolder = useRefreshStorageFolder();

    const [uploads, setUploads] = useState<UploadStatus[]>([]);

    const [isDragging, setIsDragging] = useState(false);

    const isUploading = uploads.some((item) => item.status === "uploading");

    const uploadFiles = async (fileList: FileList | File[]) => {
        if (!bucket) {
            return;
        }

        const files = Array.from(fileList).filter((file) =>
            file.type.startsWith("image/")
        );

        if (files.length === 0) {
            toast.error("Solo se pueden subir imágenes.");

            return;
        }

        setUploads(files.map((file) => ({ name: file.name, status: "uploading" })));

        let uploaded = 0;

        for (const [index, file] of files.entries()) {
            try {
                await uploadFile.mutateAsync({
                    bucket: bucket.id,
                    folder,
                    file,
                });

                uploaded += 1;

                setUploads((current) =>
                    current.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, status: "done" } : item
                    )
                );
            } catch (error) {
                console.error(error);

                setUploads((current) =>
                    current.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, status: "error" } : item
                    )
                );
            }
        }

        await refreshFolder(bucket.id, folder);

        if (uploaded === files.length) {
            toast.success(
                uploaded === 1
                    ? "Imagen subida."
                    : `${uploaded} imágenes subidas.`
            );

            setUploads([]);
        } else {
            toast.error(
                `Se subieron ${uploaded} de ${files.length}. Revisa los permisos del bucket.`
            );
        }
    };

    const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            uploadFiles(event.target.files);
        }

        event.target.value = "";
    };

    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
        if (!bucket || !event.dataTransfer.types.includes("Files")) {
            return;
        }

        event.preventDefault();

        setIsDragging(true);
    };

    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsDragging(false);
        }
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();

        setIsDragging(false);

        if (event.dataTransfer.files.length > 0) {
            uploadFiles(event.dataTransfer.files);
        }
    };

    // =====================================================
    // NUEVA CARPETA
    // =====================================================

    const createFolder = useCreateStorageFolder();

    const [isNewFolderOpen, setIsNewFolderOpen] = useState(false);

    const [newFolderName, setNewFolderName] = useState("");

    const handleCreateFolder = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!bucket || !newFolderName.trim()) {
            return;
        }

        try {
            const name = await createFolder.mutateAsync({
                bucket: bucket.id,
                folder,
                name: newFolderName,
            });

            toast.success(`Carpeta "${name}" creada.`);

            setNewFolderName("");
            setIsNewFolderOpen(false);
        } catch (error) {
            console.error(error);

            toast.error("No se pudo crear la carpeta.");
        }
    };

    // =====================================================
    // COPIAR Y ELIMINAR
    // =====================================================

    const deleteFiles = useDeleteStorageFiles();

    const [confirmPath, setConfirmPath] = useState<string | null>(null);

    const copyUrl = async (entry: StorageEntry) => {
        if (!entry.url) {
            return;
        }

        try {
            await navigator.clipboard.writeText(entry.url);

            toast.success(
                bucket?.isPublic
                    ? "URL copiada."
                    : "URL copiada. Vence en 1 hora (bucket privado)."
            );
        } catch {
            toast.error("No se pudo copiar la URL.");
        }
    };

    const handleDelete = async (entry: StorageEntry) => {
        if (!bucket) {
            return;
        }

        try {
            await deleteFiles.mutateAsync({
                bucket: bucket.id,
                paths: [entry.path],
            });

            toast.success("Imagen eliminada.");
        } catch (error) {
            console.error(error);

            toast.error("No se pudo eliminar la imagen.");
        } finally {
            setConfirmPath(null);
        }
    };

    const handleSelect = (entry: StorageEntry) => {
        if (!onSelect || !entry.url || !bucket?.isPublic) {
            return;
        }

        onSelect(entry.url);
    };

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const labelClass =
        "er-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const ghostButton =
        "er-cut-sm er-mono inline-flex items-center justify-center gap-2 px-4 py-3 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)] transition-colors hover:bg-[#00f0ff]/10 disabled:opacity-40";

    // =====================================================
    // SIN BUCKETS
    // =====================================================

    if (isBucketsLoading) {
        return (
            <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                &gt; Cargando buckets
                <span className="er-blink">_</span>
            </p>
        );
    }

    if (isBucketsError || buckets.length === 0) {
        return (
            <div className="er-frame er-accent-pink er-cut">
                <div className="er-inner er-cut p-6">
                    <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                        // {isBucketsError ? "Error de sistema" : "Sin buckets"}
                    </p>

                    <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                        {isBucketsError
                            ? "No pudimos cargar los buckets."
                            : "No encontramos buckets."}
                    </p>

                    <p className="er-mono mt-3 max-w-2xl text-xs leading-6 text-gray-500">
                        &gt; Crea un bucket público en Supabase (Storage → New
                        bucket) y revisa que existan las políticas que dejan a
                        los administradores ver y subir archivos.
                    </p>
                </div>
            </div>
        );
    }

    // =====================================================
    // EXPLORADOR
    // =====================================================

    return (
        <div>
            {/* ================================= */}
            {/* CONTROLES */}
            {/* ================================= */}

            <div className="er-frame er-accent-cyan er-cut mb-5">
                <div className="er-inner er-cut flex flex-col gap-4 p-4">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
                        <label className="lg:w-64">
                            <span className={labelClass}>Bucket</span>

                            <select
                                id={isPicker ? "picker-bucket" : "storage-bucket"}
                                value={bucket?.id ?? ""}
                                onChange={(event) =>
                                    changeBucket(event.target.value)
                                }
                                className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm"
                            >
                                {buckets.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                        {item.isPublic ? "" : " (privado)"}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="relative flex-1">
                            <span className={labelClass}>Buscar en la carpeta</span>

                            <Search
                                size={16}
                                className="absolute bottom-3.5 left-3 text-[#00f0ff]/60"
                            />

                            <input
                                id={isPicker ? "picker-search" : "storage-search"}
                                type="text"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Nombre del archivo..."
                                className="er-input er-mono er-cut-sm mt-2 w-full py-3 pl-10 pr-4 text-sm"
                            />
                        </label>

                        <div className="flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={() =>
                                    bucket && refreshFolder(bucket.id, folder)
                                }
                                aria-label="Actualizar"
                                title="Actualizar"
                                className={ghostButton}
                            >
                                <RefreshCw
                                    size={14}
                                    className={isFetching ? "animate-spin" : ""}
                                />
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsNewFolderOpen((open) => !open)}
                                className={ghostButton}
                            >
                                <FolderPlus size={14} />

                                Carpeta
                            </button>

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isUploading}
                                className="er-btn-primary er-cut-sm inline-flex items-center justify-center gap-2 px-5 py-3 text-base font-bold uppercase tracking-widest disabled:opacity-50"
                            >
                                <Upload size={15} />

                                {isUploading ? "Subiendo..." : "Subir"}
                            </button>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleFileInput}
                                className="hidden"
                            />
                        </div>
                    </div>

                    {/* Nueva carpeta */}
                    {isNewFolderOpen && (
                        <form
                            onSubmit={handleCreateFolder}
                            className="flex flex-col gap-3 border-t border-dashed border-[#00f0ff]/20 pt-4 sm:flex-row"
                        >
                            <input
                                id={isPicker ? "picker-folder" : "storage-folder"}
                                type="text"
                                value={newFolderName}
                                onChange={(event) =>
                                    setNewFolderName(event.target.value)
                                }
                                placeholder="Nombre de la carpeta (ej: sets)"
                                autoFocus
                                className="er-input er-mono er-cut-sm flex-1 px-4 py-3 text-sm"
                            />

                            <button
                                type="submit"
                                disabled={
                                    createFolder.isPending || !newFolderName.trim()
                                }
                                className="er-btn-primary er-cut-sm px-5 py-3 text-base font-bold uppercase tracking-widest disabled:opacity-50"
                            >
                                Crear
                            </button>
                        </form>
                    )}

                    {/* Ruta */}
                    <div className="flex flex-wrap items-center gap-x-1 gap-y-2 border-t border-white/5 pt-3">
                        <button
                            type="button"
                            onClick={() => openFolder("")}
                            className="er-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#fcee0a] transition-colors hover:text-white"
                        >
                            <HardDrive size={13} />

                            {bucket?.name}
                        </button>

                        {breadcrumbs.map((part, index) => (
                            <span key={index} className="inline-flex items-center gap-1">
                                <ChevronRight size={13} className="text-gray-600" />

                                <button
                                    type="button"
                                    onClick={() =>
                                        openFolder(
                                            breadcrumbs.slice(0, index + 1).join("/")
                                        )
                                    }
                                    className="er-mono text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                                >
                                    {part}
                                </button>
                            </span>
                        ))}

                        <span className="er-mono ml-auto text-[10px] uppercase tracking-widest text-gray-600">
                            {fileCount} archivo{fileCount !== 1 ? "s" : ""}
                        </span>
                    </div>

                    {bucket && !bucket.isPublic && (
                        <p className="er-mono flex items-start gap-2 text-[11px] leading-5 text-[#ff2a6d]">
                            <Lock size={13} className="mt-1 shrink-0" />

                            Bucket privado: sus URL vencen en 1 hora y no sirven
                            para mostrar imágenes en la tienda.
                            {isPicker && " Elige un bucket público."}
                        </p>
                    )}
                </div>
            </div>

            {/* ================================= */}
            {/* SUBIDAS EN CURSO */}
            {/* ================================= */}

            {uploads.length > 0 && (
                <ul className="er-mono mb-5 flex flex-col gap-1.5 text-[11px]">
                    {uploads.map((item, index) => (
                        <li key={index} className="flex items-center gap-2">
                            {item.status === "uploading" && (
                                <span className="er-blink text-[#fcee0a]">&gt;</span>
                            )}

                            {item.status === "done" && (
                                <Check size={13} className="text-[#00f0ff]" />
                            )}

                            {item.status === "error" && (
                                <X size={13} className="text-[#ff2a6d]" />
                            )}

                            <span
                                className={`truncate ${
                                    item.status === "error"
                                        ? "text-[#ff2a6d]"
                                        : "text-gray-400"
                                }`}
                            >
                                {item.name}
                            </span>
                        </li>
                    ))}

                    {!isUploading && (
                        <li>
                            <button
                                type="button"
                                onClick={() => setUploads([])}
                                className="uppercase tracking-widest text-gray-600 hover:text-white"
                            >
                                Cerrar
                            </button>
                        </li>
                    )}
                </ul>
            )}

            {/* ================================= */}
            {/* GRILLA (también recibe archivos arrastrados) */}
            {/* ================================= */}

            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative min-h-60 border border-dashed p-4 transition-colors ${
                    isDragging
                        ? "border-[#fcee0a] bg-[#fcee0a]/[0.05]"
                        : "border-[#00f0ff]/20 bg-[#07070d]"
                }`}
            >
                {isDragging && (
                    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#07070d]/80">
                        <p className="text-2xl font-bold uppercase tracking-widest text-[#fcee0a]">
                            Suelta para subir
                        </p>
                    </div>
                )}

                {isEntriesLoading ? (
                    <p className="er-mono py-16 text-center text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando archivos
                        <span className="er-blink">_</span>
                    </p>
                ) : isEntriesError ? (
                    <p className="er-mono py-16 text-center text-sm text-[#ff2a6d]">
                        &gt; No pudimos abrir esta carpeta. Revisa los permisos
                        del bucket.
                    </p>
                ) : filteredEntries.length === 0 ? (
                    <div className="py-14 text-center">
                        <Upload size={28} className="mx-auto text-gray-700" />

                        <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                            {search ? "Sin resultados" : "Carpeta vacía"}
                        </p>

                        <p className="er-mono mt-2 text-xs text-gray-600">
                            &gt;{" "}
                            {search
                                ? "Prueba con otro nombre"
                                : "Arrastra imágenes aquí o usa el botón Subir"}
                            <span className="er-blink">_</span>
                        </p>
                    </div>
                ) : (
                    <div
                        className={`grid gap-4 ${
                            isPicker
                                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                                : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6"
                        }`}
                    >
                        {filteredEntries.map((entry) =>
                            entry.isFolder ? (
                                <button
                                    key={entry.path}
                                    type="button"
                                    onClick={() => openFolder(entry.path)}
                                    className="er-cut-sm flex min-h-40 flex-col items-center justify-center gap-3 bg-[#0d0d16] p-4 text-center shadow-[inset_0_0_0_1px_rgba(252,238,10,0.3)] transition-colors hover:bg-[#fcee0a]/[0.06]"
                                >
                                    <Folder size={30} className="text-[#fcee0a]" />

                                    <span className="w-full break-words text-base font-semibold uppercase tracking-wide text-gray-200">
                                        {entry.name}
                                    </span>
                                </button>
                            ) : (
                                <div
                                    key={entry.path}
                                    className="er-cut-sm flex flex-col bg-[#0d0d16] p-3 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]"
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            isPicker
                                                ? handleSelect(entry)
                                                : copyUrl(entry)
                                        }
                                        disabled={
                                            !entry.url ||
                                            (isPicker && !bucket?.isPublic)
                                        }
                                        title={
                                            isPicker
                                                ? "Usar esta imagen"
                                                : "Copiar URL"
                                        }
                                        className="flex h-36 items-center justify-center bg-[#07070d] p-2 transition-shadow hover:shadow-[inset_0_0_0_1px_#fcee0a] disabled:cursor-not-allowed"
                                    >
                                        {entry.url && isImage(entry) ? (
                                            <img
                                                src={entry.url}
                                                alt={entry.name}
                                                loading="lazy"
                                                className="h-full w-full object-contain"
                                            />
                                        ) : (
                                            <FileIcon
                                                size={26}
                                                className="text-gray-700"
                                            />
                                        )}
                                    </button>

                                    <p
                                        className="er-mono mt-3 truncate text-[11px] text-gray-300"
                                        title={entry.name}
                                    >
                                        {entry.name}
                                    </p>

                                    <p className="er-mono mt-0.5 text-[10px] text-gray-600">
                                        {formatSize(entry.size)}
                                    </p>

                                    {/* Acciones */}
                                    {isPicker ? (
                                        <button
                                            type="button"
                                            onClick={() => handleSelect(entry)}
                                            disabled={!entry.url || !bucket?.isPublic}
                                            className="er-cut-sm er-mono mt-3 inline-flex items-center justify-center gap-2 bg-[#fcee0a] px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#00f0ff] disabled:opacity-40"
                                        >
                                            <Check size={13} />

                                            Usar
                                        </button>
                                    ) : confirmPath === entry.path ? (
                                        <div className="mt-3 flex items-center gap-2">
                                            <span className="er-mono text-[10px] uppercase tracking-widest text-[#ff2a6d]">
                                                ¿Eliminar?
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(entry)}
                                                disabled={deleteFiles.isPending}
                                                className="er-cut-sm er-mono ml-auto bg-[#ff2a6d] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black disabled:opacity-50"
                                            >
                                                Sí
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setConfirmPath(null)}
                                                className="er-mono px-1.5 py-1.5 text-[10px] uppercase tracking-widest text-gray-500 hover:text-white"
                                            >
                                                No
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="mt-3 flex items-center justify-between gap-2">
                                            <button
                                                type="button"
                                                onClick={() => copyUrl(entry)}
                                                disabled={!entry.url}
                                                className="er-mono inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#00f0ff] transition-colors hover:text-white disabled:opacity-40"
                                            >
                                                <Copy size={13} />

                                                Copiar URL
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setConfirmPath(entry.path)}
                                                aria-label={`Eliminar ${entry.name}`}
                                                title="Eliminar"
                                                className="text-[#ff2a6d] transition-colors hover:text-white"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
