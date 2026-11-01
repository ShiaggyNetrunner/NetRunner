import { useEffect, useState, type ReactNode } from "react";

import { Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";

import { supabase } from "../utils/client";

import {
    resetPasswordSchema,
    type ResetPasswordFormData,
} from "../schemas/reset-password.schema";

// ==========================================
// COMPONENTES DE APOYO
// ==========================================

const Field = ({
    label,
    htmlFor,
    error,
    children,
}: {
    label: string;
    htmlFor: string;
    error?: string;
    children: ReactNode;
}) => (
    <div>
        <label
            htmlFor={htmlFor}
            className="nr-mono mb-2 block text-[12px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
        >
            {label}
        </label>

        <div className={`nr-field nr-cut-sm ${error ? "has-error" : ""}`}>
            <div className="nr-field-inner nr-cut-sm flex items-center gap-3 px-4">
                <LockKeyhole
                    size={18}
                    className="shrink-0 text-[#00f0ff]/70"
                />

                {children}
            </div>
        </div>

        {error && (
            <p className="nr-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]">
                // {error}
            </p>
        )}
    </div>
);

const inputClass =
    "nr-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600";

/* Fondo compartido por los tres estados */
const Backdrop = () => (
    <>
        <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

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

        <div
            aria-hidden="true"
            className="nr-scan pointer-events-none absolute inset-0"
        />
    </>
);

export const ResetPasswordPage = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [isCheckingSession, setIsCheckingSession] = useState(true);

    const [hasRecoverySession, setHasRecoverySession] = useState(false);

    const {
        register,
        handleSubmit,

        formState: { errors, isSubmitting },
    } = useForm<ResetPasswordFormData>({
        resolver: zodResolver(resetPasswordSchema),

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
                data: { session },
            } = await supabase.auth.getSession();

            setHasRecoverySession(Boolean(session));

            setIsCheckingSession(false);
        };

        void checkSession();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === "PASSWORD_RECOVERY" || session) {
                setHasRecoverySession(true);

                setIsCheckingSession(false);
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    // =====================================================
    // ACTUALIZAR CONTRASEÑA
    // =====================================================

    const onSubmit = async (data: ResetPasswordFormData) => {
        try {
            const { error } = await supabase.auth.updateUser({
                password: data.password,
            });

            if (error) {
                throw error;
            }

            toast.success("Contraseña actualizada correctamente.");

            navigate("/login");
        } catch (error) {
            console.error("Error actualizando contraseña:", error);

            // Con "Secure password change" activo en Supabase, una
            // sesión antigua no puede cambiar la contraseña sin
            // volver a autenticarse: se usa el enlace del correo.
            const code =
                error && typeof error === "object" && "code" in error
                    ? error.code
                    : null;

            toast.error(
                code === "reauthentication_needed"
                    ? "Por seguridad, pide un nuevo enlace de recuperación desde \"¿Olvidaste tu contraseña?\"."
                    : "No se pudo actualizar la contraseña."
            );
        }
    };

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isCheckingSession) {
        return (
            <section className="nr-root relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-16 text-white">
                <Backdrop />

                <div className="relative mx-auto w-full max-w-[1600px] px-5 text-center lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Verificando enlace de recuperación
                        <span className="nr-blink">_</span>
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
            <section className="nr-root relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-16 text-white">
                <Backdrop />

                <div className="relative mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">
                    <div className="er-rp-frame is-pink er-rp-cut w-full max-w-md">
                        <div className="nr-inner er-rp-cut p-8 text-center">
                            <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Enlace inválido
                            </p>

                            <h1 className="mt-3 text-3xl font-bold uppercase leading-tight tracking-wider">
                                No podemos restablecer la contraseña
                            </h1>

                            <p className="nr-mono mt-4 text-sm leading-6 text-gray-400">
                                &gt; El enlace puede haber expirado o ya haber
                                sido utilizado
                                <span className="nr-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            <Link
                                to="/recuperar-password"
                                className="nr-btn nr-cut-sm mt-7 inline-flex px-6 py-3 text-lg font-bold uppercase tracking-widest"
                            >
                                Solicitar nuevo enlace
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // FORMULARIO
    // =====================================================

    return (
        <section className="nr-root relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-12 text-white sm:py-16">
            <Backdrop />

            <div className="relative mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">
                <div className="w-full max-w-md">
                    <div className="mb-8 text-center">
                        <div className="nr-cut-sm mx-auto mb-5 flex h-14 w-14 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                            <ShieldCheck size={25} className="text-[#fcee0a]" />
                        </div>

                        <div className="mb-3 flex items-center justify-center gap-3">
                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-12"
                            />

                            <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Seguridad NetRunner
                            </p>

                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-12"
                            />
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-none tracking-wider sm:text-6xl">
                            Nueva{" "}
                            <span
                                className="nr-glitch text-[#fcee0a]"
                                data-text="contraseña"
                            >
                                contraseña
                            </span>
                        </h1>

                        <p className="nr-mono mt-4 text-sm leading-6 text-gray-400">
                            &gt; Ingresa una nueva contraseña para proteger tu
                            cuenta
                            <span className="nr-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    <div className="er-rp-frame er-rp-cut">
                        <div className="nr-inner er-rp-cut p-6 sm:p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Restablecer acceso
                                </p>

                                <span className="nr-mono text-[12px] text-gray-600">
                                    AUTH.04
                                </span>
                            </div>

                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate
                                className="space-y-5"
                            >
                                {/* Nueva contraseña */}
                                <Field
                                    label="Nueva contraseña"
                                    htmlFor="password"
                                    error={errors.password?.message}
                                >
                                    <input
                                        id="password"
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        {...register("password")}
                                        placeholder="Mínimo 8 caracteres"
                                        autoComplete="new-password"
                                        className={inputClass}
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                (current) => !current
                                            )
                                        }
                                        aria-label={
                                            showPassword
                                                ? "Ocultar contraseña"
                                                : "Mostrar contraseña"
                                        }
                                        className="text-gray-500 transition-colors hover:text-[#fcee0a]"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </Field>

                                {/* Confirmar */}
                                <Field
                                    label="Confirmar contraseña"
                                    htmlFor="confirmPassword"
                                    error={errors.confirmPassword?.message}
                                >
                                    <input
                                        id="confirmPassword"
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        {...register("confirmPassword")}
                                        placeholder="Repite tu contraseña"
                                        autoComplete="new-password"
                                        className={inputClass}
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                (current) => !current
                                            )
                                        }
                                        aria-label={
                                            showConfirmPassword
                                                ? "Ocultar contraseña"
                                                : "Mostrar contraseña"
                                        }
                                        className="text-gray-500 transition-colors hover:text-[#fcee0a]"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </Field>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="nr-btn nr-cut-sm flex w-full items-center justify-center px-5 py-4 text-xl font-bold uppercase tracking-widest"
                                >
                                    {isSubmitting
                                        ? "Actualizando..."
                                        : "Restablecer contraseña"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
