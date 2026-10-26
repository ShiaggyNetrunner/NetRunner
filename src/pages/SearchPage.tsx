import { useEffect, useState, type FormEvent } from "react";

import { Search, SearchX } from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";

import { useCatalogSearch } from "../hooks/products/useCatalogSearch";

import { ProductResultCard } from "../components/products/ProductResultCard";

// Máximo de resultados que se muestran por tipo
const MAX_RESULTS = 60;

type ResultFilter = "all" | "single" | "sealed";

// ==========================================
// PÁGINA
// ==========================================

export const SearchPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get("q")?.trim() ?? "";

    const [inputValue, setInputValue] = useState(query);

    const [filter, setFilter] = useState<ResultFilter>("all");

    // Si la búsqueda cambia desde el Navbar, actualizar el campo
    useEffect(() => {
        setInputValue(query);
        setFilter("all");
    }, [query]);

    const { singleResults, sealedResults, isLoading, hasError } =
        useCatalogSearch(query);

    const totalResults = singleResults.length + sealedResults.length;

    const sections = [
        {
            kind: "sealed" as const,
            title: "Productos sellados",
            results: sealedResults,
            moreHref: "/productos",
        },
        {
            kind: "single" as const,
            title: "Singles",
            results: singleResults,
            moreHref: "/singles",
        },
    ].filter(
        (section) =>
            section.results.length > 0 &&
            (filter === "all" || filter === section.kind)
    );

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const value = inputValue.trim();

        setSearchParams(value ? { q: value } : {});
    };

    const tabs: { value: ResultFilter; label: string; count: number }[] = [
        { value: "all", label: "Todo", count: totalResults },
        { value: "sealed", label: "Sellados", count: sealedResults.length },
        { value: "single", label: "Singles", count: singleResults.length },
    ];

    return (
        <section className="nr-root relative isolate flex-1 overflow-hidden bg-[#07070d] py-12 text-white sm:py-16">
            {/* Tinte cian a la derecha */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#00f0ff]/[0.07] via-transparent to-transparent" />

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="border-b border-dashed border-[#00f0ff]/25 pb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            NetRunner // Búsqueda
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl">
                        {query ? (
                            <>
                                Resultados para{" "}
                                <span className="break-words text-[#fcee0a] [text-shadow:2px_0_#ff2a6d,-2px_0_#00f0ff]">
                                    "{query}"
                                </span>
                            </>
                        ) : (
                            <>
                                Buscar en la{" "}
                                <span
                                    className="nr-glitch text-[#fcee0a]"
                                    data-text="tienda"
                                >
                                    tienda
                                </span>
                            </>
                        )}
                    </h1>

                    {/* Buscador */}
                    <form
                        role="search"
                        onSubmit={handleSubmit}
                        className="mt-6 flex max-w-2xl gap-3"
                    >
                        <div className="nr-field nr-cut-sm flex-1">
                            <div className="nr-field-inner nr-cut-sm flex items-center gap-3 px-4">
                                <Search
                                    size={18}
                                    className="shrink-0 text-[#00f0ff]/70"
                                />

                                <input
                                    id="search-page-input"
                                    type="search"
                                    value={inputValue}
                                    onChange={(event) =>
                                        setInputValue(event.target.value)
                                    }
                                    placeholder="Nombre de carta, set, juego o producto..."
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

                    {/* Pestañas */}
                    {query && !isLoading && totalResults > 0 && (
                        <div
                            role="tablist"
                            aria-label="Tipo de producto"
                            className="mt-6 flex flex-wrap gap-2"
                        >
                            {tabs.map((tab) => (
                                <button
                                    key={tab.value}
                                    type="button"
                                    role="tab"
                                    aria-selected={filter === tab.value}
                                    onClick={() => setFilter(tab.value)}
                                    disabled={tab.count === 0}
                                    className={`nr-tab nr-cut-sm inline-flex items-baseline gap-2 px-4 py-2.5 text-base font-bold uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-40 ${
                                        filter === tab.value ? "is-active" : ""
                                    }`}
                                >
                                    {tab.label}

                                    <span className="nr-mono text-[11px] opacity-70">
                                        {tab.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* ================================= */}
                {/* CONTENIDO */}
                {/* ================================= */}

                <div className="pt-10">
                    {!query ? (
                        <p className="nr-mono text-sm text-gray-400">
                            &gt; Escribe el nombre de una carta, un set, un
                            juego o un producto sellado
                            <span className="nr-blink text-[#fcee0a]">_</span>
                        </p>
                    ) : isLoading ? (
                        <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                            &gt; Buscando en el catálogo
                            <span className="nr-blink">_</span>
                        </p>
                    ) : hasError ? (
                        <p className="nr-mono text-sm uppercase tracking-widest text-[#ff2a6d]">
                            // Error: no pudimos cargar el catálogo. Intenta de
                            nuevo en unos minutos.
                        </p>
                    ) : totalResults === 0 ? (
                        <div className="er-search-frame is-pink nr-cut h-auto max-w-2xl">
                            <div className="nr-inner nr-cut p-6 sm:p-8">
                                <SearchX
                                    size={30}
                                    className="text-[#ff2a6d]"
                                />

                                <p className="mt-4 text-3xl font-bold uppercase tracking-wider">
                                    Sin resultados
                                </p>

                                <p className="nr-mono mt-2 text-sm leading-6 text-gray-400">
                                    &gt; No encontramos productos para "
                                    {query}". Prueba con otra palabra o revisa
                                    el catálogo completo.
                                </p>

                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Link
                                        to="/singles"
                                        className="nr-btn nr-cut-sm px-5 py-3 text-lg font-bold uppercase tracking-widest"
                                    >
                                        Ver singles
                                    </Link>

                                    <Link
                                        to="/productos"
                                        className="nr-tab nr-cut-sm px-5 py-3 text-lg font-bold uppercase tracking-widest"
                                    >
                                        Ver sellados
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-14">
                            {sections.map((section) => (
                                <div key={section.kind}>
                                    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                                        <h2 className="text-3xl font-bold uppercase tracking-wider">
                                            {section.title}{" "}
                                            <span className="nr-mono text-base text-[#00f0ff]">
                                                [{section.results.length}]
                                            </span>
                                        </h2>

                                        {section.results.length >
                                            MAX_RESULTS && (
                                            <p className="nr-mono text-xs text-gray-500">
                                                Mostrando {MAX_RESULTS} de{" "}
                                                {section.results.length}. Usa
                                                una búsqueda más específica
                                                para ver el resto.
                                            </p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                                        {section.results
                                            .slice(0, MAX_RESULTS)
                                            .map((result) => (
                                                <ProductResultCard
                                                    key={result.id}
                                                    result={result}
                                                />
                                            ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
