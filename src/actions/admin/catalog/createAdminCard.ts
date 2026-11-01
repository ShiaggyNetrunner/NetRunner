import { supabase } from "../../../utils/client";

export interface CreateAdminCardParams {
    setId: string;
    name: string;
    number?: string | null;
    rarity?: string | null;
    imageUrl?: string | null;
    description?: string | null;
    galleryImages?: string[];

    sku: string;
    language: string;
    condition: string;
    price: number;

    weightGrams: number;
    lengthCm: number;
    widthCm: number;
    heightCm: number;

    active: boolean;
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

        sku,
        language,
        condition,
        price,

        weightGrams,
        lengthCm,
        widthCm,
        heightCm,

        active,
    }: CreateAdminCardParams) => {
        const normalizedName =
            name.trim();

        const normalizedCover =
            imageUrl?.trim() ??
            "";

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
        // CARTA + PRODUCTO COMERCIAL
        // ==========================================

        const {
            data,
            error,
        } = await supabase.rpc(
            "admin_create_single_product",
            {
                p_set_id:
                    setId,

                p_name:
                    normalizedName,

                p_number:
                    number?.trim() ??
                    "",

                p_rarity:
                    rarity?.trim() ??
                    "",

                p_image_url:
                    normalizedCover,

                p_description:
                    description?.trim() ??
                    "",

                p_gallery_images:
                    cleanImages,

                p_sku:
                    sku.trim(),

                p_language:
                    language
                        .trim()
                        .toUpperCase(),

                p_price:
                    price,

                p_weight_grams:
                    weightGrams,

                p_length_cm:
                    lengthCm,

                p_width_cm:
                    widthCm,

                p_height_cm:
                    heightCm,

                p_active:
                    active,

                p_condition:
                    condition,
            }
        );

        if (
            error
        ) {
            throw error;
        }

        const result =
            data?.[0];

        if (
            !result
        ) {
            throw new Error(
                "No se pudo crear la carta y su producto comercial."
            );
        }

        return result;
    };