// ==========================================
// BÚSQUEDA
// Normaliza texto para comparar sin tildes ni mayúsculas:
// "Pokémon" y "pokemon" coinciden.
// ==========================================

export const normalizeText = (value: string) =>
    value
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .trim();

// Todas las palabras de la búsqueda deben aparecer en alguno de los campos
export const matchesSearch = (
    query: string,
    fields: (string | null | undefined)[]
) => {
    const terms = normalizeText(query).split(/\s+/).filter(Boolean);

    if (terms.length === 0) {
        return false;
    }

    const haystack = normalizeText(fields.filter(Boolean).join(" "));

    return terms.every((term) => haystack.includes(term));
};
