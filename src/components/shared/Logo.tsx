import { Link } from "react-router-dom";

interface LogoProps {
    staticLogo?: boolean;
}

export const Logo = ({ staticLogo = false }: LogoProps) => {
    const image = (
        <img
            src="/img/logo.png"
            alt="NetRunner"
            className="er-logo-img h-12 w-auto object-contain sm:h-16 lg:h-20"
        />
    );

    if (staticLogo) {
        return (
            <div className="inline-flex shrink-0 items-center">{image}</div>
        );
    }

    return (
        <>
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
