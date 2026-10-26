import { useEffect, useState } from "react";

import { Images, X } from "lucide-react";

import { AdminStorageBrowser } from "./AdminStorageBrowser";

// ==========================================
// BOTÓN "GALERÍA"
// Abre el explorador de Storage en un modal y entrega
// la URL pública de la imagen elegida.
// ==========================================

interface AdminImagePickerButtonProps {
    onSelect: (url: string) => void;
    label?: string;
    className?: string;
}

export const AdminImagePickerButton = ({
    onSelect,
    label = "Galería",
    className = "",
}: AdminImagePickerButtonProps) => {
    const [isOpen, setIsOpen] = useState(false);

    // Escape cierra y el fondo no se desplaza
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;

            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    const handleSelect = (url: string) => {
        onSelect(url);

        setIsOpen(false);
    };

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                title="Elegir de la galería"
                aria-label={label ? undefined : "Elegir de la galería"}
                className={`er-cut-sm er-mono inline-flex shrink-0 items-center justify-center gap-2 px-4 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)] transition-colors hover:bg-[#00f0ff]/10 ${className}`}
            >
                <Images size={14} />

                {label}
            </button>

            {isOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Elegir imagen de la galería"
                    className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-sm sm:py-12"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            setIsOpen(false);
                        }
                    }}
                >
                    <div className="er-frame er-accent-yellow er-cut w-full max-w-6xl">
                        <div className="er-inner er-cut p-5 sm:p-6">
                            <div className="mb-5 flex items-start justify-between gap-4">
                                <div>
                                    <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                        // Storage
                                    </p>

                                    <h2 className="mt-1 text-2xl font-bold uppercase tracking-wider text-white">
                                        Elegir imagen
                                    </h2>

                                    <p className="er-mono mt-1 text-[11px] text-gray-500">
                                        &gt; Haz clic en una imagen para usarla.
                                        También puedes subir nuevas aquí.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Cerrar galería"
                                    className="text-gray-600 transition-colors hover:text-[#ff2a6d]"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <AdminStorageBrowser onSelect={handleSelect} />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
