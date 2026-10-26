import { AdminStorageBrowser } from "../../components/admin/storage/AdminStorageBrowser";

export const AdminImagesPage = () => {
    return (
        <section className="er-root">

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div className="mb-8">
                <div className="flex items-center gap-3">
                    <div className="er-hazard h-3 w-16" />

                    <p className="er-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                        NetRunner // Storage
                    </p>
                </div>

                <h1
                    className="er-glitch mt-3 text-5xl font-bold uppercase tracking-wider text-white sm:text-6xl"
                    data-text="Imágenes"
                >
                    Imágenes
                </h1>

                <p className="er-mono mt-3 text-sm text-gray-400">
                    &gt; Sube imágenes a Supabase y copia su URL para usarla en
                    sets, cartas y productos
                    <span className="er-blink text-[#fcee0a]">_</span>
                </p>
            </div>

            <AdminStorageBrowser />

            {/* ================================= */}
            {/* FRANJA INFERIOR */}
            {/* ================================= */}

            <div className="mt-8 flex items-center gap-3">
                <div className="er-hazard h-2 w-24" />

                <div className="h-px flex-1 bg-gradient-to-r from-[#fcee0a]/40 to-transparent" />

                <p className="er-mono text-[9px] uppercase tracking-[0.3em] text-gray-600">
                    NetRunner · Night City Ops
                </p>
            </div>
        </section>
    );
};
