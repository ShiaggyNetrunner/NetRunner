import { supabase } from "../../utils/client";

export interface ChilenviosRegion {
    codeRegion: string;
    name: string;
}

export const getChilenviosRegions =
    async (): Promise<
        ChilenviosRegion[]
    > => {
        const {
            data,
            error,
        } =
            await supabase.functions.invoke<
                ChilenviosRegion[]
            >(
                "chilenvios-regions"
            );

        if (error) {
            throw error;
        }

        if (
            !Array.isArray(
                data
            )
        ) {
            throw new Error(
                "Chilenvíos entregó una respuesta inválida para las regiones."
            );
        }

        return data;
    };