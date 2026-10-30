import type { ReactNode } from "react";

// ==========================================
// SECCIÓN DE FORMULARIO DEL ADMIN
// (Cartas y Sellados)
// ==========================================

export const AdminFormSection = ({
    title,
    description,
    code,
    first = false,
    children,
}: {
    title: string;
    description?: string;
    code?: string;
    first?: boolean;
    children?: ReactNode;
}) => (
    <div
        className={
            first
                ? "mt-6"
                : "mt-8 border-t border-dashed border-[#00f0ff]/20 pt-6"
        }
    >
        <div className="flex items-start justify-between gap-4">
            <div>
                <p className="text-xl font-bold uppercase tracking-wider text-white">
                    {title}
                </p>

                {description && (
                    <p className="er-mono mt-1 text-[11px] leading-5 text-gray-500">
                        {description}
                    </p>
                )}
            </div>

            {code && (
                <span className="er-mono text-[9px] text-gray-600">{code}</span>
            )}
        </div>

        {children}
    </div>
);
