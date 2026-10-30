const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type",
};

// =====================================================
// CACHÉ POR REGIÓN
// Las comunas casi no cambian. También se cachean las
// respuestas fallidas (por menos tiempo) para que probar
// códigos inválidos no gaste la cuota de RapidAPI.
// =====================================================

const CACHE_TTL_MS =
    12 * 60 * 60 * 1000;

const ERROR_CACHE_TTL_MS =
    60 * 60 * 1000;

const districtsCache =
    new Map<
        string,
        {
            status: number;
            body: string;
            expiresAt: number;
        }
    >();

const cachedResponse = (
    status: number,
    body: string
) =>
    new Response(
        body,
        {
            status,

            headers: {
                ...corsHeaders,
                "Content-Type":
                    "application/json",
                "Cache-Control":
                    status === 200
                        ? "private, max-age=3600"
                        : "no-store",
            },
        }
    );

// =====================================================
// CHILENVÍOS - COMUNAS / LOCALIDADES
// =====================================================

Deno.serve(async (req) => {
    if (req.method === "OPTIONS") {
        return new Response(
            "ok",
            {
                headers: corsHeaders,
            }
        );
    }

    try {
        const apiKey =
            Deno.env.get(
                "CHILENVIOS_API_KEY"
            );

        if (!apiKey) {
            throw new Error(
                "CHILENVIOS_API_KEY no está configurada."
            );
        }

        const body =
            await req.json();

        const codeRegion =
            body?.codeRegion;

        if (
            !codeRegion ||
            typeof codeRegion !==
                "string"
        ) {
            return new Response(
                JSON.stringify({
                    error:
                        "codeRegion es obligatorio.",
                }),
                {
                    status: 400,

                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        const cleanCodeRegion =
            codeRegion
                .trim()
                .toUpperCase();

        if (
            !/^[A-Z]{2}$/.test(
                cleanCodeRegion
            )
        ) {
            return new Response(
                JSON.stringify({
                    error:
                        "Código de región inválido.",
                }),
                {
                    status: 400,

                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        const cached =
            districtsCache.get(
                cleanCodeRegion
            );

        if (
            cached &&
            cached.expiresAt >
                Date.now()
        ) {
            return cachedResponse(
                cached.status,
                cached.body
            );
        }

        const response =
            await fetch(
                `https://multicourier.p.rapidapi.com/location/district/${cleanCodeRegion}`,
                {
                    method: "GET",

                    headers: {
                        "x-rapidapi-host":
                            "multicourier.p.rapidapi.com",

                        "x-rapidapi-key":
                            apiKey,
                    },
                }
            );

        const data =
            await response.json();

        if (!response.ok) {
            console.error(
                "Error Chilenvíos comunas:",
                data
            );

            const errorBody =
                JSON.stringify({
                    error:
                        "No se pudieron obtener las comunas.",
                });

            // Los 5xx pueden ser pasajeros: solo cacheamos 4xx.
            if (
                response.status < 500
            ) {
                districtsCache.set(
                    cleanCodeRegion,
                    {
                        status:
                            response.status,
                        body:
                            errorBody,
                        expiresAt:
                            Date.now() +
                            ERROR_CACHE_TTL_MS,
                    }
                );
            }

            return cachedResponse(
                response.status,
                errorBody
            );
        }

        const okBody =
            JSON.stringify(
                data
            );

        districtsCache.set(
            cleanCodeRegion,
            {
                status: 200,
                body: okBody,
                expiresAt:
                    Date.now() +
                    CACHE_TTL_MS,
            }
        );

        return cachedResponse(
            200,
            okBody
        );
    } catch (error) {
        console.error(
            "chilenvios-districts:",
            error
        );

        return new Response(
            JSON.stringify({
                error:
                    "No se pudieron obtener las comunas.",
            }),
            {
                status: 500,

                headers: {
                    ...corsHeaders,
                    "Content-Type":
                        "application/json",
                },
            }
        );
    }
});