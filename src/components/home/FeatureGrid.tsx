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
        tone: "is-yellow",
        code: "FTR.01",
    },
    {
        id: 2,
        title: "Compra con confianza",
        description: "Información clara para que sepas qué estás comprando.",
        icon: HiMiniReceiptRefund,
        tone: "is-cyan",
        code: "FTR.02",
    },
    {
        id: 3,
        title: "Pasión por los TCG",
        description: "Encuentra cartas y productos de tus juegos favoritos.",
        icon: GiCardExchange,
        tone: "is-pink",
        code: "FTR.03",
    },
    {
        id: 4,
        title: "Una comunidad global",
        description: "Descubre nuevas expansiones y amplía tu colección.",
        icon: BiWorld,
        tone: "is-yellow",
        code: "FTR.04",
    },
];

export const FeatureGrid = () => {
    return (
        <section className="nr-root relative bg-[#07070d] py-10 text-white sm:py-14">
            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                <div className="mb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            ¿Por qué NetRunner?
                        </p>
                    </div>

                    <h2 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                        Tu colección,{" "}
                        <span className="text-[#fcee0a]">tu universo.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.id}
                                className={`er-feat-card nr-cut ${feature.tone}`}
                            >
                                <div className="er-feat-inner nr-cut flex items-start gap-4 p-5">
                                    <div className="nr-icon nr-cut-sm flex h-12 w-12 shrink-0 items-center justify-center">
                                        <Icon size={27} />
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold uppercase leading-tight tracking-wide text-white">
                                            {feature.title}
                                        </h3>

                                        <p className="text-base leading-6 text-gray-400">
                                            {feature.description}
                                        </p>
                                    </div>

                                    <span className="nr-code nr-mono absolute right-6 top-3 text-[9px]">
                                        {feature.code}
                                    </span>

                                    <div className="er-feat-bar" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
