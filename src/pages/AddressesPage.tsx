import {
    useEffect,
    useState,
} from "react";

import {
    ArrowLeft,
    Check,
    Edit3,
    MapPin,
    Plus,
    Save,
    Star,
    Trash2,
    X,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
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
        handleSubmit,
        reset,

        formState: {
            errors,
        },
    } =
        useForm<AddressFormData>(
            {
                resolver:
                    zodResolver(
                        addressSchema
                    ),

                defaultValues: {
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
                },
            }
        );

    // =====================================================
    // CARGAR DIRECCIÓN AL EDITAR
    // =====================================================

    useEffect(() => {
        if (!editingAddress) {
            return;
        }

        reset({
            addressLine1:
                editingAddress.address_line1 ??
                "",

            addressLine2:
                editingAddress.address_line2 ??
                "",

            city:
                editingAddress.city ??
                "",

            state:
                editingAddress.state ??
                "",

            country:
                editingAddress.country ??
                "Chile",

            postalCode:
                editingAddress.postal_code ??
                "",
        });
    }, [
        editingAddress,
        reset,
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
            setEditingAddress(
                null
            );

            reset({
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
                            Administra las
                            direcciones que
                            utilizarás para recibir
                            tus pedidos.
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
                                    Departamento /
                                    Casa / Información
                                    adicional
                                </label>

                                <input
                                    {...register(
                                        "addressLine2"
                                    )}
                                    placeholder="Ej: Depto. 504"
                                    className="h-12 w-full border border-white/10 bg-[#080B0D] px-4 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-yellow-400"
                                />
                            </div>

                            {/* Ciudad */}
                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Comuna / Ciudad
                                </label>

                                <input
                                    {...register(
                                        "city"
                                    )}
                                    placeholder="Concepción"
                                    className={`h-12 w-full border bg-[#080B0D] px-4 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-yellow-400 ${
                                        errors.city
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                />

                                {errors.city && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {
                                            errors
                                                .city
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* Región */}
                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Región
                                </label>

                                <input
                                    {...register(
                                        "state"
                                    )}
                                    placeholder="Biobío"
                                    className={`h-12 w-full border bg-[#080B0D] px-4 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-yellow-400 ${
                                        errors.state
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                />

                                {errors.state && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {
                                            errors
                                                .state
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* País */}
                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
                                    País
                                </label>

                                <input
                                    {...register(
                                        "country"
                                    )}
                                    className={`h-12 w-full border bg-[#080B0D] px-4 text-sm text-white outline-none transition-colors focus:border-yellow-400 ${
                                        errors.country
                                            ? "border-red-400/70"
                                            : "border-white/10"
                                    }`}
                                />

                                {errors.country && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {
                                            errors
                                                .country
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* Código postal */}
                            <div>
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
                                        isPending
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

                                    {/* Predeterminada */}
                                    {address.is_default && (
                                        <div className="absolute right-4 top-4 flex items-center gap-1.5 border border-yellow-400/20 bg-yellow-400/5 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-yellow-400">

                                            <Star
                                                size={
                                                    11
                                                }
                                            />

                                            Predeterminada
                                        </div>
                                    )}

                                    {/* Icono */}
                                    <div className="mb-5 flex h-11 w-11 items-center justify-center border border-yellow-400/20 bg-[#080B0D]">

                                        <MapPin
                                            size={
                                                21
                                            }
                                            className="text-yellow-400"
                                        />
                                    </div>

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
                                            Código
                                            postal:{" "}
                                            {
                                                address.postal_code
                                            }
                                        </p>
                                    )}

                                    {/* Predeterminada */}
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
                                                size={
                                                    14
                                                }
                                            />

                                            Usar como predeterminada
                                        </button>
                                    )}

                                    {/* Acciones */}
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
                                                size={
                                                    15
                                                }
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
                                                size={
                                                    16
                                                }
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