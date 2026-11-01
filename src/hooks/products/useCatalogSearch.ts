import { useMemo } from "react";

import { useSingles } from "./useSingles";
import { useProducts } from "./useProducts";

import { matchesSearch } from "../../utils/search";

// ==========================================
// BÚSQUEDA EN EL CATÁLOGO
// Filtra singles y sellados en el cliente.
// La usan /buscar y las sugerencias del Navbar.
// ==========================================

export interface SearchResult {
    id: string;
    kind: "single" | "sealed";
    href: string;
    name: string;
    detail: string | null;
    game: string | null;
    set: string | null;
    image: string | null;
    price: number;
    stock: number;
    language: string | null;
    // Solo singles
    condition?: string | null;
}

export const useCatalogSearch = (query: string) => {
    const {
        singles,
        isLoading: isSinglesLoading,
        error: singlesError,
    } = useSingles();

    const {
        products,
        isLoading: isProductsLoading,
        error: productsError,
    } = useProducts();

    const term = query.trim();

    const singleResults = useMemo<SearchResult[]>(() => {
        if (!term) {
            return [];
        }

        return singles
            .filter((product) =>
                matchesSearch(term, [
                    product.card?.name,
                    product.card?.number,
                    product.card?.set?.name,
                    product.card?.set?.game?.name,
                    product.sku,
                ])
            )
            .map((product) => ({
                id: product.id,
                kind: "single",
                href: `/singles/${product.id}`,
                name: product.card?.name ?? "Carta TCG",
                detail: product.card?.number
                    ? `(${product.card.number})`
                    : null,
                game: product.card?.set?.game?.name ?? null,
                set: product.card?.set?.name ?? null,
                image: product.card?.image_url ?? null,
                price: Number(product.price),
                stock: product.stock,
                language: product.language,
                condition: product.condition,
            }));
    }, [singles, term]);

    const sealedResults = useMemo<SearchResult[]>(() => {
        if (!term) {
            return [];
        }

        return products
            .filter((product) =>
                matchesSearch(term, [
                    product.sealed_product?.name,
                    product.sealed_product?.type,
                    product.sealed_product?.set?.name,
                    product.sealed_product?.set?.game?.name,
                    product.sku,
                ])
            )
            .map((product) => ({
                id: product.id,
                kind: "sealed",
                href: `/productos/${product.id}`,
                name: product.sealed_product?.name ?? "Producto TCG",
                detail: null,
                game: product.sealed_product?.set?.game?.name ?? null,
                set: product.sealed_product?.set?.name ?? null,
                image: product.sealed_product?.image_url ?? null,
                price: Number(product.price),
                stock: product.stock,
                language: product.language,
            }));
    }, [products, term]);

    return {
        singleResults,
        sealedResults,
        isLoading: isSinglesLoading || isProductsLoading,
        hasError: Boolean(singlesError || productsError),
    };
};
