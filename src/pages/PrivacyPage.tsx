import { Link } from "react-router-dom";

import { HelpShell } from "../components/help/HelpShell";
import {
    LegalSections,
    type LegalSection,
} from "../components/help/LegalSections";

import { contactInfo } from "../constants/contact";

// ==========================================
// POLÍTICA DE PRIVACIDAD
// Ley 21.719 de Protección de Datos Personales (vigente
// desde el 1-dic-2026, reemplaza la Ley 19.628): qué
// datos, para qué, con quién se comparten, transferencia
// internacional (Supabase en São Paulo), plazos,
// derechos del titular y almacenamiento en el navegador.
// Si se agrega analítica o publicidad, hay que sumar
// un banner de consentimiento y actualizar "Cookies".
// ==========================================

const UPDATED_AT = "1 de noviembre de 2026";

const email = contactInfo.email ?? "nuestro formulario de contacto";

const listClass = "flex list-disc flex-col gap-1.5 pl-5 marker:text-[#00f0ff]";

const sections: LegalSection[] = [
    {
        id: "responsable",
        title: "Responsable",
        body: (
            <p>
                NetRunner, tienda online con domicilio en Concepción, Región
                del Biobío, Chile, es responsable de los datos personales que
                entregas en este sitio. Contacto para temas de privacidad:{" "}
                <span className="text-white">{email}</span>.
            </p>
        ),
    },
    {
        id: "datos",
        title: "Qué datos recopilamos",
        body: (
            <ul className={listClass}>
                <li>
                    <span className="text-white">Cuenta:</span> nombre, RUT,
                    teléfono, correo y contraseña (la contraseña se guarda
                    cifrada; nadie en NetRunner puede verla).
                </li>
                <li>
                    <span className="text-white">Direcciones y envíos:</span>{" "}
                    nombre, RUT y teléfono de quien recibe, dirección, comuna
                    y región.
                </li>
                <li>
                    <span className="text-white">Pedidos:</span> productos,
                    montos, estado del pago y del envío, número de
                    seguimiento. Al pagar te enviamos un correo de
                    confirmación con el detalle.
                </li>
                <li>
                    <span className="text-white">Favoritos</span> que marcas
                    en tu cuenta.
                </li>
                <li>
                    <span className="text-white">Contacto:</span> nombre,
                    correo y el mensaje que nos envías.
                </li>
                <li>
                    <span className="text-white">Newsletter:</span> solo tu
                    correo.
                </li>
            </ul>
        ),
    },
    {
        id: "para-que",
        title: "Para qué los usamos",
        body: (
            <>
                <ul className={listClass}>
                    <li>
                        Gestionar tu cuenta, tus pedidos, los pagos y los
                        envíos (necesario para cumplir la compra).
                    </li>
                    <li>
                        Responder tus mensajes y atender cambios, devoluciones
                        y garantías.
                    </li>
                    <li>
                        Cumplir obligaciones legales, como las tributarias y
                        las de la Ley del Consumidor.
                    </li>
                    <li>
                        Prevenir fraudes y mantener el sitio seguro.
                    </li>
                    <li>
                        Enviarte el newsletter, solo si te suscribiste (tu
                        consentimiento).
                    </li>
                </ul>
                <p>
                    No vendemos ni arrendamos tus datos, y no los usamos para
                    publicidad de terceros.
                </p>
            </>
        ),
    },
    {
        id: "terceros",
        title: "Con quién los compartimos",
        body: (
            <>
                <p>
                    Solo con los servicios que necesitamos para operar la
                    tienda, y solo los datos que cada uno requiere:
                </p>
                <ul className={listClass}>
                    <li>
                        <span className="text-white">Supabase:</span> base de
                        datos e inicio de sesión. Sus servidores están en São
                        Paulo, Brasil.
                    </li>
                    <li>
                        <span className="text-white">Flow (flow.cl):</span>{" "}
                        procesa los pagos. Recibe tu correo y el monto; los
                        datos de tu tarjeta los ingresas directamente en Flow.
                    </li>
                    <li>
                        <span className="text-white">Chilenvíos</span> y el
                        transportista: nombre, RUT, teléfono y dirección de
                        quien recibe, para despachar el pedido.
                    </li>
                    <li>
                        <span className="text-white">Cloudflare:</span>{" "}
                        aloja el sitio; recibe datos técnicos de la conexión,
                        como tu dirección IP.
                    </li>
                    <li>
                        <span className="text-white">Google:</span> sirve
                        las tipografías del sitio (recibe tu IP) y aloja
                        nuestro correo, si nos escribes.
                    </li>
                </ul>
                <p>
                    Algunos de estos servicios guardan datos fuera de Chile
                    (por ejemplo, en Brasil o Estados Unidos). Solo usamos
                    proveedores que aplican medidas de seguridad adecuadas.
                    También podemos entregar datos a autoridades cuando la
                    ley lo exija.
                </p>
            </>
        ),
    },
    {
        id: "plazos",
        title: "Cuánto tiempo los guardamos",
        body: (
            <ul className={listClass}>
                <li>
                    Cuenta, direcciones y favoritos: mientras tengas tu
                    cuenta.
                </li>
                <li>
                    Pedidos: el tiempo que exigen las leyes tributarias y
                    del consumidor (hasta 6 años), aunque elimines tu cuenta.
                </li>
                <li>
                    Mensajes de contacto: el tiempo necesario para atender tu
                    consulta.
                </li>
                <li>Newsletter: hasta que te des de baja.</li>
            </ul>
        ),
    },
    {
        id: "derechos",
        title: "Tus derechos",
        body: (
            <>
                <p>
                    Puedes pedir en cualquier momento{" "}
                    <span className="text-white">
                        acceso, rectificación, supresión, oposición,
                        portabilidad
                    </span>{" "}
                    o <span className="text-white">bloqueo</span> de tus
                    datos, y retirar tu consentimiento para el newsletter.
                </p>
                <p>
                    Escríbenos a <span className="text-white">{email}</span>{" "}
                    desde el correo de tu cuenta indicando qué necesitas. Te
                    respondemos dentro de los plazos legales. Tus datos de
                    perfil y direcciones también los puedes editar en{" "}
                    <Link to="/mi-cuenta" className="er-help-link">
                        Mi cuenta
                    </Link>
                    .
                </p>
                <p>
                    Si no quedas conforme con nuestra respuesta, puedes
                    reclamar ante la Agencia de Protección de Datos
                    Personales.
                </p>
            </>
        ),
    },
    {
        id: "newsletter",
        title: "Newsletter",
        body: (
            <p>
                Solo te escribimos si te suscribiste. Puedes darte de baja
                cuando quieras con el enlace que va al final de cada correo,
                en{" "}
                <Link to="/newsletter/baja" className="er-help-link">
                    esta página
                </Link>{" "}
                o escribiéndonos a{" "}
                <span className="text-white">{email}</span>. Tu correo se
                borra de la lista al instante.
            </p>
        ),
    },
    {
        id: "cookies",
        title: "Cookies y almacenamiento",
        body: (
            <>
                <p>
                    NetRunner no usa cookies de seguimiento, analítica ni
                    publicidad. Solo guardamos en tu navegador lo
                    estrictamente necesario para que el sitio funcione:
                </p>
                <ul className={listClass}>
                    <li>Tu sesión, para que no tengas que volver a entrar.</li>
                    <li>Los productos de tu carrito.</li>
                </ul>
                <p>
                    Si algún día agregamos herramientas de analítica o
                    publicidad, te pediremos tu consentimiento antes de
                    activarlas.
                </p>
            </>
        ),
    },
    {
        id: "seguridad",
        title: "Seguridad",
        body: (
            <p>
                El sitio funciona solo con conexión cifrada (HTTPS), las
                contraseñas se guardan cifradas y cada cliente solo puede ver
                sus propios datos. Si ocurriera un incidente que afecte tus
                datos, te avisaremos y lo informaremos a la autoridad según
                exige la ley.
            </p>
        ),
    },
    {
        id: "menores",
        title: "Menores de edad",
        body: (
            <p>
                Si tienes menos de 14 años, necesitas la autorización de tu
                madre, padre o tutor para crear una cuenta o suscribirte.
            </p>
        ),
    },
    {
        id: "cambios",
        title: "Cambios a esta política",
        body: (
            <p>
                Si cambiamos esta política, actualizaremos la fecha de arriba.
                Si el cambio es importante, te avisaremos por correo o en el
                sitio.
            </p>
        ),
    },
];

export const PrivacyPage = () => {
    return (
        <HelpShell
            code="Privacidad"
            title="Política de"
            highlight="privacidad"
            description="Qué datos guardamos, para qué y cómo puedes controlarlos"
        >
            <LegalSections
                updatedAt={UPDATED_AT}
                sections={sections}
                related={{
                    name: "los Términos y condiciones",
                    href: "/terminos-y-condiciones",
                }}
            />
        </HelpShell>
    );
};
