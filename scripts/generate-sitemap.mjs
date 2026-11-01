// =====================================================
// SITEMAP
// Se genera en cada build (npm run build) con las rutas
// públicas fijas y los juegos, sellados y singles activos
// de Supabase. Escribe public/sitemap.xml, que Vite copia
// a dist/. Si Supabase no responde, deja solo las rutas
// fijas en vez de romper el build.
// =====================================================

import { writeFileSync } from "node:fs";

import { createClient } from "@supabase/supabase-js";
import { loadEnv } from "vite";

const env = loadEnv("production", process.cwd(), "VITE_");

// SITE_URL permite cambiar el dominio sin tocar el código (variable de
// build en Cloudflare). No se usa CF_PAGES_URL porque apunta a la URL
// de cada deploy, no al dominio principal.
const SITE_URL = (
    process.env.SITE_URL ||
    "https://netrunnertcg.pages.dev"
).replace(/\/$/, "");

const STATIC_ROUTES = [
    "/",
    "/juegos",
    "/singles",
    "/productos",
    "/nosotros",
    "/preguntas-frecuentes",
    "/envios",
    "/cambios-y-devoluciones",
    "/contacto",
    "/terminos-y-condiciones",
    "/politica-de-privacidad",
];

const escapeXml = (value) =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

const getCatalogRoutes = async () => {
    const supabase = createClient(
        env.VITE_SUPABASE_URL,
        env.VITE_SUPABASE_PUBLISHABLE_KEY
    );

    const [sealed, singles] = await Promise.all([
        supabase
            .from("products")
            .select(
                "id, sealed_product:sealed_products!products_sealed_product_id_fkey (set:sets!sealed_products_set_id_fkey (game:games!sets_game_id_fkey (slug)))"
            )
            .eq("type", "sealed")
            .eq("active", true),

        supabase
            .from("products")
            .select(
                "id, card:cards!products_card_id_fkey (set:sets!cards_set_id_fkey (game:games!sets_game_id_fkey (slug)))"
            )
            .eq("type", "single")
            .eq("active", true),
    ]);

    if (sealed.error) throw sealed.error;
    if (singles.error) throw singles.error;

    // Solo juegos con productos: los vacíos llevan noindex
    const gameSlugs = new Set([
        ...sealed.data.map((p) => p.sealed_product?.set?.game?.slug),
        ...singles.data.map((p) => p.card?.set?.game?.slug),
    ]);

    gameSlugs.delete(undefined);

    return [
        ...[...gameSlugs].map((slug) => `/juegos/${encodeURIComponent(slug)}`),
        ...sealed.data.map((p) => `/productos/${p.id}`),
        ...singles.data.map((p) => `/singles/${p.id}`),
    ];
};

let catalogRoutes = [];

if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_PUBLISHABLE_KEY) {
    try {
        catalogRoutes = await getCatalogRoutes();
    } catch (error) {
        console.warn(
            "[sitemap] No se pudo leer el catálogo; solo rutas fijas:",
            error.message ?? error
        );
    }
} else {
    console.warn("[sitemap] Faltan VITE_SUPABASE_*; solo rutas fijas.");
}

const urls = [...STATIC_ROUTES, ...catalogRoutes]
    .map((path) => `  <url><loc>${escapeXml(SITE_URL + path)}</loc></url>`)
    .join("\n");

writeFileSync(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

console.log(
    `[sitemap] ${STATIC_ROUTES.length + catalogRoutes.length} URLs (${catalogRoutes.length} del catálogo)`
);
