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
        <section className="nr-root relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-12 text-white sm:py-16">
            {/* Tinte cian a la derecha */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

            {/* Franjas diagonales */}
            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-[10%] hidden w-24 md:block"
            >
                <div className="nr-slash h-full w-full border-l border-[#fcee0a]/40 bg-gradient-to-b from-[#fcee0a]/12 to-transparent" />
            </div>

            <div
                aria-hidden="true"
                className="absolute inset-y-0 left-[10%] hidden w-8 md:block"
            >
                <div className="nr-slash h-full w-full border-l border-[#00f0ff]/40 bg-gradient-to-b from-[#00f0ff]/12 to-transparent" />
            </div>

            {/* Líneas de escaneo */}
            <div
                aria-hidden="true"
                className="nr-scan pointer-events-none absolute inset-0"
            />

            <div className="relative mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">
                <div className="w-full max-w-md">
                    {/* Volver */}
                    <Link
                        to="/login"
                        className="nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                    >
                        <ArrowLeft size={16} />

                        Volver al login
                    </Link>

                    {/* Encabezado */}
                    <div className="mb-8 text-center">
                        <div className="mb-3 flex items-center justify-center gap-3">
                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-12"
                            />

                            <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Recuperación de cuenta
                            </p>

                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-12"
                            />
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-none tracking-wider sm:text-6xl">
                            Recuperar{" "}
                            <span
                                className="nr-glitch text-[#fcee0a]"
                                data-text="contraseña"
                            >
                                contraseña
                            </span>
                        </h1>

                        <p className="nr-mono mt-4 text-sm leading-6 text-gray-400">
                            &gt; Ingresa el correo asociado a tu cuenta
                            NetRunner y te enviaremos un enlace para crear una
                            nueva contraseña
                            <span className="nr-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    {/* Formulario */}
                    <div className="nr-frame er-fp-cut">
                        <div className="nr-inner er-fp-cut p-6 sm:p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Solicitar enlace
                                </p>

                                <span className="nr-mono text-[12px] text-gray-600">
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
                                        className="nr-mono mb-2 block text-[12px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
                                    >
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
                                                id="email"
                                                type="email"
                                                {...register("email")}
                                                placeholder="correo@ejemplo.com"
                                                autoComplete="email"
                                                className="nr-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {errors.email && (
                                        <p className="nr-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]">
                                            // {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="nr-btn nr-cut-sm flex w-full items-center justify-center gap-2 px-5 py-4 text-xl font-bold uppercase tracking-widest"
                                >
                                    <Send size={18} />

                                    {isSubmitting
                                        ? "Enviando..."
                                        : "Enviar enlace"}
                                </button>
                            </form>

                            <div className="mt-6 border-t border-dashed border-[#00f0ff]/25 pt-6 text-center">
                                <p className="nr-mono text-xs uppercase tracking-widest text-gray-500">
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
