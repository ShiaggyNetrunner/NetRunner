import { supabase } from "../../../utils/client";

interface CreateAdminSetParams {
    gameId: string;
    name: string;
    code?: string | null;
    releaseDate?: string | null;
    imageUrl?: string | null;
}

export const createAdminSet =
    async ({
        gameId,
        name,
        code,
        releaseDate,
        imageUrl,
    }: CreateAdminSetParams) => {
        const {
            data,
            error,
        } = await supabase
            .from("sets")
            .insert({
                game_id:
                    gameId,

                name:
                    name.trim(),

                code:
                    code?.trim() ||
                    null,

                release_date:
                    releaseDate ||
                    null,

                image_url:
                    imageUrl?.trim() ||
                    null,
            })
            .select(`
                id,
                game_id,
                name,
                code,
                release_date,
                image_url
            `)
            .single();

        if (error) {
            throw error;
        }

        return data;
    };