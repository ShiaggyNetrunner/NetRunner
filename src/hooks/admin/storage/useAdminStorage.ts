import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createStorageFolder,
    deleteStorageFiles,
    getStorageBuckets,
    getStorageEntries,
    uploadStorageFile,
} from "../../../actions/admin/storage/adminStorage";

// =====================================================
// CONSULTAS
// =====================================================

export const useStorageBuckets = () => {
    return useQuery({
        queryKey: ["admin-storage-buckets"],

        queryFn: getStorageBuckets,

        staleTime: 1000 * 60 * 5,
    });
};

export const useStorageEntries = (
    bucket: string | null,
    folder: string,
    isPublic: boolean
) => {
    return useQuery({
        queryKey: ["admin-storage-entries", bucket, folder],

        queryFn: () => getStorageEntries(bucket!, folder, isPublic),

        enabled: Boolean(bucket),

        // Las URL firmadas vencen en 1 hora
        staleTime: 1000 * 60 * 10,
    });
};

// =====================================================
// MUTACIONES
// Todas refrescan la carpeta en la que se trabajó.
// =====================================================

export const useRefreshStorageFolder = () => {
    const queryClient = useQueryClient();

    return (bucket: string, folder: string) =>
        queryClient.invalidateQueries({
            queryKey: ["admin-storage-entries", bucket, folder],
        });
};

export const useUploadStorageFile = () => {
    return useMutation({
        mutationFn: uploadStorageFile,
    });
};

export const useCreateStorageFolder = () => {
    const refreshFolder = useRefreshStorageFolder();

    return useMutation({
        mutationFn: createStorageFolder,

        onSuccess: async (_, { bucket, folder }) => {
            await refreshFolder(bucket, folder);
        },
    });
};

export const useDeleteStorageFiles = () => {
    const refreshFolder = useRefreshStorageFolder();

    return useMutation({
        mutationFn: deleteStorageFiles,

        onSuccess: async (_, { bucket, paths }) => {
            const folder = paths[0]?.split("/").slice(0, -1).join("/") ?? "";

            await refreshFolder(bucket, folder);
        },
    });
};
