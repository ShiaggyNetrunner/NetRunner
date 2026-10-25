import { Link } from "react-router-dom";

interface LogoProps {
    staticLogo?: boolean;
}

// ==========================================
// ESTILOS CYBERPUNK: LOGO
// Autocontenido (clases er-logo-*).
// Al pasar el mouse: aberración cromática (cian y magenta),
// un temblor corto tipo glitch y corchetes amarillos en las esquinas.
// ==========================================

const logoStyles = `
.er-logo-link {
    position: relative;
    padding: 4px 8px;
}

.er-logo-img {
    transition: filter 0.15s;
}

.er-logo-link:hover .er-logo-img,
.er-logo-link:focus-visible .er-logo-img {
    filter:
        drop-shadow(2px 0 0 rgba(255, 42, 109, 0.85))
        drop-shadow(-2px 0 0 rgba(0, 240, 255, 0.85));
    animation: er-logo-glitch 0.6s steps(1) 1;
}

@keyframes er-logo-glitch {
    0%   { transform: translate(0, 0); }
    20%  { transform: translate(-3px, 0) skewX(-4deg); }
    40%  { transform: translate(3px, 0); }
    60%  { transform: translate(-1px, 0) skewX(3deg); }
    80%  { transform: translate(1px, 0); }
    100% { transform: none; }
}

/* Corchetes en esquinas opuestas */
.er-logo-link::before,
.er-logo-link::after {
    content: "";
    position: absolute;
    width: 12px;
    height: 12px;
    opacity: 0;
    transition: opacity 0.15s, transform 0.15s;
    pointer-events: none;
}

.er-logo-link::before {
    top: 0;
    left: 0;
    border-top: 2px solid #fcee0a;
    border-left: 2px solid #fcee0a;
    transform: translate(-4px, -4px);
}

.er-logo-link::after {
    bottom: 0;
    right: 0;
    border-bottom: 2px solid #fcee0a;
    border-right: 2px solid #fcee0a;
    transform: translate(4px, 4px);
}

.er-logo-link:hover::before,
.er-logo-link:hover::after,
.er-logo-link:focus-visible::before,
.er-logo-link:focus-visible::after {
    opacity: 1;
    transform: translate(0, 0);
}

@media (prefers-reduced-motion: reduce) {
    .er-logo-link:hover .er-logo-img,
    .er-logo-link:focus-visible .er-logo-img {
        animation: none;
    }

    .er-logo-link::before,
    .er-logo-link::after {
        transition: none;
    }
}
`;

export const Logo = ({ staticLogo = false }: LogoProps) => {
    const image = (
        <img
            src="/img/logo.png"
            alt="NetRunner"
            className="er-logo-img h-16 w-auto object-contain lg:h-20"
        />
    );

    if (staticLogo) {
        return (
            <div className="inline-flex shrink-0 items-center">{image}</div>
        );
    }

    return (
        <>
            <style>{logoStyles}</style>

            <Link
                to="/"
                aria-label="NetRunner - Inicio"
                className="er-logo-link inline-flex shrink-0 items-center outline-none"
            >
                {image}
            </Link>
        </>
    );
};
