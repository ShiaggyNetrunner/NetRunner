import { supabase } from "../../../utils/client";

interface UpdateAdminGameParams {
    id: string;
    name: string;
    slug: string;
}

export const updateAdminGame =
    async ({
        id,
        name,
        slug,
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
            })
            .eq(
                "id",
                id
            )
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