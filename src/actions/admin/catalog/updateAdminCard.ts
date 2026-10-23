import { supabase } from "../../../utils/client";

export interface UpdateAdminCardParams {
    id: string;
    setId: string;
    name: string;
    number?: string | null;
    rarity?: string | null;
    imageUrl?: string | null;
    description?: string | null;
    galleryImages?: string[];
}

export const updateAdminCard =
    async ({
        id,
        setId,
        name,
        number,
        rarity,
        imageUrl,
        description,
        galleryImages = [],
    }: UpdateAdminCardParams) => {
        const normalizedName =
            name.trim();

        const normalizedCover =
            imageUrl?.trim() ||
            null;

        // ==========================================
        // ACTUALIZAR CARTA
        // ==========================================

        const {
            data: card,
            error: cardError,
        } = await supabase
            .from("cards")
            .update({
                set_id:
                    setId,

                name:
                    normalizedName,

                number:
                    number?.trim() ||
                    null,

                rarity:
                    rarity?.trim() ||
                    null,

                image_url:
                    normalizedCover,

                description:
                    description?.trim() ||
                    null,
            })
            .eq(
                "id",
                id
            )
            .select(`
                id,
                set_id,
                name,
                number,
                rarity,
                image_url,
                description
            `)
            .single();

        if (cardError) {
            throw cardError;
        }

        // ==========================================
        // BORRAR GALERÍA ANTERIOR
        // ==========================================

        const {
            error:
                deleteError,
        } = await supabase
            .from(
                "card_images"
            )
            .delete()
            .eq(
                "card_id",
                id
            );

        if (
            deleteError
        ) {
            throw deleteError;
        }

        // ==========================================
        // LIMPIAR NUEVA GALERÍA
        // ==========================================

        const cleanImages =
            Array.from(
                new Set(
                    galleryImages
                        .map(
                            (
                                image
                            ) =>
                                image.trim()
                        )
                        .filter(
                            (
                                image
                            ) =>
                                image.length >
                                    0 &&
                                image !==
                                    normalizedCover
                        )
                )
            );

        // ==========================================
        // GUARDAR NUEVA GALERÍA
        // ==========================================

        if (
            cleanImages.length >
            0
        ) {
            const {
                error:
                    imagesError,
            } = await supabase
                .from(
                    "card_images"
                )
                .insert(
                    cleanImages.map(
                        (
                            imageUrl,
                            index
                        ) => ({
                            card_id:
                                id,

                            image_url:
                                imageUrl,

                            alt_text:
                                `${normalizedName} - imagen ${index + 2}`,

                            sort_order:
                                index,
                        })
                    )
                );

            if (
                imagesError
            ) {
                throw imagesError;
            }
        }

        return card;
    };