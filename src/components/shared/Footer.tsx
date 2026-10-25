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

// ==========================================
// BORDE DE PUNTAS
// Un mosaico SVG de 800px que se repite en horizontal, así las
// puntas se ven igual en cualquier ancho de pantalla.
// Colores: negro del footer #07070d · amarillo #fcee0a
// ==========================================

const spikeTile = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='40' viewBox='0 0 800 40'>` +
        `<path fill='#07070d' d='M0 40V30H70L82 14H96L108 30H260L268 22H274L280 30H430L444 6H458L470 30H520L526 24H532L538 30H620L632 12H640L650 30H760L768 20H776L784 30H800V40Z'/>` +
        `<path fill='#fcee0a' d='M186 30h10l-5 7zM576 30h10l-5 7zM702 30h6l-3 5z'/>` +
        `</svg>`
);

const footerStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-footer {
    font-family: 'Rajdhani', sans-serif;
}

.er-footer-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

/* Franja de puntas entre la banda amarilla y el cuerpo negro */
.er-footer-spikes {
    position: relative;
    height: 40px;
    background-color: #fcee0a;
}

.er-footer-spikes::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,${spikeTile}");
    background-repeat: repeat-x;
    background-position: center bottom;
    background-size: 800px 40px;
}

/* Rayas diagonales negras sobre el amarillo */
.er-footer-stripes {
    background: repeating-linear-gradient(
        -45deg,
        #07070d 0px,
        #07070d 6px,
        transparent 6px,
        transparent 14px
    );
}

.er-footer-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

.er-footer-link {
    transition: color 0.15s, transform 0.15s, text-shadow 0.15s;
}

.er-footer-link:hover {
    color: #fcee0a;
    transform: translateX(4px);
    text-shadow: 0 0 12px rgba(252, 238, 10, 0.45);
}

.er-footer-social {
    transition: color 0.15s, transform 0.15s, filter 0.15s;
}

.er-footer-social:hover {
    color: #fcee0a;
    transform: translateY(-2px);
    filter: drop-shadow(0 0 8px rgba(252, 238, 10, 0.6));
}

@media (prefers-reduced-motion: reduce) {
    .er-footer-link,
    .er-footer-social {
        transition: none;
    }

    .er-footer-link:hover,
    .er-footer-social:hover {
        transform: none;
    }
}
`;

export const Footer = () => {
    return (
        <footer className="er-footer text-gray-300">
            <style>{footerStyles}</style>

            {/* ================================= */}
            {/* BANDA AMARILLA */}
            {/* ================================= */}

            <div className="bg-[#fcee0a]">
                <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-5 pb-2 pt-10 lg:px-12">
                    <p className="text-3xl font-bold uppercase leading-none tracking-wider text-[#07070d] sm:text-5xl">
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

                            <p className="er-footer-mono text-center text-sm text-gray-500 md:text-left">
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

                            <p className="er-footer-mono max-w-xs text-center text-sm leading-6 text-gray-500 sm:text-left">
                                Tu próximo sobre, tu próxima carta favorita.
                                Encuentra tu lugar en el universo TCG.
                            </p>
                        </div>

                        {/* Secciones de enlaces */}
                        {footerSections.map((section) => (
                            <div key={section.id}>
                                <h3 className="er-footer-mono mb-5 text-xs uppercase tracking-[0.3em] text-[#fcee0a]">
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
                        <p className="er-footer-mono text-xs text-gray-500">
                            © {new Date().getFullYear()} NetRunner. Todos los
                            derechos reservados.
                        </p>

                        <div
                            aria-hidden="true"
                            className="er-footer-hazard h-2 w-24"
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};
