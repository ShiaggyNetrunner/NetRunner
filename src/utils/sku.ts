// =====================================================
// SKU AUTOMÁTICO
// Single:  JUEGO-SET-NÚMERO-IDIOMA-ESTADO  (PKM-SSP-125-ES-NM)
// Sellado: JUEGO-SET-TIPO-IDIOMA           (PKM-SSP-ETB-EN)
// Si ya existe, se agrega -2, -3...
// =====================================================

// Sin tildes, en mayúsculas y solo letras/números
const clean = (value: string | null | undefined) =>
    (value ?? "")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, " ")
        .trim();

// Iniciales de cada palabra; si es una sola palabra, sus 3 primeras letras
const initials = (value: string | null | undefined) => {
    const words = clean(value).split(" ").filter(Boolean);

    if (words.length === 0) {
        return "";
    }

    if (words.length === 1) {
        return words[0].slice(0, 3);
    }

    return words.map((word) => word[0]).join("").slice(0, 4);
};

// Códigos conocidos de cada juego (por nombre)
const GAME_CODES: [RegExp, string][] = [
    [/POKEMON/, "PKM"],
    [/MAGIC/, "MTG"],
    [/YU ?GI ?OH/, "YGO"],
    [/ONE PIECE/, "OP"],
    [/CYBERPUNK/, "CPK"],
    [/LORCANA/, "LOR"],
    [/DIGIMON/, "DGM"],
    [/DRAGON BALL/, "DBS"],
    [/FLESH AND BLOOD/, "FAB"],
];

export const getGameSkuCode = (game?: { name?: string | null } | null) => {
    const name = clean(game?.name);

    return GAME_CODES.find(([pattern]) => pattern.test(name))?.[1] ?? initials(name);
};

export const getSetSkuCode = (
    set?: { code?: string | null; name?: string | null } | null
) => clean(set?.code).replace(/ /g, "") || initials(set?.name);

// Abreviatura del tipo de sellado
const SEALED_TYPE_CODES: Record<string, string> = {
    "ELITE TRAINER BOX": "ETB",
    "BOOSTER BOX": "BOX",
    "BOOSTER PACK": "PACK",
    "BOOSTER BUNDLE": "BUNDLE",
    DECK: "DECK",
    COLLECTION: "COLL",
    TIN: "TIN",
    BLISTER: "BLISTER",
    OTHER: "OTRO",
};

const getSealedTypeCode = (type: string) =>
    SEALED_TYPE_CODES[clean(type)] ?? clean(type).replace(/ /g, "").slice(0, 6);

// Número de la carta: lo que va antes de "/" (125/197 → 125)
const getCardNumberCode = (number: string) =>
    clean(number.split("/")[0]).replace(/ /g, "");

const join = (parts: string[]) => parts.filter(Boolean).join("-");

export const buildSingleSku = ({
    game,
    set,
    number,
    language,
    condition,
}: {
    game?: { name?: string | null } | null;
    set?: { code?: string | null; name?: string | null } | null;
    number: string;
    language: string;
    condition: string;
}) =>
    join([
        getGameSkuCode(game),
        getSetSkuCode(set),
        getCardNumberCode(number),
        clean(language),
        clean(condition),
    ]);

export const buildSealedSku = ({
    game,
    set,
    type,
    language,
}: {
    game?: { name?: string | null } | null;
    set?: { code?: string | null; name?: string | null } | null;
    type: string;
    language: string;
}) =>
    join([
        getGameSkuCode(game),
        getSetSkuCode(set),
        getSealedTypeCode(type),
        clean(language),
    ]);

// Agrega -2, -3... si el SKU ya lo usa otro producto
export const makeUniqueSku = (
    base: string,
    existingSkus: Iterable<string | null | undefined>
) => {
    if (!base) {
        return "";
    }

    const taken = new Set(
        Array.from(existingSkus, (sku) => (sku ?? "").trim().toUpperCase())
    );

    if (!taken.has(base)) {
        return base;
    }

    let suffix = 2;

    while (taken.has(`${base}-${suffix}`)) {
        suffix += 1;
    }

    return `${base}-${suffix}`;
};
