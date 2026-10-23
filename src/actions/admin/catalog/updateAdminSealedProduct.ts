import { supabase } from "../../../utils/client";

interface UpdateAdminSealedProductParams {
    id: string;
    setId: string;
    name: string;
    type: string;
    imageUrl?: string | null;
    description?: string | null;
    galleryImages?: string[];
}

const replaceSealedProductImages =
    async (
        sealedProductId: string,
        productName: string,
        coverImageUrl: string | null,
        galleryImages: string[]
    ) => {
        const {
            error: deleteError,
        } = await supabase
            .from(
                "sealed_product_images"
            )
            .delete()
            .eq(
                "sealed_product_id",
                sealedProductId
            );

        if (deleteError) {
            throw deleteError;
        }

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
            error: insertError,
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

        if (insertError) {
            throw insertError;
        }
    };

export const updateAdminSealedProduct =
    async ({
        id,
        setId,
        name,
        type,
        imageUrl,
        description,
        galleryImages = [],
    }: UpdateAdminSealedProductParams) => {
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
            .update({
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
            .eq(
                "id",
                id
            )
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

        await replaceSealedProductImages(
            id,
            normalizedName,
            normalizedCover,
            galleryImages
        );

        return data;
    };
