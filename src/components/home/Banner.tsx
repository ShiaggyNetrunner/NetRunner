
import { Link } from "react-router-dom";
import {
    Sparkles,
    ArrowRight,
    Layers3,
} from "lucide-react";

export const Banner = () => {
    return (
        <section className="relative isolate shrink-0 overflow-hidden bg-[#080B0D] text-white">
            {/* Imagen de fondo */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40"
                style={{ backgroundImage: "url(/public/img/banner.jpg)" }}
            />

            {/* Degradado para mejorar la legibilidad */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#080B0D] via-[#080B0D]/85 to-[#080B0D]/40" />

            {/* Detalles decorativos */}
            <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />

            <div className="relative mx-auto flex min-h-[420px] w-full max-w-[1600px] items-center px-5 py-16 lg:min-h-[500px] lg:px-12">
                <div className="max-w-2xl">
                    {/* Etiqueta superior */}
                    <div className="mb-6 inline-flex items-center gap-2 border border-yellow-400/30 bg-yellow-400/5 px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        <Sparkles size={15} />
                        Tu universo TCG
                    </div>

                    {/* Título */}
                    <h1 className="mb-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl">
                        Tu próxima
                        <br />
                        gran carta
                        <span className="text-yellow-400"> te espera.</span>
                    </h1>

                    {/* Descripción */}
                    <p className="mb-8 max-w-xl text-base leading-7 text-gray-300 sm:text-lg">
                        Explora cartas, sobres y productos de tus juegos
                        favoritos. Amplía tu colección y encuentra tu
                        próxima pieza imprescindible.
                    </p>

                    {/* Botón */}
                    <Link
                        to="/productos"
                        className="group inline-flex items-center gap-3 bg-yellow-400 px-6 py-3.5 font-bold text-black transition-colors duration-200 hover:bg-yellow-300"
                    >
                        <Layers3 size={19} />
                        Explorar tienda
                        <ArrowRight
                            size={18}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                    </Link>

                    {/* Texto inferior */}
                    <p className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-gray-500">
                        Descubre · Colecciona · Juega
                    </p>
                </div>
            </div>

            {/* Separador inferior amarillo */}
            <div className="absolute bottom-0 left-0 h-px w-full bg-yellow-400/70" />
        </section>
    );
};