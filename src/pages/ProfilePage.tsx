import { useEffect, type ReactNode } from "react";

import {
    ArrowLeft,
    IdCard,
    Mail,
    Phone,
    Save,
    UserRound,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import toast from "react-hot-toast";

import { useAuthStore } from "../store/auth.store";

import { useCustomer } from "../hooks/customers/useCustomer";

import { updateCustomer } from "../actions/customers/updateCustomer";

import {
    profileSchema,
    type ProfileFormData,
} from "../schemas/profile.schema";

// ==========================================
// ESTILOS CYBERPUNK: PERFIL
// Autocontenido (clases er-pf-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const profileStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-pf {
    font-family: 'Rajdhani', sans-serif;
}

.er-pf-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-pf-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 18px) 0,
        100% 18px,
        100% 100%,
        18px 100%,
        0 calc(100% - 18px)
    );
}

.er-pf-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-pf-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Título con glitch */
.er-pf-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-pf-skew 4s infinite steps(1);
}

.er-pf-glitch::before,
.er-pf-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-pf-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-pf-a 3s infinite steps(1);
}

.er-pf-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-pf-b 3.4s infinite steps(1);
}

@keyframes er-pf-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-pf-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-pf-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-pf-blink {
    animation: er-pf-blink 1s infinite steps(1);
}

@keyframes er-pf-blink {
    50% { opacity: 0; }
}

/* Marcos de neón */
.er-pf-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--accent, #fcee0a) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--accent, #fcee0a) 100%
    );
}

.er-pf-frame.is-yellow { --accent: #fcee0a; }
.er-pf-frame.is-cyan   { --accent: #00f0ff; }
.er-pf-frame.is-pink   { --accent: #ff2a6d; }

.er-pf-inner {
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
.er-pf-field {
    padding: 1px;
    background: rgba(0, 240, 255, 0.3);
    transition: background 0.15s, filter 0.15s;
}

.er-pf-field:focus-within {
    background: #00f0ff;
    filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.45));
}

.er-pf-field.has-error {
    background: rgba(255, 42, 109, 0.8);
}

.er-pf-field.has-error:focus-within {
    background: #ff2a6d;
    filter: drop-shadow(0 0 8px rgba(255, 42, 109, 0.5));
}

.er-pf-field.is-disabled {
    background: rgba(255, 255, 255, 0.12);
    filter: none;
}

.er-pf-field-inner {
    background: #07070d;
}

/* Botón principal */
.er-pf-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-pf-btn:hover:not(:disabled) {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

.er-pf-btn:disabled {
    background: #2a2a35;
    color: #6b7280;
    cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
    .er-pf-glitch,
    .er-pf-glitch::before,
    .er-pf-glitch::after,
    .er-pf-blink {
        animation: none;
    }

    .er-pf-field {
        transition: none;
    }
}
`;

// =====================================================
// TELÉFONO PARA MOSTRAR EN EL FORMULARIO
// =====================================================

const getPhoneForForm = (phone?: string | null) => {
    if (!phone) {
        return "";
    }

    const digits = phone.replace(/\D/g, "");

    if (digits.startsWith("56")) {
        return digits.slice(2);
    }

    return digits;
};

// =====================================================
// NORMALIZAR RUT PARA COMPARAR
// =====================================================

const normalizeRut = (rut?: string | null) => {
    if (!rut) {
        return "";
    }

    return rut
        .replace(/\./g, "")
        .replace(/-/g, "")
        .replace(/\s/g, "")
        .toUpperCase();
};

// =====================================================
// FORMATEAR RUT PARA MOSTRAR
// =====================================================

const formatRut = (rut?: string | null) => {
    if (!rut) {
        return "";
    }

    const cleanRut = normalizeRut(rut);

    if (cleanRut.length < 2) {
        return cleanRut;
    }

    const body = cleanRut.slice(0, -1);

    const verifier = cleanRut.slice(-1);

    const formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return `${formattedBody}-${verifier}`;
};

// =====================================================
// COMPONENTE DE APOYO: CAMPO DEL FORMULARIO
// =====================================================

const Field = ({
    label,
    htmlFor,
    icon,
    error,
    hint,
    disabled = false,
    children,
}: {
    label: string;
    htmlFor: string;
    icon: ReactNode;
    error?: string;
    hint?: string;
    disabled?: boolean;
    children: ReactNode;
}) => (
    <div>
        <label
            htmlFor={htmlFor}
            className="er-pf-mono mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
        >
            {label}
        </label>

        <div
            className={`er-pf-field er-pf-cut-sm ${
                error ? "has-error" : ""
            } ${disabled ? "is-disabled" : ""}`}
        >
            <div
                className={`er-pf-field-inner er-pf-cut-sm flex items-center gap-3 px-4 ${
                    disabled ? "opacity-60" : ""
                }`}
            >
                {icon}

                {children}
            </div>
        </div>

        {error && (
            <p className="er-pf-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]">
                // {error}
            </p>
        )}

        {hint && (
            <p className="er-pf-mono mt-2 text-xs text-gray-600">&gt; {hint}</p>
        )}
    </div>
);

const iconClass = "shrink-0 text-[#00f0ff]/70";

const inputClass =
    "er-pf-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600";

export const ProfilePage = () => {
    const queryClient = useQueryClient();

    // =====================================================
    // USUARIO AUTENTICADO
    // =====================================================

    const user = useAuthStore((state) => state.user);

    // =====================================================
    // CUSTOMER
    // =====================================================

    const { data: customer, isLoading, isError } = useCustomer(user?.id);

    // =====================================================
    // FORMULARIO
    // =====================================================

    const {
        register,
        handleSubmit,
        reset,
        watch,

        formState: { errors },
    } = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema),

        defaultValues: {
            fullName: "",
            rut: "",
            phone: "",
        },
    });

    // =====================================================
    // VALORES ACTUALES DEL FORMULARIO
    // =====================================================

    const currentFullName = watch("fullName");

    const currentRut = watch("rut");

    const currentPhone = watch("phone");

    // =====================================================
    // DETECTAR CAMBIOS
    // =====================================================

    const hasChanges =
        currentFullName.trim() !== (customer?.full_name ?? "").trim() ||
        normalizeRut(currentRut) !== normalizeRut(customer?.rut) ||
        currentPhone.trim() !== getPhoneForForm(customer?.phone);

    // =====================================================
    // CARGAR DATOS DEL CUSTOMER
    // =====================================================

    useEffect(() => {
        if (!customer) {
            return;
        }

        reset({
            fullName: customer.full_name ?? "",

            rut: customer.rut ?? "",

            phone: getPhoneForForm(customer.phone),
        });
    }, [customer, reset]);

    // =====================================================
    // ACTUALIZAR CUSTOMER
    // =====================================================

    const updateMutation = useMutation({
        mutationFn: updateCustomer,

        onSuccess: async (updatedCustomer) => {
            reset({
                fullName: updatedCustomer.full_name ?? "",

                rut: updatedCustomer.rut ?? "",

                phone: getPhoneForForm(updatedCustomer.phone),
            });

            await queryClient.invalidateQueries({
                queryKey: ["customer", user?.id],
            });

            toast.success("Perfil actualizado correctamente");
        },

        onError: (error) => {
            console.error("Error actualizando perfil:", error);

            toast.error("No se pudo actualizar el perfil.");
        },
    });

    // =====================================================
    // SUBMIT
    // =====================================================

    const onSubmit = (data: ProfileFormData) => {
        if (!customer) {
            return;
        }

        updateMutation.mutate({
            customerId: customer.id,

            data,
        });
    };

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="er-pf min-h-screen bg-[#07070d] py-16 text-white">
                <style>{profileStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="er-pf-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando perfil
                        <span className="er-pf-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (isError || !customer) {
        return (
            <section className="er-pf min-h-screen bg-[#07070d] py-16 text-white">
                <style>{profileStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-pf-frame is-pink er-pf-cut">
                        <div className="er-pf-inner er-pf-cut p-8">
                            <p className="er-pf-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Error
                            </p>

                            <h1 className="mt-3 text-3xl font-bold uppercase tracking-wider text-[#ff2a6d]">
                                No encontramos tu perfil
                            </h1>

                            <p className="er-pf-mono mt-3 text-sm text-gray-400">
                                &gt; No se pudo cargar la información asociada
                                a tu cuenta
                                <span className="er-pf-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="er-pf min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <style>{profileStyles}</style>

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/mi-cuenta"
                    className="er-pf-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                >
                    <ArrowLeft size={16} />

                    Volver a mi cuenta
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-dashed border-[#00f0ff]/25 pb-8">
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="er-pf-hazard h-3 w-16"
                        />

                        <p className="er-pf-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Mi cuenta
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Mi{" "}
                        <span
                            className="er-pf-glitch text-[#fcee0a]"
                            data-text="perfil"
                        >
                            perfil
                        </span>
                    </h1>

                    <p className="er-pf-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Administra los datos asociados a tu cuenta
                        NetRunner
                        <span className="er-pf-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
                    {/* ================================= */}
                    {/* RESUMEN */}
                    {/* ================================= */}

                    <aside className="h-fit">
                        <div className="er-pf-frame is-cyan er-pf-cut">
                            <div className="er-pf-inner er-pf-cut relative p-6">
                                <span className="er-pf-mono absolute right-6 top-3 text-[9px] text-gray-600">
                                    PRF.01
                                </span>

                                <div className="er-pf-cut-sm flex h-16 w-16 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                                    <UserRound
                                        size={28}
                                        className="text-[#fcee0a]"
                                    />
                                </div>

                                <p className="er-pf-mono mt-5 text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Perfil
                                </p>

                                <h2 className="mt-2 text-3xl font-bold uppercase leading-none tracking-wide">
                                    {customer.full_name || "Usuario NetRunner"}
                                </h2>

                                <p className="er-pf-mono mt-2 break-all text-sm text-[#00f0ff]/80">
                                    {customer.email}
                                </p>

                                {customer.rut && (
                                    <p className="er-pf-mono mt-2 text-sm text-gray-400">
                                        {formatRut(customer.rut)}
                                    </p>
                                )}

                                {customer.phone && (
                                    <p className="er-pf-mono mt-2 text-sm text-gray-400">
                                        {customer.phone}
                                    </p>
                                )}
                            </div>
                        </div>
                    </aside>

                    {/* ================================= */}
                    {/* FORMULARIO */}
                    {/* ================================= */}

                    <div className="er-pf-frame is-yellow er-pf-cut">
                        <div className="er-pf-inner er-pf-cut p-6 sm:p-8">
                            <div className="mb-7 flex items-start justify-between gap-4">
                                <div>
                                    <p className="er-pf-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                        // Datos personales
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold uppercase leading-none tracking-wider">
                                        Información de la cuenta
                                    </h2>
                                </div>

                                <span className="er-pf-mono text-[9px] text-gray-600">
                                    PRF.02
                                </span>
                            </div>

                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate
                                className="space-y-6"
                            >
                                {/* Nombre completo */}
                                <Field
                                    label="Nombre completo"
                                    htmlFor="fullName"
                                    icon={
                                        <UserRound
                                            size={18}
                                            className={iconClass}
                                        />
                                    }
                                    error={errors.fullName?.message}
                                >
                                    <input
                                        id="fullName"
                                        type="text"
                                        {...register("fullName")}
                                        autoComplete="name"
                                        placeholder="Nombre completo"
                                        className={inputClass}
                                    />
                                </Field>

                                {/* RUT */}
                                <Field
                                    label="RUT"
                                    htmlFor="rut"
                                    icon={
                                        <IdCard
                                            size={18}
                                            className={iconClass}
                                        />
                                    }
                                    error={errors.rut?.message}
                                >
                                    <input
                                        id="rut"
                                        type="text"
                                        {...register("rut")}
                                        placeholder="12.345.678-5"
                                        maxLength={12}
                                        autoComplete="off"
                                        className={`${inputClass} uppercase`}
                                    />
                                </Field>

                                {/* Teléfono */}
                                <Field
                                    label="Teléfono"
                                    htmlFor="phone"
                                    icon={
                                        <>
                                            <Phone
                                                size={18}
                                                className={iconClass}
                                            />

                                            <span className="er-pf-mono text-sm text-[#fcee0a]">
                                                +56
                                            </span>

                                            <span className="h-6 w-px shrink-0 bg-white/10" />
                                        </>
                                    }
                                    error={errors.phone?.message}
                                    hint="Ingresa los 9 dígitos de tu celular."
                                >
                                    <input
                                        id="phone"
                                        type="tel"
                                        inputMode="numeric"
                                        maxLength={9}
                                        {...register("phone", {
                                            onChange: (event) => {
                                                event.target.value =
                                                    event.target.value
                                                        .replace(/\D/g, "")
                                                        .slice(0, 9);
                                            },
                                        })}
                                        placeholder="912345678"
                                        autoComplete="tel-national"
                                        className={inputClass}
                                    />
                                </Field>

                                {/* Correo */}
                                <Field
                                    label="Correo electrónico"
                                    htmlFor="email"
                                    disabled
                                    icon={
                                        <Mail
                                            size={18}
                                            className="shrink-0 text-gray-600"
                                        />
                                    }
                                    hint="El correo de acceso no se puede modificar desde esta sección."
                                >
                                    <input
                                        id="email"
                                        type="email"
                                        value={customer.email ?? ""}
                                        disabled
                                        className="er-pf-mono h-12 w-full cursor-not-allowed bg-transparent text-sm text-gray-500 outline-none"
                                    />
                                </Field>

                                {/* Guardar */}
                                <div className="flex items-center justify-between gap-4 border-t border-dashed border-[#00f0ff]/25 pt-6">
                                    <div>
                                        {hasChanges && (
                                            <p className="er-pf-mono text-xs uppercase tracking-widest text-[#fcee0a]">
                                                &gt; Tienes cambios sin guardar
                                                <span className="er-pf-blink">
                                                    _
                                                </span>
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={
                                            updateMutation.isPending ||
                                            !hasChanges
                                        }
                                        className="er-pf-btn er-pf-cut-sm flex w-full items-center justify-center gap-2 px-6 py-3.5 text-lg font-bold uppercase tracking-widest sm:w-auto"
                                    >
                                        <Save size={17} />

                                        {updateMutation.isPending
                                            ? "Guardando..."
                                            : "Guardar cambios"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
