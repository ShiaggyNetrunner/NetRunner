import { supabase } from "../../utils/client";

export interface ChilenviosQuoteItem {
    productId: string;
    quantity: number;
}

export interface ChilenviosShippingOption {
    id: string;
    provider: string;
    service: string;
    price: number;
    estimatedDays:
        string | null;
}

export interface ChilenviosQuoteResponse {
    origin: {
        state: string;
        district: number;
        name: string;
    };

    package: {
        weightKg: number;
        lengthCm: number;
        widthCm: number;
        heightCm: number;
    };

    options:
        ChilenviosShippingOption[];
}

interface GetChilenviosQuoteParams {
    addressId: string;
    items:
        ChilenviosQuoteItem[];
}

export const getChilenviosQuote =
    async ({
        addressId,
        items,
    }: GetChilenviosQuoteParams):
        Promise<ChilenviosQuoteResponse> => {
        const {
            data,
            error,
        } =
            await supabase
                .functions
                .invoke<ChilenviosQuoteResponse>(
                    "chilenvios-quote",
                    {
                        body: {
                            addressId,
                            items,
                        },
                    }
                );

        if (error) {
            throw error;
        }

        if (
            !data ||
            !Array.isArray(
                data.options
            )
        ) {
            throw new Error(
                "Chilenvíos no entregó una cotización válida."
            );
        }

        return data;
    };