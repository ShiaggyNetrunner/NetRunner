import { useEffect, useRef, useState } from "react";

import { TriangleAlert, X } from "lucide-react";

// ==========================================
// AVISO DE SITIO DE PRUEBA
// Se muestra al entrar (una vez por pestaña,
// sessionStorage) y se cierra con "Entendido",
// la X, Esc o clic fuera. Mientras Flow esté en
// sandbox ninguna compra es real.
// QUITAR ANTES DEL LANZAMIENTO: poner
// SHOW_DEMO_NOTICE en false (o borrar el
// componente de RootLayout).
// ==========================================

const SHOW_DEMO_NOTICE = true;

const STORAGE_KEY = "nr-demo-notice-dismissed";

const wasDismissed = () => {
    try {
        return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
        return false;
    }
};

export const DemoNotice = () => {
    const [isOpen, setIsOpen] = useState(
        () => SHOW_DEMO_NOTICE && !wasDismissed()
    );

    const buttonRef = useRef<HTMLButtonElement>(null);

    const close = () => {
        setIsOpen(false);

        try {
            sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
            // Sin almacenamiento: vuelve a salir en la próxima visita.
        }
    };

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        buttonRef.current?.focus();

        const handleKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                close();
            }
        };

        window.addEventListener("keydown", handleKey);

        return () => window.removeEventListener("keydown", handleKey);
    }, [isOpen]);

    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="nr-root fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 backdrop-blur-[2px]"
            onClick={close}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="demo-notice-title"
                aria-describedby="demo-notice-text"
                className="nr-frame nr-cut w-full max-w-lg"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="nr-inner nr-cut relative p-6 text-white sm:p-8">
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Cerrar aviso"
                        className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center text-gray-500 transition-colors hover:text-[#fcee0a]"
                    >
                        <X size={20} />
                    </button>

                    <div
                        aria-hidden="true"
                        className="nr-hazard h-3 w-20"
                    />

                    <p className="nr-mono mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.35em] text-[#ff2a6d]">
                        <TriangleAlert size={14} />
                        Aviso // Sitio de prueba
                    </p>

                    <h2
                        id="demo-notice-title"
                        className="mt-3 text-3xl font-bold uppercase leading-none tracking-wider sm:text-4xl"
                    >
                        Esta tienda{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="no es real"
                        >
                            no es real
                        </span>
                    </h2>

                    <div
                        id="demo-notice-text"
                        className="nr-mono mt-4 flex flex-col gap-2 text-sm leading-6 text-gray-400"
                    >
                        <p>
                            &gt; NetRunner es una tienda de cartas TCG en
                            desarrollo y pruebas.
                        </p>
                        <p>
                            &gt;{" "}
                            <span className="text-white">
                                Ninguna compra es real:
                            </span>{" "}
                            los pagos son de prueba, no se cobra dinero y no
                            se despacha ningún pedido.
                            <span className="nr-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    <button
                        ref={buttonRef}
                        type="button"
                        onClick={close}
                        className="nr-btn nr-cut-sm mt-7 flex w-full items-center justify-center px-5 py-3.5 text-lg font-bold uppercase tracking-widest"
                    >
                        Entendido
                    </button>
                </div>
            </div>
        </div>
    );
};
