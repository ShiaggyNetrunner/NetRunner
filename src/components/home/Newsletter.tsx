// ==========================================
// ESTILOS CYBERPUNK: NEWSLETTER
// Autocontenido (clases er-news-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const newsletterStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-news {
    font-family: 'Rajdhani', sans-serif;
}

.er-news-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-news-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 18px) 0,
        100% 18px,
        100% 100%,
        18px 100%,
        0 calc(100% - 18px)
    );
}

.er-news-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

/* Marco de neón: el borde es un degradado con 1px de padding */
.er-news-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        #fcee0a 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        #00f0ff 100%
    );
}

.er-news-frame > .er-news-inner {
    background:
        repeating-linear-gradient(
            0deg,
            rgba(255, 255, 255, 0.015) 0px,
            rgba(255, 255, 255, 0.015) 1px,
            transparent 1px,
            transparent 3px
        ),
        #0d0d16;
}

.er-news-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.2) 0px,
        rgba(0, 0, 0, 0.2) 1px,
        transparent 1px,
        transparent 3px
    );
}

.er-news-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

.er-news-input {
    background: #07070d;
    border: 1px solid rgba(0, 240, 255, 0.3);
    color: #fff;
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
}

.er-news-input:focus {
    border-color: #00f0ff;
    box-shadow: 0 0 0 1px #00f0ff, 0 0 14px rgba(0, 240, 255, 0.25);
}

.er-news-input::placeholder {
    color: #4b5563;
}

.er-news-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-news-btn:hover {
    background: #00f0ff;
    box-shadow: 0 0 24px rgba(0, 240, 255, 0.45);
}

.er-news-blink {
    animation: er-news-blink 1s infinite steps(1);
}

@keyframes er-news-blink {
    50% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
    .er-news-blink {
        animation: none;
    }
}
`;

export const Newsletter = () => {
    return (
        <section className="er-news relative isolate shrink-0 overflow-hidden border-y border-[#fcee0a]/60 bg-[#07070d] py-16 text-white sm:py-20">
            <style>{newsletterStyles}</style>

            {/* Imagen de fondo */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{
                    backgroundImage: "url(/img/newsletter.jpg)",
                }}
            />

            {/* Degradado oscuro */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#07070d] via-[#07070d]/95 to-[#07070d]/70" />

            {/* Tinte cian en el extremo derecho */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

            {/* Líneas de escaneo */}
            <div
                aria-hidden="true"
                className="er-news-scan pointer-events-none absolute inset-0"
            />

            {/* Franja de peligro superior izquierda */}
            <div
                aria-hidden="true"
                className="er-news-hazard absolute left-0 top-0 h-1.5 w-40"
            />

            {/* Contenido */}
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* Texto */}
                    <div>
                        <p className="er-news-cut-sm er-news-mono mb-4 inline-flex items-center gap-2 bg-[#fcee0a]/10 px-3 py-2 text-xs uppercase tracking-[0.25em] text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                            <span className="h-2 w-2 animate-pulse bg-[#fcee0a] shadow-[0_0_8px_#fcee0a]" />
                            Conéctate a NetRunner
                        </p>

                        <h2 className="mb-5 text-4xl font-bold uppercase leading-[0.95] tracking-wide sm:text-5xl lg:text-6xl">
                            No te pierdas la próxima
                            <span className="block text-[#fcee0a] [text-shadow:2px_0_#ff2a6d,-2px_0_#00f0ff]">
                                gran jugada.
                            </span>
                        </h2>

                        <p className="max-w-xl border-l-2 border-[#00f0ff]/60 pl-4 text-lg leading-7 text-gray-300">
                            Suscríbete a nuestro boletín y recibe novedades,
                            lanzamientos, promociones y noticias de tus juegos
                            de cartas favoritos directamente en tu correo.
                        </p>
                    </div>

                    {/* Formulario */}
                    <div className="er-news-frame er-news-cut">
                        <div className="er-news-inner er-news-cut p-6 sm:p-8">
                            <div className="mb-2 flex items-start justify-between gap-4">
                                <p className="text-2xl font-bold uppercase tracking-wider">
                                    Únete a la comunidad
                                </p>

                                <span className="er-news-mono text-[9px] text-gray-600">
                                    NWS.01
                                </span>
                            </div>

                            <p className="er-news-mono mb-6 text-sm leading-6 text-gray-400">
                                &gt; Recibe información exclusiva de NetRunner
                                <span className="er-news-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            <form
                                className="flex flex-col gap-4"
                                onSubmit={(event) => event.preventDefault()}
                            >
                                <label
                                    htmlFor="newsletter-email"
                                    className="er-news-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
                                >
                                    Correo electrónico
                                </label>

                                <input
                                    id="newsletter-email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="tu@correo.com"
                                    className="er-news-input er-news-mono er-news-cut-sm w-full px-4 py-3.5 text-sm"
                                />

                                <button
                                    type="submit"
                                    className="er-news-btn er-news-cut-sm group flex w-full items-center justify-center gap-3 px-5 py-3.5 text-lg font-bold uppercase tracking-widest"
                                >
                                    Suscribirme
                                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                                        →
                                    </span>
                                </button>
                            </form>

                            <p className="er-news-mono mt-4 text-xs leading-5 text-gray-500">
                                Sin spam. Solo novedades y contenido que vale
                                la pena.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
