// =====================================================
// "NO EXISTE" EN LAS FICHAS
// Las fichas (/singles/:id, /productos/:id, /juegos/:slug)
// lanzan NotFoundError cuando el registro no existe. No se
// reintenta: sin esto react-query hacía 3 reintentos (~7 s)
// con la página en "Cargando…" (soft-404 para los bots).
// =====================================================

export class NotFoundError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "NotFoundError";
    }
}

export const isNotFoundError = (error: unknown) =>
    error instanceof NotFoundError;

// Un ID que no es UUID nunca va a existir: se responde
// "no encontrado" sin consultar (Postgres daría error 22P02).
const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isUuid = (value: string) => UUID_PATTERN.test(value);

// Reintentos de react-query: los de red sí (hasta 3, como
// el valor por defecto), los "no existe" nunca.
export const retryUnlessNotFound = (
    failureCount: number,
    error: unknown
) => !isNotFoundError(error) && failureCount < 3;
