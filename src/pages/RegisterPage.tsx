import { useState, type ReactNode } from "react";

import {
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    UserPlus,
    UserRound,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";

import { supabase } from "../utils/client";

import {
    registerSchema,
    type RegisterFormData,
} from "../schemas/register.schema";

// ==========================================
// ESTILOS CYBERPUNK: REGISTRO
// Autocontenido (clases er-rg-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const registerStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-rg {
    font-family: 'Rajdhani', sans-serif;
}

.er-rg-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-rg-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 22px) 0,
        100% 22px,
        100% 100%,
        22px 100%,
        0 calc(100% - 22px)
    );
}

.er-rg-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-rg-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

.er-rg-scan {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.2) 0px,
        rgba(0, 0, 0, 0.2) 1px,
        transparent 1px,
        transparent 3px
    );
}

/* Franjas diagonales de fondo */
.er-rg-slash {
    transform: skewX(-20deg);
}

/* Título con glitch */
.er-rg-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-rg-skew 4s infinite steps(1);
}

.er-rg-glitch::before,
.er-rg-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-rg-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-rg-a 3s infinite steps(1);
}

.er-rg-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-rg-b 3.4s infinite steps(1);
}

@keyframes er-rg-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-rg-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-rg-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-rg-blink {
    animation: er-rg-blink 1s infinite steps(1);
}

@keyframes er-rg-blink {
    50% { opacity: 0; }
}

/* Marco de neón del formulario */
.er-rg-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        #fcee0a 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        #00f0ff 100%
    );
}

.er-rg-inner {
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
.er-rg-field {
    padding: 1px;
    background: rgba(0, 240, 255, 0.3);
    transition: background 0.15s, filter 0.15s;
}

.er-rg-field:focus-within {
    background: #00f0ff;
    filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.45));
}

.er-rg-field.has-error {
    background: rgba(255, 42, 109, 0.8);
}

.er-rg-field.has-error:focus-within {
    background: #ff2a6d;
    filter: drop-shadow(0 0 8px rgba(255, 42, 109, 0.5));
}

.er-rg-field-inner {
    background: #07070d;
}

/* Botón principal */
.er-rg-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-rg-btn:hover:not(:disabled) {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

.er-rg-btn:disabled {
    background: #2a2a35;
    color: #6b7280;
    cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
    .er-rg-glitch,
    .er-rg-glitch::before,
    .er-rg-glitch::after,
    .er-rg-blink {
        animation: none;
    }

    .er-rg-field {
        transition: none;
    }
}
`;

// ==========================================
// COMPONENTE DE APOYO: CAMPO DEL FORMULARIO
// ==========================================

const Field = ({
    label,
    htmlFor,
    icon,
    error,
    children,
}: {
    label: string;
    htmlFor: string;
    icon: ReactNode;
    error?: string;
    children: ReactNode;
}) => (
    <div>
        <label
            htmlFor={htmlFor}
            className="er-rg-mono mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
        >
            {label}
        </label>

        <div className={`er-rg-field er-rg-cut-sm ${error ? "has-error" : ""}`}>
            <div className="er-rg-field-inner er-rg-cut-sm flex items-center gap-3 px-4">
                <span className="shrink-0 text-[#00f0ff]/70">{icon}</span>

                {children}
            </div>
        </div>

        {error && (
            <p className="er-rg-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]">
                // {error}
            </p>
        )}
    </div>
);

const inputClass =
    "er-rg-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600";

export const RegisterPage = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),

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

    const onSubmit = async (data: RegisterFormData) => {
        try {
            const { data: authData, error } = await supabase.auth.signUp({
                email: data.email.trim().toLowerCase(),

                password: data.password,

                options: {
                    data: {
                        first_name: data.firstName.trim(),

                        last_name: data.lastName.trim(),
                    },
                },
            });

            if (error) {
                throw error;
            }

            if (authData.session) {
                toast.success("Cuenta creada correctamente");

                navigate("/");

                return;
            }

            toast.success(
                "Cuenta creada. Revisa tu correo para confirmar tu cuenta."
            );

            navigate("/login");
        } catch (error) {
            console.error("Error registrando usuario:", error);

            toast.error("No se pudo crear la cuenta.");
        }
    };

    return (
        <section className="er-rg relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-12 text-white sm:py-16">
            <style>{registerStyles}</style>

            {/* Tinte cian a la derecha */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

            {/* Franjas diagonales */}
            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-[8%] hidden w-24 md:block"
            >
                <div className="er-rg-slash h-full w-full border-l border-[#fcee0a]/40 bg-gradient-to-b from-[#fcee0a]/12 to-transparent" />
            </div>

            <div
                aria-hidden="true"
                className="absolute inset-y-0 left-[8%] hidden w-8 md:block"
            >
                <div className="er-rg-slash h-full w-full border-l border-[#00f0ff]/40 bg-gradient-to-b from-[#00f0ff]/12 to-transparent" />
            </div>

            {/* Líneas de escaneo */}
            <div
                aria-hidden="true"
                className="er-rg-scan pointer-events-none absolute inset-0"
            />

            <div className="relative mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">
                <div className="w-full max-w-xl">
                    {/* Encabezado */}
                    <div className="mb-8 text-center">
                        <div className="mb-3 flex items-center justify-center gap-3">
                            <div
                                aria-hidden="true"
                                className="er-rg-hazard h-3 w-12"
                            />

                            <p className="er-rg-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Únete a NetRunner
                            </p>

                            <div
                                aria-hidden="true"
                                className="er-rg-hazard h-3 w-12"
                            />
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-none tracking-wider sm:text-6xl">
                            Crear{" "}
                            <span
                                className="er-rg-glitch text-[#fcee0a]"
                                data-text="cuenta"
                            >
                                cuenta
                            </span>
                        </h1>

                        <p className="er-rg-mono mx-auto mt-4 max-w-md text-sm leading-6 text-gray-400">
                            &gt; Crea tu cuenta para administrar tus compras,
                            direcciones y pedidos
                            <span className="er-rg-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    {/* Formulario */}
                    <div className="er-rg-frame er-rg-cut">
                        <div className="er-rg-inner er-rg-cut p-6 sm:p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <p className="er-rg-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Nuevo registro
                                </p>

                                <span className="er-rg-mono text-[9px] text-gray-600">
                                    AUTH.02
                                </span>
                            </div>

                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate
                                className="space-y-5"
                            >
                                {/* Nombre y apellido */}
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <Field
                                        label="Nombre"
                                        htmlFor="firstName"
                                        icon={<UserRound size={18} />}
                                        error={errors.firstName?.message}
                                    >
                                        <input
                                            id="firstName"
                                            type="text"
                                            {...register("firstName")}
                                            placeholder="Nombre"
                                            autoComplete="given-name"
                                            className={inputClass}
                                        />
                                    </Field>

                                    <Field
                                        label="Apellido"
                                        htmlFor="lastName"
                                        icon={<UserRound size={18} />}
                                        error={errors.lastName?.message}
                                    >
                                        <input
                                            id="lastName"
                                            type="text"
                                            {...register("lastName")}
                                            placeholder="Apellido"
                                            autoComplete="family-name"
                                            className={inputClass}
                                        />
                                    </Field>
                                </div>

                                {/* Correo */}
                                <Field
                                    label="Correo electrónico"
                                    htmlFor="email"
                                    icon={<Mail size={18} />}
                                    error={errors.email?.message}
                                >
                                    <input
                                        id="email"
                                        type="email"
                                        {...register("email")}
                                        placeholder="correo@ejemplo.com"
                                        autoComplete="email"
                                        className={inputClass}
                                    />
                                </Field>

                                {/* Contraseña */}
                                <Field
                                    label="Contraseña"
                                    htmlFor="password"
                                    icon={<LockKeyhole size={18} />}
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

                                {/* Confirmar contraseña */}
                                <Field
                                    label="Confirmar contraseña"
                                    htmlFor="confirmPassword"
                                    icon={<LockKeyhole size={18} />}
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
                                                ? "Ocultar confirmación de contraseña"
                                                : "Mostrar confirmación de contraseña"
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

                                {/* Botón */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="er-rg-btn er-rg-cut-sm flex w-full items-center justify-center gap-2 px-5 py-4 text-xl font-bold uppercase tracking-widest"
                                >
                                    <UserPlus size={18} />

                                    {isSubmitting
                                        ? "Creando cuenta..."
                                        : "Crear cuenta"}
                                </button>
                            </form>

                            {/* Login */}
                            <div className="mt-6 border-t border-dashed border-[#00f0ff]/25 pt-6 text-center">
                                <p className="er-rg-mono text-xs uppercase tracking-widest text-gray-500">
                                    ¿Ya tienes una cuenta?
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
