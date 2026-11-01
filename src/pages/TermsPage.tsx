import { Link } from "react-router-dom";

import { HelpShell } from "../components/help/HelpShell";
import {
    LegalSections,
    type LegalSection,
} from "../components/help/LegalSections";

import { contactInfo } from "../constants/contact";
import {
    CARD_CONDITIONS,
    CARD_CONDITION_INFO,
} from "../constants/conditions";

// ==========================================
// TÉRMINOS Y CONDICIONES
// Ley 19.496 (Protección al Consumidor) y Reglamento
// de Comercio Electrónico (DS 6/2021): identificación
// del vendedor, precio, pago, despacho, retracto y
// garantía, accesibles antes de comprar (el checkout
// enlaza aquí).
// ==========================================

const UPDATED_AT = "1 de noviembre de 2026";

const email = contactInfo.email ?? "nuestro formulario de contacto";

const listClass = "flex list-disc flex-col gap-1.5 pl-5 marker:text-[#00f0ff]";

const sections: LegalSection[] = [
    {
        id: "quienes-somos",
        title: "Quiénes somos",
        body: (
            <>
                <p>
                    NetRunner es una tienda online de cartas coleccionables
                    (TCG) con domicilio en Concepción, Región del Biobío,
                    Chile. Puedes contactarnos en{" "}
                    <span className="text-white">{email}</span> o desde la
                    página de{" "}
                    <Link to="/contacto" className="er-help-link">
                        Contacto
                    </Link>
                    .
                </p>
                <p>
                    Estos términos regulan el uso del sitio y las compras que
                    hagas en él. Al crear una cuenta o hacer un pedido, los
                    aceptas. No limitan los derechos que te da la Ley 19.496
                    sobre Protección de los Derechos de los Consumidores.
                </p>
            </>
        ),
    },
    {
        id: "cuenta",
        title: "Tu cuenta",
        body: (
            <>
                <p>
                    Para comprar necesitas una cuenta con datos reales y
                    actualizados. Eres responsable de mantener tu contraseña
                    en secreto y de lo que se haga con tu cuenta.
                </p>
                <p>
                    Podemos suspender cuentas que se usen para fraudes o
                    para dañar el sitio. Puedes pedir que eliminemos tu
                    cuenta cuando quieras escribiéndonos.
                </p>
            </>
        ),
    },
    {
        id: "productos",
        title: "Productos y stock",
        body: (
            <>
                <p>
                    Las fichas indican el estado y las características de cada
                    producto. En las cartas sueltas (singles) las fotos pueden
                    ser referenciales; el estado indicado en la ficha es el
                    que vale. Usamos esta escala:
                </p>
                <ul className={listClass}>
                    {CARD_CONDITIONS.map((code) => (
                        <li key={code}>
                            <span className="text-white">
                                {code} ({CARD_CONDITION_INFO[code].name}):
                            </span>{" "}
                            {CARD_CONDITION_INFO[code].description}
                        </li>
                    ))}
                </ul>
                <p>
                    Los productos sellados (sobres, cajas, mazos) tienen
                    contenido aleatorio: las cartas que salen no se pueden
                    elegir ni son motivo de cambio.
                </p>
                <p>
                    El stock se actualiza en línea, pero si por un error un
                    producto pagado no está disponible, te avisamos y te
                    devolvemos el total pagado por ese producto.
                </p>
            </>
        ),
    },
    {
        id: "precios-y-pago",
        title: "Precios y pago",
        body: (
            <>
                <p>
                    Los precios están en pesos chilenos (CLP). Antes de pagar,
                    el checkout muestra el total final: productos más costo
                    de envío.
                </p>
                <p>
                    Los pagos se procesan con Flow (flow.cl). NetRunner no ve
                    ni guarda los datos de tu tarjeta. El pedido queda
                    confirmado cuando Flow aprueba el pago; si no se paga
                    dentro del plazo indicado, el pedido se anula y el stock
                    se libera.
                </p>
            </>
        ),
    },
    {
        id: "envios",
        title: "Envíos",
        body: (
            <p>
                Enviamos a todo Chile con Chilenvíos. El costo y el plazo
                estimado de cada opción se muestran en el checkout según tu
                comuna. Los plazos son estimaciones del transportista. Más
                detalles en{" "}
                <Link to="/envios" className="er-help-link">
                    Envíos
                </Link>
                .
            </p>
        ),
    },
    {
        id: "retracto-y-garantia",
        title: "Retracto y garantía",
        body: (
            <>
                <p>
                    <span className="text-[#ff2a6d]">Sin derecho a retracto.</span>{" "}
                    Según el artículo 3 bis letra b de la Ley 19.496, las
                    compras en NetRunner no admiten retracto. Lo informamos
                    también en el checkout, antes del pago.
                </p>
                <p>
                    <span className="text-[#fcee0a]">Garantía legal de 6 meses.</span>{" "}
                    Si un producto tiene una falla, no corresponde a lo que
                    compraste o no coincide con la ficha, puedes elegir el
                    cambio o la devolución del dinero. El detalle está en{" "}
                    <Link
                        to="/cambios-y-devoluciones"
                        className="er-help-link"
                    >
                        Cambios y devoluciones
                    </Link>
                    .
                </p>
            </>
        ),
    },
    {
        id: "propiedad-intelectual",
        title: "Marcas e imágenes",
        body: (
            <p>
                Pokémon, Magic: The Gathering, Yu-Gi-Oh!, One Piece Card
                Game y las demás marcas e ilustraciones pertenecen a sus
                respectivos dueños. NetRunner es una tienda independiente y
                no está afiliada a ellos. El diseño y los textos del sitio
                son de NetRunner.
            </p>
        ),
    },
    {
        id: "datos",
        title: "Datos personales",
        body: (
            <p>
                Usamos tus datos solo para gestionar tu cuenta, tus pedidos
                y los envíos. Todo el detalle está en la{" "}
                <Link to="/politica-de-privacidad" className="er-help-link">
                    Política de privacidad
                </Link>
                .
            </p>
        ),
    },
    {
        id: "cambios",
        title: "Cambios a estos términos",
        body: (
            <p>
                Podemos actualizar estos términos. Los cambios no afectan
                los pedidos ya pagados: cada compra se rige por los términos
                vigentes al momento de pagarla.
            </p>
        ),
    },
    {
        id: "ley",
        title: "Ley aplicable y reclamos",
        body: (
            <p>
                Estos términos se rigen por las leyes de Chile. Si tienes un
                problema, escríbenos primero para buscar una solución. Siempre
                puedes acudir al SERNAC (sernac.cl) o al Juzgado de Policía
                Local que corresponda.
            </p>
        ),
    },
];

export const TermsPage = () => {
    return (
        <HelpShell
            code="Legal"
            title="Términos y"
            highlight="condiciones"
            description="Las reglas para comprar en NetRunner"
        >
            <LegalSections
                updatedAt={UPDATED_AT}
                sections={sections}
                related={{
                    name: "la Política de privacidad",
                    href: "/politica-de-privacidad",
                }}
            />
        </HelpShell>
    );
};
