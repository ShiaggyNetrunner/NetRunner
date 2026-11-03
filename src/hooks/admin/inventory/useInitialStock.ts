import { useState } from "react";

import toast from "react-hot-toast";

import { useAdjustAdminStock } from "./useAdjustAdminStock";

// =====================================================
// STOCK INICIAL AL CREAR UN PRODUCTO
// El producto nace con stock 0 y, si se indicó una
// cantidad, se registra como entrada manual ("Stock
// inicial") para que quede en el historial.
// =====================================================

export const INITIAL_STOCK_REASON = "Stock inicial";

export const useInitialStock = () => {
    const adjustStock = useAdjustAdminStock();

    const [initialStock, setInitialStock] = useState("");

    // Cantidad válida (vacío = 0) o null si no lo es
    const parseInitialStock = () => {
        if (!initialStock.trim()) {
            return 0;
        }

        const value = Number(initialStock);

        if (!Number.isInteger(value) || value < 0) {
            toast.error("El stock inicial debe ser un número entero de 0 o más.");

            return null;
        }

        return value;
    };

    // Devuelve false si el producto quedó creado sin su stock
    const loadInitialStock = async (productId: string, quantity: number) => {
        if (quantity <= 0) {
            return true;
        }

        try {
            await adjustStock.mutateAsync({
                productId,
                quantityDelta: quantity,
                reason: INITIAL_STOCK_REASON,
            });

            return true;
        } catch (error) {
            console.error(error);

            toast.error(
                "El producto se creó, pero no se pudo cargar el stock inicial. Cárgalo desde Productos (botón +).",
                { duration: 8000 }
            );

            return false;
        }
    };

    return {
        initialStock,
        setInitialStock,
        parseInitialStock,
        loadInitialStock,
        isLoadingStock: adjustStock.isPending,
    };
};
