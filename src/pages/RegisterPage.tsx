import { useState } from "react";

import {
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    UserPlus,
    UserRound,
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
    registerSchema,
    type RegisterFormData,
} from "../schemas/register.schema";

export const RegisterPage = () => {
    const navigate = useNavigate();

    const [
        showPassword,
        setShowPassword,
    ] = useState(false);

    const [
        showConfirmPassword,
        setShowConfirmPassword,
    ] = useState(false);

    const {
        register,
        handleSubmit,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm<RegisterFormData>({
        resolver:
            zodResolver(
                registerSchema
            ),

        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    // =====================================================
    // REGISTRO
    // =====================================================

    const onSubmit = async (
        data: RegisterFormData
    ) => {
        try {
            const {
                data: authData,
                error,
            } =
                await supabase.auth.signUp(
                    {
                        email:
                            data.email
                                .trim()
                                .toLowerCase(),

                        password:
                            data.password,

                        options: {
                            data: {
                                first_name:
                                    data.firstName.trim(),

                                last_name:
                                    data.lastName.trim(),
                            },
                        },
                    }
                );

            if (error) {
                throw error;
            }

            if (authData.session) {
                toast.success(
                    "Cuenta creada correctamente"
                );

                navigate("/");

                return;
            }

            toast.success(
                "Cuenta creada. Revisa tu correo para confirmar tu cuenta."
            );

            navigate("/login");
        } catch (error) {
            console.error(
                "Error registrando usuario:",
                error
            );

            toast.error(
                "No se pudo crear la cuenta."
            );
        }
    };

    return (
        <section className="min-h-[calc(100vh-100px)] bg-[#080B0D] py-12 text-white sm:py-16">
            <div className="mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">

                <div className="w-full max-w-xl">

                    {/* Encabezado */}
                    <div className="mb-8 text-center">

                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Únete a NetRunner
                        </p>

                        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                            Crear{" "}
                            <span className="text-yellow-400">
                                cuenta
                            </span>
                        </h1>

                        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-gray-400">
                            Crea tu cuenta para
                            administrar tus compras,
                            direcciones y pedidos.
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
                            {/* Nombre y apellido */}
                            <div className="grid gap-5 sm:grid-cols-2">

                                {/* Nombre */}
                                <div>
                                    <label
                                        htmlFor="firstName"
                                        className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                    >
                                        Nombre
                                    </label>

                                    <div
                                        className={`flex items-center gap-3 border bg-[#080B0D] px-4 transition-colors focus-within:border-yellow-400 ${
                                            errors.firstName
                                                ? "border-red-400/70"
                                                : "border-white/10"
                                        }`}
                                    >
                                        <UserRound
                                            size={
                                                18
                                            }
                                            className="shrink-0 text-gray-500"
                                        />

                                        <input
                                            id="firstName"
                                            type="text"
                                            {...register(
                                                "firstName"
                                            )}
                                            placeholder="Nombre"
                                            autoComplete="given-name"
                                            className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                        />
                                    </div>

                                    {errors.firstName && (
                                        <p className="mt-2 text-xs font-medium text-red-400">
                                            {
                                                errors
                                                    .firstName
                                                    .message
                                            }
                                        </p>
                                    )}
                                </div>

                                {/* Apellido */}
                                <div>
                                    <label
                                        htmlFor="lastName"
                                        className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                    >
                                        Apellido
                                    </label>

                                    <div
                                        className={`flex items-center gap-3 border bg-[#080B0D] px-4 transition-colors focus-within:border-yellow-400 ${
                                            errors.lastName
                                                ? "border-red-400/70"
                                                : "border-white/10"
                                        }`}
                                    >
                                        <UserRound
                                            size={
                                                18
                                            }
                                            className="shrink-0 text-gray-500"
                                        />

                                        <input
                                            id="lastName"
                                            type="text"
                                            {...register(
                                                "lastName"
                                            )}
                                            placeholder="Apellido"
                                            autoComplete="family-name"
                                            className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                        />
                                    </div>

                                    {errors.lastName && (
                                        <p className="mt-2 text-xs font-medium text-red-400">
                                            {
                                                errors
                                                    .lastName
                                                    .message
                                            }
                                        </p>
                                    )}
                                </div>
                            </div>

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
                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                >
                                    Contraseña
                                </label>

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
                                        placeholder="Mínimo 8 caracteres"
                                        autoComplete="new-password"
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

                            {/* Confirmar contraseña */}
                            <div>
                                <label
                                    htmlFor="confirmPassword"
                                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                >
                                    Confirmar contraseña
                                </label>

                                <div
                                    className={`flex items-center gap-3 border bg-[#080B0D] px-4 transition-colors focus-within:border-yellow-400 ${
                                        errors.confirmPassword
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                >
                                    <LockKeyhole
                                        size={18}
                                        className="shrink-0 text-gray-500"
                                    />

                                    <input
                                        id="confirmPassword"
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        {...register(
                                            "confirmPassword"
                                        )}
                                        placeholder="Repite tu contraseña"
                                        autoComplete="new-password"
                                        className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                (
                                                    current
                                                ) =>
                                                    !current
                                            )
                                        }
                                        className="text-gray-500 transition-colors hover:text-yellow-400"
                                    >
                                        {showConfirmPassword ? (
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

                                {errors.confirmPassword && (
                                    <p className="mt-2 text-xs font-medium text-red-400">
                                        {
                                            errors
                                                .confirmPassword
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* Botón */}
                            <button
                                type="submit"
                                disabled={
                                    isSubmitting
                                }
                                className="flex w-full items-center justify-center gap-2 bg-yellow-400 px-5 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-yellow-400/50"
                            >
                                <UserPlus
                                    size={18}
                                />

                                {isSubmitting
                                    ? "Creando cuenta..."
                                    : "Crear cuenta"}
                            </button>
                        </form>

                        {/* Login */}
                        <div className="mt-6 border-t border-white/10 pt-6 text-center">

                            <p className="text-sm text-gray-500">
                                ¿Ya tienes una cuenta?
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