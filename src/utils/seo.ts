// =====================================================
// SEO POR PÁGINA
// La app es una SPA: index.html trae un solo <head>, así
// que cada ruta actualiza título, descripción, canonical,
// robots y Open Graph al montarse.
// =====================================================

import { HANDLING_DAYS, TRANSIT_DAYS } from "../constants/shipping";

export const SITE_NAME = "NetRunner";

export const DEFAULT_TITLE = "NetRunner · Tienda de cartas TCG en Chile";

export const DEFAULT_DESCRIPTION =
    "Singles y productos sellados de Pokémon, One Piece, Cyberpunk TCG y más. Paga de forma segura y recibe tu pedido en todo Chile.";

export const DEFAULT_IMAGE = "/img/og-banner.jpg";

export interface SeoOptions {
    // Sin el sufijo " · NetRunner"; se agrega solo
    title?: string;
    description?: string;
    image?: string | null;
    noindex?: boolean;
}

// =====================================================
// JSON-LD DE UNA FICHA (Product + Offer + BreadcrumbList)
// Google lo usa para mostrar precio y stock en resultados.
// =====================================================

interface ProductJsonLdInput {
    name: string;
    description?: string | null;
    images: string[];
    sku: string;
    price: number;
    inStock: boolean;
    brand?: string | null;
    // Sellados: "new". Singles: su estado (NM, LP...); salieron
    // de un sobre, así que para Google son usados (o dañados).
    condition: "new" | string | null;
    listing: { name: string; path: string };
}

const toSchemaCondition = (condition: string) => {
    if (condition === "new") {
        return "https://schema.org/NewCondition";
    }

    return condition === "DMG"
        ? "https://schema.org/DamagedCondition"
        : "https://schema.org/UsedCondition";
};

// Envío a todo Chile en días hábiles (lun-vie). Sin
// shippingRate: Chilenvíos cotiza según la comuna.
const buildShippingDetails = () => {
    const days = (range: { min: number; max: number }) => ({
        "@type": "QuantitativeValue",
        minValue: range.min,
        maxValue: range.max,
        unitCode: "DAY",
    });

    return {
        "@type": "OfferShippingDetails",
        shippingDestination: {
            "@type": "DefinedRegion",
            addressCountry: "CL",
        },
        deliveryTime: {
            "@type": "ShippingDeliveryTime",
            businessDays: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                    "https://schema.org/Monday",
                    "https://schema.org/Tuesday",
                    "https://schema.org/Wednesday",
                    "https://schema.org/Thursday",
                    "https://schema.org/Friday",
                ],
            },
            handlingTime: days(HANDLING_DAYS),
            transitTime: days(TRANSIT_DAYS),
        },
    };
};

// Sin derecho a retracto (Ley 19.496 art. 3 bis b): no se
// aceptan devoluciones por arrepentimiento. La garantía
// legal por fallas se explica en /cambios-y-devoluciones.
const buildReturnPolicy = (origin: string) => ({
    "@type": "MerchantReturnPolicy",
    applicableCountry: "CL",
    returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
    merchantReturnLink: `${origin}/cambios-y-devoluciones`,
});

export const buildProductJsonLd = ({
    name,
    description,
    images,
    sku,
    price,
    inStock,
    brand,
    condition,
    listing,
}: ProductJsonLdInput) => {
    const origin = window.location.origin;

    const url = `${origin}${window.location.pathname}`;

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Product",
                name,
                ...(description ? { description } : {}),
                image: images.map(toAbsolute),
                sku,
                ...(brand
                    ? { brand: { "@type": "Brand", name: brand } }
                    : {}),
                offers: {
                    "@type": "Offer",
                    url,
                    priceCurrency: "CLP",
                    // Número plano: nunca el texto formateado
                    price: String(Math.round(price)),
                    availability: inStock
                        ? "https://schema.org/InStock"
                        : "https://schema.org/OutOfStock",
                    ...(condition
                        ? { itemCondition: toSchemaCondition(condition) }
                        : {}),
                    // Misma tienda que el grafo de index.html (@id)
                    seller: {
                        "@type": "OnlineStore",
                        "@id": `${origin}/#store`,
                        name: SITE_NAME,
                    },
                    shippingDetails: buildShippingDetails(),
                    hasMerchantReturnPolicy: buildReturnPolicy(origin),
                },
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Inicio",
                        item: `${origin}/`,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: listing.name,
                        item: `${origin}${listing.path}`,
                    },
                    { "@type": "ListItem", position: 3, name },
                ],
            },
        ],
    };
};

const setMeta = (
    attribute: "name" | "property",
    key: string,
    content: string
) => {
    let tag = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`
    );

    if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
    }

    tag.setAttribute("content", content);
};

const setCanonical = (href: string) => {
    let link = document.head.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]'
    );

    if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
    }

    link.setAttribute("href", href);
};

const toAbsolute = (url: string) =>
    new URL(url, window.location.origin).toString();

export const applySeo = ({
    title,
    description = DEFAULT_DESCRIPTION,
    image,
    noindex = false,
}: SeoOptions) => {
    const fullTitle = title
        ? `${title} · ${SITE_NAME}`
        : DEFAULT_TITLE;

    // Sin query string: filtros y búsquedas no crean URLs nuevas
    const url = `${window.location.origin}${window.location.pathname}`;

    const imageUrl = toAbsolute(image || DEFAULT_IMAGE);

    document.title = fullTitle;

    setMeta("name", "description", description);
    setMeta(
        "name",
        "robots",
        noindex ? "noindex, nofollow" : "index, follow"
    );

    setCanonical(url);

    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", imageUrl);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);
};
