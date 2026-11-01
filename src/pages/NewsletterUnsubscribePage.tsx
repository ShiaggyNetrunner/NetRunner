import { useState, type FormEvent } from "react";

import { CheckCircle2, MailX } from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";

import toast from "react-hot-toast";

import { z } from "zod";

import { useUnsubscribeNewsletter } from "../hooks/contact/useContact";

// ==========================================
// BAJA DEL NEWSLETTER (/newsletter/baja)
// - Con ?token= (enlace personal): un botón confirma la
//   baja. No se da de baja solo al abrir la página, porque
//   los antivirus de correo abren los enlaces solos.
// - Sin token (enlace genérico de los envíos a mano):
//   se ingresa el correo.
// Mismo diseño que las páginas de resultado del pago.
// ==========================================

const emailSchema = z.string().trim().email();

export const NewsletterUnsubscribePage = () => {
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [email, setEmail] = useState("");
    const [hasError, setHasError] = useState(false);
    const [isDone, setIsDone] = useState(false);

    const unsubscribe = useUnsubscribeNewsletter();

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!token && !emailSchema.safeParse(email).success) {
            setHasError(true);
            return;
        }

        unsubscribe.mutate(token ? { token } : { email }, {
            onSuccess: () => setIsDone(true),
            onError: (error) => {
                console.error(error);
                toast.error("No pudimos procesar la baja. Intenta de nuevo.");
            },
        });
    };

    const Icon = isDone ? CheckCircle2 : MailX;

    return (
        <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
            <div className="mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">
                <div className="er-pay-frame is-cyan nr-cut w-full max-w-xl">
                    <div className="nr-inner nr-cut flex flex-col items-center p-8 text-center sm:p-10">
                        <div className="er-pay-icon nr-cut-sm flex h-[72px] w-[72px] items-center justify-center">
                            <Icon size={36} />
                        </div>

                        <p className="nr-mono er-pay-accent mt-6 text-[11px] uppercase tracking-[0.35em]">
                            Newsletter
                        </p>

                        <h1 className="mt-3 text-4xl font-bold uppercase leading-none tracking-wider sm:text-[42px]">
                            {isDone ? "Baja " : "Darse de "}
                            <span
                                className="er-pay-glitch"
                                data-text={isDone ? "confirmada" : "baja"}
                            >
                                {isDone ? "confirmada" : "baja"}
                            </span>
                        </h1>

                        <p className="nr-mono mt-4 max-w-md text-[13px] leading-7 text-gray-400">
                            &gt;{" "}
                            {isDone
                                ? "Ya no recibirás nuestro newsletter. Si cambias de opinión, puedes suscribirte otra vez desde el inicio."
                                : token
                                  ? "Confirma y dejarás de recibir nuestro newsletter."
                                  : "Ingresa el correo con que te suscribiste y dejarás de recibir nuestro newsletter."}
                            <span className="nr-blink er-pay-accent">_</span>
                        </p>

                        {!isDone && (
                            <form
                                onSubmit={handleSubmit}
                                noValidate
                                className="mt-7 flex w-full flex-col gap-3 text-left"
                            >
                                {!token && (
                                    <>
                                        <label
                                            htmlFor="unsubscribe-email"
                                            className="nr-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
                                        >
                                            Correo electrónico
                                        </label>

                                        <input
                                            id="unsubscribe-email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            placeholder="tu@correo.com"
                                            value={email}
                                            onChange={(event) => {
                                                setEmail(event.target.value);
                                                setHasError(false);
                                            }}
                                            aria-invalid={hasError}
                                            aria-describedby="unsubscribe-status"
                                            className="er-news-input nr-mono nr-cut-sm w-full px-4 py-3.5 text-sm"
                                        />

                                        <p
                                            id="unsubscribe-status"
                                            aria-live="polite"
                                            className="nr-mono -mt-1 min-h-4 text-xs uppercase tracking-wider text-[#ff2a6d]"
                                        >
                                            {hasError
                                                ? "// Ingresa un correo válido"
                                                : ""}
                                        </p>
                                    </>
                                )}

                                <button
                                    type="submit"
                                    disabled={unsubscribe.isPending}
                                    className="er-pay-btn nr-cut-sm inline-flex items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest disabled:opacity-60"
                                >
                                    {unsubscribe.isPending
                                        ? "Procesando..."
                                        : "Confirmar baja"}
                                </button>
                            </form>
                        )}

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                            <Link
                                to="/"
                                className="er-pay-ghost nr-cut-sm inline-flex"
                            >
                                <span className="nr-cut-sm inline-flex w-full items-center justify-center px-6 py-3 text-lg font-bold uppercase tracking-widest">
                                    Volver al inicio
                                </span>
                            </Link>
                        </div>

                        <p className="nr-mono mt-6 text-[11px] leading-5 text-gray-500">
                            Más información en la{" "}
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
        </section>
    );
};
