// Campo "Stock inicial" de los formularios de creación
// (Cartas y Sellados). La carga la hace useInitialStock.

interface Props {
    value: string;
    onChange: (value: string) => void;
}

export const AdminInitialStockField = ({ value, onChange }: Props) => (
    <div className="er-cut-sm mt-5 max-w-md bg-[#fcee0a]/[0.04] p-4 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.3)]">
        <label className="block">
            <span className="er-mono text-[10px] uppercase tracking-widest text-[#fcee0a]">
                Stock inicial
            </span>

            <input
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder="0"
                className="er-input er-mono er-cut-sm mt-2 w-full px-4 py-3 text-sm"
            />
        </label>

        <p className="er-mono mt-2 text-xs leading-5 text-gray-500">
            &gt; Queda en Movimientos como "Entrada manual · Stock inicial".
            Después se ajusta desde Productos (botones + / −).
        </p>
    </div>
);
