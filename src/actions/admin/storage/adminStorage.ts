import { supabase } from "../../../utils/client";

// =====================================================
// STORAGE (GALERÍA DE IMÁGENES DEL ADMIN)
// Requiere políticas RLS en storage.buckets y
// storage.objects que permitan a is_admin() ver,
// subir y borrar.
// =====================================================

// Supabase crea este archivo para mantener las carpetas vacías
export const FOLDER_PLACEHOLDER = ".emptyFolderPlaceholder";

const SIGNED_URL_SECONDS = 60 * 60;

export interface StorageEntry {
    name: string;
    path: string;
    isFolder: boolean;
    size: number | null;
    mimeType: string | null;
    createdAt: string | null;
    url: string | null;
}

const joinPath = (folder: string, name: string) =>
    folder ? `${folder}/${name}` : name;

// =====================================================
// BUCKETS
// =====================================================

export const getStorageBuckets = async () => {
    const { data, error } = await supabase.storage.listBuckets();

    if (error) {
        throw error;
    }

    return (data ?? [])
        .map((bucket) => ({
            id: bucket.id,
            name: bucket.name,
            isPublic: bucket.public,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
};

// =====================================================
// ARCHIVOS DE UNA CARPETA
// Públicos: URL fija. Privados: URL firmada por 1 hora.
// =====================================================

export const getStorageEntries = async (
    bucket: string,
    folder: string,
    isPublic: boolean
): Promise<StorageEntry[]> => {
    const { data, error } = await supabase.storage
        .from(bucket)
        .list(folder, {
            limit: 1000,
            sortBy: {
                column: "name",
                order: "asc",
            },
        });

    if (error) {
        throw error;
    }

    const items = (data ?? []).filter(
        (item) => item.name !== FOLDER_PLACEHOLDER
    );

    const files = items.filter((item) => item.id !== null);

    let signedUrls = new Map<string, string>();

    if (!isPublic && files.length > 0) {
        const { data: signed, error: signedError } = await supabase.storage
            .from(bucket)
            .createSignedUrls(
                files.map((file) => joinPath(folder, file.name)),
                SIGNED_URL_SECONDS
            );

        if (signedError) {
            throw signedError;
        }

        signedUrls = new Map(
            (signed ?? [])
                .filter((item) => item.path && item.signedUrl)
                .map((item) => [item.path as string, item.signedUrl as string])
        );
    }

    return items
        .map((item) => {
            const path = joinPath(folder, item.name);

            const isFolder = item.id === null;

            const metadata = (item.metadata ?? {}) as {
                size?: number;
                mimetype?: string;
            };

            return {
                name: item.name,
                path,
                isFolder,
                size: isFolder ? null : (metadata.size ?? null),
                mimeType: isFolder ? null : (metadata.mimetype ?? null),
                createdAt: item.created_at ?? null,
                url: isFolder
                    ? null
                    : isPublic
                      ? supabase.storage.from(bucket).getPublicUrl(path).data
                            .publicUrl
                      : (signedUrls.get(path) ?? null),
            };
        })
        .sort((a, b) => {
            // Carpetas primero, luego los archivos más nuevos
            if (a.isFolder !== b.isFolder) {
                return a.isFolder ? -1 : 1;
            }

            if (a.isFolder) {
                return a.name.localeCompare(b.name);
            }

            return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
        });
};

// =====================================================
// SUBIR
// El nombre se limpia (sin tildes ni espacios) y se le
// agrega la hora para no pisar archivos existentes.
// =====================================================

const toSafeFileName = (fileName: string) => {
    const dotIndex = fileName.lastIndexOf(".");

    const base = dotIndex > 0 ? fileName.slice(0, dotIndex) : fileName;

    const extension =
        dotIndex > 0 ? fileName.slice(dotIndex + 1).toLowerCase() : "";

    const safeBase =
        base
            .normalize("NFD")
            .replace(/[̀-ͯ]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "") || "imagen";

    return `${safeBase}-${Date.now().toString(36)}${extension ? `.${extension}` : ""}`;
};

export const uploadStorageFile = async ({
    bucket,
    folder,
    file,
}: {
    bucket: string;
    folder: string;
    file: File;
}) => {
    const path = joinPath(folder, toSafeFileName(file.name));

    const { data, error } = await supabase.storage
        .from(bucket)
        .upload(path, file, {
            cacheControl: "3600",
            contentType: file.type || undefined,
            upsert: false,
        });

    if (error) {
        throw error;
    }

    return data.path;
};

// =====================================================
// NUEVA CARPETA
// Las carpetas no existen por sí solas: se crean
// subiendo el archivo de marcador dentro.
// =====================================================

export const createStorageFolder = async ({
    bucket,
    folder,
    name,
}: {
    bucket: string;
    folder: string;
    name: string;
}) => {
    const safeName = name
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "");

    if (!safeName) {
        throw new Error("Nombre de carpeta no válido");
    }

    const path = joinPath(joinPath(folder, safeName), FOLDER_PLACEHOLDER);

    const { error } = await supabase.storage
        .from(bucket)
        .upload(path, new Blob([""]), {
            upsert: true,
        });

    if (error) {
        throw error;
    }

    return safeName;
};

// =====================================================
// ELIMINAR
// =====================================================

export const deleteStorageFiles = async ({
    bucket,
    paths,
}: {
    bucket: string;
    paths: string[];
}) => {
    const { error } = await supabase.storage.from(bucket).remove(paths);

    if (error) {
        throw error;
    }
};
