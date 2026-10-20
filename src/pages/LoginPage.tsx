import { useState } from "react";

import {
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    LogIn,
} from "lucide-react";

import {
    Link,
    useNavigate,
} from "react-router-dom";

import {
    useForm,
} from "react-hook-form";

import {
    zodResolver,
} from "@hookform/resolvers/zod";

import toast from "react-hot-toast";

import { supabase } from "../utils/client";

import {
    loginSchema,
    type LoginFormData,
} from "../schemas/login.schema";

export const LoginPage = () => {
    const navigate = useNavigate();

    const [
        showPassword,
        setShowPassword,
    ] = useState(false);

    const {
        register,
        handleSubmit,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm<LoginFormData>({
        resolver:
            zodResolver(
                loginSchema
            ),

        defaultValues: {
            email: "",
            password: "",
        },
    });

    // =====================================================
    // INICIAR SESIÓN
    // =====================================================

    const onSubmit = async (
        data: LoginFormData
    ) => {
        try {
            const {
                error,
            } =
                await supabase.auth.signInWithPassword(
                    {
                        email:
                            data.email
                                .trim()
                                .toLowerCase(),

                        password:
                            data.password,
                    }
                );

            if (error) {
                if (
                    error.message
                        .toLowerCase()
                        .includes(
                            "invalid login credentials"
                        )
                ) {
                    toast.error(
                        "Correo o contraseña incorrectos."
                    );

                    return;
                }

                throw error;
            }

            toast.success(
                "Sesión iniciada correctamente"
            );

            navigate("/");
        } catch (error) {
            console.error(
                "Error iniciando sesión:",
                error
            );

            toast.error(
                "No se pudo iniciar sesión."
            );
        }
    };

    return (
        <section className="min-h-[calc(100vh-100px)] bg-[#080B0D] py-12 text-white sm:py-16">
            <div className="mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">

                <div className="w-full max-w-md">

                    {/* Encabezado */}
                    <div className="mb-8 text-center">

                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            NetRunner
                        </p>

                        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                            Iniciar{" "}
                            <span className="text-yellow-400">
                                sesión
                            </span>
                        </h1>

                        <p className="mt-4 text-sm leading-6 text-gray-400">
                            Accede a tu cuenta para
                            revisar tus pedidos,
                            direcciones y administrar
                            tus compras.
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
                            {/* Correo */}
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

                            {/* Contraseña */}
                            <div>

                                <div className="mb-2 flex items-center justify-between gap-4">

                                    <label
                                        htmlFor="password"
                                        className="text-xs font-bold uppercase tracking-wider text-gray-400"
                                    >
                                        Contraseña
                                    </label>

                                    <Link
                                        to="/recuperar-password"
                                        className="text-xs font-bold text-yellow-400 transition-colors hover:text-yellow-300"
                                    >
                                        ¿Olvidaste tu
                                        contraseña?
                                    </Link>
                                </div>

                                <div
                                    className={`flex items-center gap-3 border bg-[#080B0D] px-4 transition-colors focus-within:border-yellow-400 ${
                                        errors.password
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                >
                                    <LockKeyhole
                                        size={18}
                                        className="shrink-0 text-gray-500"
                                    />

                                    <input
                                        id="password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        {...register(
                                            "password"
                                        )}
                                        placeholder="Tu contraseña"
                                        autoComplete="current-password"
                                        className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                (
                                                    current
                                                ) =>
                                                    !current
                                            )
                                        }
                                        aria-label={
                                            showPassword
                                                ? "Ocultar contraseña"
                                                : "Mostrar contraseña"
                                        }
                                        className="text-gray-500 transition-colors hover:text-yellow-400"
                                    >
                                        {showPassword ? (
                                            <EyeOff
                                                size={
                                                    18
                                                }
                                            />
                                        ) : (
                                            <Eye
                                                size={
                                                    18
                                                }
                                            />
                                        )}
                                    </button>
                                </div>

                                {errors.password && (
                                    <p className="mt-2 text-xs font-medium text-red-400">
                                        {
                                            errors
                                                .password
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* Login */}
                            <button
                                type="submit"
                                disabled={
                                    isSubmitting
                                }
                                className="flex w-full items-center justify-center gap-2 bg-yellow-400 px-5 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-yellow-400/50"
                            >
                                <LogIn
                                    size={18}
                                />

                                {isSubmitting
                                    ? "Ingresando..."
                                    : "Iniciar sesión"}
                            </button>
                        </form>

                        {/* Registro */}
                        <div className="mt-6 border-t border-white/10 pt-6 text-center">

                            <p className="text-sm text-gray-500">
                                ¿Todavía no tienes una
                                cuenta?
                            </p>

                            <Link
                                to="/registro"
                                className="mt-2 inline-block text-sm font-bold text-yellow-400 transition-colors hover:text-yellow-300"
                            >
                                Crear cuenta
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};