import { supabase } from "../../../utils/client";

interface UpdateAdminSetParams {
    id: string;
    gameId: string;
    name: string;
    code?: string | null;
    releaseDate?: string | null;
    imageUrl?: string | null;
}

export const updateAdminSet =
    async ({
        id,
        gameId,
        name,
        code,
        releaseDate,
        imageUrl,
    }: UpdateAdminSetParams) => {
        const {
            data,
            error,
        } = await supabase
            .from("sets")
            .update({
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
            .eq(
                "id",
                id
            )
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