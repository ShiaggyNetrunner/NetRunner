
import { BiWorld } from "react-icons/bi";
import { HiMiniReceiptRefund } from "react-icons/hi2";
import { MdLocalShipping } from "react-icons/md";
import { GiCardExchange } from "react-icons/gi";

const features = [
    {
        id: 1,
        title: "Envíos seguros",
        description: "Tus cartas y productos llegan protegidos hasta tu puerta.",
        icon: MdLocalShipping,
    },
    {
        id: 2,
        title: "Compra con confianza",
        description: "Información clara para que sepas qué estás comprando.",
        icon: HiMiniReceiptRefund,
    },
    {
        id: 3,
        title: "Pasión por los TCG",
        description: "Encuentra cartas y productos de tus juegos favoritos.",
        icon: GiCardExchange,
    },
    {
        id: 4,
        title: "Una comunidad global",
        description: "Descubre nuevas expansiones y amplía tu colección.",
        icon: BiWorld,
    },
];

export const FeatureGrid = () => {
    return (
        <section className="relative bg-[#080B0D] py-10 text-white sm:py-14">
            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                <div className="mb-8">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        ¿Por qué NetRunner?
                    </p>
                    <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                        Tu colección, <span className="text-yellow-400">tu universo.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.id}
                                className="group relative flex items-start gap-4 border border-white/10 bg-[#101416] p-5 transition-colors duration-300 hover:border-yellow-400/50"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-yellow-400/30 bg-yellow-400/5 transition-colors duration-300 group-hover:bg-yellow-400/10">
                                    <Icon
                                        size={27}
                                        className="text-yellow-400"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm leading-6 text-gray-400">
                                        {feature.description}
                                    </p>
                                </div>

                                <div className="absolute bottom-0 left-0 h-px w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};