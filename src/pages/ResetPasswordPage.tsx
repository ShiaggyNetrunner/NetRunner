import {
    useEffect,
    useState,
} from "react";

import {
    Eye,
    EyeOff,
    LockKeyhole,
    ShieldCheck,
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
    resetPasswordSchema,
    type ResetPasswordFormData,
} from "../schemas/reset-password.schema";

export const ResetPasswordPage = () => {
    const navigate = useNavigate();

    const [
        showPassword,
        setShowPassword,
    ] = useState(false);

    const [
        showConfirmPassword,
        setShowConfirmPassword,
    ] = useState(false);

    const [
        isCheckingSession,
        setIsCheckingSession,
    ] = useState(true);

    const [
        hasRecoverySession,
        setHasRecoverySession,
    ] = useState(false);

    const {
        register,
        handleSubmit,

        formState: {
            errors,
            isSubmitting,
        },
    } = useForm<ResetPasswordFormData>({
        resolver:
            zodResolver(
                resetPasswordSchema
            ),

        defaultValues: {
            password: "",
            confirmPassword: "",
        },
    });

    // =====================================================
    // COMPROBAR SESIÓN DE RECUPERACIÓN
    // =====================================================

    useEffect(() => {
        const checkSession = async () => {
            const {
                data: {
                    session,
                },
            } =
                await supabase.auth.getSession();

            setHasRecoverySession(
                Boolean(session)
            );

            setIsCheckingSession(false);
        };

        void checkSession();

        const {
            data: {
                subscription,
            },
        } =
            supabase.auth.onAuthStateChange(
                (
                    event,
                    session
                ) => {
                    if (
                        event ===
                            "PASSWORD_RECOVERY" ||
                        session
                    ) {
                        setHasRecoverySession(
                            true
                        );

                        setIsCheckingSession(
                            false
                        );
                    }
                }
            );

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    // =====================================================
    // ACTUALIZAR CONTRASEÑA
    // =====================================================

    const onSubmit = async (
        data: ResetPasswordFormData
    ) => {
        try {
            const { error } =
                await supabase.auth.updateUser(
                    {
                        password:
                            data.password,
                    }
                );

            if (error) {
                throw error;
            }

            toast.success(
                "Contraseña actualizada correctamente."
            );

            navigate("/login");
        } catch (error) {
            console.error(
                "Error actualizando contraseña:",
                error
            );

            toast.error(
                "No se pudo actualizar la contraseña."
            );
        }
    };

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isCheckingSession) {
        return (
            <section className="min-h-[calc(100vh-100px)] bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 text-center lg:px-12">
                    <p className="text-sm text-gray-400">
                        Verificando enlace de
                        recuperación...
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // ENLACE INVÁLIDO
    // =====================================================

    if (!hasRecoverySession) {
        return (
            <section className="min-h-[calc(100vh-100px)] bg-[#080B0D] py-16 text-white">
                <div className="mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">

                    <div className="w-full max-w-md border border-white/10 bg-[#101416] p-8 text-center">

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                            Enlace inválido
                        </p>

                        <h1 className="mt-3 text-2xl font-black uppercase">
                            No podemos restablecer la
                            contraseña
                        </h1>

                        <p className="mt-4 text-sm leading-6 text-gray-400">
                            El enlace puede haber
                            expirado o ya haber sido
                            utilizado.
                        </p>

                        <Link
                            to="/recuperar-password"
                            className="mt-7 inline-flex bg-yellow-400 px-6 py-3 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                        >
                            Solicitar nuevo enlace
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // FORMULARIO
    // =====================================================

    return (
        <section className="min-h-[calc(100vh-100px)] bg-[#080B0D] py-12 text-white sm:py-16">
            <div className="mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">

                <div className="w-full max-w-md">

                    <div className="mb-8 text-center">

                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center border border-yellow-400/30 bg-yellow-400/5">
                            <ShieldCheck
                                size={25}
                                className="text-yellow-400"
                            />
                        </div>

                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Seguridad NetRunner
                        </p>

                        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                            Nueva{" "}
                            <span className="text-yellow-400">
                                contraseña
                            </span>
                        </h1>

                        <p className="mt-4 text-sm leading-6 text-gray-400">
                            Ingresa una nueva
                            contraseña para proteger
                            tu cuenta.
                        </p>
                    </div>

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
                            {/* Nueva contraseña */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                >
                                    Nueva contraseña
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

                            {/* Confirmar */}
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
                                        aria-label={
                                            showConfirmPassword
                                                ? "Ocultar contraseña"
                                                : "Mostrar contraseña"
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

                            <button
                                type="submit"
                                disabled={
                                    isSubmitting
                                }
                                className="flex w-full items-center justify-center bg-yellow-400 px-5 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-yellow-400/50"
                            >
                                {isSubmitting
                                    ? "Actualizando..."
                                    : "Restablecer contraseña"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};