import { useMemo, useState } from "react";

import { ArrowLeft, ChevronDown } from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { useGameCatalog } from "../hooks/products/useGameCatalog";
import { useSeo } from "../hooks/useSeo";

import type { SearchResult } from "../hooks/products/useCatalogSearch";

import { ProductResultCard } from "../components/products/ProductResultCard";
import { NotFoundPage } from "./NotFoundPage";

// ==========================================
// CATÁLOGO DE UN JUEGO
// Todos los sellados y singles activos del juego, con
// pestañas por tipo, filtro por expansión y "Cargar más".
// ==========================================

type Filter = "all" | "sealed" | "single";

const PAGE_SIZE = 20;

export const GameDetailPage = () => {
    const { gameSlug } = useParams<{
        gameSlug: string;
    }>();

    const { game, sets, singles, products, isLoading, error, isNotFound } =
        useGameCatalog(gameSlug);

    // =====================================================
    // FILTROS
    // =====================================================

    const [kindFilter, setKindFilter] = useState<Filter>("all");

    const [setIdFilter, setSetIdFilter] = useState("all");

    const [visible, setVisible] = useState({
        sealed: PAGE_SIZE,
        single: PAGE_SIZE,
    });

    const resetVisible = () =>
        setVisible({ sealed: PAGE_SIZE, single: PAGE_SIZE });

    // =====================================================
    // RESULTADOS (mismo formato que la búsqueda)
    // =====================================================

    const sealedResults = useMemo<SearchResult[]>(
        () =>
            products
                .filter(
                    (product) =>
                        setIdFilter === "all" ||
                        product.sealed_product.set.id === setIdFilter
                )
                .map((product) => ({
                    id: product.id,
                    kind: "sealed",
                    href: `/productos/${product.id}`,
                    name: product.sealed_product.name,
                    detail: null,
                    game: game?.name ?? null,
                    set: product.sealed_product.set.name,
                    image: product.sealed_product.image_url,
                    price: Number(product.price),
                    stock: product.stock,
                    language: product.language,
                })),
        [products, setIdFilter, game?.name]
    );

    const singleResults = useMemo<SearchResult[]>(
        () =>
            singles
                .filter(
                    (product) =>
                        setIdFilter === "all" ||
                        product.card.set.id === setIdFilter
                )
                .map((product) => ({
                    id: product.id,
                    kind: "single",
                    href: `/singles/${product.id}`,
                    name: product.card.name,
                    detail: product.card.number
                        ? `(${product.card.number})`
                        : null,
                    game: game?.name ?? null,
                    set: product.card.set.name,
                    image: product.card.image_url,
                    price: Number(product.price),
                    stock: product.stock,
                    language: product.language,
                    condition: product.condition,
                })),
        [singles, setIdFilter, game?.name]
    );

    const tabs: { value: Filter; label: string; count: number }[] = [
        {
            value: "all",
            label: "Todo",
            count: sealedResults.length + singleResults.length,
        },
        { value: "sealed", label: "Sellados", count: sealedResults.length },
        { value: "single", label: "Singles", count: singleResults.length },
    ];

    const sections = [
        {
            kind: "sealed" as const,
            eyebrow: "// Productos sellados",
            title: "Sellados",
            accent: "text-[#fcee0a]",
            results: sealedResults,
        },
        {
            kind: "single" as const,
            eyebrow: "// Cartas individuales",
            title: "Singles",
            accent: "text-[#00f0ff]",
            results: singleResults,
        },
    ].filter((section) => kindFilter === "all" || kindFilter === section.kind);

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const backLink =
        "nr-hit nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]";

    // =====================================================
    // SEO (antes de los returns: es un hook)
    // Un juego sin productos no se indexa hasta tener stock.
    // =====================================================

    useSeo(
        isLoading
            ? null
            : error || !game
              ? {
                    title: isNotFound
                        ? "Página no encontrada"
                        : "Juego no encontrado",
                    noindex: true,
                }
              : {
                    title: `${game.name}: cartas, singles y sellados`,
                    description: `Compra cartas de ${game.name} en Chile: singles y productos sellados con envío a todo el país y pago seguro.`,
                    noindex: products.length + singles.length === 0,
                }
    );

    // =====================================================
    // ESTADOS
    // =====================================================

    if (isLoading) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando catálogo
                        <span className="nr-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // NO EXISTE: la misma 404 del sitio (noindex)
    // =====================================================

    if (isNotFound) {
        return <NotFoundPage />;
    }

    if (error || !game) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-gd-frame er-gd-cut max-w-xl [--frame-a:#ff2a6d] [--frame-b:#ff2a6d]">
                        <div className="nr-inner er-gd-cut p-6">
                            <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Error de sistema
                            </p>

                            <p className="mt-2 text-2xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                                No se pudo encontrar el juego.
                            </p>

                            <Link
                                to="/juegos"
                                className="nr-mono mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#fcee0a] transition-colors hover:text-white"
                            >
                                <ArrowLeft size={16} />

                                Volver a juegos
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    const hasProducts = products.length + singles.length > 0;

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-10 text-white sm:py-14">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link to="/juegos" className={backLink}>
                    <ArrowLeft size={16} />

                    Volver a juegos
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-dashed border-[#00f0ff]/25 pb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Catálogo NetRunner
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text={game.name}
                        >
                            {game.name}
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Todos los productos sellados y cartas individuales
                        disponibles de {game.name}
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>

                    {/* Expansiones (los totales por tipo van en las pestañas) */}
                    <div className="mt-6 flex flex-wrap gap-3">
                        <span className="nr-cut-sm nr-mono bg-[#ff2a6d]/10 px-3 py-2 text-xs uppercase tracking-widest text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]">
                            {sets.length}{" "}
                            {sets.length === 1 ? "expansión" : "expansiones"}
                        </span>
                    </div>

                    {/* Pestañas + expansión */}
                    {hasProducts && (
                        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                            <div
                                role="tablist"
                                aria-label="Tipo de producto"
                                className="flex flex-wrap gap-2"
                            >
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.value}
                                        type="button"
                                        role="tab"
                                        aria-selected={kindFilter === tab.value}
                                        onClick={() => {
                                            setKindFilter(tab.value);
                                            resetVisible();
                                        }}
                                        disabled={tab.count === 0}
                                        className={`nr-tab nr-cut-sm inline-flex items-baseline gap-2 px-4 py-2.5 text-base font-bold uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-40 ${
                                            kindFilter === tab.value
                                                ? "is-active"
                                                : ""
                                        }`}
                                    >
                                        {tab.label}

                                        <span className="nr-mono text-[11px] opacity-70">
                                            {tab.count}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            {sets.length > 1 && (
                                <label className="nr-searchbox nr-cut-sm relative flex w-full items-center gap-3 px-4 lg:w-80">
                                    <span className="nr-mono shrink-0 text-[12px] uppercase tracking-[0.2em] text-[#00f0ff]/70">
                                        Expansión
                                    </span>

                                    <select
                                        id="game-set-filter"
                                        aria-label="Filtrar por expansión"
                                        value={setIdFilter}
                                        onChange={(event) => {
                                            setSetIdFilter(event.target.value);
                                            resetVisible();
                                        }}
                                        className="nr-mono h-12 w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm uppercase tracking-wider text-white outline-none"
                                    >
                                        <option value="all" className="bg-[#0d0d16]">
                                            Todas
                                        </option>

                                        {sets.map((set) => (
                                            <option
                                                key={set.id}
                                                value={set.id}
                                                className="bg-[#0d0d16]"
                                            >
                                                {set.name}
                                            </option>
                                        ))}
                                    </select>

                                    <ChevronDown
                                        size={16}
                                        className="pointer-events-none absolute right-4 text-[#00f0ff]/70"
                                    />
                                </label>
                            )}
                        </div>
                    )}
                </div>

                {/* ================================= */}
                {/* CONTENIDO */}
                {/* ================================= */}

                {!hasProducts ? (
                    <div className="er-gd-frame is-yellow er-gd-cut max-w-2xl">
                        <div className="nr-inner er-gd-cut px-6 py-14 text-center">
                            <p className="nr-mono text-sm text-gray-400">
                                &gt; Aún no hay productos disponibles de{" "}
                                {game.name}
                                <span className="nr-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col gap-16">
                        {sections.map((section) => {
                            const shown = section.results.slice(
                                0,
                                visible[section.kind]
                            );

                            const remaining =
                                section.results.length - shown.length;

                            return (
                                <section key={section.kind}>
                                    <div className="mb-6">
                                        <p
                                            className={`nr-mono mb-2 text-[11px] uppercase tracking-[0.3em] ${section.accent}`}
                                        >
                                            {section.eyebrow}
                                        </p>

                                        <h2 className="text-4xl font-bold uppercase leading-none tracking-wider sm:text-5xl">
                                            {section.title}{" "}
                                            <span className="nr-mono text-base text-[#00f0ff]">
                                                [{section.results.length}]
                                            </span>
                                        </h2>
                                    </div>

                                    {section.results.length > 0 ? (
                                        <>
                                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                                                {shown.map((result) => (
                                                    <ProductResultCard
                                                        key={result.id}
                                                        result={result}
                                                    />
                                                ))}
                                            </div>

                                            {remaining > 0 && (
                                                <div className="mt-8 flex justify-center">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setVisible(
                                                                (current) => ({
                                                                    ...current,
                                                                    [section.kind]:
                                                                        current[
                                                                            section
                                                                                .kind
                                                                        ] +
                                                                        PAGE_SIZE,
                                                                })
                                                            )
                                                        }
                                                        className="nr-tab nr-cut-sm inline-flex items-center gap-2 px-6 py-3 text-lg font-bold uppercase tracking-widest"
                                                    >
                                                        Cargar más
                                                        <span className="nr-mono text-[11px] opacity-70">
                                                            {remaining}{" "}
                                                            restantes
                                                        </span>
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <p className="nr-mono text-sm text-gray-500">
                                            &gt; No hay{" "}
                                            {section.kind === "sealed"
                                                ? "sellados"
                                                : "singles"}{" "}
                                            {setIdFilter === "all"
                                                ? `de ${game.name}`
                                                : "en esta expansión"}
                                            <span className="nr-blink text-[#fcee0a]">
                                                _
                                            </span>
                                        </p>
                                    )}
                                </section>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};
