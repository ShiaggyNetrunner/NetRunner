import { useMemo } from "react";

import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { useAuthStore } from "../../store/auth.store";

import { useCustomer } from "../customers/useCustomer";

import { getFavorites } from "../../actions/favorites/getFavorites";
import { addFavorite } from "../../actions/favorites/addFavorite";
import { removeFavorite } from "../../actions/favorites/removeFavorite";

interface ToggleVariables {
    productId: string;
    wasFavorite: boolean;
}

// =====================================================
// FAVORITOS DEL USUARIO
// Lista, consulta por producto y agregar/quitar.
// Sin sesión, el corazón lleva al login (BR-042).
// =====================================================

export const useFavorites = () => {
    const navigate = useNavigate();

    const queryClient = useQueryClient();

    const user = useAuthStore((state) => state.user);

    const isAuthLoading = useAuthStore((state) => state.isLoading);

    const { data: customer, isLoading: isCustomerLoading } = useCustomer(
        user?.id
    );

    const customerId = customer?.id;

    const queryKey = ["favorites", customerId];

    const favoritesQuery = useQuery({
        queryKey,

        queryFn: () => getFavorites(customerId!),

        enabled: Boolean(customerId),

        staleTime: 1000 * 60 * 5,
    });

    const favorites = useMemo(
        () => favoritesQuery.data ?? [],
        [favoritesQuery.data]
    );

    const favoriteIds = useMemo(
        () =>
            new Set(
                favorites
                    .map((favorite) => favorite.product?.id)
                    .filter((id): id is string => Boolean(id))
            ),
        [favorites]
    );

    const mutation = useMutation({
        mutationFn: ({ productId, wasFavorite }: ToggleVariables) =>
            wasFavorite
                ? removeFavorite({ customerId: customerId!, productId })
                : addFavorite({ customerId: customerId!, productId }),

        // Esperar la recarga para que el corazón no parpadee
        onSuccess: async (_data, { wasFavorite }) => {
            await queryClient.invalidateQueries({ queryKey });

            toast.success(
                wasFavorite
                    ? "Quitado de favoritos"
                    : "Agregado a favoritos"
            );
        },

        onError: (error) => {
            console.error("Error actualizando favoritos:", error);

            toast.error("No pudimos actualizar tus favoritos.");
        },
    });

    // Mientras se guarda, mostrar ya el estado nuevo
    const pending = mutation.isPending ? mutation.variables : undefined;

    const isFavorite = (productId: string) =>
        pending?.productId === productId
            ? !pending.wasFavorite
            : favoriteIds.has(productId);

    const toggleFavorite = (productId: string) => {
        if (isAuthLoading || mutation.isPending) {
            return;
        }

        if (!user) {
            toast("Inicia sesión para guardar tus favoritos.");

            navigate("/login");

            return;
        }

        if (!customerId) {
            return;
        }

        mutation.mutate({
            productId,
            wasFavorite: favoriteIds.has(productId),
        });
    };

    return {
        favorites,
        favoritesCount: favoriteIds.size,
        isLoading: isCustomerLoading || favoritesQuery.isLoading,
        isError: favoritesQuery.isError,
        isFavorite,
        toggleFavorite,
        isSaving: mutation.isPending,
    };
};
