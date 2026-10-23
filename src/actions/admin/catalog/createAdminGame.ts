import { supabase } from "../../../utils/client";

interface CreateAdminGameParams {
    name: string;
    slug: string;
}

export const createAdminGame =
    async ({
        name,
        slug,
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
            })
            .select(`
                id,
                name,
                slug
            `)
            .single();

        if (error) {
            throw error;
        }

        return data;
    };