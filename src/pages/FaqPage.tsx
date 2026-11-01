import type { ReactNode } from "react";

import {
    CreditCard,
    Layers3,
    Plus,
    Truck,
    UserRound,
    type LucideIcon,
} from "lucide-react";

import { Link } from "react-router-dom";

import { HelpShell } from "../components/help/HelpShell";

// ==========================================
// CONTENIDO
// ==========================================

interface FaqItem {
    question: string;
    answer: ReactNode;
}

interface FaqCategory {
    id: string;
    code: string;
    title: string;
    icon: LucideIcon;
    accent: string;
    items: FaqItem[];
}

const faqCategories: FaqCategory[] = [
    {
        id: "compras",
        code: "PAY.01",
        title: "Compras y pagos",
        icon: CreditCard,
        accent: "text-[#fcee0a]",
        items: [
            {
                question: "¿Necesito una cuenta para comprar?",
                answer: (
                    <>
                        Sí. Para finalizar la compra debes{" "}
                        <Link to="/login" className="er-help-link">
                            iniciar sesión
                        </Link>{" "}
                        o{" "}
                        <Link to="/registro" className="er-help-link">
                            crear una cuenta
                        </Link>
                        . Así puedes seguir tus pedidos y guardar tus
                        direcciones de despacho.
                    </>
                ),
            },
            {
                question: "¿Qué medios de pago aceptan?",
                answer: "Pagas a través de Flow, con tarjetas de débito, crédito y prepago o transferencia bancaria. Al confirmar el pedido te llevamos a Flow y, al terminar, vuelves a NetRunner con el resultado del pago.",
            },
            {
                question: "¿Qué pasa si cancelo el pago?",
                answer: "No se realiza ningún cobro. Tus productos siguen en el carrito, así que puedes intentar la compra de nuevo cuando quieras.",
            },
            {
                question: "El pago mostró un error, ¿puedo pagar otra vez?",
                answer: (
                    <>
                        Antes de volver a pagar revisa el estado del pedido en{" "}
                        <Link to="/mi-cuenta/pedidos" className="er-help-link">
                            Mis pedidos
                        </Link>
                        . Si el pago alcanzó a procesarse, el pedido aparecerá
                        como confirmado y así evitas un cobro duplicado.
                    </>
                ),
            },
        ],
    },
    {
        id: "envios",
        code: "SHP.02",
        title: "Envíos",
        icon: Truck,
        accent: "text-[#00f0ff]",
        items: [
            {
                question: "¿Cómo se calcula el costo del envío?",
                answer: "Lo cotizamos con Chilenvíos según la comuna de tu dirección. En el checkout ves el costo y el plazo estimado de cada opción antes de pagar.",
            },
            {
                question: "¿Cuánto demora en llegar mi pedido?",
                answer: "El plazo depende del courier y de tu comuna. Lo verás en días hábiles al elegir el envío en el checkout.",
            },
            {
                question: "¿Cómo sé si mi pedido ya fue enviado?",
                answer: (
                    <>
                        Entra a{" "}
                        <Link to="/mi-cuenta/pedidos" className="er-help-link">
                            Mis pedidos
                        </Link>
                        . Cada pedido muestra su estado: Pendiente, Confirmado,
                        Preparando, Enviado o Entregado.
                    </>
                ),
            },
            {
                question: "¿Más información sobre los despachos?",
                answer: (
                    <>
                        Revisa la página de{" "}
                        <Link to="/envios" className="er-help-link">
                            Envíos
                        </Link>
                        , donde explicamos paso a paso cómo llega tu pedido.
                    </>
                ),
            },
        ],
    },
    {
        id: "cuenta",
        code: "ACC.03",
        title: "Cuenta y pedidos",
        icon: UserRound,
        accent: "text-[#ff2a6d]",
        items: [
            {
                question: "¿Puedo guardar más de una dirección?",
                answer: (
                    <>
                        Sí. En{" "}
                        <Link
                            to="/mi-cuenta/direcciones"
                            className="er-help-link"
                        >
                            Mis direcciones
                        </Link>{" "}
                        puedes agregar varias y marcar una como principal.
                        Luego eliges cuál usar en cada compra.
                    </>
                ),
            },
            {
                question: "Olvidé mi contraseña, ¿qué hago?",
                answer: (
                    <>
                        Ve a{" "}
                        <Link
                            to="/recuperar-password"
                            className="er-help-link"
                        >
                            Recuperar contraseña
                        </Link>{" "}
                        e ingresa tu correo. Te enviaremos un enlace para crear
                        una nueva.
                    </>
                ),
            },
            {
                question: "¿Dónde actualizo mis datos?",
                answer: (
                    <>
                        En{" "}
                        <Link to="/mi-cuenta/perfil" className="er-help-link">
                            Mi perfil
                        </Link>{" "}
                        puedes cambiar tu nombre, RUT y teléfono.
                    </>
                ),
            },
        ],
    },
    {
        id: "productos",
        code: "CAT.04",
        title: "Productos",
        icon: Layers3,
        accent: "text-[#fcee0a]",
        items: [
            {
                question: "¿Qué diferencia hay entre singles y productos sellados?",
                answer: (
                    <>
                        Los{" "}
                        <Link to="/singles" className="er-help-link">
                            singles
                        </Link>{" "}
                        son cartas individuales. Los{" "}
                        <Link to="/productos" className="er-help-link">
                            productos sellados
                        </Link>{" "}
                        vienen cerrados de fábrica: Elite Trainer Box, Booster
                        Box, sobres, decks y más.
                    </>
                ),
            },
            {
                question: "¿En qué idioma están las cartas?",
                answer: "Cada single indica su idioma en la ficha del producto. Revísalo antes de agregarlo al carrito.",
            },
            {
                question: "¿Qué juegos venden?",
                answer: (
                    <>
                        Puedes ver todos los juegos disponibles en{" "}
                        <Link to="/juegos" className="er-help-link">
                            Juegos
                        </Link>
                        , con sus sets y productos.
                    </>
                ),
            },
        ],
    },
];

// ==========================================
// PÁGINA
// ==========================================

// Fecha visible de la última revisión: cambiarla al editar
// el contenido de esta página.
const UPDATED_AT = "1 de noviembre de 2026";

export const FaqPage = () => {
    return (
        <HelpShell
            code="FAQ"
            title="Preguntas"
            highlight="frecuentes"
            description="Respuestas rápidas sobre compras, pagos, envíos y tu cuenta"
            updatedAt={UPDATED_AT}
        >
            <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
                {/* ================================= */}
                {/* ÍNDICE */}
                {/* ================================= */}

                <nav
                    aria-label="Categorías"
                    className="hidden lg:block"
                >
                    <div className="sticky top-6">
                        <p className="nr-mono mb-4 text-[12px] uppercase tracking-[0.3em] text-gray-500">
                            // Categorías
                        </p>

                        <ul className="flex flex-col gap-1">
                            {faqCategories.map((category) => (
                                <li key={category.id}>
                                    <a
                                        href={`#${category.id}`}
                                        className="flex items-center justify-between gap-3 border-l-2 border-white/10 py-2 pl-4 text-lg font-semibold uppercase tracking-wide text-gray-400 transition-colors hover:border-[#fcee0a] hover:text-[#fcee0a]"
                                    >
                                        {category.title}

                                        <span className="nr-mono text-[12px] text-gray-600">
                                            {category.items.length}
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </nav>

                {/* ================================= */}
                {/* PREGUNTAS */}
                {/* ================================= */}

                <div className="flex flex-col gap-12">
                    {faqCategories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <div
                                key={category.id}
                                id={category.id}
                                className="scroll-mt-6"
                            >
                                <div className="mb-5 flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <Icon
                                            size={22}
                                            className={category.accent}
                                        />

                                        <h2 className="text-3xl font-bold uppercase tracking-wider">
                                            {category.title}
                                        </h2>
                                    </div>

                                    <span className="nr-mono text-[12px] text-gray-600">
                                        {category.code}
                                    </span>
                                </div>

                                <div className="flex flex-col gap-3">
                                    {category.items.map((item) => (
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
                        );
                    })}

                    {/* ================================= */}
                    {/* SIN RESPUESTA */}
                    {/* ================================= */}

                    <div className="er-help-frame is-yellow nr-cut">
                        <div className="nr-inner nr-cut flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center">
                            <div>
                                <p className="text-2xl font-bold uppercase tracking-wider">
                                    ¿No encontraste tu respuesta?
                                </p>

                                <p className="nr-mono mt-1 text-sm text-gray-400">
                                    &gt; Escríbenos y te ayudamos
                                </p>
                            </div>

                            <Link
                                to="/contacto"
                                className="nr-btn nr-cut-sm inline-flex shrink-0 items-center px-6 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Ir a contacto
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </HelpShell>
    );
};
