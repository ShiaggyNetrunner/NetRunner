const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type",
};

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

            return new Response(
                JSON.stringify({
                    error:
                        "No se pudieron obtener las comunas.",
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
            "chilenvios-districts:",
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