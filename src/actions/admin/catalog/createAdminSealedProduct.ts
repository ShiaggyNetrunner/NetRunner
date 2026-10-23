import { supabase } from "../../../utils/client";

interface CreateAdminSealedProductParams {
    setId: string;
    name: string;
    type: string;
    imageUrl?: string | null;
    description?: string | null;
    galleryImages?: string[];
}

const saveSealedProductImages =
    async (
        sealedProductId: string,
        productName: string,
        coverImageUrl: string | null,
        galleryImages: string[]
    ) => {
        const normalizedCover =
            coverImageUrl?.trim() ??
            "";

        const normalizedImages =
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

        if (
            normalizedImages.length ===
            0
        ) {
            return;
        }

        const {
            error,
        } = await supabase
            .from(
                "sealed_product_images"
            )
            .insert(
                normalizedImages.map(
                    (
                        imageUrl,
                        index
                    ) => ({
                        sealed_product_id:
                            sealedProductId,

                        image_url:
                            imageUrl,

                        alt_text:
                            `${productName} - imagen ${index + 2}`,

                        sort_order:
                            index,
                    })
                )
            );

        if (error) {
            throw error;
        }
    };

export const createAdminSealedProduct =
    async ({
        setId,
        name,
        type,
        imageUrl,
        description,
        galleryImages = [],
    }: CreateAdminSealedProductParams) => {
        const normalizedName =
            name.trim();

        const normalizedCover =
            imageUrl?.trim() ||
            null;

        const {
            data,
            error,
        } = await supabase
            .from("sealed_products")
            .insert({
                set_id:
                    setId,

                name:
                    normalizedName,

                type:
                    type.trim(),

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
                type,
                image_url,
                description
            `)
            .single();

        if (error) {
            throw error;
        }

        await saveSealedProductImages(
            data.id,
            normalizedName,
            normalizedCover,
            galleryImages
        );

        return data;
    };
