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
            className="nr-mono mb-2 block text-[12px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
        >
            {label}
        </label>

        <div className={`nr-field nr-cut-sm ${error ? "has-error" : ""}`}>
            <div className="nr-field-inner nr-cut-sm flex items-center gap-3 px-4">
                <span className="shrink-0 text-[#00f0ff]/70">{icon}</span>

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
        <section className="nr-root relative isolate min-h-[calc(100vh-100px)] overflow-hidden bg-[#07070d] py-12 text-white sm:py-16">
            {/* Tinte cian a la derecha */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#00f0ff]/10 via-transparent to-transparent" />

            {/* Franjas diagonales */}
            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-[8%] hidden w-24 md:block"
            >
                <div className="nr-slash h-full w-full border-l border-[#fcee0a]/40 bg-gradient-to-b from-[#fcee0a]/12 to-transparent" />
            </div>

            <div
                aria-hidden="true"
                className="absolute inset-y-0 left-[8%] hidden w-8 md:block"
            >
                <div className="nr-slash h-full w-full border-l border-[#00f0ff]/40 bg-gradient-to-b from-[#00f0ff]/12 to-transparent" />
            </div>

            {/* Líneas de escaneo */}
            <div
                aria-hidden="true"
                className="nr-scan pointer-events-none absolute inset-0"
            />

            <div className="relative mx-auto flex w-full max-w-[1600px] items-center justify-center px-5 lg:px-12">
                <div className="w-full max-w-xl">
                    {/* Encabezado */}
                    <div className="mb-8 text-center">
                        <div className="mb-3 flex items-center justify-center gap-3">
                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-12"
                            />

                            <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Únete a NetRunner
                            </p>

                            <div
                                aria-hidden="true"
                                className="nr-hazard h-3 w-12"
                            />
                        </div>

                        <h1 className="text-5xl font-bold uppercase leading-none tracking-wider sm:text-6xl">
                            Crear{" "}
                            <span
                                className="nr-glitch text-[#fcee0a]"
                                data-text="cuenta"
                            >
                                cuenta
                            </span>
                        </h1>

                        <p className="nr-mono mx-auto mt-4 max-w-md text-sm leading-6 text-gray-400">
                            &gt; Crea tu cuenta para administrar tus compras,
                            direcciones y pedidos
                            <span className="nr-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    {/* Formulario */}
                    <div className="nr-frame er-rg-cut">
                        <div className="nr-inner er-rg-cut p-6 sm:p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <p className="nr-mono text-[12px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Nuevo registro
                                </p>

                                <span className="nr-mono text-[12px] text-gray-600">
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
                                    className="nr-btn nr-cut-sm flex w-full items-center justify-center gap-2 px-5 py-4 text-xl font-bold uppercase tracking-widest"
                                >
                                    <UserPlus size={18} />

                                    {isSubmitting
                                        ? "Creando cuenta..."
                                        : "Crear cuenta"}
                                </button>

                                <p className="nr-mono text-center text-[11px] leading-5 text-gray-500">
                                    Al crear tu cuenta aceptas los{" "}
                                    <Link
                                        to="/terminos-y-condiciones"
                                        target="_blank"
                                        className="er-help-link"
                                    >
                                        Términos y condiciones
                                    </Link>{" "}
                                    y la{" "}
                                    <Link
                                        to="/politica-de-privacidad"
                                        target="_blank"
                                        className="er-help-link"
                                    >
                                        Política de privacidad
                                    </Link>
                                    .
                                </p>
                            </form>

                            {/* Login */}
                            <div className="mt-6 border-t border-dashed border-[#00f0ff]/25 pt-6 text-center">
                                <p className="nr-mono text-xs uppercase tracking-widest text-gray-500">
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
