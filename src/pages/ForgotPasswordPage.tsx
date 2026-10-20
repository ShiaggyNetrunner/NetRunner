import {
    ArrowLeft,
    Mail,
    Send,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
    useForm,
} from "react-hook-form";

import {
    zodResolver,
} from "@hookform/resolvers/zod";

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

        formState: {
            errors,
            isSubmitting,
        },
    } = useForm<ForgotPasswordFormData>({
        resolver:
            zodResolver(
                forgotPasswordSchema
            ),

        defaultValues: {
            email: "",
        },
    });

    // =====================================================
    // ENVIAR CORREO
    // =====================================================

    const onSubmit = async (
        data: ForgotPasswordFormData
    ) => {
        try {
            const { error } =
                await supabase.auth.resetPasswordForEmail(
                    data.email
                        .trim()
                        .toLowerCase(),

                    {
                        redirectTo: `${window.location.origin}/restablecer-password`,
                    }
                );

            if (error) {
                throw error;
            }

            toast.success(
                "Revisa tu correo para restablecer tu contraseña."
            );

            reset();
        } catch (error) {
            console.error(
                "Error recuperando contraseña:",
                error
            );

            toast.error(
                "No se pudo enviar el correo de recuperación."
            );
        }
    };

    return (
        <section className="min-h-[calc(100vh-100px)] bg-[#080B0D] py-12 text-white sm:py-16">
            <div className="mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">

                <div className="w-full max-w-md">

                    {/* Volver */}
                    <Link
                        to="/login"
                        className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400"
                    >
                        <ArrowLeft size={16} />

                        Volver al login
                    </Link>

                    {/* Encabezado */}
                    <div className="mb-8 text-center">

                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Recuperación de cuenta
                        </p>

                        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                            Recuperar{" "}
                            <span className="text-yellow-400">
                                contraseña
                            </span>
                        </h1>

                        <p className="mt-4 text-sm leading-6 text-gray-400">
                            Ingresa el correo asociado
                            a tu cuenta NetRunner y te
                            enviaremos un enlace para
                            crear una nueva contraseña.
                        </p>
                    </div>

                    {/* Formulario */}
                    <div className="border border-white/10 bg-[#101416] p-6 sm:p-8">

                        <form
                            onSubmit={
                                handleSubmit(
                                    onSubmit
                                )
                            }
                            noValidate
                            className="space-y-5"
                        >
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                >
                                    Correo electrónico
                                </label>

                                <div
                                    className={`flex items-center gap-3 border bg-[#080B0D] px-4 transition-colors focus-within:border-yellow-400 ${
                                        errors.email
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                >
                                    <Mail
                                        size={18}
                                        className="shrink-0 text-gray-500"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        {...register(
                                            "email"
                                        )}
                                        placeholder="correo@ejemplo.com"
                                        autoComplete="email"
                                        className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                    />
                                </div>

                                {errors.email && (
                                    <p className="mt-2 text-xs font-medium text-red-400">
                                        {
                                            errors
                                                .email
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={
                                    isSubmitting
                                }
                                className="flex w-full items-center justify-center gap-2 bg-yellow-400 px-5 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-yellow-400/50"
                            >
                                <Send
                                    size={18}
                                />

                                {isSubmitting
                                    ? "Enviando..."
                                    : "Enviar enlace"}
                            </button>
                        </form>

                        <div className="mt-6 border-t border-white/10 pt-6 text-center">

                            <p className="text-sm text-gray-500">
                                ¿Recordaste tu
                                contraseña?
                            </p>

                            <Link
                                to="/login"
                                className="mt-2 inline-block text-sm font-bold text-yellow-400 transition-colors hover:text-yellow-300"
                            >
                                Iniciar sesión
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};