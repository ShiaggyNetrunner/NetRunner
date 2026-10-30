// Etiqueta visible del tipo de sellado (el admin guarda "Other" para "Otro")
export const formatSealedType = (type: string) =>
    type === "Other" ? "Otro" : type.replaceAll("_", " ");
