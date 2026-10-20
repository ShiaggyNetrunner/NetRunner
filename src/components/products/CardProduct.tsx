
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

interface Props {
    name: string;
    price: number;
    colors: string[];
    img: string;
    slug: string;
    variants: [];
}

export const CardProduct = ({
    name,
    price,
    img,
    slug,
}: Props) => {
    return (
        <article className="group overflow-hidden border border-white/10 bg-[#101416] text-white transition-all duration-300 hover:border-yellow-400/50 hover:shadow-[0_0_24px_rgba(250,204,21,0.06)]">
            {/* Imagen */}
            <Link
                to={`/producto/${slug}`}
                aria-label={`Ver ${name}`}
                className="relative block overflow-hidden bg-[#0B0E10]"
            >
                <div className="flex aspect-[4/3] items-center justify-center p-5">
                    <img
                        src={img}
                        alt={name}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                </div>

                <span className="absolute left-3 top-3 border border-yellow-400/30 bg-[#080B0D]/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-yellow-400">
                    TCG
                </span>
            </Link>

            {/* Información */}
            <div className="p-4">
                <Link to={`/producto/${slug}`}>
                    <h3 className="min-h-12 text-sm font-bold leading-6 text-gray-200 transition-colors group-hover:text-yellow-400">
                        {name}
                    </h3>
                </Link>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <p className="text-lg font-black text-yellow-400">
                        {price.toLocaleString("es-CL", {
                            style: "currency",
                            currency: "CLP",
                            maximumFractionDigits: 0,
                        })}
                    </p>

                    <button
                        type="button"
                        aria-label={`Agregar ${name} al carrito`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center bg-yellow-400 text-black transition-colors hover:bg-yellow-300"
                    >
                        <ShoppingCart size={18} />
                    </button>
                </div>
            </div>

            {/* Detalle inferior */}
            <div className="h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />
        </article>
    );
};