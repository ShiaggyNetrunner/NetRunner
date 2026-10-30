const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type",
};

// =====================================================
// CACHÉ
// Las regiones casi no cambian. Cachearlas evita gastar
// la cuota de RapidAPI en cada llamada.
// =====================================================

const CACHE_TTL_MS =
    12 * 60 * 60 * 1000;

let cachedRegions:
    | {
          body: string;
          expiresAt: number;
      }
    | null = null;

const regionsResponse = (
    body: string
) =>
    new Response(
        body,
        {
            status: 200,

            headers: {
                ...corsHeaders,
                "Content-Type":
                    "application/json",
                "Cache-Control":
                    "private, max-age=3600",
            },
        }
    );

// =====================================================
// CHILENVÍOS - REGIONES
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

    if (
        cachedRegions &&
        cachedRegions.expiresAt >
            Date.now()
    ) {
        return regionsResponse(
            cachedRegions.body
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

        const response =
            await fetch(
                "https://multicourier.p.rapidapi.com/location/state",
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
                "Error Chilenvíos regiones:",
                data
            );

            return new Response(
                JSON.stringify({
                    error:
                        "No se pudieron obtener las regiones.",
                }),
                {
                    status:
                        response.status,

                    headers: {
                        ...corsHeaders,
                        "Content-Type":
                            "application/json",
                    },
                }
            );
        }

        cachedRegions = {
            body:
                JSON.stringify(
                    data
                ),

            expiresAt:
                Date.now() +
                CACHE_TTL_MS,
        };

        return regionsResponse(
            cachedRegions.body
        );
    } catch (error) {
        console.error(
            "chilenvios-regions:",
            error
        );

        return new Response(
            JSON.stringify({
                error:
                    "No se pudieron obtener las regiones.",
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