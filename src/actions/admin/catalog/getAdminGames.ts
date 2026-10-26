import { supabase } from "../../../utils/client";

export const getAdminGames =
    async () => {
        const {
            data,
            error,
        } = await supabase
            .from("games")
            .select(`
                id,
                name,
                slug,
                image_url
            `)
            .order(
                "name",
                {
                    ascending:
                        true,
                }
            );

        if (error) {
            throw error;
        }

        return data ?? [];
    };