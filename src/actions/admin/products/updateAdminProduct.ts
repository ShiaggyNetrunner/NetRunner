import { supabase } from "../../../utils/client";

export interface UpdateAdminProductParams {
    id: string;
    sku: string;
    language: string;
    // Solo singles; en sellados no se envía (queda NULL)
    condition?: string;
    price: number;
    active: boolean;
    weightGrams: number | null;
    lengthCm: number | null;
    widthCm: number | null;
    heightCm: number | null;
}

export const updateAdminProduct =
    async ({
        id,
        sku,
        language,
        condition,
        price,
        active,
        weightGrams,
        lengthCm,
        widthCm,
        heightCm,
    }: UpdateAdminProductParams) => {
        const {
            data,
            error,
        } = await supabase
            .from("products")
            .update({
                sku:
                    sku.trim(),

                language:
                    language.trim(),

                ...(condition
                    ? { condition }
                    : {}),

                price,

                active,

                weight_grams:
                    weightGrams,

                length_cm:
                    lengthCm,

                width_cm:
                    widthCm,

                height_cm:
                    heightCm,
            })
            .eq(
                "id",
                id
            )
            .select(`
                id,
                sku,
                language,
                condition,
                price,
                stock,
                active,
                weight_grams,
                length_cm,
                width_cm,
                height_cm
            `)
            .single();

        if (error) {
            throw error;
        }

        return data;
    };