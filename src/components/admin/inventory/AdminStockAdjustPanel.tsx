import { useState } from "react";

import { Minus, Plus, X } from "lucide-react";

import toast from "react-hot-toast";

import { useAdjustAdminStock } from "../../../hooks/admin/inventory/useAdjustAdminStock";

import { stockColor } from "./stockColor";

// =====================================================
// AJUSTE DE STOCK
// Entrada o salida manual con motivo; queda en el
// historial de movimientos. Se usa en Productos.
// =====================================================

export type StockDirection = "in" | "out";

interface Props {
    product: {
        id: string;
        sku?: string | null;
        stock: number;
    };
    name: string;
    initialDirection: StockDirection;
    onClose: () => void;
}

const labelClass =
    "er-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

export const AdminStockAdjustPanel = ({
    product,
    name,
    initialDirection,
    onClose,
}: Props) => {
    const adjustStock = useAdjustAdminStock();

    const [direction, setDirection] = useState<StockDirection>(initialDirection);

    const [quantity, setQuantity] = useState("");

    const [reason, setReason] = useState("");

    const handleAdjust = async () => {
        const normalizedQuantity = Number(quantity);

        if (!Number.isInteger(normalizedQuantity) || normalizedQuantity <= 0) {
            toast.error("La cantidad debe ser un número entero mayor a 0.");

            return;
        }

        if (reason.trim().length < 3) {
            toast.error("Ingresa el motivo del ajuste.");

            return;
        }

        const quantityDelta =
            direction === "in" ? normalizedQuantity : -normalizedQuantity;

        if (direction === "out" && normalizedQuantity > product.stock) {
            toast.error(`No puedes descontar más de ${product.stock} unidades.`);

            return;
        }

        try {
            await adjustStock.mutateAsync({
                productId: product.id,
                quantityDelta,
                reason: reason.trim(),
            });

            toast.success(
                direction === "in"
                    ? "Stock agregado correctamente."
                    : "Stock descontado correctamente."
            );

            onClose();
        } catch (error) {
            console.error(error);

            toast.error("No se pudo ajustar el inventario.");
        }
    };

    return (
        <div
            className={`er-frame er-cut mb-7 ${
                direction === "in" ? "er-accent-cyan" : "er-accent-pink"
            }`}
        >
            <div className="er-inner er-cut p-6">
                <div className="flex items-start justify-between gap-5">
                    <div>
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                            // Ajuste de stock
                        </p>

                        <h2 className="mt-2 text-3xl font-bold uppercase tracking-wide text-white">
                            {name}
                        </h2>

                        <p className="er-mono mt-1 text-xs text-gray-500">
                            {product.sku ?? "Sin SKU"}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar ajuste"
                        className="text-gray-600 transition-colors hover:text-[#ff2a6d]"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-4">
                    <div>
                        <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                            Stock actual
                        </p>

                        <p
                            className={`mt-1 text-5xl font-bold ${stockColor(
                                product.stock
                            )}`}
                        >
                            {product.stock}
                        </p>
                    </div>

                    <label>
                        <span className={labelClass}>Movimiento</span>

                        <select
                            value={direction}
                            onChange={(event) =>
                                setDirection(
                                    event.target.value as StockDirection
                                )
                            }
                            className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm uppercase tracking-wider"
                        >
                            <option value="in">Agregar stock</option>

                            <option value="out">Descontar stock</option>
                        </select>
                    </label>

                    <label>
                        <span className={labelClass}>Cantidad</span>

                        <input
                            type="number"
                            min="1"
                            step="1"
                            value={quantity}
                            onChange={(event) => setQuantity(event.target.value)}
                            autoFocus
                            className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm"
                        />
                    </label>

                    <div className="flex items-end">
                        <button
                            type="button"
                            onClick={handleAdjust}
                            disabled={adjustStock.isPending}
                            className="er-btn-primary er-cut-sm flex w-full items-center justify-center gap-2 px-5 py-3 text-base font-bold uppercase tracking-widest"
                        >
                            {direction === "in" ? (
                                <Plus size={15} />
                            ) : (
                                <Minus size={15} />
                            )}

                            {adjustStock.isPending ? "Guardando..." : "Aplicar"}
                        </button>
                    </div>
                </div>

                <label className="mt-5 block">
                    <span className={labelClass}>Motivo</span>

                    <textarea
                        value={reason}
                        onChange={(event) => setReason(event.target.value)}
                        rows={3}
                        placeholder="Ej: Reposición de proveedor, producto dañado, corrección de inventario..."
                        className="er-input er-mono er-cut-sm mt-2 w-full resize-none px-4 py-3 text-sm"
                    />
                </label>
            </div>
        </div>
    );
};
