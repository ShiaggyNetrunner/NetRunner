
import { Link } from "react-router-dom";

interface LogoProps {
    staticLogo?: boolean;
}

export const Logo = ({ staticLogo = false }: LogoProps) => {
    const image = (
        <img
            src="/img/logo.png"
            alt="NetRunner"
            className="h-16 w-auto object-contain lg:h-20"
        />
    );

    if (staticLogo) {
        return (
            <div className="inline-flex shrink-0 items-center">
                {image}
            </div>
        );
    }

    return (
        <Link
            to="/"
            aria-label="NetRunner - Inicio"
            className="group inline-flex shrink-0 items-center transition-transform duration-300 hover:scale-105"
        >
            {image}
        </Link>
    );
};