const brands = [
    {
        image: "/img/brands/etb-30th-celebration.jpg",
        alt: "Pokémon TCG - 30th Celebration",
        name: "30th Celebration",
    },
    {
        image: "/img/brands/etb-ascended-heroes.jpg",
        alt: "Pokémon TCG - Ascended Heroes",
        name: "Ascended Heroes",
    },
    {
        image: "/img/brands/etb-chaos-rising.jpg",
        alt: "Pokémon TCG - Chaos Rising",
        name: "Chaos Rising",
    },
    {
        image: "/img/brands/etb-perfect-order.jpg",
        alt: "Pokémon TCG - Perfect Order",
        name: "Perfect Order",
    },
    {
        image: "/img/brands/etb-phantasmal-flames.jpg",
        alt: "Pokémon TCG - Phantasmal Flames",
        name: "Phantasmal Flames",
    },
    {
        image: "/img/brands/etb-pitch-black.jpg",
        alt: "Pokémon TCG - Pitch Black",
        name: "Pitch Black",
    },
];

const tones = ["is-yellow", "is-cyan", "is-pink"] as const;

export const Brands = () => {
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

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Descubre nuevas expansiones
                        </p>

                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-12"
                        />
                    </div>

                    <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                        Explora el universo{" "}
                        <span className="text-[#fcee0a]">Pokémon TCG</span>
                    </h2>

                    <p className="nr-mono mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
                        &gt; Descubre productos y expansiones para ampliar tu
                        colección y encontrar tu próxima gran carta
                        <span className="text-[#fcee0a]">_</span>
                    </p>
                </div>

                {/* Productos destacados */}
                <div className="grid grid-cols-2 items-start gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6">
                    {brands.map((brand, index) => (
                        <article
                            key={brand.name}
                            className={`er-brand-card min-w-0 ${tones[index % tones.length]}`}
                        >
                            <div className="er-brand-frame er-brand-cut">
                                <div className="er-brand-inner er-brand-cut">
                                    <span
                                        aria-hidden="true"
                                        className="er-brand-code nr-mono text-[9px]"
                                    >
                                        {String(index + 1).padStart(2, "0")} /{" "}
                                        {String(brands.length).padStart(2, "0")}
                                    </span>

                                    <img
                                        src={brand.image}
                                        alt={brand.alt}
                                        loading="lazy"
                                        className="er-brand-img aspect-[3/4] w-full object-contain p-3 pt-6 sm:p-4 sm:pt-7"
                                    />
                                </div>
                            </div>

                            <h3 className="er-brand-name mt-3 text-center text-base font-semibold uppercase tracking-wide text-gray-300 sm:text-lg">
                                {brand.name}
                            </h3>

                            <div
                                aria-hidden="true"
                                className="er-brand-bar"
                            />
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
