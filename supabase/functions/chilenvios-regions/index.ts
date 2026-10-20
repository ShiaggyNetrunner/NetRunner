const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type",
};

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

        return new Response(
            JSON.stringify(
                data
            ),
            {
                status: 200,

                headers: {
                    ...corsHeaders,
                    "Content-Type":
                        "application/json",
                },
            }
        );
    } catch (error) {
        console.error(
            "chilenvios-regions:",
            error
        );

        return new Response(
            JSON.stringify({
                error:
                    error instanceof Error
                        ? error.message
                        : "Error inesperado.",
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