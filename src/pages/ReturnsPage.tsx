import {
    Ban,
    Banknote,
    Mail,
    PackageSearch,
    Plus,
    RefreshCcw,
    ShieldCheck,
    Truck,
    type LucideIcon,
} from "lucide-react";

import { Link } from "react-router-dom";

import { HelpShell } from "../components/help/HelpShell";

import { contactInfo } from "../constants/contact";

// ==========================================
// POLÍTICA DE CAMBIOS Y DEVOLUCIONES
// - Sin derecho a retracto (art. 3 bis b, Ley 19.496:
//   se excluye informándolo antes de comprar; el aviso
//   también está en el checkout).
// - Garantía legal de 6 meses por fallas.
// - Reembolso en 15 días hábiles.
// ==========================================

const REFUND_DAYS = 15;

const policyFacts = [
    {
        title: "Sin retracto",
        description: "Las compras online no admiten retracto. Revisa bien tu pedido antes de pagar.",
        icon: Ban,
        frame: "is-pink",
        color: "text-[#ff2a6d]",
        code: "RET.01",
    },
    {
        title: "Garantía de 6 meses",
        description: "Si un producto tiene una falla de fábrica, eliges cambio o devolución del dinero.",
        icon: ShieldCheck,
        frame: "is-yellow",
        color: "text-[#fcee0a]",
        code: "GAR.02",
    },
    {
        title: `Reembolso en ${REFUND_DAYS} días`,
        description: "Hábiles, al mismo medio de pago, una vez recibido y revisado el producto.",
        icon: Banknote,
        frame: "is-cyan",
        color: "text-[#00f0ff]",
        code: "REF.03",
    },
];

const policyQuestions = [
    {
        question: "¿Puedo arrepentirme de una compra?",
        answer: "No. Las compras en NetRunner no tienen derecho a retracto. La Ley del Consumidor (Ley 19.496, art. 3 bis letra b) permite excluirlo en las compras por internet si se informa antes de comprar, y lo avisamos en el checkout antes del pago. Esto no afecta la garantía legal por fallas.",
    },
    {
        question: "¿Qué cubre la garantía legal?",
        answer: "Durante 6 meses desde que recibes tu pedido puedes pedir el cambio por un producto igual o la devolución del dinero si el producto tiene una falla de fábrica, no corresponde a lo que compraste o no coincide con lo descrito en la ficha.",
    },
    {
        question: "¿Qué no cubre?",
        answer: "El contenido aleatorio de sobres, cajas y productos sellados: las cartas que te tocan no son una falla. Tampoco cubre daños causados después de recibir el producto, como golpes, humedad o desgaste por uso.",
    },
    {
        question: "Mi pedido llegó dañado o con un producto equivocado",
        answer: "Escríbenos lo antes posible, idealmente dentro de 48 horas, con fotos del paquete y del producto tal como llegaron. Nosotros coordinamos y pagamos el envío de vuelta y te mandamos el producto correcto o te devolvemos el dinero.",
    },
    {
        question: "¿Cómo y cuándo recibo mi reembolso?",
        answer: `Lo hacemos al mismo medio de pago que usaste al comprar, dentro de ${REFUND_DAYS} días hábiles desde que recibimos y revisamos el producto. Después, tu banco puede tardar algunos días más en reflejarlo.`,
    },
];

interface ReturnStep {
    title: string;
    description: string;
    icon: LucideIcon;
}

const returnSteps: ReturnStep[] = [
    {
        title: "Escríbenos",
        description: "Envíanos el número de pedido, qué pasó y fotos del producto y del paquete.",
        icon: Mail,
    },
    {
        title: "Coordinamos el envío",
        description: "Revisamos tu caso y te indicamos cómo enviarnos el producto. En los casos de garantía, el envío lo paga NetRunner.",
        icon: Truck,
    },
    {
        title: "Revisamos el producto",
        description: "Cuando llega, confirmamos la falla o el error del pedido.",
        icon: PackageSearch,
    },
    {
        title: "Cambio o reembolso",
        description: `Te enviamos un producto igual o te devolvemos el dinero dentro de ${REFUND_DAYS} días hábiles, según lo que elijas.`,
        icon: RefreshCcw,
    },
];

// ==========================================
// PÁGINA
// ==========================================

// Fecha visible de la última revisión: cambiarla al editar
// el contenido de esta página.
const UPDATED_AT = "1 de noviembre de 2026";

export const ReturnsPage = () => {
    return (
        <HelpShell
            code="Devoluciones"
            title="Cambios y"
            highlight="devoluciones"
            description="Qué pasa si tu pedido llega con una falla, dañado o equivocado"
            updatedAt={UPDATED_AT}
        >
            {/* ================================= */}
            {/* DATOS CLAVE */}
            {/* ================================= */}

            <div className="grid gap-4 md:grid-cols-3">
                {policyFacts.map((fact) => {
                    const Icon = fact.icon;

                    return (
                        <div
                            key={fact.title}
                            className={`er-help-frame ${fact.frame} nr-cut`}
                        >
                            <div className="nr-inner nr-cut h-full p-6">
                                <div className="flex items-center justify-between">
                                    <Icon
                                        size={22}
                                        className={fact.color}
                                    />

                                    <span className="nr-mono text-[12px] text-gray-600">
                                        {fact.code}
                                    </span>
                                </div>

                                <p className="mt-4 text-2xl font-bold uppercase tracking-wider">
                                    {fact.title}
                                </p>

                                <p className="nr-mono mt-2 text-sm leading-6 text-gray-400">
                                    {fact.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_380px]">
                <div className="flex flex-col gap-14">
                    {/* ================================= */}
                    {/* PREGUNTAS */}
                    {/* ================================= */}

                    <div>
                        <div className="mb-6 flex items-center gap-3">
                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-10"
                            />

                            <h2 className="text-3xl font-bold uppercase tracking-wider">
                                La{" "}
                                <span className="text-[#fcee0a]">política</span>
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3">
                            {policyQuestions.map((item) => (
                                <details
                                    key={item.question}
                                    className="er-help-q nr-cut-sm"
                                >
                                    <summary className="flex items-center justify-between gap-4 px-5 py-4 text-lg font-semibold leading-snug">
                                        {item.question}

                                        <Plus
                                            size={18}
                                            aria-hidden="true"
                                            className="er-help-sign shrink-0"
                                        />
                                    </summary>

                                    <p className="nr-mono border-t border-dashed border-white/10 px-5 pb-5 pt-4 text-sm leading-7 text-gray-400">
                                        {item.answer}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>

                    {/* ================================= */}
                    {/* PASOS */}
                    {/* ================================= */}

                    <div>
                        <div className="mb-6 flex items-center gap-3">
                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-10"
                            />

                            <h2 className="text-3xl font-bold uppercase tracking-wider">
                                Cómo hacer un{" "}
                                <span className="text-[#fcee0a]">cambio</span>
                            </h2>
                        </div>

                        <ol className="flex flex-col gap-3">
                            {returnSteps.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <li
                                        key={step.title}
                                        className="er-help-step relative flex gap-5"
                                    >
                                        <div className="nr-cut-sm flex h-12 w-12 shrink-0 items-center justify-center bg-[#00f0ff]/10 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.55)]">
                                            <Icon size={20} />
                                        </div>

                                        <div className="flex-1 pb-6">
                                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                                <span className="nr-mono text-[12px] text-[#00f0ff]/70">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <p className="text-xl font-bold uppercase tracking-wider">
                                                    {step.title}
                                                </p>
                                            </div>

                                            <p className="nr-mono mt-1.5 max-w-xl text-sm leading-6 text-gray-400">
                                                {step.description}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                </div>

                {/* ================================= */}
                {/* SOLICITUD */}
                {/* ================================= */}

                <aside className="flex flex-col gap-4">
                    <div className="nr-frame nr-cut">
                        <div className="nr-inner nr-cut p-6">
                            <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                // Solicitud
                            </p>

                            <p className="mt-3 text-2xl font-bold uppercase tracking-wider">
                                ¿Necesitas un cambio?
                            </p>

                            <p className="nr-mono mt-2 text-sm leading-6 text-gray-400">
                                &gt; Escríbenos con tu número de pedido y fotos
                                del producto
                                <span className="nr-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            {contactInfo.email && (
                                <p className="mt-4 break-words text-lg font-semibold text-white">
                                    {contactInfo.email}
                                </p>
                            )}

                            <Link
                                to="/contacto"
                                className="nr-btn nr-cut-sm mt-5 flex items-center justify-center px-5 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Contactar
                            </Link>

                            <Link
                                to="/mi-cuenta/pedidos"
                                className="nr-mono mt-4 inline-flex text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                            >
                                &gt; Ver mis pedidos
                            </Link>
                        </div>
                    </div>

                    <div className="nr-cut-sm bg-[#0d0d16] p-5 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                        <p className="nr-mono text-sm leading-6 text-gray-400">
                            Esta política no limita los derechos que te da la
                            Ley 19.496 sobre Protección de los Derechos de los
                            Consumidores. Revisa también{" "}
                            <Link to="/envios" className="er-help-link">
                                cómo enviamos
                            </Link>{" "}
                            tu pedido.
                        </p>
                    </div>
                </aside>
            </div>
        </HelpShell>
    );
};
