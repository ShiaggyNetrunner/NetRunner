// =====================================================
// FORMATO DE PRECIOS
// Pesos chilenos sin decimales: 4000 -> "$4.000".
// Acepta texto o null porque Supabase devuelve los
// numeric como string y algunos totales pueden faltar.
// =====================================================

export const formatClp = (value: number | string | null | undefined) =>
    Number(value ?? 0).toLocaleString("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    });
