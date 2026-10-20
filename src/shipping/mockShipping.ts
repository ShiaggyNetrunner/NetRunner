import type {
    ShippingDestination,
    ShippingOption,
    ShippingPackage,
} from "./types";

interface QuoteShippingParams {
    destination: ShippingDestination;
    package: ShippingPackage;
}

export const quoteMockShipping = async ({
    destination,
    package: shippingPackage,
}: QuoteShippingParams): Promise<
    ShippingOption[]
> => {
    const weightKg =
        shippingPackage.weightGrams /
        1000;

    let basePrice = 3990;

    if (weightKg > 1) {
        basePrice += 1000;
    }

    if (weightKg > 3) {
        basePrice += 2000;
    }

    const normalizedState =
        destination.state
            .trim()
            .toLowerCase();

    if (
        !normalizedState.includes(
            "metropolitana"
        )
    ) {
        basePrice += 1000;
    }

    return [
        {
            id: "starken-standard",
            provider: "starken",
            service:
                "Envío estándar",

            amount:
                basePrice,

            estimatedDays: 3,
        },

        {
            id: "starken-express",
            provider: "starken",
            service:
                "Envío express",

            amount:
                basePrice + 2500,

            estimatedDays: 1,
        },
    ];
};