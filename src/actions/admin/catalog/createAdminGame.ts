import { supabase } from "../../../utils/client";

interface CreateAdminGameParams {
    name: string;
    slug: string;
    imageUrl?: string | null;
}

export const createAdminGame =
    async ({
        name,
        slug,
        imageUrl,
    }: CreateAdminGameParams) => {
        const {
            data,
            error,
        } = await supabase
            .from("games")
            .insert({
                name:
                    name.trim(),

                slug:
                    slug
                        .trim()
                        .toLowerCase(),

                image_url:
                    imageUrl?.trim() ||
                    null,
            })
            .select(`
                id,
                name,
                slug,
                image_url
            `)
            .single();

        if (error) {
            throw error;
        }

        return data;
    };