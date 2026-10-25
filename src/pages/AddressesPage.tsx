import { useEffect, useState, type ReactNode } from "react";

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

import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useMutation, useQueryClient } from "@tanstack/react-query";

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

// ==========================================
// ESTILOS CYBERPUNK: DIRECCIONES
// Autocontenido (clases er-ad-*).
// Paleta: amarillo #fcee0a · cian #00f0ff · magenta #ff2a6d · fondo #07070d
// ==========================================

const addressStyles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

.er-ad {
    font-family: 'Rajdhani', sans-serif;
}

.er-ad-mono {
    font-family: 'Share Tech Mono', ui-monospace, monospace;
}

.er-ad-cut {
    clip-path: polygon(
        0 0,
        calc(100% - 18px) 0,
        100% 18px,
        100% 100%,
        18px 100%,
        0 calc(100% - 18px)
    );
}

.er-ad-cut-sm {
    clip-path: polygon(
        0 0,
        calc(100% - 8px) 0,
        100% 8px,
        100% 100%,
        8px 100%,
        0 calc(100% - 8px)
    );
}

.er-ad-hazard {
    background: repeating-linear-gradient(
        -45deg,
        #fcee0a 0px,
        #fcee0a 8px,
        #07070d 8px,
        #07070d 16px
    );
}

/* Título con glitch */
.er-ad-glitch {
    position: relative;
    display: inline-block;
    text-shadow: 2px 0 #ff2a6d, -2px 0 #00f0ff;
    animation: er-ad-skew 4s infinite steps(1);
}

.er-ad-glitch::before,
.er-ad-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.er-ad-glitch::before {
    color: #00f0ff;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 60% 0);
    animation: er-ad-a 3s infinite steps(1);
}

.er-ad-glitch::after {
    color: #ff2a6d;
    transform: translate(2px, 0);
    clip-path: inset(60% 0 0 0);
    animation: er-ad-b 3.4s infinite steps(1);
}

@keyframes er-ad-a {
    0%, 92%, 100% { clip-path: inset(0 0 100% 0); }
    93% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 0); }
    95% { clip-path: inset(50% 0 20% 0); transform: translate(3px, 0); }
    97% { clip-path: inset(30% 0 40% 0); transform: translate(-2px, 0); }
}

@keyframes er-ad-b {
    0%, 90%, 100% { clip-path: inset(100% 0 0 0); }
    91% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
    94% { clip-path: inset(20% 0 55% 0); transform: translate(-3px, 0); }
    96% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
}

@keyframes er-ad-skew {
    0%, 94%, 100% { transform: none; }
    95% { transform: skewX(-6deg); }
    96% { transform: skewX(4deg); }
}

.er-ad-blink {
    animation: er-ad-blink 1s infinite steps(1);
}

@keyframes er-ad-blink {
    50% { opacity: 0; }
}

/* Marcos de neón */
.er-ad-frame {
    padding: 1px;
    background: linear-gradient(
        135deg,
        var(--accent, #fcee0a) 0%,
        rgba(255, 255, 255, 0.08) 35%,
        rgba(255, 255, 255, 0.08) 65%,
        var(--accent, #fcee0a) 100%
    );
}

.er-ad-frame.is-yellow { --accent: #fcee0a; }
.er-ad-frame.is-cyan   { --accent: #00f0ff; }
.er-ad-frame.is-pink   { --accent: #ff2a6d; }

.er-ad-inner {
    position: relative;
    height: 100%;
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
.er-ad-field {
    padding: 1px;
    background: rgba(0, 240, 255, 0.3);
    transition: background 0.15s, filter 0.15s;
}

.er-ad-field:focus-within {
    background: #00f0ff;
    filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.45));
}

.er-ad-field.has-error {
    background: rgba(255, 42, 109, 0.8);
}

.er-ad-field.has-error:focus-within {
    background: #ff2a6d;
    filter: drop-shadow(0 0 8px rgba(255, 42, 109, 0.5));
}

.er-ad-field.is-readonly {
    background: rgba(255, 255, 255, 0.12);
    filter: none;
}

.er-ad-field-inner {
    background: #07070d;
}

/* Selects con desplegable oscuro */
.er-ad-select {
    color-scheme: dark;
}

.er-ad-select option {
    background: #07070d;
    color: #fff;
}

/* Botón principal */
.er-ad-btn {
    background: #fcee0a;
    color: #000;
    transition: background 0.15s, box-shadow 0.15s;
}

.er-ad-btn:hover:not(:disabled) {
    background: #00f0ff;
    box-shadow: 0 0 26px rgba(0, 240, 255, 0.5);
}

.er-ad-btn:disabled {
    background: #2a2a35;
    color: #6b7280;
    cursor: not-allowed;
}

/* Botones de contorno */
.er-ad-outline {
    box-shadow: inset 0 0 0 1px var(--line, rgba(255, 255, 255, 0.2));
    color: var(--line-text, #d1d5db);
    transition: background 0.15s, box-shadow 0.15s, color 0.15s;
}

.er-ad-outline:hover:not(:disabled) {
    background: color-mix(in srgb, var(--line-hover, #fcee0a) 10%, transparent);
    box-shadow: inset 0 0 0 1px var(--line-hover, #fcee0a);
    color: var(--line-hover, #fcee0a);
}

.er-ad-outline:disabled {
    cursor: not-allowed;
    opacity: 0.4;
}

.er-ad-outline.is-yellow {
    --line: rgba(252, 238, 10, 0.5);
    --line-text: #fcee0a;
    --line-hover: #fcee0a;
}

.er-ad-outline.is-cyan {
    --line: rgba(0, 240, 255, 0.45);
    --line-text: #00f0ff;
    --line-hover: #00f0ff;
}

.er-ad-outline.is-pink {
    --line: rgba(255, 42, 109, 0.45);
    --line-text: #ff2a6d;
    --line-hover: #ff2a6d;
}

@media (prefers-reduced-motion: reduce) {
    .er-ad-glitch,
    .er-ad-glitch::before,
    .er-ad-glitch::after,
    .er-ad-blink {
        animation: none;
    }

    .er-ad-field,
    .er-ad-outline {
        transition: none;
    }
}
`;

type Address = NonNullable<ReturnType<typeof useAddresses>["data"]>[number];

// =====================================================
// TELÉFONO PARA EL FORMULARIO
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
// NORMALIZAR RUT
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
// FORMATEAR RUT
// =====================================================

const formatRut = (rut?: string | null) => {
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
// COMPONENTES DE APOYO
// =====================================================

const Field = ({
    label,
    htmlFor,
    icon,
    error,
    readOnly = false,
    className = "",
    children,
}: {
    label: string;
    htmlFor?: string;
    icon?: ReactNode;
    error?: string;
    readOnly?: boolean;
    className?: string;
    children: ReactNode;
}) => (
    <div className={className}>
        <label
            htmlFor={htmlFor}
            className="er-ad-mono mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#00f0ff]/70"
        >
            {label}
        </label>

        <div
            className={`er-ad-field er-ad-cut-sm ${
                error ? "has-error" : ""
            } ${readOnly ? "is-readonly" : ""}`}
        >
            <div
                className={`er-ad-field-inner er-ad-cut-sm flex items-center gap-3 px-4 ${
                    readOnly ? "opacity-70" : ""
                }`}
            >
                {icon}

                {children}
            </div>
        </div>

        {error && (
            <p className="er-ad-mono mt-2 text-xs uppercase tracking-wider text-[#ff2a6d]">
                // {error}
            </p>
        )}
    </div>
);

const SectionTitle = ({
    title,
    description,
}: {
    title: string;
    description: string;
}) => (
    <div>
        <p className="text-2xl font-bold uppercase leading-none tracking-wider text-white">
            {title}
        </p>

        <p className="er-ad-mono mt-1 text-xs text-gray-500">
            &gt; {description}
        </p>
    </div>
);

const iconClass = "shrink-0 text-[#00f0ff]/70";

const inputClass =
    "er-ad-mono h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600 read-only:cursor-not-allowed read-only:text-gray-500";

export const AddressesPage = () => {
    const queryClient = useQueryClient();

    // =====================================================
    // USUARIO
    // =====================================================

    const user = useAuthStore((state) => state.user);

    // =====================================================
    // CUSTOMER
    // =====================================================

    const { data: customer, isLoading: isCustomerLoading } = useCustomer(
        user?.id
    );

    // =====================================================
    // DIRECCIONES
    // =====================================================

    const {
        data: addresses = [],
        isLoading: isAddressesLoading,
        isError,
    } = useAddresses(customer?.id);

    // =====================================================
    // REGIONES CHILENVÍOS
    // =====================================================

    const {
        data: regions = [],
        isLoading: isRegionsLoading,
        isError: isRegionsError,
    } = useChilenviosRegions();

    // =====================================================
    // ESTADO DEL FORMULARIO
    // =====================================================

    const [isFormOpen, setIsFormOpen] = useState(false);

    const [editingAddress, setEditingAddress] = useState<Address | null>(null);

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

        formState: { errors },
    } = useForm<AddressFormData>({
        resolver: zodResolver(addressSchema),

        defaultValues: {
            useCustomerData: true,

            recipientName: "",

            recipientRut: "",

            recipientPhone: "",

            addressLine1: "",

            addressLine2: "",

            city: "",

            state: "",

            country: "Chile",

            postalCode: "",

            shippingRegionCode: "",

            shippingDistrictCode: 0,
        },
    });

    const useCustomerData = watch("useCustomerData");

    const selectedRegionCode = watch("shippingRegionCode");

    // =====================================================
    // COMUNAS / LOCALIDADES CHILENVÍOS
    // =====================================================

    const {
        data: districts = [],
        isLoading: isDistrictsLoading,
        isError: isDistrictsError,
    } = useChilenviosDistricts(selectedRegionCode || undefined);

    // =====================================================
    // CUSTOMER COMPLETO PARA DESTINATARIO
    // =====================================================

    const customerHasRecipientData = Boolean(
        customer?.full_name && customer?.rut && customer?.phone
    );

    // =====================================================
    // DATOS DEL CUSTOMER
    // =====================================================

    const getCustomerRecipient = () => ({
        recipientName: customer?.full_name ?? "",

        recipientRut: customer?.rut ?? "",

        recipientPhone: getPhoneForForm(customer?.phone),
    });

    // =====================================================
    // DIRECCIÓN USA DATOS DEL CUSTOMER
    // =====================================================

    const addressUsesCustomerData = (address: Address) => {
        if (!customer) {
            return false;
        }

        return (
            (address.recipient_name ?? "").trim() ===
                (customer.full_name ?? "").trim() &&
            normalizeRut(address.recipient_rut) === normalizeRut(customer.rut) &&
            getPhoneForForm(address.recipient_phone) ===
                getPhoneForForm(customer.phone)
        );
    };

    // =====================================================
    // CARGAR DIRECCIÓN AL EDITAR
    // =====================================================

    useEffect(() => {
        if (!editingAddress || !customer) {
            return;
        }

        const hasRecipientData = Boolean(
            editingAddress.recipient_name ||
                editingAddress.recipient_rut ||
                editingAddress.recipient_phone
        );

        const usesCustomer =
            customerHasRecipientData &&
            (!hasRecipientData || addressUsesCustomerData(editingAddress));

        const customerRecipient = getCustomerRecipient();

        reset({
            useCustomerData: usesCustomer,

            recipientName: hasRecipientData
                ? (editingAddress.recipient_name ?? "")
                : customerRecipient.recipientName,

            recipientRut: hasRecipientData
                ? (editingAddress.recipient_rut ?? "")
                : customerRecipient.recipientRut,

            recipientPhone: hasRecipientData
                ? getPhoneForForm(editingAddress.recipient_phone)
                : customerRecipient.recipientPhone,

            addressLine1: editingAddress.address_line1 ?? "",

            addressLine2: editingAddress.address_line2 ?? "",

            city: editingAddress.city ?? "",

            state: editingAddress.state ?? "",

            country: editingAddress.country ?? "Chile",

            postalCode: editingAddress.postal_code ?? "",

            shippingRegionCode: editingAddress.shipping_region_code ?? "",

            shippingDistrictCode: editingAddress.shipping_district_code ?? 0,
        });
    }, [editingAddress, customer, reset, customerHasRecipientData]);

    // =====================================================
    // REFRESCAR DIRECCIONES
    // =====================================================

    const refreshAddresses = async () => {
        await queryClient.invalidateQueries({
            queryKey: ["addresses", customer?.id],
        });
    };

    // =====================================================
    // CREAR
    // =====================================================

    const createMutation = useMutation({
        mutationFn: createAddress,

        onSuccess: async () => {
            await refreshAddresses();

            toast.success("Dirección agregada correctamente");

            handleCloseForm();
        },

        onError: (error) => {
            console.error("Error creando dirección:", error);

            toast.error("No se pudo agregar la dirección.");
        },
    });

    // =====================================================
    // ACTUALIZAR
    // =====================================================

    const updateMutation = useMutation({
        mutationFn: updateAddress,

        onSuccess: async () => {
            await refreshAddresses();

            toast.success("Dirección actualizada correctamente");

            handleCloseForm();
        },

        onError: (error) => {
            console.error("Error actualizando dirección:", error);

            toast.error("No se pudo actualizar la dirección.");
        },
    });

    // =====================================================
    // ELIMINAR
    // =====================================================

    const deleteMutation = useMutation({
        mutationFn: deleteAddress,

        onSuccess: async () => {
            await refreshAddresses();

            toast.success("Dirección eliminada correctamente");
        },

        onError: (error) => {
            console.error("Error eliminando dirección:", error);

            toast.error("No se pudo eliminar la dirección.");
        },
    });

    // =====================================================
    // DIRECCIÓN PREDETERMINADA
    // =====================================================

    const defaultMutation = useMutation({
        mutationFn: setDefaultAddress,

        onSuccess: async () => {
            await refreshAddresses();

            toast.success("Dirección predeterminada actualizada");
        },

        onError: (error) => {
            console.error("Error cambiando dirección predeterminada:", error);

            toast.error("No se pudo cambiar la dirección predeterminada.");
        },
    });

    // =====================================================
    // NUEVA DIRECCIÓN
    // =====================================================

    const handleNewAddress = () => {
        if (!customer) {
            return;
        }

        setEditingAddress(null);

        const customerRecipient = getCustomerRecipient();

        reset({
            useCustomerData: customerHasRecipientData,

            recipientName: customerRecipient.recipientName,

            recipientRut: customerRecipient.recipientRut,

            recipientPhone: customerRecipient.recipientPhone,

            addressLine1: "",

            addressLine2: "",

            city: "",

            state: "",

            country: "Chile",

            postalCode: "",

            shippingRegionCode: "",

            shippingDistrictCode: 0,
        });

        setIsFormOpen(true);
    };

    // =====================================================
    // EDITAR
    // =====================================================

    const handleEditAddress = (address: Address) => {
        setEditingAddress(address);

        setIsFormOpen(true);
    };

    // =====================================================
    // USAR MIS DATOS
    // =====================================================

    const handleUseCustomerData = (checked: boolean) => {
        if (!checked) {
            return;
        }

        if (!customer || !customerHasRecipientData) {
            setValue("useCustomerData", false);

            toast.error(
                "Completa primero tu nombre, RUT y teléfono en Mi Perfil."
            );

            return;
        }

        const customerRecipient = getCustomerRecipient();

        setValue("recipientName", customerRecipient.recipientName, {
            shouldValidate: true,
            shouldDirty: true,
        });

        setValue("recipientRut", customerRecipient.recipientRut, {
            shouldValidate: true,
            shouldDirty: true,
        });

        setValue("recipientPhone", customerRecipient.recipientPhone, {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // =====================================================
    // CAMBIAR REGIÓN
    // =====================================================

    const handleRegionChange = (codeRegion: string) => {
        const region = regions.find((item) => item.codeRegion === codeRegion);

        setValue("state", region?.name ?? "", {
            shouldValidate: true,
            shouldDirty: true,
        });

        // Al cambiar región,
        // eliminamos la comuna anterior.

        setValue("shippingDistrictCode", 0, {
            shouldValidate: true,
            shouldDirty: true,
        });

        setValue("city", "", {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // =====================================================
    // CAMBIAR COMUNA / LOCALIDAD
    // =====================================================

    const handleDistrictChange = (districtCode: number) => {
        const district = districts.find((item) => item.code === districtCode);

        setValue("city", district?.name ?? "", {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // =====================================================
    // CERRAR FORMULARIO
    // =====================================================

    const handleCloseForm = () => {
        setIsFormOpen(false);

        setEditingAddress(null);

        reset({
            useCustomerData: true,

            recipientName: "",

            recipientRut: "",

            recipientPhone: "",

            addressLine1: "",

            addressLine2: "",

            city: "",

            state: "",

            country: "Chile",

            postalCode: "",

            shippingRegionCode: "",

            shippingDistrictCode: 0,
        });
    };

    // =====================================================
    // SUBMIT
    // =====================================================

    const onSubmit = (data: AddressFormData) => {
        if (!customer) {
            return;
        }

        if (editingAddress) {
            updateMutation.mutate({
                addressId: editingAddress.id,

                data,
            });

            return;
        }

        createMutation.mutate({
            customerId: customer.id,

            data,
        });
    };

    // =====================================================
    // ELIMINAR
    // =====================================================

    const handleDelete = (addressId: string) => {
        const confirmed = window.confirm(
            "¿Seguro que deseas eliminar esta dirección?"
        );

        if (!confirmed) {
            return;
        }

        deleteMutation.mutate(addressId);
    };

    // =====================================================
    // ESTABLECER PREDETERMINADA
    // =====================================================

    const handleSetDefault = (addressId: string) => {
        defaultMutation.mutate(addressId);
    };

    // =====================================================
    // ESTADOS
    // =====================================================

    const isPending = createMutation.isPending || updateMutation.isPending;

    const isLoading = isCustomerLoading || isAddressesLoading;

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isLoading) {
        return (
            <section className="er-ad min-h-screen bg-[#07070d] py-16 text-white">
                <style>{addressStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="er-ad-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Cargando direcciones
                        <span className="er-ad-blink">_</span>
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
            <section className="er-ad min-h-screen bg-[#07070d] py-16 text-white">
                <style>{addressStyles}</style>

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <div className="er-ad-frame is-pink er-ad-cut">
                        <div className="er-ad-inner er-ad-cut p-8">
                            <p className="er-ad-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                                // Error
                            </p>

                            <h1 className="mt-3 text-3xl font-bold uppercase tracking-wider text-[#ff2a6d]">
                                No pudimos cargar tus direcciones
                            </h1>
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
        <section className="er-ad min-h-screen bg-[#07070d] py-12 text-white sm:py-16">
            <style>{addressStyles}</style>

            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                {/* ================================= */}
                {/* VOLVER */}
                {/* ================================= */}

                <Link
                    to="/mi-cuenta"
                    className="er-ad-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                >
                    <ArrowLeft size={16} />

                    Volver a mi cuenta
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 flex flex-col justify-between gap-6 border-b border-dashed border-[#00f0ff]/25 pb-8 md:flex-row md:items-end">
                    <div>
                        <div className="flex items-center gap-3">
                            <div
                                aria-hidden="true"
                                className="er-ad-hazard h-3 w-16"
                            />

                            <p className="er-ad-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                Mi cuenta
                            </p>
                        </div>

                        <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                            Mis{" "}
                            <span
                                className="er-ad-glitch text-[#fcee0a]"
                                data-text="direcciones"
                            >
                                direcciones
                            </span>
                        </h1>

                        <p className="er-ad-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                            &gt; Administra las direcciones y los destinatarios
                            que utilizarás para recibir tus pedidos
                            <span className="er-ad-blink text-[#fcee0a]">_</span>
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleNewAddress}
                        className="er-ad-btn er-ad-cut-sm flex items-center justify-center gap-2 px-5 py-3.5 text-lg font-bold uppercase tracking-widest"
                    >
                        <Plus size={17} />

                        Agregar dirección
                    </button>
                </div>

                {/* ================================= */}
                {/* FORMULARIO */}
                {/* ================================= */}

                {isFormOpen && (
                    <div
                        className={`er-ad-frame er-ad-cut mb-8 ${
                            editingAddress ? "is-cyan" : "is-yellow"
                        }`}
                    >
                        <div className="er-ad-inner er-ad-cut p-6 sm:p-8">
                            <div className="mb-7 flex items-start justify-between gap-4">
                                <div>
                                    <p className="er-ad-mono text-[10px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                        //{" "}
                                        {editingAddress
                                            ? "Modo edición"
                                            : "Nuevo registro"}
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold uppercase leading-none tracking-wider">
                                        {editingAddress
                                            ? "Editar dirección"
                                            : "Nueva dirección"}
                                    </h2>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleCloseForm}
                                    aria-label="Cerrar formulario"
                                    className="text-gray-500 transition-colors hover:text-[#ff2a6d]"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate
                                className="grid gap-5 md:grid-cols-2"
                            >
                                {/* Valores visibles en selects */}
                                <input type="hidden" {...register("state")} />

                                <input type="hidden" {...register("city")} />

                                {/* ================================= */}
                                {/* DESTINATARIO */}
                                {/* ================================= */}

                                <div className="border-b border-dashed border-[#00f0ff]/25 pb-6 md:col-span-2">
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                        <SectionTitle
                                            title="Destinatario"
                                            description="Persona que recibirá el pedido"
                                        />

                                        <label className="er-ad-cut-sm flex cursor-pointer items-center gap-3 bg-[#07070d] px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] transition hover:shadow-[inset_0_0_0_1px_rgba(252,238,10,0.5)]">
                                            <input
                                                type="checkbox"
                                                {...register(
                                                    "useCustomerData",
                                                    {
                                                        onChange: (event) => {
                                                            handleUseCustomerData(
                                                                event.target
                                                                    .checked
                                                            );
                                                        },
                                                    }
                                                )}
                                                className="h-4 w-4 accent-[#fcee0a]"
                                            />

                                            <span className="er-ad-mono text-xs uppercase tracking-widest text-gray-300">
                                                Usar mis datos
                                            </span>
                                        </label>
                                    </div>
                                </div>

                                {/* Nombre */}
                                <Field
                                    label="Nombre del destinatario"
                                    htmlFor="recipientName"
                                    className="md:col-span-2"
                                    readOnly={useCustomerData}
                                    icon={
                                        <UserRound
                                            size={18}
                                            className={iconClass}
                                        />
                                    }
                                    error={errors.recipientName?.message}
                                >
                                    <input
                                        id="recipientName"
                                        {...register("recipientName")}
                                        readOnly={useCustomerData}
                                        placeholder="Nombre completo"
                                        autoComplete="name"
                                        className={inputClass}
                                    />
                                </Field>

                                {/* RUT */}
                                <Field
                                    label="RUT del destinatario"
                                    htmlFor="recipientRut"
                                    readOnly={useCustomerData}
                                    icon={
                                        <IdCard
                                            size={18}
                                            className={iconClass}
                                        />
                                    }
                                    error={errors.recipientRut?.message}
                                >
                                    <input
                                        id="recipientRut"
                                        {...register("recipientRut")}
                                        readOnly={useCustomerData}
                                        placeholder="12.345.678-5"
                                        maxLength={12}
                                        className={`${inputClass} uppercase`}
                                    />
                                </Field>

                                {/* Teléfono */}
                                <Field
                                    label="Teléfono del destinatario"
                                    htmlFor="recipientPhone"
                                    readOnly={useCustomerData}
                                    icon={
                                        <>
                                            <Phone
                                                size={18}
                                                className={iconClass}
                                            />

                                            <span className="er-ad-mono text-sm text-[#fcee0a]">
                                                +56
                                            </span>

                                            <span className="h-6 w-px shrink-0 bg-white/10" />
                                        </>
                                    }
                                    error={errors.recipientPhone?.message}
                                >
                                    <input
                                        id="recipientPhone"
                                        type="tel"
                                        inputMode="numeric"
                                        maxLength={9}
                                        {...register("recipientPhone", {
                                            onChange: (event) => {
                                                event.target.value =
                                                    event.target.value
                                                        .replace(/\D/g, "")
                                                        .slice(0, 9);
                                            },
                                        })}
                                        readOnly={useCustomerData}
                                        placeholder="912345678"
                                        autoComplete="tel-national"
                                        className={inputClass}
                                    />
                                </Field>

                                {/* ================================= */}
                                {/* DIRECCIÓN */}
                                {/* ================================= */}

                                <div className="mt-3 border-b border-dashed border-[#00f0ff]/25 pb-4 md:col-span-2">
                                    <SectionTitle
                                        title="Dirección de despacho"
                                        description="Lugar donde se entregará el pedido"
                                    />
                                </div>

                                {/* Dirección */}
                                <Field
                                    label="Dirección"
                                    htmlFor="addressLine1"
                                    className="md:col-span-2"
                                    error={errors.addressLine1?.message}
                                >
                                    <input
                                        id="addressLine1"
                                        {...register("addressLine1")}
                                        placeholder="Ej: Av. Los Carrera 1234"
                                        className={inputClass}
                                    />
                                </Field>

                                {/* Complemento */}
                                <Field
                                    label="Departamento / Casa / Información adicional"
                                    htmlFor="addressLine2"
                                    className="md:col-span-2"
                                >
                                    <input
                                        id="addressLine2"
                                        {...register("addressLine2")}
                                        placeholder="Ej: Depto. 504"
                                        className={inputClass}
                                    />
                                </Field>

                                {/* Región */}
                                <Field
                                    label="Región"
                                    error={errors.shippingRegionCode?.message}
                                >
                                    <Controller
                                        name="shippingRegionCode"
                                        control={control}
                                        render={({ field }) => (
                                            <select
                                                value={field.value ?? ""}
                                                onChange={(event) => {
                                                    const code =
                                                        event.target.value;

                                                    field.onChange(code);

                                                    handleRegionChange(code);
                                                }}
                                                disabled={isRegionsLoading}
                                                className={`er-ad-select ${inputClass} disabled:cursor-not-allowed disabled:text-gray-600`}
                                            >
                                                <option value="">
                                                    {isRegionsLoading
                                                        ? "Cargando regiones..."
                                                        : "Selecciona una región"}
                                                </option>

                                                {regions.map((region) => (
                                                    <option
                                                        key={region.codeRegion}
                                                        value={region.codeRegion}
                                                    >
                                                        {region.name}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    />
                                </Field>

                                {/* Comuna / Localidad */}
                                <Field
                                    label="Comuna / Localidad"
                                    error={errors.shippingDistrictCode?.message}
                                >
                                    <Controller
                                        name="shippingDistrictCode"
                                        control={control}
                                        render={({ field }) => (
                                            <select
                                                value={field.value ?? 0}
                                                onChange={(event) => {
                                                    const code = Number(
                                                        event.target.value
                                                    );

                                                    field.onChange(code);

                                                    handleDistrictChange(code);
                                                }}
                                                disabled={
                                                    !selectedRegionCode ||
                                                    isDistrictsLoading
                                                }
                                                className={`er-ad-select ${inputClass} disabled:cursor-not-allowed disabled:text-gray-600`}
                                            >
                                                <option value={0}>
                                                    {!selectedRegionCode
                                                        ? "Selecciona primero una región"
                                                        : isDistrictsLoading
                                                          ? "Cargando comunas..."
                                                          : "Selecciona una comuna o localidad"}
                                                </option>

                                                {districts.map((district) => (
                                                    <option
                                                        key={district.code}
                                                        value={district.code}
                                                    >
                                                        {district.name}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    />
                                </Field>

                                {/* Errores de carga de Chilenvíos */}
                                {(isRegionsError || isDistrictsError) && (
                                    <div className="er-ad-mono text-xs uppercase tracking-wider text-[#ff2a6d] md:col-span-2">
                                        {isRegionsError && (
                                            <p>
                                                // No pudimos cargar las
                                                regiones desde Chilenvíos.
                                            </p>
                                        )}

                                        {isDistrictsError && (
                                            <p>
                                                // No pudimos cargar las
                                                comunas de esta región.
                                            </p>
                                        )}
                                    </div>
                                )}

                                {/* País */}
                                <Field
                                    label="País"
                                    htmlFor="country"
                                    className="md:col-span-2"
                                    readOnly
                                >
                                    <input
                                        id="country"
                                        {...register("country")}
                                        readOnly
                                        className={inputClass}
                                    />
                                </Field>

                                {/* Código postal */}
                                <Field
                                    label="Código postal"
                                    htmlFor="postalCode"
                                    className="md:col-span-2"
                                >
                                    <input
                                        id="postalCode"
                                        {...register("postalCode")}
                                        placeholder="Opcional"
                                        className={inputClass}
                                    />
                                </Field>

                                {/* Guardar */}
                                <div className="flex justify-end border-t border-dashed border-[#00f0ff]/25 pt-6 md:col-span-2">
                                    <button
                                        type="submit"
                                        disabled={isPending || isRegionsLoading}
                                        className="er-ad-btn er-ad-cut-sm flex w-full items-center justify-center gap-2 px-6 py-3.5 text-lg font-bold uppercase tracking-widest sm:w-auto"
                                    >
                                        <Save size={17} />

                                        {isPending
                                            ? "Guardando..."
                                            : editingAddress
                                              ? "Guardar cambios"
                                              : "Agregar dirección"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* ================================= */}
                {/* DIRECCIONES */}
                {/* ================================= */}

                {addresses.length > 0 ? (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {addresses.map((address, index) => (
                            <article
                                key={address.id}
                                className={`er-ad-frame er-ad-cut ${
                                    address.is_default ? "is-yellow" : "is-cyan"
                                }`}
                            >
                                <div className="er-ad-inner er-ad-cut p-6">
                                    <span className="er-ad-mono absolute bottom-3 right-6 text-[9px] text-gray-600">
                                        ADR.{String(index + 1).padStart(2, "0")}
                                    </span>

                                    {address.is_default && (
                                        <div className="er-ad-cut-sm er-ad-mono absolute right-5 top-4 flex items-center gap-1.5 bg-[#fcee0a]/10 px-2.5 py-1 text-[9px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                                            <Star size={11} />

                                            Predeterminada
                                        </div>
                                    )}

                                    <div
                                        className={`er-ad-cut-sm mb-5 flex h-11 w-11 items-center justify-center bg-[#07070d] ${
                                            address.is_default
                                                ? "shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]"
                                                : "shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]"
                                        }`}
                                    >
                                        <MapPin
                                            size={21}
                                            className={
                                                address.is_default
                                                    ? "text-[#fcee0a]"
                                                    : "text-[#00f0ff]"
                                            }
                                        />
                                    </div>

                                    {/* Destinatario */}
                                    {address.recipient_name && (
                                        <div className="mb-5 border-b border-dashed border-[#00f0ff]/25 pb-5">
                                            <p className="er-ad-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                Destinatario
                                            </p>

                                            <p className="mt-1 text-xl font-semibold uppercase tracking-wide text-gray-100">
                                                {address.recipient_name}
                                            </p>

                                            {address.recipient_rut && (
                                                <p className="er-ad-mono mt-1 text-xs text-gray-500">
                                                    RUT:{" "}
                                                    {formatRut(
                                                        address.recipient_rut
                                                    )}
                                                </p>
                                            )}

                                            {address.recipient_phone && (
                                                <p className="er-ad-mono mt-1 text-xs text-gray-500">
                                                    {address.recipient_phone}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {/* Dirección */}
                                    <h2 className="pr-28 text-2xl font-bold uppercase leading-tight tracking-wide">
                                        {address.address_line1}
                                    </h2>

                                    {address.address_line2 && (
                                        <p className="er-ad-mono mt-1 text-sm text-gray-400">
                                            {address.address_line2}
                                        </p>
                                    )}

                                    <p className="er-ad-mono mt-4 text-sm leading-6 text-[#00f0ff]/80">
                                        {address.city}, {address.state}
                                    </p>

                                    <p className="er-ad-mono text-sm text-gray-500">
                                        {address.country}
                                    </p>

                                    {address.postal_code && (
                                        <p className="er-ad-mono mt-1 text-xs text-gray-600">
                                            Código postal: {address.postal_code}
                                        </p>
                                    )}

                                    {!address.is_default && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleSetDefault(address.id)
                                            }
                                            disabled={defaultMutation.isPending}
                                            className="er-ad-outline is-yellow er-ad-cut-sm er-ad-mono mt-6 flex w-full items-center justify-center gap-2 px-4 py-3 text-[10px] uppercase tracking-widest"
                                        >
                                            <Check size={14} />

                                            Usar como predeterminada
                                        </button>
                                    )}

                                    <div className="mt-4 flex gap-3 border-t border-dashed border-[#00f0ff]/25 pt-5">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleEditAddress(address)
                                            }
                                            className="er-ad-outline is-cyan er-ad-cut-sm er-ad-mono flex flex-1 items-center justify-center gap-2 px-4 py-3 text-xs uppercase tracking-widest"
                                        >
                                            <Edit3 size={15} />

                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDelete(address.id)
                                            }
                                            disabled={deleteMutation.isPending}
                                            aria-label="Eliminar dirección"
                                            className="er-ad-outline is-pink er-ad-cut-sm flex h-11 w-11 items-center justify-center"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="er-ad-frame is-yellow er-ad-cut">
                        <div className="er-ad-inner er-ad-cut px-6 py-16 text-center">
                            <div className="er-ad-cut-sm mx-auto flex h-16 w-16 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                                <MapPin size={28} className="text-[#fcee0a]" />
                            </div>

                            <h2 className="mt-5 text-3xl font-bold uppercase tracking-wider">
                                No tienes direcciones
                            </h2>

                            <p className="er-ad-mono mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                                &gt; Agrega una dirección para utilizarla
                                posteriormente durante el proceso de compra
                                <span className="er-ad-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            <button
                                type="button"
                                onClick={handleNewAddress}
                                className="er-ad-btn er-ad-cut-sm mt-6 inline-flex items-center gap-2 px-5 py-3.5 text-lg font-bold uppercase tracking-widest"
                            >
                                <Plus size={17} />

                                Agregar dirección
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};
