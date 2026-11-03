import { supabase } from "../../../utils/client";

// Datos del producto comercial (lo que se vende en la tienda)
export interface SealedCommercialData {
    sku: string;
    language: string;
    price: number;
    weightGrams: number;
    lengthCm: number;
    widthCm: number;
    heightCm: number;
    active: boolean;
}

interface CreateAdminSealedProductParams {
    setId: string;
    name: string;
    type: string;
    imageUrl?: string | null;
    description?: string | null;
    galleryImages?: string[];
    commercial: SealedCommercialData;
}

// El SKU es único: se revisa antes de crear nada,
// para no dejar un sellado sin producto si está repetido.
const assertSkuAvailable =
    async (sku: string) => {
        const {
            data,
            error,
        } = await supabase
            .from("products")
            .select("id")
            .eq("sku", sku)
            .maybeSingle();

        if (error) {
            throw error;
        }

        if (data) {
            throw new Error(`El SKU "${sku}" ya está en uso.`);
        }
    };

// Crea el producto comercial (stock inicial 0) de un sellado
export const createSealedCommercialProduct =
    async ({
        sealedProductId,
        commercial,
    }: {
        sealedProductId: string;
        commercial: SealedCommercialData;
    }) => {
        const sku =
            commercial.sku.trim();

        await assertSkuAvailable(sku);

        const {
            data,
            error,
        } = await supabase
            .from("products")
            .insert({
                sku,
                type: "sealed",
                sealed_product_id: sealedProductId,
                language: commercial.language.trim().toUpperCase(),
                price: commercial.price,

                // El stock siempre empieza en cero; se carga desde Productos.
                stock: 0,

                active: commercial.active,
                weight_grams: commercial.weightGrams,
                length_cm: commercial.lengthCm,
                width_cm: commercial.widthCm,
                height_cm: commercial.heightCm,
            })
            .select("id")
            .single();

        if (error) {
            throw error;
        }

        return data;
    };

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
        commercial,
    }: CreateAdminSealedProductParams) => {
        const normalizedName =
            name.trim();

        await assertSkuAvailable(
            commercial.sku.trim()
        );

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

        // ==========================================
        // PRODUCTO COMERCIAL
        // ==========================================

        const product = await createSealedCommercialProduct({
            sealedProductId: data.id,
            commercial,
        });

        // product_id: para cargar el stock inicial al crear
        return { ...data, product_id: product.id };
    };
