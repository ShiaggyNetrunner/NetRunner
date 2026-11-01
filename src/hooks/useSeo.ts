import { useEffect } from "react";

import { useLocation, useMatches } from "react-router-dom";

import { applySeo, type SeoOptions } from "../utils/seo";

// =====================================================
// SEO DE LA RUTA
// Cada ruta declara `handle: { seo }` en el router. "page"
// indica que la página lo define con useSeo (fichas con
// datos de Supabase). Las rutas sin handle heredan el del
// padre más cercano.
// =====================================================

export type RouteSeo = SeoOptions | "page";

export const useRouteSeo = () => {
    const matches = useMatches();

    const { pathname } = useLocation();

    const seo = [...matches]
        .reverse()
        .map(
            (match) =>
                (match.handle as { seo?: RouteSeo } | undefined)?.seo
        )
        .find(Boolean);

    useEffect(() => {
        if (seo === "page") {
            return;
        }

        applySeo(seo ?? {});
    }, [pathname, seo]);
};

// =====================================================
// DATOS ESTRUCTURADOS (JSON-LD)
// Se agrega al <head> con textContent (nunca como HTML)
// y se quita al salir de la página.
// =====================================================

export const useJsonLd = (data: object | null) => {
    const json = data ? JSON.stringify(data) : null;

    useEffect(() => {
        if (!json) {
            return;
        }

        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = json;
        document.head.appendChild(script);

        return () => {
            script.remove();
        };
    }, [json]);
};

// =====================================================
// SEO DE UNA PÁGINA CON DATOS
// null mientras carga: noindex con el canonical de la ruta,
// para que un bot que no espere los datos no indexe un
// "Cargando…" (soft-404). Al llegar los datos se reemplaza.
// =====================================================

export const useSeo = (options: SeoOptions | null) => {
    const { pathname } = useLocation();

    const title = options?.title;
    const description = options?.description;
    const image = options?.image;
    const noindex = options === null ? true : options.noindex;

    useEffect(() => {
        applySeo({ title, description, image, noindex });
    }, [pathname, title, description, image, noindex]);
};
