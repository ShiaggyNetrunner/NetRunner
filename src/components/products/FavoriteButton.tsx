import { Heart } from "lucide-react";

import { useFavorites } from "../../hooks/favorites/useFavorites";

// ==========================================
// BOTÓN DE FAVORITO
// "icon": cuadrado para tarjetas (size "sm" o "md", igual que el carrito)
// "full": botón con texto para la ficha del producto
// ==========================================

interface FavoriteButtonProps {
    productId: string;
    name: string;
    variant?: "icon" | "full";
    size?: "sm" | "md";
    className?: string;
}

export const FavoriteButton = ({
    productId,
    name,
    variant = "icon",
    size = "sm",
    className = "",
}: FavoriteButtonProps) => {
    const { isFavorite, toggleFavorite } = useFavorites();

    const active = isFavorite(productId);

    const label = active
        ? `Quitar ${name} de favoritos`
        : `Agregar ${name} a favoritos`;

    if (variant === "full") {
        return (
            <button
                type="button"
                onClick={() => toggleFavorite(productId)}
                aria-pressed={active}
                aria-label={label}
                className={`nr-fav nr-cut flex w-full items-center justify-center gap-3 px-7 py-4 text-xl font-bold uppercase tracking-widest sm:w-fit ${
                    active ? "is-active" : ""
                } ${className}`}
            >
                <Heart
                    size={20}
                    fill={active ? "currentColor" : "none"}
                />

                {active ? "En favoritos" : "Agregar a favoritos"}
            </button>
        );
    }

    return (
        <button
            type="button"
            onClick={() => toggleFavorite(productId)}
            aria-pressed={active}
            aria-label={label}
            title={active ? "Quitar de favoritos" : "Agregar a favoritos"}
            className={`nr-fav nr-cut-sm flex shrink-0 items-center justify-center ${
                size === "md" ? "h-11 w-11" : "h-9 w-9"
            } ${
                active ? "is-active" : ""
            } ${className}`}
        >
            <Heart
                size={size === "md" ? 19 : 17}
                fill={active ? "currentColor" : "none"}
            />
        </button>
    );
};
