import { useRef, useState, type FormEvent } from "react";

import toast from "react-hot-toast";

import { Link } from "react-router-dom";

import { z } from "zod";

import { useSubscribeNewsletter } from "../../hooks/contact/useContact";

// ==========================================
// NEWSLETTER
// Guarda el correo en newsletter_subscribers (se ve en
// /admin/mensajes). El campo "website" es una trampa
// para bots: si viene lleno no se guarda nada.
// ==========================================

const emailSchema = z.string().trim().email();

export const Newsletter = () => {
    const subscribe = useSubscribeNewsletter();

    const [email, setEmail] = useState("");

    const [hasError, setHasError] = useState(false);

    const [isDone, setIsDone] = useState(false);

    const honeypotRef = useRef<HTMLInputElement>(null);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!emailSchema.safeParse(email).success) {
            setHasError(true);

            return;
        }

        setHasError(false);

        if (honeypotRef.current?.value) {
            setIsDone(true);

            return;
        }

        try {
            await subscribe.mutateAsync(email);

            toast.success("¡Listo! Ya estás suscrito.");

            setEmail("");

            setIsDone(true);
        } catch (error) {
            console.error(error);

            toast.error("No pudimos suscribirte. Intenta de nuevo.");
        }
    };

    return (
        <section className="nr-root relative isolate shrink-0 overflow-hidden border-y border-[#fcee0a]/60 bg-[#07070d] py-16 text-white sm:py-20">
            {/* Imagen de fondo */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{
                    backgroundImage: "url(/img/newsletter.webp)",
                }}
            />

            {/* Degradado oscuro */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#07070d] via-[#07070d]/95 to-[#07070d]/70" />

            {/* Tinte cian en el extremo derecho */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

            {/* Líneas de escaneo */}
            <div
                aria-hidden="true"
                className="nr-scan pointer-events-none absolute inset-0"
            />

            {/* Franja de peligro superior izquierda */}
            <div
                aria-hidden="true"
                className="nr-hazard absolute left-0 top-0 h-1.5 w-40"
            />

            {/* Contenido */}
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* Texto */}
                    <div>
                        <p className="nr-cut-sm nr-mono mb-4 inline-flex items-center gap-2 bg-[#fcee0a]/10 px-3 py-2 text-xs uppercase tracking-[0.25em] text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                            <span className="h-2 w-2 animate-pulse bg-[#fcee0a] shadow-[0_0_8px_#fcee0a]" />
                            Conéctate a NetRunner
                        </p>

                        <h2 className="mb-5 text-4xl font-bold uppercase leading-[0.95] tracking-wide sm:text-5xl lg:text-6xl">
                            No te pierdas la próxima{" "}
                            <span className="block text-[#fcee0a] [text-shadow:2px_0_#ff2a6d,-2px_0_#00f0ff]">
                                gran jugada.
                            </span>
                        </h2>

                        <p className="max-w-xl border-l-2 border-[#00f0ff]/60 pl-4 text-lg leading-7 text-gray-300">
                            Suscríbete a nuestro boletín y recibe novedades,
                            lanzamientos, promociones y noticias de tus juegos
                            de cartas favoritos directamente en tu correo.
                        </p>
                    </div>

                    {/* Formulario */}
                    <div className="nr-frame nr-cut">
                        <div className="er-news-inner nr-cut p-6 sm:p-8">
                            <div className="mb-2 flex items-start justify-between gap-4">
                                <p className="text-2xl font-bold uppercase tracking-wider">
                                    Únete a la comunidad
                                </p>

                                <span className="nr-mono text-[12px] text-gray-600">
                                    NWS.01
                                </span>
                            </div>

                            <p className="nr-mono mb-6 text-sm leading-6 text-gray-400">
                                &gt; Recibe información exclusiva de NetRunner
                                <span className="nr-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            <form
                                className="relative flex flex-col gap-4"
                                onSubmit={handleSubmit}
                                noValidate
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

                                <label
                                    htmlFor="newsletter-email"
                                    className="nr-mono text-[12px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
                                >
                                    Correo electrónico
                                </label>

                                <input
                                    id="newsletter-email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="tu@correo.com"
                                    value={email}
                                    onChange={(event) => {
                                        setEmail(event.target.value);
                                        setHasError(false);
                                        setIsDone(false);
                                    }}
                                    aria-invalid={hasError}
                                    aria-describedby="newsletter-status"
                                    className="er-news-input nr-mono nr-cut-sm w-full px-4 py-3.5 text-sm"
                                />

                                <p
                                    id="newsletter-status"
                                    aria-live="polite"
                                    className={`nr-mono -mt-1 text-xs uppercase tracking-wider ${
                                        hasError
                                            ? "text-[#ff2a6d]"
                                            : "text-[#00f0ff]"
                                    }`}
                                >
                                    {hasError
                                        ? "// Ingresa un correo válido"
                                        : isDone
                                          ? "// Suscripción confirmada"
                                          : ""}
                                </p>

                                <button
                                    type="submit"
                                    disabled={subscribe.isPending}
                                    className="er-news-btn nr-cut-sm group flex w-full items-center justify-center gap-3 px-5 py-3.5 text-lg font-bold uppercase tracking-widest disabled:opacity-60"
                                >
                                    {subscribe.isPending
                                        ? "Enviando..."
                                        : "Suscribirme"}
                                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                                        →
                                    </span>
                                </button>
                            </form>

                            <p className="nr-mono mt-4 text-xs leading-5 text-gray-500">
                                Sin spam. Solo novedades y contenido que vale
                                la pena. Puedes{" "}
                                <Link
                                    to="/newsletter/baja"
                                    className="er-help-link"
                                >
                                    darte de baja
                                </Link>{" "}
                                cuando quieras. Al suscribirte aceptas nuestra{" "}
                                <Link
                                    to="/politica-de-privacidad"
                                    className="er-help-link"
                                >
                                    Política de privacidad
                                </Link>
                                .
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
