import { useEffect } from "react";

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

import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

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

const getPhoneForForm = (
    phone?: string | null
) => {
    if (!phone) {
        return "";
    }

    const digits =
        phone.replace(/\D/g, "");

    if (
        digits.startsWith("56")
    ) {
        return digits.slice(2);
    }

    return digits;
};

// =====================================================
// NORMALIZAR RUT PARA COMPARAR
// =====================================================

const normalizeRut = (
    rut?: string | null
) => {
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

const formatRut = (
    rut?: string | null
) => {
    if (!rut) {
        return "";
    }

    const cleanRut =
        normalizeRut(rut);

    if (
        cleanRut.length < 2
    ) {
        return cleanRut;
    }

    const body =
        cleanRut.slice(0, -1);

    const verifier =
        cleanRut.slice(-1);

    const formattedBody =
        body.replace(
            /\B(?=(\d{3})+(?!\d))/g,
            "."
        );

    return `${formattedBody}-${verifier}`;
};

export const ProfilePage = () => {
    const queryClient =
        useQueryClient();

    // =====================================================
    // USUARIO AUTENTICADO
    // =====================================================

    const user = useAuthStore(
        (state) => state.user
    );

    // =====================================================
    // CUSTOMER
    // =====================================================

    const {
        data: customer,
        isLoading,
        isError,
    } = useCustomer(
        user?.id
    );

    // =====================================================
    // FORMULARIO
    // =====================================================

    const {
        register,
        handleSubmit,
        reset,
        watch,

        formState: {
            errors,
        },
    } = useForm<ProfileFormData>({
        resolver:
            zodResolver(
                profileSchema
            ),

        defaultValues: {
            fullName: "",
            rut: "",
            phone: "",
        },
    });

    // =====================================================
    // VALORES ACTUALES DEL FORMULARIO
    // =====================================================

    const currentFullName =
        watch("fullName");

    const currentRut =
        watch("rut");

    const currentPhone =
        watch("phone");

    // =====================================================
    // DETECTAR CAMBIOS
    // =====================================================

    const hasChanges =
        currentFullName.trim() !==
            (
                customer?.full_name ??
                ""
            ).trim() ||
        normalizeRut(
            currentRut
        ) !==
            normalizeRut(
                customer?.rut
            ) ||
        currentPhone.trim() !==
            getPhoneForForm(
                customer?.phone
            );

    // =====================================================
    // CARGAR DATOS DEL CUSTOMER
    // =====================================================

    useEffect(() => {
        if (!customer) {
            return;
        }

        reset({
            fullName:
                customer.full_name ??
                "",

            rut:
                customer.rut ??
                "",

            phone:
                getPhoneForForm(
                    customer.phone
                ),
        });
    }, [
        customer,
        reset,
    ]);

    // =====================================================
    // ACTUALIZAR CUSTOMER
    // =====================================================

    const updateMutation =
        useMutation({
            mutationFn:
                updateCustomer,

            onSuccess: async (
                updatedCustomer
            ) => {
                reset({
                    fullName:
                        updatedCustomer.full_name ??
                        "",

                    rut:
                        updatedCustomer.rut ??
                        "",

                    phone:
                        getPhoneForForm(
                            updatedCustomer.phone
                        ),
                });

                await queryClient.invalidateQueries(
                    {
                        queryKey: [
                            "customer",
                            user?.id,
                        ],
                    }
                );

                toast.success(
                    "Perfil actualizado correctamente"
                );
            },

            onError: (
                error
            ) => {
                console.error(
                    "Error actualizando perfil:",
                    error
                );

                toast.error(
                    "No se pudo actualizar el perfil."
                );
            },
        });

    // =====================================================
    // SUBMIT
    // =====================================================

    const onSubmit = (
        data: ProfileFormData
    ) => {
        if (!customer) {
            return;
        }

        updateMutation.mutate({
            customerId:
                customer.id,

            data,
        });
    };

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <p className="text-sm text-gray-400">
                        Cargando perfil...
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================

    if (
        isError ||
        !customer
    ) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <div className="border border-red-400/20 bg-[#101416] p-8">

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                            Error
                        </p>

                        <h1 className="mt-3 text-2xl font-black uppercase">
                            No encontramos tu perfil
                        </h1>

                        <p className="mt-3 text-sm text-gray-400">
                            No se pudo cargar la
                            información asociada a tu
                            cuenta.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="min-h-screen bg-[#080B0D] py-12 text-white sm:py-16">

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/mi-cuenta"
                    className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft
                        size={16}
                    />

                    Volver a mi cuenta
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-white/10 pb-8">

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        Mi cuenta
                    </p>

                    <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                        Mi{" "}
                        <span className="text-yellow-400">
                            perfil
                        </span>
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        Administra los datos
                        asociados a tu cuenta
                        NetRunner.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

                    {/* ================================= */}
                    {/* RESUMEN */}
                    {/* ================================= */}

                    <aside className="h-fit border border-white/10 bg-[#101416] p-6">

                        <div className="flex h-16 w-16 items-center justify-center border border-yellow-400/30 bg-yellow-400/5">

                            <UserRound
                                size={28}
                                className="text-yellow-400"
                            />
                        </div>

                        <p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-yellow-400">
                            Perfil
                        </p>

                        <h2 className="mt-2 text-xl font-black">
                            {customer.full_name ||
                                "Usuario NetRunner"}
                        </h2>

                        <p className="mt-2 break-all text-sm text-gray-500">
                            {customer.email}
                        </p>

                        {customer.rut && (
                            <p className="mt-2 text-sm text-gray-500">
                                {formatRut(
                                    customer.rut
                                )}
                            </p>
                        )}

                        {customer.phone && (
                            <p className="mt-2 text-sm text-gray-500">
                                {
                                    customer.phone
                                }
                            </p>
                        )}
                    </aside>

                    {/* ================================= */}
                    {/* FORMULARIO */}
                    {/* ================================= */}

                    <div className="border border-white/10 bg-[#101416] p-6 sm:p-8">

                        <div className="mb-7">

                            <p className="text-xs font-bold uppercase tracking-[0.15em] text-gray-500">
                                Datos personales
                            </p>

                            <h2 className="mt-2 text-xl font-black uppercase">
                                Información de la cuenta
                            </h2>
                        </div>

                        <form
                            onSubmit={
                                handleSubmit(
                                    onSubmit
                                )
                            }
                            noValidate
                            className="space-y-6"
                        >

                            {/* ================================= */}
                            {/* NOMBRE COMPLETO */}
                            {/* ================================= */}

                            <div>
                                <label
                                    htmlFor="fullName"
                                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                >
                                    Nombre completo
                                </label>

                                <div
                                    className={`flex items-center gap-3 border bg-[#080B0D] px-4 transition-colors focus-within:border-yellow-400 ${
                                        errors.fullName
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                >
                                    <UserRound
                                        size={18}
                                        className="shrink-0 text-gray-500"
                                    />

                                    <input
                                        id="fullName"
                                        type="text"
                                        {...register(
                                            "fullName"
                                        )}
                                        autoComplete="name"
                                        placeholder="Nombre completo"
                                        className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                                    />
                                </div>

                                {errors.fullName && (
                                    <p className="mt-2 text-xs font-medium text-red-400">
                                        {
                                            errors
                                                .fullName
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* ================================= */}
                            {/* RUT */}
                            {/* ================================= */}

                            <div>
                                <label
                                    htmlFor="rut"
                                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                >
                                    RUT
                                </label>

                                <div
                                    className={`flex items-center gap-3 border bg-[#080B0D] px-4 transition-colors focus-within:border-yellow-400 ${
                                        errors.rut
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                >
                                    <IdCard
                                        size={18}
                                        className="shrink-0 text-gray-500"
                                    />

                                    <input
                                        id="rut"
                                        type="text"
                                        {...register(
                                            "rut"
                                        )}
                                        placeholder="12.345.678-5"
                                        maxLength={12}
                                        autoComplete="off"
                                        className="h-12 w-full bg-transparent text-sm uppercase text-white outline-none placeholder:text-gray-600"
                                    />
                                </div>

                                {errors.rut && (
                                    <p className="mt-2 text-xs font-medium text-red-400">
                                        {
                                            errors
                                                .rut
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* ================================= */}
                            {/* TELÉFONO */}
                            {/* ================================= */}

                            <div>
                                <label
                                    htmlFor="phone"
                                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                >
                                    Teléfono
                                </label>

                                <div
                                    className={`flex items-center border bg-[#080B0D] transition-colors focus-within:border-yellow-400 ${
                                        errors.phone
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                >
                                    <div className="flex h-12 shrink-0 items-center gap-3 px-4">
                                        <Phone
                                            size={18}
                                            className="text-gray-500"
                                        />

                                        <span className="text-sm font-bold text-gray-300">
                                            +56
                                        </span>
                                    </div>

                                    <div className="h-6 w-px shrink-0 bg-white/10" />

                                    <input
                                        id="phone"
                                        type="tel"
                                        inputMode="numeric"
                                        maxLength={9}
                                        {...register(
                                            "phone",
                                            {
                                                onChange:
                                                    (
                                                        event
                                                    ) => {
                                                        event.target.value =
                                                            event.target.value
                                                                .replace(
                                                                    /\D/g,
                                                                    ""
                                                                )
                                                                .slice(
                                                                    0,
                                                                    9
                                                                );
                                                    },
                                            }
                                        )}
                                        placeholder="912345678"
                                        autoComplete="tel-national"
                                        className="h-12 w-full bg-transparent px-4 text-sm text-white outline-none placeholder:text-gray-600"
                                    />
                                </div>

                                {errors.phone && (
                                    <p className="mt-2 text-xs font-medium text-red-400">
                                        {
                                            errors
                                                .phone
                                                .message
                                        }
                                    </p>
                                )}

                                <p className="mt-2 text-xs text-gray-600">
                                    Ingresa los 9 dígitos de tu celular.
                                </p>
                            </div>

                            {/* ================================= */}
                            {/* CORREO */}
                            {/* ================================= */}

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400"
                                >
                                    Correo electrónico
                                </label>

                                <div className="flex items-center gap-3 border border-white/10 bg-[#080B0D]/60 px-4">

                                    <Mail
                                        size={18}
                                        className="shrink-0 text-gray-600"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        value={
                                            customer.email ??
                                            ""
                                        }
                                        disabled
                                        className="h-12 w-full cursor-not-allowed bg-transparent text-sm text-gray-500 outline-none"
                                    />
                                </div>

                                <p className="mt-2 text-xs text-gray-600">
                                    El correo de acceso
                                    no se puede modificar
                                    desde esta sección.
                                </p>
                            </div>

                            {/* ================================= */}
                            {/* GUARDAR */}
                            {/* ================================= */}

                            <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-6">

                                <div>
                                    {hasChanges && (
                                        <p className="text-xs text-gray-500">
                                            Tienes cambios
                                            sin guardar.
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        updateMutation.isPending ||
                                        !hasChanges
                                    }
                                    className="flex w-full items-center justify-center gap-2 bg-yellow-400 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500 sm:w-auto"
                                >
                                    <Save
                                        size={17}
                                    />

                                    {updateMutation.isPending
                                        ? "Guardando..."
                                        : "Guardar cambios"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};