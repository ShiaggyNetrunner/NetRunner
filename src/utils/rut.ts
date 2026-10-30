// =====================================================
// RUT Y TELÉFONO (Chile)
// Formatos usados en la tienda:
// - Formularios y validación: RUT limpio "12345678K"
// - Base de datos: RUT "12345678-K" y teléfono "+56912345678"
// - Pantalla: RUT "12.345.678-K"
// =====================================================

// Sin puntos, guion ni espacios y con la K en mayúscula
export const normalizeRut = (rut?: string | null) => {
    if (!rut) {
        return "";
    }

    return rut
        .replace(/\./g, "")
        .replace(/-/g, "")
        .replace(/\s/g, "")
        .toUpperCase();
};

// Módulo 11: 7 u 8 dígitos más el dígito verificador
export const isValidRut = (rut: string) => {
    const cleanRut = normalizeRut(rut);

    if (!/^\d{7,8}[0-9K]$/.test(cleanRut)) {
        return false;
    }

    const body = cleanRut.slice(0, -1);

    const verifier = cleanRut.slice(-1);

    let sum = 0;
    let multiplier = 2;

    for (let i = body.length - 1; i >= 0; i--) {
        sum += Number(body[i]) * multiplier;

        multiplier = multiplier === 7 ? 2 : multiplier + 1;
    }

    const result = 11 - (sum % 11);

    const expectedVerifier =
        result === 11 ? "0" : result === 10 ? "K" : result.toString();

    return verifier === expectedVerifier;
};

// "12.345.678-K" para mostrar
export const formatRut = (rut?: string | null) => {
    const cleanRut = normalizeRut(rut);

    if (cleanRut.length < 2) {
        return cleanRut;
    }

    const body = cleanRut.slice(0, -1);

    const verifier = cleanRut.slice(-1);

    const formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return `${formattedBody}-${verifier}`;
};

// "12345678-K" para guardar en Supabase
export const formatRutForDb = (rut: string) => {
    const cleanRut = normalizeRut(rut);

    return `${cleanRut.slice(0, -1)}-${cleanRut.slice(-1)}`;
};

// "+56" + los dígitos que escribió el cliente
export const formatPhoneForDb = (phone: string) =>
    `+56${phone.replace(/\D/g, "")}`;

// El formulario muestra el teléfono sin el +56
export const getPhoneForForm = (phone?: string | null) => {
    if (!phone) {
        return "";
    }

    const digits = phone.replace(/\D/g, "");

    if (digits.startsWith("56")) {
        return digits.slice(2);
    }

    return digits;
};
