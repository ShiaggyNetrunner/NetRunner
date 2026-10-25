import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Layers3 } from "lucide-react";

// ==========================================
// ESTILOS CYBERPUNK: BANNER
// Autocontenido (clases er-banner-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const bannerStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-banner {
    font-family: 'Rajdhani', sans-serif;
}

.er-banner-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-banner-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-banner-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 14px) 0,
        100% 14px,
        100% 100%,
        14px 100%,
        0 calc(100% - 14px)
    );
}

/* Líneas de escaneo sobre toda la sección */
.er-banner-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.22) 0px,
        rgba(0, 0, 0, 0.22) 1px,
        transparent 1px,
        transparent 3px
    );
}

/* Franjas diagonales a la derecha */
.er-banner-slash {
    transform: skewX(-20deg);
}

.er-banner-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Título con glitch */
.er-banner-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 3px 0 #ff2a6d, -3px 0 #00f0ff;
    animation: er-banner-skew 5s infinite steps(1);
}

.er-banner-glitch::before,
.er-banner-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-banner-glitch::before {
    color: #00f0ff;
    transform: translate(-3px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-banner-a 3.4s infinite steps(1);
}

.er-banner-glitch::after {
    color: #ff2a6d;
    transform: translate(3px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-banner-b 3.8s infinite steps(1);
}

@keyframes er-banner-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-6px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(4px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-3px, 0); }
}

@keyframes er-banner-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(6px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-4px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(3px, 0); }
}

@keyframes er-banner-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-banner-blink {
    animation: er-banner-blink 1s infinite steps(1);
}

@keyframes er-banner-blink {
    50% { opacity: 0; }
}

/* Botón principal */
.er-banner-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-banner-btn:hover {
    background: #00f0ff;
    box-shadow: 0 0 28px rgba(0, 240, 255, 0.5);
}

@media (prefers-reduced-motion: reduce) {
    .er-banner-glitch,
    .er-banner-glitch::before,
    .er-banner-glitch::after,
    .er-banner-blink {
        animation: none;
    }
}
`;

export const Banner = () => {
    return (
        <section className="er-banner relative isolate shrink-0 overflow-hidden bg-[#07070d] text-white">
            <style>{bannerStyles}</style>

            {/* Imagen de fondo */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40"
                style={{ backgroundImage: "url(/img/banner.jpg)" }}
            />

            {/* Degradado para mejorar la legibilidad */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#07070d] via-[#07070d]/85 to-[#07070d]/30" />

            {/* Tinte cian en el extremo derecho */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

            {/* Franjas diagonales */}
            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-[12%] hidden w-24 md:block"
            >
                <div className="er-banner-slash h-full w-full border-l border-[#fcee0a]/50 bg-gradient-to-b from-[#fcee0a]/15 to-transparent" />
            </div>

            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-[6%] hidden w-8 md:block"
            >
                <div className="er-banner-slash h-full w-full border-l border-[#00f0ff]/50 bg-gradient-to-b from-[#00f0ff]/15 to-transparent" />
            </div>

            {/* Líneas de escaneo */}
            <div
                aria-hidden="true"
                className="er-banner-scan pointer-events-none absolute inset-0"
            />

            {/* Corchetes de esquina */}
            <div
                aria-hidden="true"
                className="absolute right-5 top-5 hidden h-6 w-6 border-r-2 border-t-2 border-[#fcee0a] md:block lg:right-12"
            />

            <div
                aria-hidden="true"
                className="absolute bottom-6 right-5 hidden h-6 w-6 border-b-2 border-r-2 border-[#fcee0a] md:block lg:right-12"
            />

            <div className="relative mx-auto flex min-h-[420px] w-full max-w-[1600px] items-center px-5 py-16 lg:min-h-[520px] lg:px-12">
                <div className="max-w-2xl">
                    {/* Etiqueta superior */}
                    <div className="er-banner-cut-sm er-banner-mono mb-6 inline-flex items-center gap-2 bg-[#fcee0a]/10 px-3 py-2 text-xs uppercase tracking-[0.25em] text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                        <Sparkles size={15} />
                        Tu universo TCG
                    </div>

                    {/* Título */}
                    <h1 className="mb-6 text-5xl font-bold uppercase leading-[0.95] tracking-wide sm:text-6xl lg:text-8xl">
                        Tu próxima
                        <br />
                        gran carta
                        <span className="er-banner-glitch ml-3 text-[#fcee0a]" data-text="te espera.">
                            te espera.
                        </span>
                    </h1>

                    {/* Descripción */}
                    <p className="mb-8 max-w-xl border-l-2 border-[#00f0ff]/60 pl-4 text-lg leading-7 text-gray-300 sm:text-xl">
                        Explora cartas, sobres y productos de tus juegos
                        favoritos. Amplía tu colección y encuentra tu próxima
                        pieza imprescindible.
                    </p>

                    {/* Botón */}
                    <Link
                        to="/productos"
                        className="er-banner-btn er-banner-cut group inline-flex items-center gap-3 px-7 py-4 text-xl font-bold uppercase tracking-widest"
                    >
                        <Layers3 size={19} />
                        Explorar tienda
                        <ArrowRight
                            size={18}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                    </Link>

                    {/* Texto inferior */}
                    <p className="er-banner-mono mt-6 text-xs uppercase tracking-[0.25em] text-gray-500">
                        &gt; Descubre · Colecciona · Juega
                        <span className="er-banner-blink text-[#fcee0a]">_</span>
                    </p>
                </div>
            </div>

            {/* Separador inferior */}
            <div className="absolute bottom-0 left-0 flex h-1.5 w-full">
                <div className="er-banner-hazard w-40" aria-hidden="true" />

                <div className="flex-1 bg-[#fcee0a]/70" />
            </div>
        </section>
    );
};
