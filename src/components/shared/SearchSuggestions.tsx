import { ArrowRight } from "lucide-react";

import { Link } from "react-router-dom";

import {
    useCatalogSearch,
    type SearchResult,
} from "../../hooks/products/useCatalogSearch";

// ==========================================
// SUGERENCIAS DEL BUSCADOR (NAVBAR)
// Se monta solo cuando hay 2+ letras escritas,
// así los catálogos no se cargan en cada página.
// ==========================================

// Máximo de sugerencias por tipo
const MAX_SUGGESTIONS = 4;

interface SearchSuggestionsProps {
    query: string;
    onSelect: () => void;
}

const formatPrice = (price: number) =>
    price.toLocaleString("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    });

const SuggestionRow = ({
    result,
    onSelect,
}: {
    result: SearchResult;
    onSelect: () => void;
}) => {
    const isSingle = result.kind === "single";

    const meta = [result.game, result.set].filter(Boolean).join(" · ");

    return (
        <li>
            <Link
                to={result.href}
                onClick={onSelect}
                data-suggest-item
                className="er-nav-suggest flex items-center gap-3 px-3 py-2.5"
            >
                <div className="nr-cut-sm flex h-12 w-12 shrink-0 items-center justify-center bg-[#07070d] p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                    {result.image ? (
                        <img
                            src={result.image}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-contain"
                        />
                    ) : (
                        <span className="nr-mono text-[8px] text-gray-600">
                            N/A
                        </span>
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate text-base font-semibold uppercase leading-5 tracking-wide text-gray-100">
                        {result.name}

                        {result.detail && (
                            <span className="nr-mono ml-1.5 text-[11px] normal-case text-gray-500">
                                {result.detail}
                            </span>
                        )}
                    </p>

                    {meta && (
                        <p className="nr-mono truncate text-[11px] text-gray-500">
                            {meta}
                        </p>
                    )}
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="text-base font-bold leading-none text-[#fcee0a]">
                        {formatPrice(result.price)}
                    </span>

                    {result.stock > 0 ? (
                        <span
                            className={`nr-mono text-[9px] uppercase tracking-widest ${
                                isSingle ? "text-[#00f0ff]" : "text-[#fcee0a]/80"
                            }`}
                        >
                            {isSingle ? "Single" : "Sellado"}
                        </span>
                    ) : (
                        <span className="nr-mono text-[9px] uppercase tracking-widest text-[#ff2a6d]">
                            Agotado
                        </span>
                    )}
                </div>
            </Link>
        </li>
    );
};

export const SearchSuggestions = ({
    query,
    onSelect,
}: SearchSuggestionsProps) => {
    const { singleResults, sealedResults, isLoading, hasError } =
        useCatalogSearch(query);

    const total = singleResults.length + sealedResults.length;

    const groups = [
        { title: "Sellados", results: sealedResults },
        { title: "Singles", results: singleResults },
    ].filter((group) => group.results.length > 0);

    return (
        <div className="er-nav-suggestbox nr-cut-sm">
            <div className="nr-inner nr-cut-sm">
                {isLoading ? (
                    <p className="nr-mono px-4 py-4 text-xs uppercase tracking-widest text-[#00f0ff]">
                        &gt; Buscando
                        <span className="nr-blink">_</span>
                    </p>
                ) : hasError ? (
                    <p className="nr-mono px-4 py-4 text-xs uppercase tracking-widest text-[#ff2a6d]">
                        // No pudimos cargar el catálogo
                    </p>
                ) : total === 0 ? (
                    <p className="nr-mono px-4 py-4 text-xs leading-5 text-gray-400">
                        &gt; Sin coincidencias para "{query.trim()}"
                    </p>
                ) : (
                    <>
                        {groups.map((group) => (
                            <div
                                key={group.title}
                                className="border-b border-dashed border-white/10 py-1.5"
                            >
                                <p className="nr-mono flex justify-between px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gray-500">
                                    {group.title}

                                    <span>{group.results.length}</span>
                                </p>

                                <ul>
                                    {group.results
                                        .slice(0, MAX_SUGGESTIONS)
                                        .map((result) => (
                                            <SuggestionRow
                                                key={result.id}
                                                result={result}
                                                onSelect={onSelect}
                                            />
                                        ))}
                                </ul>
                            </div>
                        ))}

                        <Link
                            to={`/buscar?q=${encodeURIComponent(query.trim())}`}
                            onClick={onSelect}
                            data-suggest-item
                            className="er-nav-suggest nr-mono flex items-center justify-between px-4 py-3 text-[11px] uppercase tracking-widest text-[#fcee0a]"
                        >
                            Ver todos los resultados ({total})

                            <ArrowRight size={14} />
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
};
