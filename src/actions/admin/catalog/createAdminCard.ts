import { supabase } from "../../../utils/client";

export interface CreateAdminCardParams {
    setId: string;
    name: string;
    number?: string | null;
    rarity?: string | null;
    imageUrl?: string | null;
    description?: string | null;
    galleryImages?: string[];
}

export const createAdminCard =
    async ({
        setId,
        name,
        number,
        rarity,
        imageUrl,
        description,
        galleryImages = [],
    }: CreateAdminCardParams) => {
        const normalizedName =
            name.trim();

        const normalizedCover =
            imageUrl?.trim() ||
            null;

        // ==========================================
        // CREAR CARTA
        // ==========================================

        const {
            data: card,
            error: cardError,
        } = await supabase
            .from("cards")
            .insert({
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
        // LIMPIAR GALERÍA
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
        // GUARDAR GALERÍA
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
                                card.id,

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