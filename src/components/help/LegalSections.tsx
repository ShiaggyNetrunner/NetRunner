import type { ReactNode } from "react";

import { Link } from "react-router-dom";

import { contactInfo } from "../../constants/contact";

// ==========================================
// CONTENIDO DE LAS PÁGINAS LEGALES
// Índice lateral + secciones numeradas. Lo usan
// Términos y condiciones y Política de privacidad
// (dentro de HelpShell).
// ==========================================

export interface LegalSection {
    id: string;
    title: string;
    body: ReactNode;
}

interface LegalSectionsProps {
    updatedAt: string;
    sections: LegalSection[];
    related: { name: string; href: string };
}

export const LegalSections = ({
    updatedAt,
    sections,
    related,
}: LegalSectionsProps) => {
    return (
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            {/* ================================= */}
            {/* SECCIONES */}
            {/* ================================= */}

            <div className="flex flex-col gap-10">
                <p className="nr-mono text-[11px] uppercase tracking-[0.3em] text-gray-500">
                    // Última actualización: {updatedAt}
                </p>

                {sections.map((section, index) => (
                    <section
                        key={section.id}
                        id={section.id}
                        className="scroll-mt-28"
                    >
                        <div className="mb-4 flex items-baseline gap-3">
                            <span className="nr-mono text-[11px] text-[#00f0ff]/70">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <h2 className="text-2xl font-bold uppercase tracking-wider sm:text-3xl">
                                {section.title}
                            </h2>
                        </div>

                        <div className="nr-mono flex max-w-3xl flex-col gap-3 border-l-2 border-[#00f0ff]/25 pl-5 text-sm leading-7 text-gray-400">
                            {section.body}
                        </div>
                    </section>
                ))}
            </div>

            {/* ================================= */}
            {/* ÍNDICE Y CONTACTO */}
            {/* ================================= */}

            <aside className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
                <div className="nr-frame nr-cut">
                    <nav
                        aria-label="Índice"
                        className="nr-inner nr-cut p-6"
                    >
                        <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#fcee0a]">
                            // Índice
                        </p>

                        <ol className="mt-4 flex flex-col gap-2">
                            {sections.map((section, index) => (
                                <li key={section.id}>
                                    <a
                                        href={`#${section.id}`}
                                        className="nr-hit nr-mono flex gap-2 text-xs uppercase tracking-wider text-gray-400 transition-colors hover:text-[#fcee0a]"
                                    >
                                        <span className="text-[#00f0ff]/60">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        {section.title}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </div>

                <div className="nr-cut-sm bg-[#0d0d16] p-5 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                    <p className="nr-mono text-sm leading-6 text-gray-400">
                        ¿Dudas? Escríbenos a{" "}
                        {contactInfo.email ? (
                            <a
                                href={`mailto:${contactInfo.email}`}
                                className="er-help-link break-words"
                            >
                                {contactInfo.email}
                            </a>
                        ) : (
                            <Link to="/contacto" className="er-help-link">
                                Contacto
                            </Link>
                        )}
                        . Revisa también{" "}
                        <Link to={related.href} className="er-help-link">
                            {related.name}
                        </Link>
                        .
                    </p>
                </div>
            </aside>
        </div>
    );
};
