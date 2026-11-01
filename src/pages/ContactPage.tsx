import {
    Mail,
    MessageSquareText,
    Phone,
    Send,
    UserRound,
    type LucideIcon,
} from "lucide-react";

import { useRef } from "react";

import { Link } from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";

import { HelpShell } from "../components/help/HelpShell";

import { contactInfo } from "../constants/contact";

import { useSendContactMessage } from "../hooks/contact/useContact";
import { socialLinks } from "../constants/links";

import {
    contactSchema,
    type ContactFormData,
} from "../schemas/contact.schema";

// ==========================================
// CANALES
// ==========================================

const contactChannels: {
    label: string;
    value: string | null;
    icon: LucideIcon;
}[] = [
    {
        label: "Correo",
        value: contactInfo.email,
        icon: Mail,
    },
    {
        label: "WhatsApp",
        value: contactInfo.whatsapp,
        icon: Phone,
    },
];

const subjects = [
    "Estado de un pedido",
    "Pagos",
    "Envíos",
    "Productos y stock",
    "Otro",
];

export const ContactPage = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
        },
    });

    // =====================================================
    // ENVIAR
    // Se guarda en contact_messages y se lee en
    // /admin/mensajes. El campo "website" está oculto:
    // si viene lleno es un bot y no se guarda nada.
    // =====================================================

    const sendMessage = useSendContactMessage();

    const honeypotRef = useRef<HTMLInputElement>(null);

    const onSubmit = async (data: ContactFormData) => {
        if (honeypotRef.current?.value) {
            reset();

            return;
        }

        try {
            await sendMessage.mutateAsync(data);

            toast.success("Mensaje enviado. Te responderemos a tu correo.");

            reset();
        } catch (error) {
            console.error(error);

            toast.error(
                "No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos por correo."
            );
        }
    };

    const labelClass =
        "nr-mono mb-2 block text-[12px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const errorClass =
        "nr-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]";

    const inputClass =
        "nr-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600";

    return (
        <HelpShell
            code="Contacto"
            title="Hablemos,"
            highlight="netrunner"
            description="¿Dudas con un pedido, un pago o un producto? Escríbenos"
        >
            <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
                {/* ================================= */}
                {/* FORMULARIO */}
                {/* ================================= */}

                <div className="nr-frame nr-cut">
                    <div className="nr-inner nr-cut p-6 sm:p-8">
                        <div className="mb-6 flex items-center justify-between">
                            <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                // Nuevo mensaje
                            </p>

                            <span className="nr-mono text-[12px] text-gray-600">
                                MSG.01
                            </span>
                        </div>

                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            noValidate
                            className="grid gap-5 sm:grid-cols-2"
                        >
                            {/* Trampa para bots: invisible para personas */}
                            <input
                                ref={honeypotRef}
                                type="text"
                                name="website"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="absolute -left-[9999px] h-px w-px opacity-0"
                            />

                            {/* Nombre */}
                            <div>
                                <label htmlFor="contact-name" className={labelClass}>
                                    Nombre
                                </label>

                                <div
                                    className={`nr-field nr-cut-sm ${
                                        errors.name ? "has-error" : ""
                                    }`}
                                >
                                    <div className="nr-field-inner nr-cut-sm flex items-center gap-3 px-4">
                                        <UserRound
                                            size={18}
                                            className="shrink-0 text-[#00f0ff]/70"
                                        />

                                        <input
                                            id="contact-name"
                                            type="text"
                                            {...register("name")}
                                            placeholder="Tu nombre"
                                            autoComplete="name"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                {errors.name && (
                                    <p className={errorClass}>
                                        // {errors.name.message}
                                    </p>
                                )}
                            </div>

                            {/* Correo */}
                            <div>
                                <label htmlFor="contact-email" className={labelClass}>
                                    Correo electrónico
                                </label>

                                <div
                                    className={`nr-field nr-cut-sm ${
                                        errors.email ? "has-error" : ""
                                    }`}
                                >
                                    <div className="nr-field-inner nr-cut-sm flex items-center gap-3 px-4">
                                        <Mail
                                            size={18}
                                            className="shrink-0 text-[#00f0ff]/70"
                                        />

                                        <input
                                            id="contact-email"
                                            type="email"
                                            {...register("email")}
                                            placeholder="correo@ejemplo.com"
                                            autoComplete="email"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                {errors.email && (
                                    <p className={errorClass}>
                                        // {errors.email.message}
                                    </p>
                                )}
                            </div>

                            {/* Motivo */}
                            <div className="sm:col-span-2">
                                <label htmlFor="contact-subject" className={labelClass}>
                                    Motivo
                                </label>

                                <div
                                    className={`nr-field nr-cut-sm ${
                                        errors.subject ? "has-error" : ""
                                    }`}
                                >
                                    <div className="nr-field-inner nr-cut-sm flex items-center gap-3 px-4">
                                        <MessageSquareText
                                            size={18}
                                            className="shrink-0 text-[#00f0ff]/70"
                                        />

                                        <select
                                            id="contact-subject"
                                            {...register("subject")}
                                            className={`${inputClass} cursor-pointer [color-scheme:dark]`}
                                        >
                                            <option value="">
                                                Selecciona un motivo
                                            </option>

                                            {subjects.map((subject) => (
                                                <option
                                                    key={subject}
                                                    value={subject}
                                                >
                                                    {subject}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {errors.subject && (
                                    <p className={errorClass}>
                                        // {errors.subject.message}
                                    </p>
                                )}
                            </div>

                            {/* Mensaje */}
                            <div className="sm:col-span-2">
                                <label htmlFor="contact-message" className={labelClass}>
                                    Mensaje
                                </label>

                                <div
                                    className={`nr-field nr-cut-sm ${
                                        errors.message ? "has-error" : ""
                                    }`}
                                >
                                    <div className="nr-field-inner nr-cut-sm px-4 py-3">
                                        <textarea
                                            id="contact-message"
                                            rows={6}
                                            {...register("message")}
                                            placeholder="Cuéntanos en qué te ayudamos. Si es sobre un pedido, incluye su número."
                                            className="nr-mono w-full resize-none bg-transparent text-sm leading-6 text-white outline-none placeholder:text-gray-600"
                                        />
                                    </div>
                                </div>

                                {errors.message && (
                                    <p className={errorClass}>
                                        // {errors.message.message}
                                    </p>
                                )}
                            </div>

                            <div className="sm:col-span-2">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="nr-btn nr-cut-sm flex w-full items-center justify-center gap-2 px-5 py-4 text-xl font-bold uppercase tracking-widest sm:w-auto"
                                >
                                    <Send size={18} />
                                    {isSubmitting
                                        ? "Enviando..."
                                        : "Enviar mensaje"}
                                </button>

                                <p className="nr-mono mt-3 text-[11px] leading-5 text-gray-500">
                                    Usamos tus datos solo para responderte.
                                    Más en la{" "}
                                    <Link
                                        to="/politica-de-privacidad"
                                        className="er-help-link"
                                    >
                                        Política de privacidad
                                    </Link>
                                    .
                                </p>
                            </div>
                        </form>
                    </div>
                </div>

                {/* ================================= */}
                {/* CANALES Y REDES */}
                {/* ================================= */}

                <aside className="flex flex-col gap-4">
                    <div className="er-help-frame is-cyan nr-cut">
                        <div className="nr-inner nr-cut p-6">
                            <div className="flex items-center justify-between">
                                <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#00f0ff]">
                                    // Canales
                                </p>

                                <span className="nr-mono text-[12px] text-gray-600">
                                    COM.02
                                </span>
                            </div>

                            <ul className="mt-5 flex flex-col gap-4">
                                {contactChannels.map((channel) => {
                                    const Icon = channel.icon;

                                    return (
                                        <li
                                            key={channel.label}
                                            className="flex items-start gap-4"
                                        >
                                            <div className="nr-cut-sm flex h-11 w-11 shrink-0 items-center justify-center bg-[#00f0ff]/10 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.55)]">
                                                <Icon size={18} />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="nr-mono text-[12px] uppercase tracking-[0.2em] text-gray-500">
                                                    {channel.label}
                                                </p>

                                                {channel.value ? (
                                                    <p className="mt-0.5 break-words text-lg font-semibold text-white">
                                                        {channel.value}
                                                    </p>
                                                ) : (
                                                    <p className="nr-mono mt-1 text-sm text-gray-600">
                                                        Próximamente
                                                    </p>
                                                )}
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>

                            <div className="mt-6 border-t border-dashed border-white/10 pt-5">
                                <p className="nr-mono text-[12px] uppercase tracking-[0.2em] text-gray-500">
                                    Redes sociales
                                </p>

                                <div className="mt-3 flex items-center gap-5">
                                    {socialLinks.map((social) => (
                                        <a
                                            key={social.id}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.title}
                                            title={social.title}
                                            className="text-2xl text-[#00f0ff] transition-colors hover:text-[#fcee0a]"
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="nr-cut-sm bg-[#0d0d16] p-5 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.3)]">
                        <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#fcee0a]">
                            // Antes de escribir
                        </p>

                        <p className="nr-mono mt-3 text-sm leading-6 text-gray-400">
                            Muchas dudas ya tienen respuesta en{" "}
                            <Link
                                to="/preguntas-frecuentes"
                                className="er-help-link"
                            >
                                Preguntas frecuentes
                            </Link>{" "}
                            y{" "}
                            <Link to="/envios" className="er-help-link">
                                Envíos
                            </Link>
                            . El estado de tus compras está en{" "}
                            <Link
                                to="/mi-cuenta/pedidos"
                                className="er-help-link"
                            >
                                Mis pedidos
                            </Link>
                            .
                        </p>
                    </div>
                </aside>
            </div>
        </HelpShell>
    );
};
