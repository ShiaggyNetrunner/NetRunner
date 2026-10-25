// ==========================================
// ESTILOS CYBERPUNK: BRANDS
// Autocontenido (clases er-brand-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const brandStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-brand {
    font-family: 'Rajdhani', sans-serif;
}

.er-brand-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-brand-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 14px) 0,
        100% 14px,
        100% 100%,
        14px 100%,
        0 calc(100% - 14px)
    );
}

.er-brand-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Cada tarjeta rota entre tres colores de acento */
.er-brand-card.is-yellow { --accent: #fcee0a; }
.er-brand-card.is-cyan   { --accent: #00f0ff; }
.er-brand-card.is-pink   { --accent: #ff2a6d; }

.er-brand-card {
    display: block;
}

/* Marco de neón: el borde es un degradado con 1px de padding */
.er-brand-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--accent) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--accent) 100%
    );
    transition: background 0.2s;
}

.er-brand-card:hover .er-brand-frame {
    background: var(--accent);
}

.er-brand-inner {
    position: relative;
    overflow: hidden;
    background:
        repeating-linear-gradient(
            0deg,
            rgba(255, 255, 255, 0.015) 0px,
            rgba(255, 255, 255, 0.015) 1px,
            transparent 1px,
            transparent 3px
        ),
        #0d0d16;
    transition: box-shadow 0.2s;
}

.er-brand-card:hover .er-brand-inner {
    box-shadow: inset 0 0 50px color-mix(in srgb, var(--accent) 16%, transparent);
}

.er-brand-img {
    transition: transform 0.3s;
}

.er-brand-card:hover .er-brand-img {
    transform: scale(1.04);
}

.er-brand-code {
    position: absolute;
    left: 14px;
    top: 8px;
    z-index: 1;
    color: var(--accent);
    opacity: 0.75;
}

.er-brand-name {
    transition: color 0.15s;
}

.er-brand-card:hover .er-brand-name {
    color: var(--accent);
}

/* Barra inferior bajo cada nombre */
.er-brand-bar {
    height: 2px;
    width: 0;
    margin: 6px auto 0;
    background: var(--accent);
    box-shadow: 0 0 10px var(--accent);
    transition: width 0.3s;
}

.er-brand-card:hover .er-brand-bar {
    width: 60%;
}

@media (prefers-reduced-motion: reduce) {
    .er-brand-frame,
    .er-brand-inner,
    .er-brand-img,
    .er-brand-name,
    .er-brand-bar {
        transition: none;
    }

    .er-brand-card:hover .er-brand-img {
        transform: none;
    }
}
`;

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
        <section className="er-brand bg-[#07070d] py-14 text-white sm:py-20">
            <style>{brandStyles}</style>

            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                {/* Encabezado */}
                <div className="mb-10 text-center">
                    <div className="mb-3 flex items-center justify-center gap-3">
                        <div
                            aria-hidden="true"
                            className="er-brand-hazard h-3 w-12"
                        />

                        <p className="er-brand-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Descubre nuevas expansiones
                        </p>

                        <div
                            aria-hidden="true"
                            className="er-brand-hazard h-3 w-12"
                        />
                    </div>

                    <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                        Explora el universo{" "}
                        <span className="text-[#fcee0a]">Pokémon TCG</span>
                    </h2>

                    <p className="er-brand-mono mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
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
                                        className="er-brand-code er-brand-mono text-[9px]"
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
