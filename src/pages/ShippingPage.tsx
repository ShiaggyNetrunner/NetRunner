import {
    CalendarClock,
    CreditCard,
    MapPin,
    PackageCheck,
    PackageOpen,
    Receipt,
    ShieldCheck,
    Truck,
    type LucideIcon,
} from "lucide-react";

import { Link } from "react-router-dom";

import { HelpShell } from "../components/help/HelpShell";

import { HANDLING_DAYS, TRANSIT_DAYS } from "../constants/shipping";

// ==========================================
// CONTENIDO
// ==========================================

interface ShippingStep {
    title: string;
    description: string;
    icon: LucideIcon;
    status?: string;
}

// Orden real del proceso de compra y despacho
const shippingSteps: ShippingStep[] = [
    {
        title: "Agrega tu dirección",
        description: "Guarda una o más direcciones con su región y comuna en Mi cuenta. Si llegas al checkout sin una, te llevamos a agregarla.",
        icon: MapPin,
    },
    {
        title: "Cotiza el envío",
        description: "En el checkout cotizamos con Chilenvíos según tu comuna y te mostramos el costo y el plazo de cada opción.",
        icon: Receipt,
    },
    {
        title: "Paga con Flow",
        description: "Cuando Flow aprueba el pago, tu pedido queda confirmado.",
        icon: CreditCard,
        status: "Confirmado",
    },
    {
        title: "Preparamos tu pedido",
        description: `Revisamos y embalamos tus cartas y productos para que lleguen protegidos. Tarda de ${HANDLING_DAYS.min} a ${HANDLING_DAYS.max} días hábiles.`,
        icon: PackageOpen,
        status: "Preparando",
    },
    {
        title: "Sale a despacho",
        description: "Entregamos el paquete al courier y el pedido cambia de estado.",
        icon: Truck,
        status: "Enviado",
    },
    {
        title: "Llega a tu puerta",
        description: "Cuando el courier lo entrega, el pedido queda como entregado.",
        icon: PackageCheck,
        status: "Entregado",
    },
];

const shippingFacts = [
    {
        title: "Cobertura",
        description: "Despachamos a las regiones y comunas disponibles en el checkout.",
        icon: MapPin,
        frame: "is-cyan",
        color: "text-[#00f0ff]",
        code: "CVG.01",
    },
    {
        title: "Plazos",
        description: `Preparamos tu pedido en ${HANDLING_DAYS.min} a ${HANDLING_DAYS.max} días hábiles y Chilenvíos lo entrega en ${TRANSIT_DAYS.min} a ${TRANSIT_DAYS.max} días hábiles más, según tu comuna. El plazo de cada opción se muestra en el checkout.`,
        icon: CalendarClock,
        frame: "is-yellow",
        color: "text-[#fcee0a]",
        code: "ETA.02",
    },
    {
        title: "Embalaje",
        description: "Tus cartas y productos llegan protegidos hasta tu puerta.",
        icon: ShieldCheck,
        frame: "is-pink",
        color: "text-[#ff2a6d]",
        code: "PKG.03",
    },
];

// ==========================================
// PÁGINA
// ==========================================

// Fecha visible de la última revisión: cambiarla al editar
// el contenido de esta página.
const UPDATED_AT = "1 de noviembre de 2026";

export const ShippingPage = () => {
    return (
        <HelpShell
            code="Envíos"
            title="Envíos y"
            highlight="despachos"
            description="Cómo cotizamos, preparamos y enviamos tu pedido con Chilenvíos"
            updatedAt={UPDATED_AT}
        >
            {/* ================================= */}
            {/* DATOS CLAVE */}
            {/* ================================= */}

            <div className="grid gap-4 md:grid-cols-3">
                {shippingFacts.map((fact) => {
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
                            Del carrito a tu{" "}
                            <span className="text-[#fcee0a]">puerta</span>
                        </h2>
                    </div>

                    <ol className="flex flex-col gap-3">
                        {shippingSteps.map((step, index) => {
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

                                            {step.status && (
                                                <span className="nr-mono nr-cut-sm bg-[#fcee0a]/10 px-2 py-0.5 text-[12px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.45)]">
                                                    Estado: {step.status}
                                                </span>
                                            )}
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

                {/* ================================= */}
                {/* SEGUIMIENTO */}
                {/* ================================= */}

                <aside className="flex flex-col gap-4">
                    <div className="nr-frame nr-cut">
                        <div className="nr-inner nr-cut p-6">
                            <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                // Seguimiento
                            </p>

                            <p className="mt-3 text-2xl font-bold uppercase tracking-wider">
                                ¿Dónde está mi pedido?
                            </p>

                            <p className="nr-mono mt-2 text-sm leading-6 text-gray-400">
                                &gt; Revisa el estado de cada pedido desde tu
                                cuenta
                                <span className="nr-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            <Link
                                to="/mi-cuenta/pedidos"
                                className="nr-btn nr-cut-sm mt-5 flex items-center justify-center px-5 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Ver mis pedidos
                            </Link>

                            <Link
                                to="/mi-cuenta/direcciones"
                                className="nr-mono mt-4 inline-flex text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                            >
                                &gt; Administrar mis direcciones
                            </Link>
                        </div>
                    </div>

                    <div className="nr-cut-sm bg-[#0d0d16] p-5 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]">
                        <p className="nr-mono text-sm leading-6 text-gray-400">
                            ¿Tienes otra duda?{" "}
                            <Link
                                to="/preguntas-frecuentes"
                                className="er-help-link"
                            >
                                Revisa las preguntas frecuentes
                            </Link>{" "}
                            o{" "}
                            <Link to="/contacto" className="er-help-link">
                                escríbenos
                            </Link>
                            .
                        </p>
                    </div>
                </aside>
            </div>
        </HelpShell>
    );
};
