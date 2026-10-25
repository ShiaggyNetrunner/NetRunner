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
// ESTILOS CYBERPUNK: NUEVA CONTRASEÑA
// Autocontenido (clases er-rp-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const resetStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-rp {
    font-family: 'Rajdhani', sans-serif;
}

.er-rp-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-rp-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 22px) 0,
        100% 22px,
        100% 100%,
        22px 100%,
        0 calc(100% - 22px)
    );
}

.er-rp-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-rp-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

.er-rp-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.2) 0px,
        rgba(0, 0, 0, 0.2) 1px,
        transparent 1px,
        transparent 3px
    );
}

/* Franjas diagonales de fondo */
.er-rp-slash {
    transform: skewX(-20deg);
}

/* Título con glitch */
.er-rp-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-rp-skew 4s infinite steps(1);
}

.er-rp-glitch::before,
.er-rp-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-rp-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-rp-a 3s infinite steps(1);
}

.er-rp-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-rp-b 3.4s infinite steps(1);
}

@keyframes er-rp-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-rp-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-rp-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-rp-blink {
    animation: er-rp-blink 1s infinite steps(1);
}

@keyframes er-rp-blink {
    50% { opacity: 0; }
}

/* Marcos de neón */
.er-rp-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--frame-a, #fcee0a) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--frame-b, #00f0ff) 100%
    );
}

.er-rp-frame.is-pink {
    --frame-a: #ff2a6d;
    --frame-b: #ff2a6d;
}

.er-rp-inner {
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

/* Campos: el borde es un fondo con 1px de padding */
.er-rp-field {
    padding: 1px;
    background: rgba(0, 240, 255, 0.3);
    transition: background 0.15s, filter 0.15s;
}

.er-rp-field:focus-within {
    background: #00f0ff;
    filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.45));
}

.er-rp-field.has-error {
    background: rgba(255, 42, 109, 0.8);
}

.er-rp-field.has-error:focus-within {
    background: #ff2a6d;
    filter: drop-shadow(0 0 8px rgba(255, 42, 109, 0.5));
}

.er-rp-field-inner {
    background: #07070d;
}

/* Botones principales */
.er-rp-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-rp-btn:hover:not(:disabled) {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

.er-rp-btn:disabled {
    background: #2a2a35;
    color: #6b7280;
    cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
    .er-rp-glitch,
    .er-rp-glitch::before,
    .er-rp-glitch::after,
    .er-rp-blink {
        animation: none;
    }

    .er-rp-field {
        transition: none;
    }
}
`;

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
            className="er-rp-mono mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
        >
            {label}
        </label>

        <div className={`er-rp-field er-rp-cut-sm ${error ? "has-error" : ""}`}>
            <div className="er-rp-field-inner er-rp-cut-sm flex items-center gap-3 px-4">
                <LockKeyhole
                    size={18}
                    className="shrink-0 text-[#00f0ff]/70"
                />

                {children}
            </div>
        </div>

        {error && (
            <p className="er-rp-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]">
                // {error}
            </p>
        )}
    </div>
);

const inputClass =
    "er-rp-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600";

/* Fondo compartido por los tres estados */
const Backdrop = () => (
    <>
        <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

        <div
            aria-hidden="true"
            className="absolute inset-y-0 right-[10%] hidden w-24 md:block"
        >
            <div className="er-rp-slash h-full w-full border-l border-[#fcee0a]/40 bg-gradient-to-b from-[#fcee0a]/12 to-transparent" />
        </div>

        <div
            aria-hidden="true"
            className="absolute inset-y-0 left-[10%] hidden w-8 md:block"
        >
            <div className="er-rp-slash h-full w-full border-l border-[#00f0ff]/40 bg-gradient-to-b from-[#00f0ff]/12 to-transparent" />
        </div>

        <div
            aria-hidden="true"
            className="er-rp-scan pointer-events-none absolute inset-0"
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

            toast.error("No se pudo actualizar la contraseña.");
        }
    };

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isCheckingSession) {
        return (
            <section className="er-rp relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-16 text-white">
                <style>{resetStyles}</style>

                <Backdrop />

                <div className="relative mx-auto w-full max-w-[1600px] px-5 text-center lg:px-12">
                    <p className="er-rp-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Verificando enlace de recuperación
                        <span className="er-rp-blink">_</span>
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
            <section className="er-rp relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-16 text-white">
                <style>{resetStyles}</style>

                <Backdrop />

                <div className="relative mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">
                    <div className="er-rp-frame is-pink er-rp-cut w-full max-w-md">
                        <div className="er-rp-inner er-rp-cut p-8 text-center">
                            <p className="er-rp-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Enlace inválido
                            </p>

                            <h1 className="mt-3 text-3xl font-bold uppercase leading-tight tracking-wider">
                                No podemos restablecer la contraseña
                            </h1>

                            <p className="er-rp-mono mt-4 text-sm leading-6 text-gray-400">
                                &gt; El enlace puede haber expirado o ya haber
                                sido utilizado
                                <span className="er-rp-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            <Link
                                to="/recuperar-password"
                                className="er-rp-btn er-rp-cut-sm mt-7 inline-flex px-6 py-3 text-lg font-bold uppercase tracking-widest"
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
        <section className="er-rp relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-12 text-white sm:py-16">
            <style>{resetStyles}</style>

            <Backdrop />

            <div className="relative mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">
                <div className="w-full max-w-md">
                    <div className="mb-8 text-center">
                        <div className="er-rp-cut-sm mx-auto mb-5 flex h-14 w-14 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                            <ShieldCheck size={25} className="text-[#fcee0a]" />
                        </div>

                        <div className="mb-3 flex items-center justify-center gap-3">
                            <div
                                aria-hidden="true"
                                className="er-rp-hazard h-3 w-12"
                            />

                            <p className="er-rp-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Seguridad NetRunner
                            </p>

                            <div
                                aria-hidden="true"
                                className="er-rp-hazard h-3 w-12"
                            />
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-none tracking-wider sm:text-6xl">
                            Nueva{" "}
                            <span
                                className="er-rp-glitch text-[#fcee0a]"
                                data-text="contraseña"
                            >
                                contraseña
                            </span>
                        </h1>

                        <p className="er-rp-mono mt-4 text-sm leading-6 text-gray-400">
                            &gt; Ingresa una nueva contraseña para proteger tu
                            cuenta
                            <span className="er-rp-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    <div className="er-rp-frame er-rp-cut">
                        <div className="er-rp-inner er-rp-cut p-6 sm:p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <p className="er-rp-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Restablecer acceso
                                </p>

                                <span className="er-rp-mono text-[9px] text-gray-600">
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
                                    className="er-rp-btn er-rp-cut-sm flex w-full items-center justify-center px-5 py-4 text-xl font-bold uppercase tracking-widest"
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
