import { Link } from "react-router-dom";

import { useLatestSets } from "../../hooks/products/useLatestSets";

// ==========================================
// EXPANSIONES DE UN JUEGO
// Muestra las 6 expansiones más nuevas del juego
// (por fecha de lanzamiento). La portada es la imagen
// del set (se carga en el admin); si no tiene, la de un
// sellado del set, una imagen local por nombre o un
// marco con el código del set.
// ==========================================

const MAX_SETS = 6;

// Imágenes locales de Pokémon (se pasan por props)
export const pokemonLocalCovers: Record<string, string> = {
    "30th celebration": "/img/brands/etb-30th-celebration.jpg",
    "ascended heroes": "/img/brands/etb-ascended-heroes.jpg",
    "chaos rising": "/img/brands/etb-chaos-rising.jpg",
    "perfect order": "/img/brands/etb-perfect-order.jpg",
    "phantasmal flames": "/img/brands/etb-phantasmal-flames.jpg",
    "pitch black": "/img/brands/etb-pitch-black.jpg",
};

const tones = ["is-yellow", "is-cyan", "is-pink"] as const;

const accents = {
    yellow: { text: "text-[#fcee0a]", tone: 0 },
    cyan: { text: "text-[#00f0ff]", tone: 1 },
    pink: { text: "text-[#ff2a6d]", tone: 2 },
} as const;

interface GameExpansionsProps {
    // Patrón ilike del nombre del juego (ej: "pok%mon")
    gameName: string;
    // Nombre que se muestra resaltado en el título
    title: string;
    accent?: keyof typeof accents;
    description?: string;
    localCovers?: Record<string, string>;
}

const getCover = (
    set: {
    name: string;
    image_url: string | null;
    sealed_products: { type: string; image_url: string | null }[];
    },
    localCovers: Record<string, string>
) => {
    const withImage = set.sealed_products.filter(
        (sealed) => sealed.image_url
    );

    // Se prefiere la Elite Trainer Box como portada
    const etb = withImage.find((sealed) =>
        /etb|elite/i.test(sealed.type)
    );

    return (
        set.image_url ??
        etb?.image_url ??
        withImage[0]?.image_url ??
        localCovers[set.name.trim().toLowerCase()] ??
        null
    );
};

const formatRelease = (date: string | null) => {
    if (!date) {
        return null;
    }

    return new Intl.DateTimeFormat("es-CL", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(date));
};

const cardWidth =
    "basis-[calc(50%-8px)] sm:basis-[calc(33.333%-16px)] lg:basis-[calc(16.666%-20px)]";

export const GameExpansions = ({
    gameName,
    title,
    accent = "yellow",
    description = "Descubre productos y expansiones para ampliar tu colección y encontrar tu próxima gran carta",
    localCovers = {},
}: GameExpansionsProps) => {
    const { sets, isLoading, error } = useLatestSets(gameName, MAX_SETS);

    const { text: accentText, tone: firstTone } = accents[accent];

    // El primer color de las tarjetas coincide con el acento del juego
    const toneAt = (index: number) =>
        tones[(index + firstTone) % tones.length];

    return (
        <section className="nr-root bg-[#07070d] py-14 text-white sm:py-20">
            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                {/* Encabezado */}
                <div className="mb-10 text-center">
                    <div className="mb-3 flex items-center justify-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-12"
                        />

                        <p className={`nr-mono text-[11px] uppercase tracking-[0.35em] ${accentText}`}>
                            Descubre nuevas expansiones
                        </p>

                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-12"
                        />
                    </div>

                    <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                        Explora el universo{" "}
                        <span className={accentText}>{title}</span>
                    </h2>

                    <p className="nr-mono mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
                        &gt; {description}
                        <span className={accentText}>_</span>
                    </p>
                </div>

                {/* Cargando */}
                {isLoading && (
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                        {Array.from({ length: MAX_SETS }).map((_, index) => (
                            <div
                                key={index}
                                aria-hidden="true"
                                className={`er-brand-card er-brand-skeleton min-w-0 ${cardWidth} ${toneAt(index)}`}
                            >
                                <div className="er-brand-frame er-brand-cut">
                                    <div className="er-brand-inner er-brand-cut aspect-[3/4]" />
                                </div>

                                <div className="mx-auto mt-3 h-4 w-2/3 bg-white/10" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Error o sin expansiones */}
                {!isLoading && (error || sets.length === 0) && (
                    <p className="nr-mono text-center text-sm text-gray-500">
                        {error
                            ? "> No pudimos cargar las expansiones. Intenta de nuevo más tarde."
                            : "> Pronto llegarán nuevas expansiones a la tienda."}
                    </p>
                )}

                {/* Expansiones */}
                {!isLoading && !error && sets.length > 0 && (
                    <div className="flex flex-wrap items-start justify-center gap-4 sm:gap-6">
                        {sets.map((set, index) => {
                            const cover = getCover(set, localCovers);

                            const release = formatRelease(set.release_date);

                            return (
                                <Link
                                    key={set.id}
                                    to={`/buscar?q=${encodeURIComponent(set.name)}`}
                                    aria-label={`Ver productos de ${set.name}`}
                                    className={`er-brand-card min-w-0 ${cardWidth} ${toneAt(index)}`}
                                >
                                    <div className="er-brand-frame er-brand-cut">
                                        <div className="er-brand-inner er-brand-cut">
                                            <span
                                                aria-hidden="true"
                                                className="er-brand-code nr-mono text-[9px]"
                                            >
                                                {set.code ??
                                                    `${String(index + 1).padStart(2, "0")} / ${String(sets.length).padStart(2, "0")}`}
                                            </span>

                                            {cover ? (
                                                <img
                                                    src={cover}
                                                    alt={`${title} - ${set.name}`}
                                                    loading="lazy"
                                                    className="er-brand-img aspect-[3/4] w-full object-contain p-3 pt-6 sm:p-4 sm:pt-7"
                                                />
                                            ) : (
                                                <div className="er-brand-empty er-brand-img flex aspect-[3/4] w-full flex-col items-center justify-center gap-2 p-4 text-center">
                                                    <span className="text-3xl font-bold uppercase tracking-wider">
                                                        {set.code ?? "SET"}
                                                    </span>

                                                    <span className="nr-mono text-[9px] uppercase tracking-[0.3em] text-gray-500">
                                                        Sin imagen
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className="er-brand-name mt-3 text-center text-base font-semibold uppercase tracking-wide text-gray-300 sm:text-lg">
                                        {set.name}
                                    </h3>

                                    {release && (
                                        <p className="nr-mono mt-0.5 text-center text-[10px] uppercase tracking-[0.2em] text-gray-600">
                                            {release}
                                        </p>
                                    )}

                                    <div
                                        aria-hidden="true"
                                        className="er-brand-bar"
                                    />
                                </Link>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};
