import { Link } from "react-router-dom";
import {
    ArrowRight,
    ShieldCheck,
    PackageCheck,
    Heart,
    Users,
} from "lucide-react";

const values = [
    {
        id: 1,
        title: "Pasión por los TCG",
        description:
            "NetRunner nace desde el interés por los juegos de cartas coleccionables y por todo lo que existe alrededor de ellos.",
        icon: Heart,
    },
    {
        id: 2,
        title: "Compra con confianza",
        description:
            "Buscamos entregar información clara sobre cada producto para que puedas comprar con seguridad.",
        icon: ShieldCheck,
    },
    {
        id: 3,
        title: "Productos protegidos",
        description:
            "Cada pedido debe prepararse pensando en que tus cartas y productos lleguen en buenas condiciones.",
        icon: PackageCheck,
    },
    {
        id: 4,
        title: "Comunidad",
        description:
            "Queremos construir un espacio para jugadores, coleccionistas y personas que recién comienzan en el mundo TCG.",
        icon: Users,
    },
];

export const AboutPage = () => {
    return (
        <div className="bg-[#080B0D] text-white">

            {/* Presentación */}
            <section className="relative overflow-hidden border-b border-white/10 py-16 sm:py-20 lg:py-24">
                <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />

                <div className="relative mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="max-w-4xl">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Sobre NetRunner
                        </p>

                        <h1 className="text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Más que una tienda.
                            <span className="block text-yellow-400">
                                Un lugar para tu colección.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                            NetRunner es una tienda enfocada en Trading Card
                            Games, creada para jugadores y coleccionistas que
                            buscan descubrir productos, ampliar sus colecciones
                            y encontrar nuevas formas de disfrutar sus juegos
                            favoritos.
                        </p>
                    </div>
                </div>
            </section>

            {/* Nuestra historia */}
            <section className="py-16 sm:py-20">
                <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-12">

                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Nuestra idea
                        </p>

                        <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                            Construyendo un espacio para la
                            <span className="text-yellow-400">
                                {" "}comunidad TCG
                            </span>
                        </h2>

                        <div className="mt-6 space-y-5 text-sm leading-7 text-gray-400 sm:text-base">
                            <p>
                                NetRunner nace con la idea de crear una tienda
                                especializada en juegos de cartas coleccionables,
                                donde cada producto pueda encontrarse de manera
                                clara y sencilla.
                            </p>

                            <p>
                                Queremos reunir distintos universos TCG en un
                                mismo lugar, permitiendo explorar cartas,
                                expansiones y productos de juegos como Pokémon,
                                Magic: The Gathering, Yu-Gi-Oh! y One Piece.
                            </p>

                            <p>
                                El objetivo es desarrollar una experiencia
                                pensada tanto para coleccionistas como para
                                jugadores que están buscando su próxima carta,
                                producto o expansión.
                            </p>
                        </div>
                    </div>

                    {/* Bloque visual */}
                    <div className="relative min-h-[400px] overflow-hidden border border-white/10 bg-[#101416]">
                        <img
                            src="/img/nosotros.jpg"
                            alt="Comunidad de Trading Card Games"
                            className="absolute inset-0 h-full w-full object-cover opacity-50"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#080B0D] via-[#080B0D]/50 to-transparent" />

                        <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                                Descubre · Colecciona · Juega
                            </p>

                            <p className="mt-3 max-w-md text-xl font-black uppercase leading-tight text-white sm:text-2xl">
                                Cada colección comienza con una carta.
                            </p>
                        </div>

                        <div className="absolute bottom-0 left-0 h-1 w-full bg-yellow-400" />
                    </div>
                </div>
            </section>

            {/* Valores */}
            <section className="border-y border-white/10 bg-[#0B0E10] py-16 sm:py-20">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <div className="mb-10">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Lo que buscamos
                        </p>

                        <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                            Nuestros valores
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <article
                                    key={value.id}
                                    className="group relative border border-white/10 bg-[#101416] p-6 transition-colors duration-300 hover:border-yellow-400/50"
                                >
                                    <div className="mb-6 flex h-12 w-12 items-center justify-center border border-yellow-400/30 bg-yellow-400/5">
                                        <Icon
                                            size={24}
                                            className="text-yellow-400"
                                        />
                                    </div>

                                    <h3 className="text-sm font-black uppercase tracking-wide">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-gray-400">
                                        {value.description}
                                    </p>

                                    <div className="absolute bottom-0 left-0 h-px w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 sm:py-20">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="flex flex-col items-start justify-between gap-8 border border-yellow-400/20 bg-[#101416] p-8 sm:p-10 lg:flex-row lg:items-center">

                        <div>
                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                                Explora NetRunner
                            </p>

                            <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                Encuentra tu próxima gran carta
                            </h2>

                            <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">
                                Descubre los distintos juegos, productos y
                                expansiones disponibles en nuestra tienda.
                            </p>
                        </div>

                        <Link
                            to="/productos"
                            className="group inline-flex shrink-0 items-center gap-3 bg-yellow-400 px-6 py-3.5 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                        >
                            Explorar productos

                            <ArrowRight
                                size={18}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};