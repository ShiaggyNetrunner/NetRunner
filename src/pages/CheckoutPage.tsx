import { useEffect, useMemo, type ReactNode } from "react";

import {
    ArrowLeft,
    Check,
    MapPin,
    Package,
    ShieldCheck,
    Truck,
    type LucideIcon,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useMutation } from "@tanstack/react-query";

import toast from "react-hot-toast";

import { useAuthStore } from "../store/auth.store";
import { useCartStore } from "../store/cart.store";

import { useCustomer } from "../hooks/customers/useCustomer";
import { useAddresses } from "../hooks/addresses/useAddresses";
import { useChilenviosQuote } from "../hooks/shipping/useChilenviosQuote";

import { createOrder } from "../actions/orders/createOrder";
import { createFlowPayment } from "../actions/payments/createFlowPayment";


import {
    checkoutSchema,
    type CheckoutFormData,
} from "../schemas/checkout.schema";
import { formatClp } from "../utils/format";

// =====================================================
// COMPONENTES DE APOYO
// =====================================================

const SectionTitle = ({
    icon: Icon,
    title,
    code,
}: {
    icon: LucideIcon;
    title: string;
    code: string;
}) => (
    <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
            <Icon size={18} className="text-[#fcee0a]" />

            <h2 className="text-3xl font-bold uppercase leading-none tracking-wider">
                {title}
            </h2>
        </div>

        <span className="nr-mono text-[12px] text-gray-600">{code}</span>
    </div>
);

const InfoPanel = ({
    tone,
    children,
}: {
    tone: "yellow" | "cyan" | "pink" | "orange";
    children: ReactNode;
}) => (
    <div className={`er-co-frame nr-cut is-${tone}`}>
        <div className="er-co-inner nr-cut p-6">{children}</div>
    </div>
);

const FormError = ({ message }: { message?: string }) =>
    message ? (
        <p className="nr-mono mt-3 text-xs uppercase tracking-wider text-[#ff2a6d]">
            // {message}
        </p>
    ) : null;

export const CheckoutPage = () => {
    // =====================================================
    // AUTH
    // =====================================================

    const user = useAuthStore((state) => state.user);

    // =====================================================
    // CARRITO
    // =====================================================

    const items = useCartStore((state) => state.items);

    // =====================================================
    // TOTALES DEL CARRITO
    // =====================================================

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const totalItems = items.reduce((total, item) => total + item.quantity, 0);

    // =====================================================
    // ITEMS PARA CHILENVÍOS
    // =====================================================

    const quoteItems = useMemo(
        () =>
            items.map((item) => ({
                productId: item.id,

                quantity: item.quantity,
            })),
        [items]
    );

    // =====================================================
    // CUSTOMER
    // =====================================================

    const { data: customer, isLoading: isCustomerLoading } = useCustomer(
        user?.id
    );

    // =====================================================
    // DIRECCIONES
    // =====================================================

    const { data: addresses = [], isLoading: isAddressesLoading } =
        useAddresses(customer?.id);

    // =====================================================
    // FORMULARIO
    // =====================================================

    const {
        register,
        handleSubmit,
        watch,
        setValue,

        formState: { errors },
    } = useForm<CheckoutFormData>({
        resolver: zodResolver(checkoutSchema),

        defaultValues: {
            addressId: "",
            shippingOptionId: "",
        },
    });

    // =====================================================
    // VALORES SELECCIONADOS
    // =====================================================

    const selectedAddressId = watch("addressId");

    const selectedShippingOptionId = watch("shippingOptionId");

    // =====================================================
    // DIRECCIÓN SELECCIONADA
    // =====================================================

    const selectedAddress = addresses.find(
        (address) => address.id === selectedAddressId
    );

    const selectedAddressIsReady = Boolean(
        selectedAddress?.shipping_region_code &&
            selectedAddress?.shipping_district_code
    );

    // =====================================================
    // SELECCIONAR DIRECCIÓN PREDETERMINADA
    // =====================================================

    useEffect(() => {
        if (selectedAddressId || addresses.length === 0) {
            return;
        }

        const defaultAddress = addresses.find((address) => address.is_default);

        setValue("addressId", defaultAddress?.id ?? addresses[0].id);
    }, [addresses, selectedAddressId, setValue]);

    // =====================================================
    // LIMPIAR ENVÍO AL CAMBIAR DIRECCIÓN
    // =====================================================

    useEffect(() => {
        setValue("shippingOptionId", "");
    }, [selectedAddressId, setValue]);

    // =====================================================
    // COTIZACIÓN CHILENVÍOS
    // =====================================================

    const {
        data: shippingQuote,
        isLoading: isShippingLoading,
        isError: isShippingError,
    } = useChilenviosQuote(
        selectedAddressIsReady ? selectedAddressId : undefined,

        quoteItems
    );

    // =====================================================
    // OPCIONES DE ENVÍO
    // =====================================================

    const shippingOptions = shippingQuote?.options ?? [];

    // =====================================================
    // SELECCIONAR PRIMER MÉTODO DE ENVÍO
    // =====================================================

    useEffect(() => {
        if (shippingOptions.length === 0) {
            return;
        }

        const selectedStillExists = shippingOptions.some(
            (option) => option.id === selectedShippingOptionId
        );

        if (!selectedStillExists) {
            setValue("shippingOptionId", shippingOptions[0].id);
        }
    }, [shippingOptions, selectedShippingOptionId, setValue]);

    // =====================================================
    // OPCIÓN DE ENVÍO ACTUAL
    // =====================================================

    const selectedShippingOption = shippingOptions.find(
        (option) => option.id === selectedShippingOptionId
    );

    const shippingAmount = Number(selectedShippingOption?.price ?? 0);

    const total = subtotal + shippingAmount;

    // =====================================================
    // CREAR PEDIDO + INICIAR PAGO EN FLOW
    // =====================================================

    const paymentMutation = useMutation({
        mutationFn: async (data: CheckoutFormData) => {
            // =====================================
            // 1. CREAR PEDIDO
            // =====================================

            const orderId = await createOrder({
                addressId: data.addressId,

                shippingOptionId: data.shippingOptionId,

                items: items.map((item) => ({
                    product_id: item.id,

                    quantity: item.quantity,
                })),
            });

            // =====================================
            // 2. CREAR PAGO EN FLOW
            // =====================================

            const flow = await createFlowPayment(orderId);

            return flow;
        },

        onSuccess: (flow) => {
            /*
             * El pedido ya existe,
             * pero todavía NO está pagado.
             *
             * No vaciamos el carrito aquí.
             *
             * Redirigimos al usuario hacia Flow.
             */

            window.location.assign(flow.url);
        },

        onError: (error) => {
            console.error("Error iniciando pago:", error);

            const message = error instanceof Error ? error.message : "";

            const normalizedMessage = message.toLowerCase();

            // Límites de compra de create-order (ya vienen en español).
            if (
                normalizedMessage.includes("como máximo") ||
                normalizedMessage.includes("pendientes de pago")
            ) {
                toast.error(message);

                return;
            }

            if (normalizedMessage.includes("insufficient stock")) {
                toast.error(
                    "Uno de los productos ya no tiene stock suficiente."
                );

                return;
            }

            if (
                normalizedMessage.includes("shipping") ||
                normalizedMessage.includes("envío")
            ) {
                toast.error(
                    "La opción de envío seleccionada ya no está disponible."
                );

                return;
            }

            if (normalizedMessage.includes("flow")) {
                toast.error("No se pudo iniciar el pago con Flow.");

                return;
            }

            toast.error("No se pudo iniciar el proceso de pago.");
        },
    });

    // =====================================================
    // SUBMIT
    // =====================================================

    const onSubmit = (data: CheckoutFormData) => {
        if (items.length === 0) {
            toast.error("Tu carrito está vacío.");

            return;
        }

        if (!selectedAddress) {
            toast.error("Selecciona una dirección de despacho.");

            return;
        }

        if (!selectedAddressIsReady) {
            toast.error(
                "Actualiza la región y comuna de la dirección antes de continuar."
            );

            return;
        }

        if (!selectedShippingOption) {
            toast.error("Selecciona un método de envío.");

            return;
        }

        paymentMutation.mutate(data);
    };

    // =====================================================
    // FORMATEAR ENTREGA ESTIMADA
    // =====================================================

    const formatEstimatedDelivery = (value: string | null) => {
        if (!value) {
            return null;
        }

        const cleanValue = value.trim();

        if (/^\d+$/.test(cleanValue)) {
            const days = Number(cleanValue);

            return `${days} ${days === 1 ? "día hábil" : "días hábiles"}`;
        }

        return cleanValue;
    };

    // =====================================================
    // CARGANDO
    // =====================================================

    if (isCustomerLoading || isAddressesLoading) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                    <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                        &gt; Preparando checkout
                        <span className="nr-blink">_</span>
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // CARRITO VACÍO
    // =====================================================

    if (items.length === 0) {
        return (
            <section className="nr-root min-h-screen bg-[#07070d] py-16 text-white">
                <div className="mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">
                    <div className="er-co-frame is-yellow nr-cut w-full max-w-lg">
                        <div className="er-co-inner nr-cut p-8 text-center">
                            <div className="nr-cut-sm mx-auto flex h-16 w-16 items-center justify-center bg-[#fcee0a]/10 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.55)]">
                                <Package size={30} className="text-[#fcee0a]" />
                            </div>

                            <h1 className="mt-5 text-4xl font-bold uppercase tracking-wider">
                                Tu carrito está vacío
                            </h1>

                            <p className="nr-mono mt-3 text-sm leading-6 text-gray-500">
                                &gt; Agrega productos antes de continuar con tu
                                compra
                                <span className="nr-blink text-[#fcee0a]">
                                    _
                                </span>
                            </p>

                            <Link
                                to="/productos"
                                className="nr-btn nr-cut-sm mt-6 inline-flex px-6 py-3.5 text-lg font-bold uppercase tracking-widest"
                            >
                                Explorar productos
                            </Link>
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
                    to="/carrito"
                    className="nr-mono mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-[#fcee0a]"
                >
                    <ArrowLeft size={16} />

                    Volver al carrito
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
                            NetRunner Checkout
                        </p>
                    </div>

                    <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
                        Finalizar{" "}
                        <span
                            className="nr-glitch text-[#fcee0a]"
                            data-text="compra"
                        >
                            compra
                        </span>
                    </h1>

                    <p className="nr-mono mt-4 max-w-2xl text-sm leading-7 text-gray-400">
                        &gt; Revisa tu pedido, selecciona la dirección donde
                        quieres recibirlo y escoge tu método de envío
                        <span className="nr-blink text-[#fcee0a]">_</span>
                    </p>
                </div>

                {/* ================================= */}
                {/* FORMULARIO */}
                {/* ================================= */}

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
                        {/* ================================= */}
                        {/* COLUMNA IZQUIERDA */}
                        {/* ================================= */}

                        <div className="space-y-10">
                            {/* ================================= */}
                            {/* DIRECCIÓN */}
                            {/* ================================= */}

                            <div>
                                <SectionTitle
                                    icon={MapPin}
                                    title="Dirección de despacho"
                                    code="STP.01"
                                />

                                {addresses.length > 0 ? (
                                    <div className="grid gap-4 md:grid-cols-2">
                                        {addresses.map((address) => {
                                            const addressReady = Boolean(
                                                address.shipping_region_code &&
                                                    address.shipping_district_code
                                            );

                                            const isSelected =
                                                selectedAddressId ===
                                                address.id;

                                            return (
                                                <label
                                                    key={address.id}
                                                    className="er-co-option relative block cursor-pointer"
                                                >
                                                    <input
                                                        type="radio"
                                                        value={address.id}
                                                        {...register(
                                                            "addressId"
                                                        )}
                                                        className="er-co-radio sr-only"
                                                    />

                                                    <div className="er-co-frame nr-cut is-cyan">
                                                        <div className="er-co-inner nr-cut p-5">
                                                            <div className="mb-4 flex items-start justify-between gap-3">
                                                                <MapPin
                                                                    size={20}
                                                                    className="text-[#fcee0a]"
                                                                />

                                                                <div className="flex items-center gap-2">
                                                                    {address.is_default && (
                                                                        <span className="nr-mono text-[12px] uppercase tracking-widest text-[#fcee0a]">
                                                                            Predeterminada
                                                                        </span>
                                                                    )}

                                                                    <span
                                                                        className={`nr-cut-sm flex h-5 w-5 items-center justify-center ${
                                                                            isSelected
                                                                                ? "bg-[#fcee0a] text-black"
                                                                                : "text-transparent shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]"
                                                                        }`}
                                                                    >
                                                                        <Check
                                                                            size={12}
                                                                        />
                                                                    </span>
                                                                </div>
                                                            </div>

                                                            {address.recipient_name && (
                                                                <p className="nr-mono mb-3 text-xs uppercase tracking-widest text-gray-400">
                                                                    {
                                                                        address.recipient_name
                                                                    }
                                                                </p>
                                                            )}

                                                            <p className="text-2xl font-bold uppercase leading-tight tracking-wide text-gray-100">
                                                                {
                                                                    address.address_line1
                                                                }
                                                            </p>

                                                            {address.address_line2 && (
                                                                <p className="nr-mono mt-1 text-sm text-gray-500">
                                                                    {
                                                                        address.address_line2
                                                                    }
                                                                </p>
                                                            )}

                                                            <p className="nr-mono mt-4 text-sm text-[#00f0ff]/80">
                                                                {address.city},{" "}
                                                                {address.state}
                                                            </p>

                                                            <p className="nr-mono text-sm text-gray-600">
                                                                {
                                                                    address.country
                                                                }
                                                            </p>

                                                            {address.postal_code && (
                                                                <p className="nr-mono mt-2 text-xs text-gray-600">
                                                                    Código
                                                                    postal:{" "}
                                                                    {
                                                                        address.postal_code
                                                                    }
                                                                </p>
                                                            )}

                                                            {!addressReady && (
                                                                <div className="nr-cut-sm mt-4 bg-[#ff9a1f]/10 px-3 py-2 shadow-[inset_0_0_0_1px_rgba(255,154,31,0.5)]">
                                                                    <p className="nr-mono text-[12px] uppercase tracking-widest text-[#ff9a1f]">
                                                                        Dirección
                                                                        pendiente
                                                                        de
                                                                        actualizar
                                                                    </p>

                                                                    <Link
                                                                        to="/mi-cuenta/direcciones"
                                                                        className="nr-mono mt-1 inline-flex text-[12px] uppercase tracking-widest text-[#fcee0a] hover:text-white"
                                                                    >
                                                                        Editar
                                                                        dirección
                                                                    </Link>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </label>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <InfoPanel tone="yellow">
                                        <p className="text-2xl font-semibold uppercase tracking-wide text-gray-200">
                                            Necesitas una dirección de despacho
                                            antes de continuar.
                                        </p>

                                        <Link
                                            to="/mi-cuenta/direcciones"
                                            className="nr-mono mt-4 inline-flex text-xs uppercase tracking-widest text-[#fcee0a] hover:text-white"
                                        >
                                            Agregar dirección →
                                        </Link>
                                    </InfoPanel>
                                )}

                                <FormError message={errors.addressId?.message} />
                            </div>

                            {/* ================================= */}
                            {/* MÉTODO DE ENVÍO */}
                            {/* ================================= */}

                            <div>
                                <SectionTitle
                                    icon={Truck}
                                    title="Método de envío"
                                    code="STP.02"
                                />

                                {!selectedAddressId ? (
                                    <InfoPanel tone="cyan">
                                        <p className="nr-mono text-sm text-gray-500">
                                            &gt; Selecciona una dirección para
                                            calcular las opciones de envío
                                        </p>
                                    </InfoPanel>
                                ) : !selectedAddressIsReady ? (
                                    <InfoPanel tone="orange">
                                        <p className="text-xl font-semibold uppercase tracking-wide text-[#ff9a1f]">
                                            Esta dirección fue creada antes de
                                            la integración de envíos.
                                        </p>

                                        <p className="nr-mono mt-2 text-xs leading-5 text-gray-500">
                                            &gt; Edita la dirección y vuelve a
                                            seleccionar Región y Comuna para
                                            poder cotizar el envío
                                        </p>

                                        <Link
                                            to="/mi-cuenta/direcciones"
                                            className="nr-mono mt-4 inline-flex text-xs uppercase tracking-widest text-[#fcee0a] hover:text-white"
                                        >
                                            Actualizar dirección →
                                        </Link>
                                    </InfoPanel>
                                ) : isShippingLoading ? (
                                    <InfoPanel tone="cyan">
                                        <p className="nr-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                                            &gt; Consultando tarifas de envío
                                            <span className="nr-blink">
                                                _
                                            </span>
                                        </p>

                                        <p className="nr-mono mt-2 text-xs text-gray-600">
                                            Comparando servicios disponibles
                                            para tu dirección.
                                        </p>
                                    </InfoPanel>
                                ) : isShippingError ? (
                                    <InfoPanel tone="pink">
                                        <p className="text-xl font-semibold uppercase tracking-wide text-[#ff2a6d]">
                                            No pudimos calcular los métodos de
                                            envío.
                                        </p>

                                        <p className="nr-mono mt-2 text-xs text-gray-500">
                                            &gt; Intenta nuevamente o
                                            selecciona otra dirección
                                        </p>
                                    </InfoPanel>
                                ) : shippingOptions.length > 0 ? (
                                    <div className="grid gap-4 md:grid-cols-2">
                                        {shippingOptions.map((option) => {
                                            const isSelected =
                                                selectedShippingOptionId ===
                                                option.id;

                                            return (
                                                <label
                                                    key={option.id}
                                                    className="er-co-option block cursor-pointer"
                                                >
                                                    <input
                                                        type="radio"
                                                        value={option.id}
                                                        {...register(
                                                            "shippingOptionId"
                                                        )}
                                                        className="er-co-radio sr-only"
                                                    />

                                                    <div className="er-co-frame nr-cut is-cyan">
                                                        <div className="er-co-inner nr-cut p-5">
                                                            <div className="flex items-start justify-between gap-4">
                                                                <div>
                                                                    <div className="flex items-center gap-2">
                                                                        <Truck
                                                                            size={16}
                                                                            className="text-[#fcee0a]"
                                                                        />

                                                                        <p className="nr-mono text-[12px] uppercase tracking-[0.2em] text-[#00f0ff]">
                                                                            {
                                                                                option.provider
                                                                            }
                                                                        </p>
                                                                    </div>

                                                                    <h3 className="mt-2 text-2xl font-bold uppercase tracking-wide text-gray-100">
                                                                        {
                                                                            option.service
                                                                        }
                                                                    </h3>
                                                                </div>

                                                                <div className="flex items-start gap-3">
                                                                    <p className="text-3xl font-bold leading-none text-[#fcee0a]">
                                                                        {formatClp(
                                                                            Number(
                                                                                option.price
                                                                            )
                                                                        )}
                                                                    </p>

                                                                    <span
                                                                        className={`nr-cut-sm flex h-5 w-5 shrink-0 items-center justify-center ${
                                                                            isSelected
                                                                                ? "bg-[#fcee0a] text-black"
                                                                                : "text-transparent shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]"
                                                                        }`}
                                                                    >
                                                                        <Check
                                                                            size={12}
                                                                        />
                                                                    </span>
                                                                </div>
                                                            </div>

                                                            {option.estimatedDays && (
                                                                <p className="nr-mono mt-4 text-xs text-gray-500">
                                                                    Entrega
                                                                    estimada:{" "}
                                                                    <span className="text-gray-300">
                                                                        {formatEstimatedDelivery(
                                                                            option.estimatedDays
                                                                        )}
                                                                    </span>
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </label>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <InfoPanel tone="pink">
                                        <p className="text-xl font-semibold uppercase tracking-wide text-[#ff2a6d]">
                                            No encontramos métodos de envío
                                            disponibles para esta dirección.
                                        </p>
                                    </InfoPanel>
                                )}

                                <FormError
                                    message={errors.shippingOptionId?.message}
                                />
                            </div>

                            {/* ================================= */}
                            {/* PRODUCTOS */}
                            {/* ================================= */}

                            <div>
                                <SectionTitle
                                    icon={Package}
                                    title="Productos"
                                    code="STP.03"
                                />

                                <div className="er-co-frame is-yellow nr-cut">
                                    <div className="er-co-inner nr-cut divide-y divide-white/5">
                                        {items.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex gap-4 p-5"
                                            >
                                                <div className="nr-cut-sm flex h-24 w-24 shrink-0 items-center justify-center bg-[#07070d] p-2 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.25)]">
                                                    {item.image ? (
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="h-full w-full object-contain"
                                                        />
                                                    ) : (
                                                        <Package
                                                            size={24}
                                                            className="text-gray-700"
                                                        />
                                                    )}
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <p
                                                        className={`nr-mono text-[12px] uppercase tracking-[0.2em] ${
                                                            item.type ===
                                                            "single"
                                                                ? "text-[#00f0ff]"
                                                                : "text-[#ff2a6d]"
                                                        }`}
                                                    >
                                                        {item.type === "single"
                                                            ? "Single"
                                                            : "Producto sellado"}
                                                    </p>

                                                    <h3 className="mt-1 line-clamp-2 text-xl font-semibold uppercase leading-6 tracking-wide text-gray-100">
                                                        {item.name}
                                                    </h3>

                                                    {(item.language || item.condition) && (
                                                        <div className="mt-2 flex flex-wrap gap-2">
                                                            {item.language && (
                                                                <span className="nr-cut-sm nr-mono inline-flex bg-[#00f0ff]/10 px-2 py-0.5 text-[12px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
                                                                    {item.language}
                                                                </span>
                                                            )}

                                                            {item.condition && (
                                                                <span className="nr-cut-sm nr-mono inline-flex bg-[#fcee0a]/10 px-2 py-0.5 text-[12px] uppercase tracking-widest text-[#fcee0a] shadow-[inset_0_0_0_1px_rgba(252,238,10,0.4)]">
                                                                    {item.condition}
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}

                                                    <div className="mt-4 flex items-end justify-between gap-4">
                                                        <p className="nr-mono text-xs text-gray-500">
                                                            {item.quantity} ×{" "}
                                                            {formatClp(
                                                                item.price
                                                            )}
                                                        </p>

                                                        <p className="text-2xl font-bold leading-none text-[#fcee0a]">
                                                            {formatClp(
                                                                item.price *
                                                                    item.quantity
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ================================= */}
                        {/* RESUMEN */}
                        {/* ================================= */}

                        <aside className="h-fit lg:sticky lg:top-6">
                            <div className="er-co-frame is-yellow nr-cut">
                                <div className="er-co-inner nr-cut p-6">
                                    <span className="nr-mono absolute right-6 top-3 text-[12px] text-gray-600">
                                        SUM.00
                                    </span>

                                    <p className="nr-mono text-[11px] uppercase tracking-[0.3em] text-[#fcee0a]">
                                        // Resumen
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold uppercase leading-none tracking-wider">
                                        Tu pedido
                                    </h2>

                                    <div className="mt-6 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="nr-mono text-xs uppercase tracking-widest text-gray-500">
                                                Productos
                                            </span>

                                            <span className="text-lg font-semibold text-gray-200">
                                                {totalItems}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <span className="nr-mono text-xs uppercase tracking-widest text-gray-500">
                                                Subtotal
                                            </span>

                                            <span className="text-lg font-semibold text-gray-200">
                                                {formatClp(subtotal)}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between gap-4">
                                            <span className="nr-mono text-xs uppercase tracking-widest text-gray-500">
                                                Envío
                                            </span>

                                            <span
                                                className={
                                                    selectedShippingOption
                                                        ? "text-lg font-semibold text-gray-200"
                                                        : "nr-mono text-[11px] uppercase tracking-widest text-gray-600"
                                                }
                                            >
                                                {selectedShippingOption
                                                    ? formatClp(
                                                          shippingAmount
                                                      )
                                                    : "Selecciona envío"}
                                            </span>
                                        </div>

                                        {selectedShippingOption && (
                                            <>
                                                <div className="nr-mono flex items-start justify-between gap-4 text-xs">
                                                    <span className="text-gray-600">
                                                        Courier
                                                    </span>

                                                    <span className="text-right text-[#00f0ff]/80">
                                                        {
                                                            selectedShippingOption.provider
                                                        }
                                                    </span>
                                                </div>

                                                <div className="nr-mono flex items-start justify-between gap-4 text-xs">
                                                    <span className="text-gray-600">
                                                        Servicio
                                                    </span>

                                                    <span className="text-right text-gray-400">
                                                        {
                                                            selectedShippingOption.service
                                                        }
                                                    </span>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    {/* ================================= */}
                                    {/* TOTAL */}
                                    {/* ================================= */}

                                    <div className="mt-6 border-t border-dashed border-[#fcee0a]/30 pt-5">
                                        <div className="flex items-end justify-between gap-4">
                                            <span className="nr-mono text-xs uppercase tracking-widest text-[#fcee0a]">
                                                Total
                                            </span>

                                            <span className="text-4xl font-bold leading-none text-[#fcee0a]">
                                                {formatClp(total)}
                                            </span>
                                        </div>

                                        <p className="nr-mono mt-2 text-xs leading-5 text-gray-600">
                                            &gt;{" "}
                                            {selectedShippingOption
                                                ? "El total incluye el costo de envío."
                                                : "Selecciona un método de envío para obtener el total final."}
                                        </p>
                                    </div>

                                    {/* ================================= */}
                                    {/* AVISO: SIN DERECHO A RETRACTO */}
                                    {/* (la ley exige informarlo antes de comprar) */}
                                    {/* ================================= */}

                                    <p className="nr-mono nr-cut-sm mt-6 bg-[#ff2a6d]/[0.06] p-3 text-[11px] leading-5 text-gray-400 shadow-[inset_0_0_0_1px_rgba(255,42,109,0.35)]">
                                        <span className="text-[#ff2a6d]">
                                            Sin derecho a retracto:
                                        </span>{" "}
                                        las compras en NetRunner no admiten
                                        retracto. Los productos con falla
                                        tienen garantía legal de 6 meses.{" "}
                                        <Link
                                            to="/cambios-y-devoluciones"
                                            target="_blank"
                                            className="er-help-link"
                                        >
                                            Ver política
                                        </Link>
                                    </p>

                                    <p className="nr-mono mt-3 text-[11px] leading-5 text-gray-500">
                                        Al pagar aceptas los{" "}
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

                                    {/* ================================= */}
                                    {/* PAGO */}
                                    {/* ================================= */}

                                    <button
                                        type="submit"
                                        disabled={
                                            paymentMutation.isPending ||
                                            addresses.length === 0 ||
                                            !selectedAddressIsReady ||
                                            isShippingLoading ||
                                            !selectedShippingOption
                                        }
                                        className="nr-btn nr-cut-sm mt-4 flex w-full items-center justify-center gap-2 px-5 py-4 text-xl font-bold uppercase tracking-widest"
                                    >
                                        <ShieldCheck size={17} />

                                        {paymentMutation.isPending
                                            ? "Preparando pago..."
                                            : "Ir a pagar"}
                                    </button>

                                    <p className="nr-mono mt-4 text-center text-[12px] leading-5 text-gray-600">
                                        La tarifa de envío, los precios y el
                                        stock se validarán nuevamente antes de
                                        crear el pedido. Serás redirigido a
                                        Flow para pagar con tarjeta de débito,
                                        crédito o transferencia.
                                    </p>
                                </div>
                            </div>
                        </aside>
                    </div>
                </form>
            </div>
        </section>
    );
};
