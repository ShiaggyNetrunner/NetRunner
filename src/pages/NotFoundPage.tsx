import { useState, type FormEvent } from "react";

import { Search } from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";

// ==========================================
// 404
// Cualquier ruta que no exista cae aquí,
// dentro del layout público (Navbar y Footer).
// ==========================================

const shortcuts = [
    { name: "Singles", href: "/singles" },
    { name: "Productos sellados", href: "/productos" },
    { name: "Juegos", href: "/juegos" },
    { name: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
];

export const NotFoundPage = () => {
    const { pathname } = useLocation();

    const navigate = useNavigate();

    const [search, setSearch] = useState("");

    const handleSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const value = search.trim();

        if (value) {
            navigate(`/buscar?q=${encodeURIComponent(value)}`);
        }
    };

    return (
        <section className="nr-root relative isolate flex-1 overflow-hidden bg-[#07070d] py-16 text-white sm:py-24">
            {/* Tinte magenta a la derecha */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#ff2a6d]/[0.08] via-transparent to-transparent" />

            {/* Líneas de escaneo */}
            <div
                aria-hidden="true"
                className="nr-scan pointer-events-none absolute inset-0 -z-10"
            />

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                <div className="max-w-3xl">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#ff2a6d]">
                            Error 404 // Señal perdida
                        </p>
                    </div>

                    <h1 className="mt-4 text-[clamp(7rem,32vw,11rem)] font-bold leading-[0.85] tracking-wider">
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="404"
                        >
                            404
                        </span>
                    </h1>

                    <p className="mt-4 text-3xl font-bold uppercase tracking-wider sm:text-4xl">
                        Esta página no existe
                    </p>

                    <p className="nr-mono mt-4 text-sm leading-7 text-gray-400">
                        &gt; No encontramos{" "}
                        <span className="break-all text-[#00f0ff]">
                            {pathname}
                        </span>
                        .
                        Puede que el enlace esté mal escrito o que la página se
                        haya movido
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>

                    {/* Buscar */}
                    <form
                        role="search"
                        onSubmit={handleSearch}
                        className="mt-8 flex max-w-xl gap-3"
                    >
                        <div className="nr-field nr-cut-sm flex-1">
                            <div className="nr-field-inner nr-cut-sm flex items-center gap-3 px-4">
                                <Search
                                    size={18}
                                    className="shrink-0 text-[#00f0ff]/70"
                                />

                                <input
                                    id="not-found-search"
                                    type="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Busca una carta o producto..."
                                    aria-label="Buscar productos"
                                    className="nr-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="nr-btn nr-cut-sm shrink-0 px-5 text-lg font-bold uppercase tracking-widest sm:px-7"
                        >
                            Buscar
                        </button>
                    </form>

                    {/* Atajos */}
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                            to="/"
                            className="nr-btn nr-cut-sm px-6 py-3 text-lg font-bold uppercase tracking-widest"
                        >
                            Volver al inicio
                        </Link>

                        {shortcuts.map((shortcut) => (
                            <Link
                                key={shortcut.href}
                                to={shortcut.href}
                                className="nr-tab nr-cut-sm px-5 py-3 text-lg font-bold uppercase tracking-wider"
                            >
                                {shortcut.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
