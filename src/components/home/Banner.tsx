import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Layers3 } from "lucide-react";

export const Banner = () => {
    return (
        <section className="nr-root relative isolate shrink-0 overflow-hidden bg-[#07070d] text-white">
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
                <div className="nr-slash h-full w-full border-l border-[#fcee0a]/50 bg-gradient-to-b from-[#fcee0a]/15 to-transparent" />
            </div>

            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-[6%] hidden w-8 md:block"
            >
                <div className="nr-slash h-full w-full border-l border-[#00f0ff]/50 bg-gradient-to-b from-[#00f0ff]/15 to-transparent" />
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
                    <div className="nr-cut-sm nr-mono mb-6 inline-flex items-center gap-2 bg-[#fcee0a]/10 px-3 py-2 text-xs uppercase tracking-[0.25em] text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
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
                    <p className="nr-mono mt-6 text-xs uppercase tracking-[0.25em] text-gray-500">
                        &gt; Descubre · Colecciona · Juega
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                </div>
            </div>

            {/* Separador inferior */}
            <div className="absolute bottom-0 left-0 flex h-1.5 w-full">
                <div className="nr-hazard w-40" aria-hidden="true" />

                <div className="flex-1 bg-[#fcee0a]/70" />
            </div>
        </section>
    );
};
