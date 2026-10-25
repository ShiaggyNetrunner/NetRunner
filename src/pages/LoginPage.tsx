import { useState } from "react";

import { Eye, EyeOff, LockKeyhole, Mail, LogIn } from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";

import { supabase } from "../utils/client";

import { loginSchema, type LoginFormData } from "../schemas/login.schema";

// ==========================================
// ESTILOS CYBERPUNK: LOGIN
// Autocontenido (clases er-lg-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const loginStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-lg {
    font-family: 'Rajdhani', sans-serif;
}

.er-lg-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-lg-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 22px) 0,
        100% 22px,
        100% 100%,
        22px 100%,
        0 calc(100% - 22px)
    );
}

.er-lg-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-lg-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

.er-lg-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.2) 0px,
        rgba(0, 0, 0, 0.2) 1px,
        transparent 1px,
        transparent 3px
    );
}

/* Franjas diagonales de fondo */
.er-lg-slash {
    transform: skewX(-20deg);
}

/* Título con glitch */
.er-lg-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-lg-skew 4s infinite steps(1);
}

.er-lg-glitch::before,
.er-lg-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-lg-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-lg-a 3s infinite steps(1);
}

.er-lg-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-lg-b 3.4s infinite steps(1);
}

@keyframes er-lg-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-lg-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-lg-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-lg-blink {
    animation: er-lg-blink 1s infinite steps(1);
}

@keyframes er-lg-blink {
    50% { opacity: 0; }
}

/* Marco de neón del formulario */
.er-lg-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        #fcee0a 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        #00f0ff 100%
    );
}

.er-lg-inner {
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
.er-lg-field {
    padding: 1px;
    background: rgba(0, 240, 255, 0.3);
    transition: background 0.15s, filter 0.15s;
}

.er-lg-field:focus-within {
    background: #00f0ff;
    filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.45));
}

.er-lg-field.has-error {
    background: rgba(255, 42, 109, 0.8);
}

.er-lg-field.has-error:focus-within {
    background: #ff2a6d;
    filter: drop-shadow(0 0 8px rgba(255, 42, 109, 0.5));
}

.er-lg-field-inner {
    background: #07070d;
}

/* Botón principal */
.er-lg-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-lg-btn:hover:not(:disabled) {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

.er-lg-btn:disabled {
    background: #2a2a35;
    color: #6b7280;
    cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
    .er-lg-glitch,
    .er-lg-glitch::before,
    .er-lg-glitch::after,
    .er-lg-blink {
        animation: none;
    }

    .er-lg-field {
        transition: none;
    }
}
`;

export const LoginPage = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),

        defaultValues: {
            email: "",
            password: "",
        },
    });

    // =====================================================
    // INICIAR SESIÓN
    // =====================================================

    const onSubmit = async (data: LoginFormData) => {
        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: data.email.trim().toLowerCase(),

                password: data.password,
            });

            if (error) {
                if (
                    error.message
                        .toLowerCase()
                        .includes("invalid login credentials")
                ) {
                    toast.error("Correo o contraseña incorrectos.");

                    return;
                }

                throw error;
            }

            toast.success("Sesión iniciada correctamente");

            navigate("/");
        } catch (error) {
            console.error("Error iniciando sesión:", error);

            toast.error("No se pudo iniciar sesión.");
        }
    };

    const labelClass =
        "er-lg-mono mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70";

    const errorClass =
        "er-lg-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]";

    return (
        <section className="er-lg relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-12 text-white sm:py-16">
            <style>{loginStyles}</style>

            {/* Tinte cian a la derecha */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

            {/* Franjas diagonales */}
            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-[12%] hidden w-24 md:block"
            >
                <div className="er-lg-slash h-full w-full border-l border-[#fcee0a]/40 bg-gradient-to-b from-[#fcee0a]/12 to-transparent" />
            </div>

            <div
                aria-hidden="true"
                className="absolute inset-y-0 left-[10%] hidden w-8 md:block"
            >
                <div className="er-lg-slash h-full w-full border-l border-[#00f0ff]/40 bg-gradient-to-b from-[#00f0ff]/12 to-transparent" />
            </div>

            {/* Líneas de escaneo */}
            <div
                aria-hidden="true"
                className="er-lg-scan pointer-events-none absolute inset-0"
            />

            <div className="relative mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">
                <div className="w-full max-w-md">
                    {/* Encabezado */}
                    <div className="mb-8 text-center">
                        <div className="mb-3 flex items-center justify-center gap-3">
                            <div
                                aria-hidden="true"
                                className="er-lg-hazard h-3 w-12"
                            />

                            <p className="er-lg-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                NetRunner
                            </p>

                            <div
                                aria-hidden="true"
                                className="er-lg-hazard h-3 w-12"
                            />
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-none tracking-wider sm:text-6xl">
                            Iniciar{" "}
                            <span
                                className="er-lg-glitch text-[#fcee0a]"
                                data-text="sesión"
                            >
                                sesión
                            </span>
                        </h1>

                        <p className="er-lg-mono mt-4 text-sm leading-6 text-gray-400">
                            &gt; Accede a tu cuenta para revisar tus pedidos,
                            direcciones y administrar tus compras
                            <span className="er-lg-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    {/* Formulario */}
                    <div className="er-lg-frame er-lg-cut">
                        <div className="er-lg-inner er-lg-cut p-6 sm:p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <p className="er-lg-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Acceso
                                </p>

                                <span className="er-lg-mono text-[9px] text-gray-600">
                                    AUTH.01
                                </span>
                            </div>

                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate
                                className="space-y-5"
                            >
                                {/* Correo */}
                                <div>
                                    <label htmlFor="email" className={labelClass}>
                                        Correo electrónico
                                    </label>

                                    <div
                                        className={`er-lg-field er-lg-cut-sm ${
                                            errors.email ? "has-error" : ""
                                        }`}
                                    >
                                        <div className="er-lg-field-inner er-lg-cut-sm flex items-center gap-3 px-4">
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
                                                className="er-lg-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {errors.email && (
                                        <p className={errorClass}>
                                            // {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                {/* Contraseña */}
                                <div>
                                    <div className="mb-2 flex items-center justify-between gap-4">
                                        <label
                                            htmlFor="password"
                                            className="er-lg-mono text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
                                        >
                                            Contraseña
                                        </label>

                                        <Link
                                            to="/recuperar-password"
                                            className="er-lg-mono text-[10px] uppercase tracking-widest text-[#fcee0a] transition-colors hover:text-white"
                                        >
                                            ¿Olvidaste tu contraseña?
                                        </Link>
                                    </div>

                                    <div
                                        className={`er-lg-field er-lg-cut-sm ${
                                            errors.password ? "has-error" : ""
                                        }`}
                                    >
                                        <div className="er-lg-field-inner er-lg-cut-sm flex items-center gap-3 px-4">
                                            <LockKeyhole
                                                size={18}
                                                className="shrink-0 text-[#00f0ff]/70"
                                            />

                                            <input
                                                id="password"
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                {...register("password")}
                                                placeholder="Tu contraseña"
                                                autoComplete="current-password"
                                                className="er-lg-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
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
                                        </div>
                                    </div>

                                    {errors.password && (
                                        <p className={errorClass}>
                                            // {errors.password.message}
                                        </p>
                                    )}
                                </div>

                                {/* Login */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="er-lg-btn er-lg-cut-sm flex w-full items-center justify-center gap-2 px-5 py-4 text-xl font-bold uppercase tracking-widest"
                                >
                                    <LogIn size={18} />

                                    {isSubmitting
                                        ? "Ingresando..."
                                        : "Iniciar sesión"}
                                </button>
                            </form>

                            {/* Registro */}
                            <div className="mt-6 border-t border-dashed border-[#00f0ff]/25 pt-6 text-center">
                                <p className="er-lg-mono text-xs uppercase tracking-widest text-gray-500">
                                    ¿Todavía no tienes una cuenta?
                                </p>

                                <Link
                                    to="/registro"
                                    className="mt-2 inline-block text-xl font-bold uppercase tracking-wider text-[#fcee0a] transition-colors hover:text-[#00f0ff]"
                                >
                                    Crear cuenta →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
