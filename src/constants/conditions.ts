// =====================================================
// ESTADO DE LOS SINGLES
// Columna products.condition (NULL en sellados). La misma
// escala se explica en los Términos y Condiciones.
// =====================================================

export const CARD_CONDITIONS = ["NM", "LP", "MP", "HP", "DMG"] as const;

export type CardCondition = (typeof CARD_CONDITIONS)[number];

export const DEFAULT_CARD_CONDITION: CardCondition = "NM";

export const CARD_CONDITION_INFO: Record<
    CardCondition,
    { name: string; description: string }
> = {
    NM: {
        name: "Near Mint",
        description:
            "Casi perfecta: sin desgaste visible o con detalles mínimos de fábrica.",
    },
    LP: {
        name: "Lightly Played",
        description:
            "Poco jugada: leve desgaste en bordes o esquinas, sin marcas notorias.",
    },
    MP: {
        name: "Moderately Played",
        description:
            "Jugada: desgaste visible en bordes, esquinas o superficie.",
    },
    HP: {
        name: "Heavily Played",
        description:
            "Muy jugada: desgaste fuerte y marcas evidentes, sin roturas.",
    },
    DMG: {
        name: "Damaged",
        description:
            "Dañada: dobleces, roturas, manchas o daño por agua.",
    },
};

export const isCardCondition = (
    value: string | null | undefined
): value is CardCondition =>
    CARD_CONDITIONS.includes(value as CardCondition);
