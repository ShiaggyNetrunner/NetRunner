import { ArrowLeft, Mail, Send } from "lucide-react";

import { Link } from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";

import { supabase } from "../utils/client";

import {
    forgotPasswordSchema,
    type ForgotPasswordFormData,
} from "../schemas/forgot-password.schema";

// ==========================================
// ESTILOS CYBERPUNK: RECUPERAR CONTRASEÑA
// Autocontenido (clases er-fp-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const forgotStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-fp {
    font-family: 'Rajdhani', sans-serif;
}

.er-fp-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-fp-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 22px) 0,
        100% 22px,
        100% 100%,
        22px 100%,
        0 calc(100% - 22px)
    );
}

.er-fp-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-fp-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

.er-fp-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.2) 0px,
        rgba(0, 0, 0, 0.2) 1px,
        transparent 1px,
        transparent 3px
    );
}

/* Franjas diagonales de fondo */
.er-fp-slash {
    transform: skewX(-20deg);
}

/* Título con glitch */
.er-fp-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-fp-skew 4s infinite steps(1);
}

.er-fp-glitch::before,
.er-fp-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-fp-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-fp-a 3s infinite steps(1);
}

.er-fp-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-fp-b 3.4s infinite steps(1);
}

@keyframes er-fp-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-fp-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-fp-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-fp-blink {
    animation: er-fp-blink 1s infinite steps(1);
}

@keyframes er-fp-blink {
    50% { opacity: 0; }
}

/* Marco de neón del formulario */
.er-fp-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        #fcee0a 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        #00f0ff 100%
    );
}

.er-fp-inner {
    background:
        repeating-linear-gradient(
            0deg,
            rgba(255, 255, 255, 0.015) 0px,
            rgba(255, 255, 255, 0.015) 1px,
            transparent 1px,
            transparent 3px
        ),
        #0d0d16;
}

/* Campo: el borde es un fondo con 1px de padding */
.er-fp-field {
    padding: 1px;
    background: rgba(0, 240, 255, 0.3);
    transition: background 0.15s, filter 0.15s;
}

.er-fp-field:focus-within {
    background: #00f0ff;
    filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.45));
}

.er-fp-field.has-error {
    background: rgba(255, 42, 109, 0.8);
}

.er-fp-field.has-error:focus-within {
    background: #ff2a6d;
    filter: drop-shadow(0 0 8px rgba(255, 42, 109, 0.5));
}

.er-fp-field-inner {
    background: #07070d;
}

/* Botón principal */
.er-fp-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-fp-btn:hover:not(:disabled) {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

.er-fp-btn:disabled {
    background: #2a2a35;
    color: #6b7280;
    cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
    .er-fp-glitch,
    .er-fp-glitch::before,
    .er-fp-glitch::after,
    .er-fp-blink {
        animation: none;
    }

    .er-fp-field {
        transition: none;
    }
}
`;

export const ForgotPasswordPage = () => {
    const {
        register,
        handleSubmit,
        reset,

        formState: { errors, isSubmitting },
    } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordSchema),

        defaultValues: {
            email: "",
        },
    });

    // =====================================================
    // ENVIAR CORREO
    // =====================================================

    const onSubmit = async (data: ForgotPasswordFormData) => {
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(
                data.email.trim().toLowerCase(),

                {
                    redirectTo: `${window.location.origin}/restablecer-password`,
                }
            );

            if (error) {
                throw error;
            }

            toast.success("Revisa tu correo para restablecer tu contraseña.");

            reset();
        } catch (error) {
            console.error("Error recuperando contraseña:", error);

            toast.error("No se pudo enviar el correo de recuperación.");
        }
    };

    return (
        <section className="er-fp relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-12 text-white sm:py-16">
            <style>{forgotStyles}</style>

            {/* Tinte cian a la derecha */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

            {/* Franjas diagonales */}
            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-[10%] hidden w-24 md:block"
            >
                <div className="er-fp-slash h-full w-full border-l border-[#fcee0a]/40 bg-gradient-to-b from-[#fcee0a]/12 to-transparent" />
            </div>

            <div
                aria-hidden="true"
                className="absolute inset-y-0 left-[10%] hidden w-8 md:block"
            >
                <div className="er-fp-slash h-full w-full border-l border-[#00f0ff]/40 bg-gradient-to-b from-[#00f0ff]/12 to-transparent" />
            </div>

            {/* Líneas de escaneo */}
            <div
                aria-hidden="true"
                className="er-fp-scan pointer-events-none absolute inset-0"
            />

            <div className="relative mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">
                <div className="w-full max-w-md">
                    {/* Volver */}
                    <Link
                        to="/login"
                        className="er-fp-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                    >
                        <ArrowLeft size={16} />

                        Volver al login
                    </Link>

                    {/* Encabezado */}
                    <div className="mb-8 text-center">
                        <div className="mb-3 flex items-center justify-center gap-3">
                            <div
                                aria-hidden="true"
                                className="er-fp-hazard h-3 w-12"
                            />

                            <p className="er-fp-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Recuperación de cuenta
                            </p>

                            <div
                                aria-hidden="true"
                                className="er-fp-hazard h-3 w-12"
                            />
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-none tracking-wider sm:text-6xl">
                            Recuperar{" "}
                            <span
                                className="er-fp-glitch text-[#fcee0a]"
                                data-text="contraseña"
                            >
                                contraseña
                            </span>
                        </h1>

                        <p className="er-fp-mono mt-4 text-sm leading-6 text-gray-400">
                            &gt; Ingresa el correo asociado a tu cuenta
                            NetRunner y te enviaremos un enlace para crear una
                            nueva contraseña
                            <span className="er-fp-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    {/* Formulario */}
                    <div className="er-fp-frame er-fp-cut">
                        <div className="er-fp-inner er-fp-cut p-6 sm:p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <p className="er-fp-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Solicitar enlace
                                </p>

                                <span className="er-fp-mono text-[9px] text-gray-600">
                                    AUTH.03
                                </span>
                            </div>

                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate
                                className="space-y-5"
                            >
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="er-fp-mono mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
                                    >
                                        Correo electrónico
                                    </label>

                                    <div
                                        className={`er-fp-field er-fp-cut-sm ${
                                            errors.email ? "has-error" : ""
                                        }`}
                                    >
                                        <div className="er-fp-field-inner er-fp-cut-sm flex items-center gap-3 px-4">
                                            <Mail
                                                size={18}
                                                className="shrink-0 text-[#00f0ff]/70"
                                            />

                                            <input
                                                id="email"
                                                type="email"
                                                {...register("email")}
                                                placeholder="correo@ejemplo.com"
                                                autoComplete="email"
                                                className="er-fp-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {errors.email && (
                                        <p className="er-fp-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]">
                                            // {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="er-fp-btn er-fp-cut-sm flex w-full items-center justify-center gap-2 px-5 py-4 text-xl font-bold uppercase tracking-widest"
                                >
                                    <Send size={18} />

                                    {isSubmitting
                                        ? "Enviando..."
                                        : "Enviar enlace"}
                                </button>
                            </form>

                            <div className="mt-6 border-t border-dashed border-[#00f0ff]/25 pt-6 text-center">
                                <p className="er-fp-mono text-xs uppercase tracking-widest text-gray-500">
                                    ¿Recordaste tu contraseña?
                                </p>

                                <Link
                                    to="/login"
                                    className="mt-2 inline-block text-xl font-bold uppercase tracking-wider text-[#fcee0a] transition-colors hover:text-[#00f0ff]"
                                >
                                    Iniciar sesión →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
