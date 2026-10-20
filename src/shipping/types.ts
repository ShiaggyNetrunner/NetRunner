export interface ShippingPackage {
    weightGrams: number;
    lengthCm: number;
    widthCm: number;
    heightCm: number;
}

export interface ShippingDestination {
    country: string;
    state: string;
    city: string;
    postalCode?: string | null;
}

export interface ShippingOption {
    id: string;
    provider: "starken";
    service: string;
    amount: number;
    estimatedDays: number | null;
}