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
            className="nr-mono mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
        >
            {label}
        </label>

        <div
            className={`er-pf-field nr-cut-sm ${
                error ? "has-error" : ""
            } ${disabled ? "is-disabled" : ""}`}
        >
            <div
                className={`nr-field-inner nr-cut-sm flex items-center gap-3 px-4 ${
                    disabled ? "opacity-60" : ""
                }`}
            >
                {icon}

                {children}
            </div>
        </div>

        {error && (
            <p className="nr-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]">
                // {error}
            </p>
        )}

        {hint && (
            <p className="nr-mono mt-2 text-xs text-gray-600">&gt; {hint}</p>
        )}
    </div>
);

const iconClass = "shrink-0 text-[#00f0ff]/70";

const inputClass =
    "nr-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600";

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
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando perfil
                        <span className="nr-blink">_</span>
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
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-pf-frame is-pink nr-cut">
                        <div className="nr-inner nr-cut p-8">
                            <p className="nr-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Error
                            </p>

                            <h1 className="mt-3 text-3xl font-bold uppercase tracking-wider text-[#ff2a6d]">
                                No encontramos tu perfil
                            </h1>

                            <p className="nr-mono mt-3 text-sm text-gray-400">
                                &gt; No se pudo cargar la información asociada
                                a tu cuenta
                                <span className="nr-blink text-[#fcee0a]">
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
        <section className="nr-root min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/mi-cuenta"
                    className="nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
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
                            className="nr-hazard h-3 w-16"
                        />

                        <p className="nr-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                            Mi cuenta
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Mi{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="perfil"
                        >
                            perfil
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        &gt; Administra los datos asociados a tu cuenta
                        NetRunner
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
                    {/* ================================= */}
                    {/* RESUMEN */}
                    {/* ================================= */}

                    <aside className="h-fit">
                        <div className="er-pf-frame is-cyan nr-cut">
                            <div className="nr-inner nr-cut relative p-6">
                                <span className="nr-mono absolute right-6 top-3 text-[9px] text-gray-600">
                                    PRF.01
                                </span>

                                <div className="nr-cut-sm flex h-16 w-16 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                                    <UserRound
                                        size={28}
                                        className="text-[#fcee0a]"
                                    />
                                </div>

                                <p className="nr-mono mt-5 text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                    // Perfil
                                </p>

                                <h2 className="mt-2 text-3xl font-bold uppercase leading-none tracking-wide">
                                    {customer.full_name || "Usuario NetRunner"}
                                </h2>

                                <p className="nr-mono mt-2 break-all text-sm text-[#00f0ff]/80">
                                    {customer.email}
                                </p>

                                {customer.rut && (
                                    <p className="nr-mono mt-2 text-sm text-gray-400">
                                        {formatRut(customer.rut)}
                                    </p>
                                )}

                                {customer.phone && (
                                    <p className="nr-mono mt-2 text-sm text-gray-400">
                                        {customer.phone}
                                    </p>
                                )}
                            </div>
                        </div>
                    </aside>

                    {/* ================================= */}
                    {/* FORMULARIO */}
                    {/* ================================= */}

                    <div className="er-pf-frame is-yellow nr-cut">
                        <div className="nr-inner nr-cut p-6 sm:p-8">
                            <div className="mb-7 flex items-start justify-between gap-4">
                                <div>
                                    <p className="nr-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                        // Datos personales
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold uppercase leading-none tracking-wider">
                                        Información de la cuenta
                                    </h2>
                                </div>

                                <span className="nr-mono text-[9px] text-gray-600">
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

                                            <span className="nr-mono text-sm text-[#fcee0a]">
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
                                        className="nr-mono h-12 w-full cursor-not-allowed bg-transparent text-sm text-gray-500 outline-none"
                                    />
                                </Field>

                                {/* Guardar */}
                                <div className="flex items-center justify-between gap-4 border-t border-dashed border-[#00f0ff]/25 pt-6">
                                    <div>
                                        {hasChanges && (
                                            <p className="nr-mono text-xs uppercase tracking-widest text-[#fcee0a]">
                                                &gt; Tienes cambios sin guardar
                                                <span className="nr-blink">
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
                                        className="nr-btn nr-cut-sm flex w-full items-center justify-center gap-2 px-6 py-3.5 text-lg font-bold uppercase tracking-widest sm:w-auto"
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
