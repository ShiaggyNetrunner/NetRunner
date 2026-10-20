import {
    useEffect,
    useState,
} from "react";

import {
    ArrowLeft,
    Check,
    Edit3,
    IdCard,
    MapPin,
    Phone,
    Plus,
    Save,
    Star,
    Trash2,
    UserRound,
    X,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
    Controller,
    useForm,
} from "react-hook-form";

import {
    zodResolver,
} from "@hookform/resolvers/zod";

import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import { useAuthStore } from "../store/auth.store";

import { useCustomer } from "../hooks/customers/useCustomer";

import { useAddresses } from "../hooks/addresses/useAddresses";

import { useChilenviosRegions } from "../hooks/shipping/useChilenviosRegions";

import { useChilenviosDistricts } from "../hooks/shipping/useChilenviosDistricts";

import { createAddress } from "../actions/addresses/createAddress";

import { updateAddress } from "../actions/addresses/updateAddress";

import { deleteAddress } from "../actions/addresses/deleteAddress";

import { setDefaultAddress } from "../actions/addresses/setDefaultAddress";

import {
    addressSchema,
    type AddressFormData,
} from "../schemas/address.schema";

type Address = NonNullable<
    ReturnType<
        typeof useAddresses
    >["data"]
>[number];

// =====================================================
// TELÉFONO PARA EL FORMULARIO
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
// NORMALIZAR RUT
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
// FORMATEAR RUT
// =====================================================

const formatRut = (
    rut?: string | null
) => {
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

export const AddressesPage = () => {
    const queryClient =
        useQueryClient();

    // =====================================================
    // USUARIO
    // =====================================================

    const user =
        useAuthStore(
            (state) =>
                state.user
        );

    // =====================================================
    // CUSTOMER
    // =====================================================

    const {
        data: customer,
        isLoading:
            isCustomerLoading,
    } = useCustomer(
        user?.id
    );

    // =====================================================
    // DIRECCIONES
    // =====================================================

    const {
        data: addresses = [],
        isLoading:
            isAddressesLoading,
        isError,
    } = useAddresses(
        customer?.id
    );

    // =====================================================
    // REGIONES CHILENVÍOS
    // =====================================================

    const {
        data: regions = [],
        isLoading:
            isRegionsLoading,
        isError:
            isRegionsError,
    } =
        useChilenviosRegions();

    // =====================================================
    // ESTADO DEL FORMULARIO
    // =====================================================

    const [
        isFormOpen,
        setIsFormOpen,
    ] = useState(false);

    const [
        editingAddress,
        setEditingAddress,
    ] =
        useState<Address | null>(
            null
        );

    // =====================================================
    // FORMULARIO
    // =====================================================

    const {
        register,
        control,
        handleSubmit,
        reset,
        setValue,
        watch,

        formState: {
            errors,
        },
    } =
        useForm<AddressFormData>({
            resolver:
                zodResolver(
                    addressSchema
                ),

            defaultValues: {
                useCustomerData:
                    true,

                recipientName:
                    "",

                recipientRut:
                    "",

                recipientPhone:
                    "",

                addressLine1:
                    "",

                addressLine2:
                    "",

                city: "",

                state: "",

                country:
                    "Chile",

                postalCode:
                    "",

                shippingRegionCode:
                    "",

                shippingDistrictCode:
                    0,
            },
        });

    const useCustomerData =
        watch(
            "useCustomerData"
        );

    const selectedRegionCode =
        watch(
            "shippingRegionCode"
        );

    // =====================================================
    // COMUNAS / LOCALIDADES CHILENVÍOS
    // =====================================================

    const {
        data: districts = [],
        isLoading:
            isDistrictsLoading,
        isError:
            isDistrictsError,
    } =
        useChilenviosDistricts(
            selectedRegionCode ||
                undefined
        );

    // =====================================================
    // CUSTOMER COMPLETO PARA DESTINATARIO
    // =====================================================

    const customerHasRecipientData =
        Boolean(
            customer?.full_name &&
            customer?.rut &&
            customer?.phone
        );

    // =====================================================
    // DATOS DEL CUSTOMER
    // =====================================================

    const getCustomerRecipient =
        () => ({
            recipientName:
                customer?.full_name ??
                "",

            recipientRut:
                customer?.rut ??
                "",

            recipientPhone:
                getPhoneForForm(
                    customer?.phone
                ),
        });

    // =====================================================
    // DIRECCIÓN USA DATOS DEL CUSTOMER
    // =====================================================

    const addressUsesCustomerData =
        (
            address: Address
        ) => {
            if (!customer) {
                return false;
            }

            return (
                (
                    address.recipient_name ??
                    ""
                ).trim() ===
                    (
                        customer.full_name ??
                        ""
                    ).trim() &&
                normalizeRut(
                    address.recipient_rut
                ) ===
                    normalizeRut(
                        customer.rut
                    ) &&
                getPhoneForForm(
                    address.recipient_phone
                ) ===
                    getPhoneForForm(
                        customer.phone
                    )
            );
        };

    // =====================================================
    // CARGAR DIRECCIÓN AL EDITAR
    // =====================================================

    useEffect(() => {
        if (
            !editingAddress ||
            !customer
        ) {
            return;
        }

        const hasRecipientData =
            Boolean(
                editingAddress
                    .recipient_name ||
                editingAddress
                    .recipient_rut ||
                editingAddress
                    .recipient_phone
            );

        const usesCustomer =
            customerHasRecipientData &&
            (
                !hasRecipientData ||
                addressUsesCustomerData(
                    editingAddress
                )
            );

        const customerRecipient =
            getCustomerRecipient();

        reset({
            useCustomerData:
                usesCustomer,

            recipientName:
                hasRecipientData
                    ? (
                          editingAddress
                              .recipient_name ??
                          ""
                      )
                    : customerRecipient
                          .recipientName,

            recipientRut:
                hasRecipientData
                    ? (
                          editingAddress
                              .recipient_rut ??
                          ""
                      )
                    : customerRecipient
                          .recipientRut,

            recipientPhone:
                hasRecipientData
                    ? getPhoneForForm(
                          editingAddress
                              .recipient_phone
                      )
                    : customerRecipient
                          .recipientPhone,

            addressLine1:
                editingAddress
                    .address_line1 ??
                "",

            addressLine2:
                editingAddress
                    .address_line2 ??
                "",

            city:
                editingAddress.city ??
                "",

            state:
                editingAddress.state ??
                "",

            country:
                editingAddress
                    .country ??
                "Chile",

            postalCode:
                editingAddress
                    .postal_code ??
                "",

            shippingRegionCode:
                editingAddress
                    .shipping_region_code ??
                "",

            shippingDistrictCode:
                editingAddress
                    .shipping_district_code ??
                0,
        });
    }, [
        editingAddress,
        customer,
        reset,
        customerHasRecipientData,
    ]);

    // =====================================================
    // REFRESCAR DIRECCIONES
    // =====================================================

    const refreshAddresses =
        async () => {
            await queryClient.invalidateQueries(
                {
                    queryKey: [
                        "addresses",
                        customer?.id,
                    ],
                }
            );
        };

    // =====================================================
    // CREAR
    // =====================================================

    const createMutation =
        useMutation({
            mutationFn:
                createAddress,

            onSuccess:
                async () => {
                    await refreshAddresses();

                    toast.success(
                        "Dirección agregada correctamente"
                    );

                    handleCloseForm();
                },

            onError: (
                error
            ) => {
                console.error(
                    "Error creando dirección:",
                    error
                );

                toast.error(
                    "No se pudo agregar la dirección."
                );
            },
        });

    // =====================================================
    // ACTUALIZAR
    // =====================================================

    const updateMutation =
        useMutation({
            mutationFn:
                updateAddress,

            onSuccess:
                async () => {
                    await refreshAddresses();

                    toast.success(
                        "Dirección actualizada correctamente"
                    );

                    handleCloseForm();
                },

            onError: (
                error
            ) => {
                console.error(
                    "Error actualizando dirección:",
                    error
                );

                toast.error(
                    "No se pudo actualizar la dirección."
                );
            },
        });

    // =====================================================
    // ELIMINAR
    // =====================================================

    const deleteMutation =
        useMutation({
            mutationFn:
                deleteAddress,

            onSuccess:
                async () => {
                    await refreshAddresses();

                    toast.success(
                        "Dirección eliminada correctamente"
                    );
                },

            onError: (
                error
            ) => {
                console.error(
                    "Error eliminando dirección:",
                    error
                );

                toast.error(
                    "No se pudo eliminar la dirección."
                );
            },
        });

    // =====================================================
    // DIRECCIÓN PREDETERMINADA
    // =====================================================

    const defaultMutation =
        useMutation({
            mutationFn:
                setDefaultAddress,

            onSuccess:
                async () => {
                    await refreshAddresses();

                    toast.success(
                        "Dirección predeterminada actualizada"
                    );
                },

            onError: (
                error
            ) => {
                console.error(
                    "Error cambiando dirección predeterminada:",
                    error
                );

                toast.error(
                    "No se pudo cambiar la dirección predeterminada."
                );
            },
        });

    // =====================================================
    // NUEVA DIRECCIÓN
    // =====================================================

    const handleNewAddress =
        () => {
            if (!customer) {
                return;
            }

            setEditingAddress(
                null
            );

            const customerRecipient =
                getCustomerRecipient();

            reset({
                useCustomerData:
                    customerHasRecipientData,

                recipientName:
                    customerRecipient
                        .recipientName,

                recipientRut:
                    customerRecipient
                        .recipientRut,

                recipientPhone:
                    customerRecipient
                        .recipientPhone,

                addressLine1:
                    "",

                addressLine2:
                    "",

                city: "",

                state: "",

                country:
                    "Chile",

                postalCode:
                    "",

                shippingRegionCode:
                    "",

                shippingDistrictCode:
                    0,
            });

            setIsFormOpen(
                true
            );
        };

    // =====================================================
    // EDITAR
    // =====================================================

    const handleEditAddress =
        (
            address: Address
        ) => {
            setEditingAddress(
                address
            );

            setIsFormOpen(
                true
            );
        };

    // =====================================================
    // USAR MIS DATOS
    // =====================================================

    const handleUseCustomerData =
        (
            checked: boolean
        ) => {
            if (!checked) {
                return;
            }

            if (
                !customer ||
                !customerHasRecipientData
            ) {
                setValue(
                    "useCustomerData",
                    false
                );

                toast.error(
                    "Completa primero tu nombre, RUT y teléfono en Mi Perfil."
                );

                return;
            }

            const customerRecipient =
                getCustomerRecipient();

            setValue(
                "recipientName",
                customerRecipient
                    .recipientName,
                {
                    shouldValidate:
                        true,
                    shouldDirty:
                        true,
                }
            );

            setValue(
                "recipientRut",
                customerRecipient
                    .recipientRut,
                {
                    shouldValidate:
                        true,
                    shouldDirty:
                        true,
                }
            );

            setValue(
                "recipientPhone",
                customerRecipient
                    .recipientPhone,
                {
                    shouldValidate:
                        true,
                    shouldDirty:
                        true,
                }
            );
        };

    // =====================================================
    // CAMBIAR REGIÓN
    // =====================================================

    const handleRegionChange =
        (
            codeRegion: string
        ) => {
            const region =
                regions.find(
                    (item) =>
                        item.codeRegion ===
                        codeRegion
                );

            setValue(
                "state",
                region?.name ?? "",
                {
                    shouldValidate:
                        true,
                    shouldDirty:
                        true,
                }
            );

            // Al cambiar región,
            // eliminamos la comuna anterior.

            setValue(
                "shippingDistrictCode",
                0,
                {
                    shouldValidate:
                        true,
                    shouldDirty:
                        true,
                }
            );

            setValue(
                "city",
                "",
                {
                    shouldValidate:
                        true,
                    shouldDirty:
                        true,
                }
            );
        };

    // =====================================================
    // CAMBIAR COMUNA / LOCALIDAD
    // =====================================================

    const handleDistrictChange =
        (
            districtCode: number
        ) => {
            const district =
                districts.find(
                    (item) =>
                        item.code ===
                        districtCode
                );

            setValue(
                "city",
                district?.name ?? "",
                {
                    shouldValidate:
                        true,
                    shouldDirty:
                        true,
                }
            );
        };

    // =====================================================
    // CERRAR FORMULARIO
    // =====================================================

    const handleCloseForm =
        () => {
            setIsFormOpen(
                false
            );

            setEditingAddress(
                null
            );

            reset({
                useCustomerData:
                    true,

                recipientName:
                    "",

                recipientRut:
                    "",

                recipientPhone:
                    "",

                addressLine1:
                    "",

                addressLine2:
                    "",

                city: "",

                state: "",

                country:
                    "Chile",

                postalCode:
                    "",

                shippingRegionCode:
                    "",

                shippingDistrictCode:
                    0,
            });
        };

    // =====================================================
    // SUBMIT
    // =====================================================

    const onSubmit = (
        data: AddressFormData
    ) => {
        if (!customer) {
            return;
        }

        if (
            editingAddress
        ) {
            updateMutation.mutate(
                {
                    addressId:
                        editingAddress.id,

                    data,
                }
            );

            return;
        }

        createMutation.mutate({
            customerId:
                customer.id,

            data,
        });
    };

    // =====================================================
    // ELIMINAR
    // =====================================================

    const handleDelete = (
        addressId: string
    ) => {
        const confirmed =
            window.confirm(
                "¿Seguro que deseas eliminar esta dirección?"
            );

        if (!confirmed) {
            return;
        }

        deleteMutation.mutate(
            addressId
        );
    };

    // =====================================================
    // ESTABLECER PREDETERMINADA
    // =====================================================

    const handleSetDefault = (
        addressId: string
    ) => {
        defaultMutation.mutate(
            addressId
        );
    };

    // =====================================================
    // ESTADOS
    // =====================================================

    const isPending =
        createMutation.isPending ||
        updateMutation.isPending;

    const isLoading =
        isCustomerLoading ||
        isAddressesLoading;

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <p className="text-sm text-gray-400">
                        Cargando direcciones...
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
                            No pudimos cargar tus
                            direcciones
                        </h1>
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

                <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">

                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            Mi cuenta
                        </p>

                        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                            Mis{" "}
                            <span className="text-yellow-400">
                                direcciones
                            </span>
                        </h1>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                            Administra las direcciones y
                            los destinatarios que utilizarás
                            para recibir tus pedidos.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={
                            handleNewAddress
                        }
                        className="flex items-center justify-center gap-2 bg-yellow-400 px-5 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                    >
                        <Plus
                            size={17}
                        />

                        Agregar dirección
                    </button>
                </div>

                {/* ================================= */}
                {/* FORMULARIO */}
                {/* ================================= */}

                {isFormOpen && (
                    <div className="mb-8 border border-yellow-400/20 bg-[#101416] p-6 sm:p-8">

                        <div className="mb-7 flex items-start justify-between gap-4">

                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.15em] text-yellow-400">
                                    {editingAddress
                                        ? "Editar dirección"
                                        : "Nueva dirección"}
                                </p>

                                <h2 className="mt-2 text-xl font-black uppercase">
                                    Datos de despacho
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={
                                    handleCloseForm
                                }
                                aria-label="Cerrar formulario"
                                className="text-gray-500 transition-colors hover:text-yellow-400"
                            >
                                <X
                                    size={20}
                                />
                            </button>
                        </div>

                        <form
                            onSubmit={
                                handleSubmit(
                                    onSubmit
                                )
                            }
                            noValidate
                            className="grid gap-5 md:grid-cols-2"
                        >

                            {/* Valores visibles en selects */}
                            <input
                                type="hidden"
                                {...register(
                                    "state"
                                )}
                            />

                            <input
                                type="hidden"
                                {...register(
                                    "city"
                                )}
                            />

                            {/* ================================= */}
                            {/* DESTINATARIO */}
                            {/* ================================= */}

                            <div className="border-b border-white/10 pb-6 md:col-span-2">

                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                                    <div>
                                        <p className="text-xs font-black uppercase tracking-[0.15em] text-yellow-400">
                                            Destinatario
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Persona que recibirá el pedido.
                                        </p>
                                    </div>

                                    <label className="flex cursor-pointer items-center gap-3">

                                        <input
                                            type="checkbox"
                                            {...register(
                                                "useCustomerData",
                                                {
                                                    onChange:
                                                        (
                                                            event
                                                        ) => {
                                                            handleUseCustomerData(
                                                                event.target
                                                                    .checked
                                                            );
                                                        },
                                                }
                                            )}
                                            className="h-4 w-4 accent-yellow-400"
                                        />

                                        <span className="text-xs font-bold uppercase tracking-wider text-gray-300">
                                            Usar mis datos
                                        </span>
                                    </label>
                                </div>
                            </div>

                            {/* Nombre */}

                            <div className="md:col-span-2">

                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Nombre del destinatario
                                </label>

                                <div
                                    className={`flex items-center gap-3 border bg-[#080B0D] px-4 transition-colors focus-within:border-yellow-400 ${
                                        errors.recipientName
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                >
                                    <UserRound
                                        size={18}
                                        className="shrink-0 text-gray-500"
                                    />

                                    <input
                                        {...register(
                                            "recipientName"
                                        )}
                                        readOnly={
                                            useCustomerData
                                        }
                                        placeholder="Nombre completo"
                                        autoComplete="name"
                                        className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600 read-only:cursor-not-allowed read-only:text-gray-500"
                                    />
                                </div>

                                {errors.recipientName && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {
                                            errors
                                                .recipientName
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* RUT */}

                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    RUT del destinatario
                                </label>

                                <div
                                    className={`flex items-center gap-3 border bg-[#080B0D] px-4 transition-colors focus-within:border-yellow-400 ${
                                        errors.recipientRut
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                >
                                    <IdCard
                                        size={18}
                                        className="shrink-0 text-gray-500"
                                    />

                                    <input
                                        {...register(
                                            "recipientRut"
                                        )}
                                        readOnly={
                                            useCustomerData
                                        }
                                        placeholder="12.345.678-5"
                                        maxLength={12}
                                        className="h-12 w-full bg-transparent text-sm uppercase text-white outline-none placeholder:text-gray-600 read-only:cursor-not-allowed read-only:text-gray-500"
                                    />
                                </div>

                                {errors.recipientRut && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {
                                            errors
                                                .recipientRut
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* Teléfono */}

                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Teléfono del destinatario
                                </label>

                                <div
                                    className={`flex items-center border bg-[#080B0D] transition-colors focus-within:border-yellow-400 ${
                                        errors.recipientPhone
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
                                        type="tel"
                                        inputMode="numeric"
                                        maxLength={9}
                                        {...register(
                                            "recipientPhone",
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
                                        readOnly={
                                            useCustomerData
                                        }
                                        placeholder="912345678"
                                        autoComplete="tel-national"
                                        className="h-12 w-full bg-transparent px-4 text-sm text-white outline-none placeholder:text-gray-600 read-only:cursor-not-allowed read-only:text-gray-500"
                                    />
                                </div>

                                {errors.recipientPhone && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {
                                            errors
                                                .recipientPhone
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* ================================= */}
                            {/* DIRECCIÓN */}
                            {/* ================================= */}

                            <div className="mt-3 border-b border-white/10 pb-4 md:col-span-2">

                                <p className="text-xs font-black uppercase tracking-[0.15em] text-yellow-400">
                                    Dirección de despacho
                                </p>

                                <p className="mt-1 text-sm text-gray-500">
                                    Lugar donde se entregará el pedido.
                                </p>
                            </div>

                            {/* Dirección */}

                            <div className="md:col-span-2">

                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Dirección
                                </label>

                                <input
                                    {...register(
                                        "addressLine1"
                                    )}
                                    placeholder="Ej: Av. Los Carrera 1234"
                                    className={`h-12 w-full border bg-[#080B0D] px-4 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-yellow-400 ${
                                        errors.addressLine1
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                />

                                {errors.addressLine1 && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {
                                            errors
                                                .addressLine1
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* Complemento */}

                            <div className="md:col-span-2">

                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Departamento / Casa /
                                    Información adicional
                                </label>

                                <input
                                    {...register(
                                        "addressLine2"
                                    )}
                                    placeholder="Ej: Depto. 504"
                                    className="h-12 w-full border border-white/10 bg-[#080B0D] px-4 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-yellow-400"
                                />
                            </div>

                            {/* ================================= */}
                            {/* REGIÓN */}
                            {/* ================================= */}

                            <div>

                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Región
                                </label>

                                <Controller
                                    name="shippingRegionCode"
                                    control={
                                        control
                                    }
                                    render={({
                                        field,
                                    }) => (
                                        <select
                                            value={
                                                field.value ??
                                                ""
                                            }
                                            onChange={(
                                                event
                                            ) => {
                                                const code =
                                                    event
                                                        .target
                                                        .value;

                                                field.onChange(
                                                    code
                                                );

                                                handleRegionChange(
                                                    code
                                                );
                                            }}
                                            disabled={
                                                isRegionsLoading
                                            }
                                            className={`h-12 w-full border bg-[#080B0D] px-4 text-sm text-white outline-none transition-colors focus:border-yellow-400 disabled:cursor-not-allowed disabled:text-gray-600 ${
                                                errors.shippingRegionCode
                                                    ? "border-red-400/70"
                                                    : "border-white/10"
                                            }`}
                                        >
                                            <option
                                                value=""
                                            >
                                                {isRegionsLoading
                                                    ? "Cargando regiones..."
                                                    : "Selecciona una región"}
                                            </option>

                                            {regions.map(
                                                (
                                                    region
                                                ) => (
                                                    <option
                                                        key={
                                                            region.codeRegion
                                                        }
                                                        value={
                                                            region.codeRegion
                                                        }
                                                    >
                                                        {
                                                            region.name
                                                        }
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    )}
                                />

                                {errors.shippingRegionCode && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {
                                            errors
                                                .shippingRegionCode
                                                .message
                                        }
                                    </p>
                                )}

                                {isRegionsError && (
                                    <p className="mt-2 text-xs text-red-400">
                                        No pudimos cargar las regiones desde Chilenvíos.
                                    </p>
                                )}
                            </div>

                            {/* ================================= */}
                            {/* COMUNA / LOCALIDAD */}
                            {/* ================================= */}

                            <div>

                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Comuna / Localidad
                                </label>

                                <Controller
                                    name="shippingDistrictCode"
                                    control={
                                        control
                                    }
                                    render={({
                                        field,
                                    }) => (
                                        <select
                                            value={
                                                field.value ??
                                                0
                                            }
                                            onChange={(
                                                event
                                            ) => {
                                                const code =
                                                    Number(
                                                        event
                                                            .target
                                                            .value
                                                    );

                                                field.onChange(
                                                    code
                                                );

                                                handleDistrictChange(
                                                    code
                                                );
                                            }}
                                            disabled={
                                                !selectedRegionCode ||
                                                isDistrictsLoading
                                            }
                                            className={`h-12 w-full border bg-[#080B0D] px-4 text-sm text-white outline-none transition-colors focus:border-yellow-400 disabled:cursor-not-allowed disabled:text-gray-600 ${
                                                errors.shippingDistrictCode
                                                    ? "border-red-400/70"
                                                    : "border-white/10"
                                            }`}
                                        >
                                            <option
                                                value={
                                                    0
                                                }
                                            >
                                                {!selectedRegionCode
                                                    ? "Selecciona primero una región"
                                                    : isDistrictsLoading
                                                      ? "Cargando comunas..."
                                                      : "Selecciona una comuna o localidad"}
                                            </option>

                                            {districts.map(
                                                (
                                                    district
                                                ) => (
                                                    <option
                                                        key={
                                                            district.code
                                                        }
                                                        value={
                                                            district.code
                                                        }
                                                    >
                                                        {
                                                            district.name
                                                        }
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    )}
                                />

                                {errors.shippingDistrictCode && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {
                                            errors
                                                .shippingDistrictCode
                                                .message
                                        }
                                    </p>
                                )}

                                {isDistrictsError && (
                                    <p className="mt-2 text-xs text-red-400">
                                        No pudimos cargar las comunas de esta región.
                                    </p>
                                )}
                            </div>

                            {/* País */}

                            <div className="md:col-span-2">

                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    País
                                </label>

                                <input
                                    {...register(
                                        "country"
                                    )}
                                    readOnly
                                    className="h-12 w-full cursor-not-allowed border border-white/10 bg-[#080B0D]/60 px-4 text-sm text-gray-500 outline-none"
                                />
                            </div>

                            {/* Código postal */}

                            <div className="md:col-span-2">

                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Código postal
                                </label>

                                <input
                                    {...register(
                                        "postalCode"
                                    )}
                                    placeholder="Opcional"
                                    className="h-12 w-full border border-white/10 bg-[#080B0D] px-4 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-yellow-400"
                                />
                            </div>

                            {/* Guardar */}

                            <div className="flex justify-end border-t border-white/10 pt-6 md:col-span-2">

                                <button
                                    type="submit"
                                    disabled={
                                        isPending ||
                                        isRegionsLoading
                                    }
                                    className="flex w-full items-center justify-center gap-2 bg-yellow-400 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                                >
                                    <Save
                                        size={17}
                                    />

                                    {isPending
                                        ? "Guardando..."
                                        : editingAddress
                                          ? "Guardar cambios"
                                          : "Agregar dirección"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* ================================= */}
                {/* DIRECCIONES */}
                {/* ================================= */}

                {addresses.length > 0 ? (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {addresses.map(
                            (
                                address
                            ) => (
                                <article
                                    key={
                                        address.id
                                    }
                                    className={`relative border bg-[#101416] p-6 ${
                                        address.is_default
                                            ? "border-yellow-400/40"
                                            : "border-white/10"
                                    }`}
                                >

                                    {address.is_default && (
                                        <div className="absolute right-4 top-4 flex items-center gap-1.5 border border-yellow-400/20 bg-yellow-400/5 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-yellow-400">

                                            <Star
                                                size={11}
                                            />

                                            Predeterminada
                                        </div>
                                    )}

                                    <div className="mb-5 flex h-11 w-11 items-center justify-center border border-yellow-400/20 bg-[#080B0D]">

                                        <MapPin
                                            size={21}
                                            className="text-yellow-400"
                                        />
                                    </div>

                                    {/* Destinatario */}

                                    {address.recipient_name && (
                                        <div className="mb-5 border-b border-white/10 pb-5">

                                            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-600">
                                                Destinatario
                                            </p>

                                            <p className="mt-2 text-sm font-bold text-gray-200">
                                                {
                                                    address.recipient_name
                                                }
                                            </p>

                                            {address.recipient_rut && (
                                                <p className="mt-1 text-xs text-gray-500">
                                                    RUT:{" "}
                                                    {formatRut(
                                                        address.recipient_rut
                                                    )}
                                                </p>
                                            )}

                                            {address.recipient_phone && (
                                                <p className="mt-1 text-xs text-gray-500">
                                                    {
                                                        address.recipient_phone
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {/* Dirección */}

                                    <h2 className="pr-28 text-base font-black">
                                        {
                                            address.address_line1
                                        }
                                    </h2>

                                    {address.address_line2 && (
                                        <p className="mt-1 text-sm text-gray-400">
                                            {
                                                address.address_line2
                                            }
                                        </p>
                                    )}

                                    <p className="mt-4 text-sm leading-6 text-gray-500">
                                        {
                                            address.city
                                        }
                                        ,{" "}
                                        {
                                            address.state
                                        }
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {
                                            address.country
                                        }
                                    </p>

                                    {address.postal_code && (
                                        <p className="mt-1 text-xs text-gray-600">
                                            Código postal:{" "}
                                            {
                                                address.postal_code
                                            }
                                        </p>
                                    )}

                                    {!address.is_default && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleSetDefault(
                                                    address.id
                                                )
                                            }
                                            disabled={
                                                defaultMutation.isPending
                                            }
                                            className="mt-6 flex w-full items-center justify-center gap-2 border border-yellow-400/20 bg-yellow-400/5 px-4 py-3 text-[10px] font-black uppercase tracking-wider text-yellow-400 transition-colors hover:border-yellow-400/50 hover:bg-yellow-400/10 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            <Check
                                                size={14}
                                            />

                                            Usar como predeterminada
                                        </button>
                                    )}

                                    <div className="mt-4 flex gap-3 border-t border-white/10 pt-5">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleEditAddress(
                                                    address
                                                )
                                            }
                                            className="flex flex-1 items-center justify-center gap-2 border border-white/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-300 transition-colors hover:border-yellow-400/40 hover:text-yellow-400"
                                        >
                                            <Edit3
                                                size={15}
                                            />

                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDelete(
                                                    address.id
                                                )
                                            }
                                            disabled={
                                                deleteMutation.isPending
                                            }
                                            aria-label="Eliminar dirección"
                                            className="flex h-11 w-11 items-center justify-center border border-white/10 text-gray-500 transition-colors hover:border-red-400/40 hover:text-red-400 disabled:opacity-40"
                                        >
                                            <Trash2
                                                size={16}
                                            />
                                        </button>
                                    </div>
                                </article>
                            )
                        )}
                    </div>
                ) : (
                    <div className="border border-white/10 bg-[#101416] px-6 py-16 text-center">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center border border-white/10 bg-[#080B0D]">

                            <MapPin
                                size={28}
                                className="text-yellow-400"
                            />
                        </div>

                        <h2 className="mt-5 text-xl font-black uppercase">
                            No tienes direcciones
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                            Agrega una dirección para
                            utilizarla posteriormente
                            durante el proceso de compra.
                        </p>

                        <button
                            type="button"
                            onClick={
                                handleNewAddress
                            }
                            className="mt-6 inline-flex items-center gap-2 bg-yellow-400 px-5 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                        >
                            <Plus
                                size={17}
                            />

                            Agregar dirección
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};