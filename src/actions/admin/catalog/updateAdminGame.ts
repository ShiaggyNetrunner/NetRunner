import { supabase } from "../../../utils/client";

interface UpdateAdminGameParams {
    id: string;
    name: string;
    slug: string;
    imageUrl?: string | null;
}

export const updateAdminGame =
    async ({
        id,
        name,
        slug,
        imageUrl,
    }: UpdateAdminGameParams) => {
        const {
            data,
            error,
        } = await supabase
            .from("games")
            .update({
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
            .eq(
                "id",
                id
            )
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