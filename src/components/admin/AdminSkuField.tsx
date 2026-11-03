import { RefreshCw } from "lucide-react";

// Campo SKU de los formularios de creación: se llena solo
// mientras no se edite a mano; "Generar" vuelve al automático.

interface Props {
    value: string;
    isAuto: boolean;
    onChange: (value: string) => void;
    onRegenerate: () => void;
    labelClass: string;
    inputClass: string;
}

export const AdminSkuField = ({
    value,
    isAuto,
    onChange,
    onRegenerate,
    labelClass,
    inputClass,
}: Props) => (
    <label>
        <span className="flex items-center justify-between gap-2">
            <span className={labelClass}>SKU</span>

            {isAuto ? (
                <span className="er-mono text-[10px] uppercase tracking-widest text-[#39ff88]/80">
                    Automático
                </span>
            ) : (
                <button
                    type="button"
                    onClick={onRegenerate}
                    className="er-mono inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#00f0ff] transition-colors hover:text-white"
                >
                    <RefreshCw size={11} />
                    Generar
                </button>
            )}
        </span>

        <input
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Se genera al elegir juego y set"
            className={inputClass}
        />
    </label>
);
