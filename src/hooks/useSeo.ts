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
// SEO DE UNA PÁGINA CON DATOS
// null mientras carga: se mantiene lo anterior.
// =====================================================

export const useSeo = (options: SeoOptions | null) => {
    const { pathname } = useLocation();

    const title = options?.title;
    const description = options?.description;
    const image = options?.image;
    const noindex = options?.noindex;
    const isReady = options !== null;

    useEffect(() => {
        if (!isReady) {
            return;
        }

        applySeo({ title, description, image, noindex });
    }, [pathname, isReady, title, description, image, noindex]);
};
