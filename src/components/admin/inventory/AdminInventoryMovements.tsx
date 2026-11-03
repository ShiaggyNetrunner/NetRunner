import { History } from "lucide-react";

import { useAdminInventoryMovements } from "../../../hooks/admin/inventory/useAdminInventoryMovements";

// =====================================================
// HISTORIAL DE MOVIMIENTOS DE STOCK
// Pestaña "Movimientos" de Productos.
// =====================================================

const getMovementLabel = (movementType: string, quantityDelta: number) => {
    switch (movementType) {
        case "reservation":
            return {
                label: "Reserva",
                className:
                    "bg-[#4d7cff]/10 text-[#7fa0ff] shadow-[inset_0_0_0_1px_rgba(77,124,255,0.5)]",
            };

        case "cancellation":
            return {
                label: "Cancelación",
                className:
                    "bg-[#b46cff]/10 text-[#c58fff] shadow-[inset_0_0_0_1px_rgba(180,108,255,0.5)]",
            };

        case "sale":
            return {
                label: "Venta",
                className:
                    "bg-[#39ff88]/10 text-[#39ff88] shadow-[inset_0_0_0_1px_rgba(57,255,136,0.5)]",
            };

        case "purchase":
            return {
                label: "Reposición",
                className:
                    "bg-[#00f0ff]/10 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)]",
            };

        case "return":
            return {
                label: "Devolución",
                className:
                    "bg-[#ff9a1f]/10 text-[#ff9a1f] shadow-[inset_0_0_0_1px_rgba(255,154,31,0.5)]",
            };

        case "manual_adjustment":
            return {
                label: quantityDelta > 0 ? "Entrada manual" : "Salida manual",
                className:
                    quantityDelta > 0
                        ? "bg-[#39ff88]/10 text-[#39ff88] shadow-[inset_0_0_0_1px_rgba(57,255,136,0.5)]"
                        : "bg-[#ff2a6d]/10 text-[#ff2a6d] shadow-[inset_0_0_0_1px_rgba(255,42,109,0.5)]",
            };

        default:
            return {
                label: "Movimiento",
                className:
                    "bg-white/5 text-gray-400 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]",
            };
    }
};

const formatDate = (value: string) =>
    new Date(value).toLocaleString("es-CL", {
        dateStyle: "short",
        timeStyle: "short",
    });

export const AdminInventoryMovements = () => {
    const { data: movements = [], isLoading } = useAdminInventoryMovements();

    const getMovementProductName = (movement: (typeof movements)[number]) => {
        if (movement.product?.type === "single") {
            return movement.product?.card?.name ?? "Carta";
        }

        return movement.product?.sealed_product?.name ?? "Producto sellado";
    };

    return (
        <div className="er-frame er-accent-cyan er-cut">
            <div className="er-inner er-cut">
                <div className="flex items-center gap-3 border-b border-[#00f0ff]/20 p-5">
                    <History size={18} className="text-[#00f0ff]" />

                    <div>
                        <h2 className="text-xl font-bold uppercase tracking-wider text-white">
                            Últimos movimientos
                        </h2>

                        <p className="er-mono mt-1 text-[11px] text-gray-500">
                            Entradas, salidas, ventas, reservas y cancelaciones
                            de stock.
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <p className="er-mono p-6 text-sm text-[#00f0ff]">
                        &gt; Cargando movimientos
                        <span className="er-blink">_</span>
                    </p>
                ) : movements.length > 0 ? (
                    <div className="divide-y divide-white/5">
                        {movements.map((movement) => {
                            const movementLabel = getMovementLabel(
                                movement.movement_type,
                                movement.quantity_delta
                            );

                            return (
                                <div
                                    key={movement.id}
                                    className="grid gap-5 p-5 transition-colors hover:bg-[#00f0ff]/[0.03] md:grid-cols-[1fr_130px_150px_180px]"
                                >
                                    {/* PRODUCTO + TIPO */}

                                    <div>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <p className="text-base font-semibold uppercase tracking-wide text-gray-200">
                                                {getMovementProductName(
                                                    movement
                                                )}
                                            </p>

                                            <span
                                                className={`er-cut-sm er-mono px-3 py-1 text-[10px] uppercase tracking-widest ${movementLabel.className}`}
                                            >
                                                {movementLabel.label}
                                            </span>
                                        </div>

                                        <p className="er-mono mt-2 text-xs text-gray-500">
                                            {movement.reason ?? "Sin motivo"}
                                        </p>
                                    </div>

                                    {/* CAMBIO */}

                                    <div>
                                        <p className="er-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                            Cambio
                                        </p>

                                        <p
                                            className={`mt-1 text-3xl font-bold ${
                                                movement.quantity_delta > 0
                                                    ? "text-[#39ff88]"
                                                    : "text-[#ff2a6d]"
                                            }`}
                                        >
                                            {movement.quantity_delta > 0
                                                ? "+"
                                                : ""}
                                            {movement.quantity_delta}
                                        </p>
                                    </div>

                                    {/* STOCK */}

                                    <div>
                                        <p className="er-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                            Stock
                                        </p>

                                        <p className="er-mono mt-2 text-sm text-gray-300">
                                            {movement.previous_stock}
                                            {" → "}
                                            {movement.new_stock}
                                        </p>
                                    </div>

                                    {/* FECHA */}

                                    <div>
                                        <p className="er-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                                            Fecha
                                        </p>

                                        <p className="er-mono mt-2 text-xs text-gray-500">
                                            {formatDate(movement.created_at)}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <p className="er-mono p-8 text-center text-sm text-gray-500">
                        &gt; Todavía no existen movimientos de inventario
                        <span className="er-blink">_</span>
                    </p>
                )}
            </div>
        </div>
    );
};
