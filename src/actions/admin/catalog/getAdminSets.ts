import { supabase } from "../../../utils/client";

export const getAdminSets =
    async () => {
        const {
            data,
            error,
        } = await supabase
            .from("sets")
            .select(`
                id,
                game_id,
                name,
                code,
                release_date,
                image_url,

                game:games!sets_game_id_fkey (
                    id,
                    name,
                    slug
                )
            `)
            .order(
                "name",
                {
                    ascending: true,
                }
            );

        if (error) {
            throw error;
        }

        return data ?? [];
    };