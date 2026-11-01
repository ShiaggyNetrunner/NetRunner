import { Link } from "react-router-dom";
import { contactInfo } from "../../constants/contact";
import { socialLinks } from "../../constants/links";
import { Logo } from "./Logo";

const footerSections = [
    {
        id: 1,
        title: "NetRunner",
        links: [
            { name: "Home", href: "/" },
            { name: "Juegos", href: "/juegos" },
            { name: "Singles", href: "/singles" },
            { name: "Productos", href: "/productos" },
            { name: "Sobre nosotros", href: "/nosotros" },
        ],
    },
    {
        id: 2,
        title: "Ayuda",
        links: [
            { name: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
            { name: "Envíos", href: "/envios" },
            { name: "Cambios y devoluciones", href: "/cambios-y-devoluciones" },
            { name: "Contacto", href: "/contacto" },
            { name: "Términos y condiciones", href: "/terminos-y-condiciones" },
            { name: "Política de privacidad", href: "/politica-de-privacidad" },
        ],
    },
];

export const Footer = () => {
    return (
        <footer className="nr-root text-gray-300">
            {/* ================================= */}
            {/* BANDA AMARILLA */}
            {/* ================================= */}

            <div className="bg-[#fcee0a]">
                <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-5 pb-2 pt-10 lg:px-12">
                    {/* Lema en inglés a propósito (decisión de diseño) */}
                    <p
                        lang="en"
                        className="text-3xl font-bold uppercase leading-none tracking-wider text-[#07070d] sm:text-5xl"
                    >
                        Built for the TCG community
                    </p>

                    <div
                        aria-hidden="true"
                        className="er-footer-stripes hidden h-8 w-40 shrink-0 md:block"
                    />
                </div>
            </div>

            {/* ================================= */}
            {/* PUNTAS */}
            {/* ================================= */}

            <div className="er-footer-spikes" aria-hidden="true" />

            {/* ================================= */}
            {/* CUERPO NEGRO */}
            {/* ================================= */}

            <div className="-mt-px bg-[#07070d]">
                <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                    {/* Redes sociales y mensaje */}
                    <div className="flex flex-col items-center justify-between gap-8 border-b border-white/10 py-10 md:flex-row">
                        <div className="flex flex-col items-center gap-2 md:items-start">
                            <h2 className="text-2xl font-bold uppercase tracking-wider text-white">
                                Conéctate con NetRunner
                            </h2>

                            <p className="nr-mono text-center text-sm text-gray-500 md:text-left">
                                &gt; Síguenos y mantente al día con el mundo TCG
                                <span className="text-[#fcee0a]">_</span>
                            </p>
                        </div>

                        <div className="flex items-center gap-6">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.id}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.title}
                                    title={social.title}
                                    className="er-footer-social text-3xl text-[#00f0ff]"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Enlaces */}
                    <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-10 sm:grid-cols-2 lg:grid-cols-3">
                        {/* Logo y descripción */}
                        <div className="flex flex-col items-center gap-4 sm:items-start">
                            <Logo staticLogo />

                            <p className="nr-mono max-w-xs text-center text-sm leading-6 text-gray-500 sm:text-left">
                                Tu próximo sobre, tu próxima carta favorita.
                                Encuentra tu lugar en el universo TCG.
                            </p>
                        </div>

                        {/* Secciones de enlaces */}
                        {footerSections.map((section) => (
                            <div key={section.id}>
                                <h3 className="nr-mono mb-5 text-xs uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // {section.title}
                                </h3>

                                <ul className="flex flex-col gap-2">
                                    {section.links.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                to={link.href}
                                                className="er-footer-link inline-block text-lg font-semibold uppercase tracking-wide text-[#00f0ff]"
                                            >
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Copyright */}
                    <div className="flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
                        <div className="nr-mono flex flex-col gap-1 text-xs text-gray-500">
                            <p>
                                © {new Date().getFullYear()} NetRunner. Todos
                                los derechos reservados.
                            </p>

                            {/* Identificación del vendedor (Reglamento de Comercio Electrónico) */}
                            <p>
                                Concepción, Región del Biobío, Chile
                                {contactInfo.email && (
                                    <>
                                        {" · "}
                                        <a
                                            href={`mailto:${contactInfo.email}`}
                                            className="transition-colors hover:text-[#fcee0a]"
                                        >
                                            {contactInfo.email}
                                        </a>
                                    </>
                                )}
                            </p>
                        </div>

                        <div
                            aria-hidden="true"
                            className="nr-hazard h-2 w-24"
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};
