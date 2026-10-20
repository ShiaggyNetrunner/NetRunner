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

export const Brands = () => {
    return (
        <section className="bg-[#080B0D] py-14 text-white sm:py-20">
            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">

                {/* Encabezado */}
                <div className="mb-10 text-center">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        Descubre nuevas expansiones
                    </p>

                    <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                        Explora el universo{" "}
                        <span className="text-yellow-400">
                            Pokémon TCG
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
                        Descubre productos y expansiones para ampliar tu
                        colección y encontrar tu próxima gran carta.
                    </p>
                </div>

                {/* Productos destacados */}
                <div className="grid grid-cols-2 items-start gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6">
                    {brands.map((brand) => (
                        <article
                            key={brand.name}
                            className="min-w-0"
                        >
                            <div className="relative overflow-hidden border border-white/10 bg-[#101416]">
                                <img
                                    src={brand.image}
                                    alt={brand.alt}
                                    loading="lazy"
                                    className="aspect-[3/4] w-full object-contain p-3 sm:p-4"
                                />
                            </div>

                            <h3 className="mt-3 text-center text-xs font-bold uppercase tracking-wide text-gray-300 sm:text-sm">
                                {brand.name}
                            </h3>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};