import {
    ArrowLeft,
} from "lucide-react";

import {
    Link,
} from "react-router-dom";

export const AdminTopbar =
    () => {
        return (
            <header className="border-b border-white/10 bg-[#0B0E10] px-5 py-5 lg:px-8">

                <div className="flex items-center justify-between gap-4">

                    {/* ================================= */}
                    {/* IDENTIDAD */}
                    {/* ================================= */}

                    <div>

                        <div className="flex items-center gap-2">

                            <span className="er-blink h-2 w-2 bg-[var(--er-cyan)]" />

                            <p className="er-mono text-[9px] font-black uppercase tracking-[0.2em] text-[var(--er-yellow)]">
                                Panel administrativo
                            </p>

                        </div>

                        <p className="mt-1 text-sm font-bold text-gray-300">
                            Gestión de NetRunner
                        </p>

                    </div>

                    {/* ================================= */}
                    {/* VOLVER */}
                    {/* ================================= */}

                    <Link
                        to="/"
                        className="group inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-500 transition-colors hover:text-[var(--er-yellow)]"
                    >
                        <ArrowLeft
                            size={14}
                            className="transition-transform group-hover:-translate-x-1"
                        />

                        <span className="hidden sm:inline">
                            Volver a la tienda
                        </span>

                        <span className="sm:hidden">
                            Tienda
                        </span>
                    </Link>

                </div>

            </header>
        );
    };