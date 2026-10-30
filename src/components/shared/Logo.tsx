import { Link } from "react-router-dom";

interface LogoProps {
    staticLogo?: boolean;
}

export const Logo = ({ staticLogo = false }: LogoProps) => {
    const image = (
        <img
            src="/img/logo.webp"
            alt="NetRunner"
            width={2478}
            height={455}
            className="er-logo-img h-8 w-auto object-contain sm:h-12 lg:h-16 xl:h-20"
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
