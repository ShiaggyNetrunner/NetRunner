import { supabase } from "../../utils/client";

export interface ChilenviosDistrict {
    code: number;
    name: string;
}

interface ChilenviosDistrictResponse {
    name: string;
    locations:
        ChilenviosDistrict[];
}

export const getChilenviosDistricts =
    async (
        codeRegion: string
    ): Promise<
        ChilenviosDistrict[]
    > => {
        const {
            data,
            error,
        } =
            await supabase.functions.invoke<
                ChilenviosDistrictResponse
            >(
                "chilenvios-districts",
                {
                    body: {
                        codeRegion,
                    },
                }
            );

        if (error) {
            throw error;
        }

        if (
            !data ||
            !Array.isArray(
                data.locations
            )
        ) {
            throw new Error(
                "Chilenvíos entregó una respuesta inválida para las comunas."
            );
        }

        return data.locations;
    };