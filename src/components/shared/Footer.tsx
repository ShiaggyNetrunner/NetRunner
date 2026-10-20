
import { Link } from "react-router-dom";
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
            { name: "Contacto", href: "/contacto" },
        ],
    },
];

export const Footer = () => {
    return (
        <footer className="bg-[#080B0D] text-gray-300">
            {/* Línea superior */}
            <div className="h-px w-full bg-yellow-400/50" />

            <div className="mx-auto max-w-[1600px] px-5 lg:px-12">
                {/* Redes sociales y mensaje */}
                <div className="flex flex-col items-center justify-between gap-8 border-b border-white/10 py-10 md:flex-row">
                    <div className="flex flex-col items-center gap-3 md:items-start">
                        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                            Conéctate con NetRunner
                        </h2>

                        <p className="text-center text-sm text-gray-500 md:text-left">
                            Síguenos y mantente al día con el mundo TCG.
                        </p>
                    </div>

                    <div className="flex items-center gap-5">
                        {socialLinks.map((social) => (
                            <a
                                key={social.id}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.title}
                                title={social.title}
                                className="text-2xl text-gray-400 transition-colors duration-200 hover:text-yellow-400"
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

                        <p className="max-w-xs text-center text-sm leading-6 text-gray-500 sm:text-left">
                            Tu próximo sobre, tu próxima carta favorita.
                            Encuentra tu lugar en el universo TCG.
                        </p>
                    </div>

                    {/* Secciones de enlaces */}
                    {footerSections.map((section) => (
                        <div key={section.id}>
                            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-yellow-400">
                                {section.title}
                            </h3>

                            <ul className="flex flex-col gap-2">
                                {section.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            to={link.href}
                                            className="text-sm text-gray-400 transition-colors duration-200 hover:text-yellow-400"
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
                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} NetRunner. Todos los
                        derechos reservados.
                    </p>

                    <p className="text-xs font-medium tracking-widest text-gray-600">
                        BUILT FOR THE TCG COMMUNITY
                    </p>
                </div>
            </div>
        </footer>
    );
};