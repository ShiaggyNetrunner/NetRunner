import {
    useEffect,
    useMemo,
} from "react";

import {
    ArrowLeft,
    Check,
    MapPin,
    Package,
    ShieldCheck,
    Truck,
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
import { createWebpayPayment } from "../actions/payments/createWebpayPayment";

import { redirectToWebpay } from "../utils/webpay";

import {
    checkoutSchema,
    type CheckoutFormData,
} from "../schemas/checkout.schema";

export const CheckoutPage = () => {
    // =====================================================
    // AUTH
    // =====================================================

    const user = useAuthStore(
        (state) => state.user
    );

    // =====================================================
    // CARRITO
    // =====================================================

    const items = useCartStore(
        (state) => state.items
    );

    // =====================================================
    // TOTALES DEL CARRITO
    // =====================================================

    const subtotal = items.reduce(
        (total, item) =>
            total +
            item.price *
                item.quantity,
        0
    );

    const totalItems = items.reduce(
        (total, item) =>
            total +
            item.quantity,
        0
    );

    // =====================================================
    // ITEMS PARA CHILENVÍOS
    // =====================================================

    const quoteItems =
        useMemo(
            () =>
                items.map(
                    (item) => ({
                        productId:
                            item.id,

                        quantity:
                            item.quantity,
                    })
                ),
            [items]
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
    } = useAddresses(
        customer?.id
    );

    // =====================================================
    // FORMULARIO
    // =====================================================

    const {
        register,
        handleSubmit,
        watch,
        setValue,

        formState: {
            errors,
        },
    } =
        useForm<CheckoutFormData>({
            resolver:
                zodResolver(
                    checkoutSchema
                ),

            defaultValues: {
                addressId: "",
                shippingOptionId:
                    "",
            },
        });

    // =====================================================
    // VALORES SELECCIONADOS
    // =====================================================

    const selectedAddressId =
        watch(
            "addressId"
        );

    const selectedShippingOptionId =
        watch(
            "shippingOptionId"
        );

    // =====================================================
    // DIRECCIÓN SELECCIONADA
    // =====================================================

    const selectedAddress =
        addresses.find(
            (address) =>
                address.id ===
                selectedAddressId
        );

    const selectedAddressIsReady =
        Boolean(
            selectedAddress
                ?.shipping_region_code &&
            selectedAddress
                ?.shipping_district_code
        );

    // =====================================================
    // SELECCIONAR DIRECCIÓN PREDETERMINADA
    // =====================================================

    useEffect(() => {
        if (
            selectedAddressId ||
            addresses.length === 0
        ) {
            return;
        }

        const defaultAddress =
            addresses.find(
                (address) =>
                    address.is_default
            );

        setValue(
            "addressId",
            defaultAddress?.id ??
                addresses[0].id
        );
    }, [
        addresses,
        selectedAddressId,
        setValue,
    ]);

    // =====================================================
    // LIMPIAR ENVÍO AL CAMBIAR DIRECCIÓN
    // =====================================================

    useEffect(() => {
        setValue(
            "shippingOptionId",
            ""
        );
    }, [
        selectedAddressId,
        setValue,
    ]);

    // =====================================================
    // COTIZACIÓN CHILENVÍOS
    // =====================================================

    const {
        data: shippingQuote,
        isLoading:
            isShippingLoading,
        isError:
            isShippingError,
    } =
        useChilenviosQuote(
            selectedAddressIsReady
                ? selectedAddressId
                : undefined,

            quoteItems
        );

    // =====================================================
    // OPCIONES DE ENVÍO
    // =====================================================

    const shippingOptions =
        shippingQuote?.options ??
        [];

    // =====================================================
    // SELECCIONAR PRIMER MÉTODO DE ENVÍO
    // =====================================================

    useEffect(() => {
        if (
            shippingOptions.length ===
            0
        ) {
            return;
        }

        const selectedStillExists =
            shippingOptions.some(
                (option) =>
                    option.id ===
                    selectedShippingOptionId
            );

        if (
            !selectedStillExists
        ) {
            setValue(
                "shippingOptionId",
                shippingOptions[0].id
            );
        }
    }, [
        shippingOptions,
        selectedShippingOptionId,
        setValue,
    ]);

    // =====================================================
    // OPCIÓN DE ENVÍO ACTUAL
    // =====================================================

    const selectedShippingOption =
        shippingOptions.find(
            (option) =>
                option.id ===
                selectedShippingOptionId
        );

    const shippingAmount =
        Number(
            selectedShippingOption
                ?.price ??
                0
        );

    const total =
        subtotal +
        shippingAmount;

    // =====================================================
    // CREAR PEDIDO + INICIAR WEBPAY
    // =====================================================

    const paymentMutation =
        useMutation({
            mutationFn:
                async (
                    data:
                        CheckoutFormData
                ) => {
                    // =====================================
                    // 1. CREAR PEDIDO
                    // =====================================

                    const orderId =
                        await createOrder({
                            addressId:
                                data.addressId,

                            shippingOptionId:
                                data.shippingOptionId,

                            items:
                                items.map(
                                    (
                                        item
                                    ) => ({
                                        product_id:
                                            item.id,

                                        quantity:
                                            item.quantity,
                                    })
                                ),
                        });

                    // =====================================
                    // 2. CREAR TRANSACCIÓN WEBPAY
                    // =====================================

                    const webpay =
                        await createWebpayPayment(
                            orderId
                        );

                    return webpay;
                },

            onSuccess: (
                webpay
            ) => {
                /*
                 * El pedido ya existe,
                 * pero todavía NO está pagado.
                 *
                 * No vaciamos el carrito aquí.
                 *
                 * Redirigimos al usuario hacia Webpay.
                 */

                redirectToWebpay({
                    url:
                        webpay.url,

                    token:
                        webpay.token,
                });
            },

            onError: (
                error
            ) => {
                console.error(
                    "Error iniciando pago:",
                    error
                );

                const message =
                    error instanceof
                    Error
                        ? error.message
                        : "";

                const normalizedMessage =
                    message.toLowerCase();

                if (
                    normalizedMessage.includes(
                        "insufficient stock"
                    )
                ) {
                    toast.error(
                        "Uno de los productos ya no tiene stock suficiente."
                    );

                    return;
                }

                if (
                    normalizedMessage.includes(
                        "shipping"
                    ) ||
                    normalizedMessage.includes(
                        "envío"
                    )
                ) {
                    toast.error(
                        "La opción de envío seleccionada ya no está disponible."
                    );

                    return;
                }

                if (
                    normalizedMessage.includes(
                        "webpay"
                    )
                ) {
                    toast.error(
                        "No se pudo iniciar el pago con Webpay."
                    );

                    return;
                }

                toast.error(
                    "No se pudo iniciar el proceso de pago."
                );
            },
        });

    // =====================================================
    // SUBMIT
    // =====================================================

    const onSubmit = (
        data: CheckoutFormData
    ) => {
        if (
            items.length ===
            0
        ) {
            toast.error(
                "Tu carrito está vacío."
            );

            return;
        }

        if (
            !selectedAddress
        ) {
            toast.error(
                "Selecciona una dirección de despacho."
            );

            return;
        }

        if (
            !selectedAddressIsReady
        ) {
            toast.error(
                "Actualiza la región y comuna de la dirección antes de continuar."
            );

            return;
        }

        if (
            !selectedShippingOption
        ) {
            toast.error(
                "Selecciona un método de envío."
            );

            return;
        }

        paymentMutation.mutate(
            data
        );
    };

    // =====================================================
    // MONEDA
    // =====================================================

    const formatCurrency = (
        value: number
    ) => {
        return value.toLocaleString(
            "es-CL",
            {
                style:
                    "currency",

                currency:
                    "CLP",

                maximumFractionDigits:
                    0,
            }
        );
    };

    // =====================================================
    // FORMATEAR ENTREGA ESTIMADA
    // =====================================================

    const formatEstimatedDelivery = (
        value: string | null
    ) => {
        if (!value) {
            return null;
        }

        const cleanValue =
            value.trim();

        if (
            /^\d+$/.test(
                cleanValue
            )
        ) {
            const days =
                Number(
                    cleanValue
                );

            return `${days} ${
                days === 1
                    ? "día hábil"
                    : "días hábiles"
            }`;
        }

        return cleanValue;
    };

    // =====================================================
    // CARGANDO
    // =====================================================

    if (
        isCustomerLoading ||
        isAddressesLoading
    ) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">

                <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                    <p className="text-sm text-gray-400">
                        Preparando checkout...
                    </p>
                </div>
            </section>
        );
    }

    // =====================================================
    // CARRITO VACÍO
    // =====================================================

    if (
        items.length ===
        0
    ) {
        return (
            <section className="min-h-screen bg-[#080B0D] py-16 text-white">

                <div className="mx-auto flex w-full max-w-[1600px] justify-center px-5 lg:px-12">

                    <div className="w-full max-w-lg border border-white/10 bg-[#101416] p-8 text-center">

                        <Package
                            size={32}
                            className="mx-auto text-yellow-400"
                        />

                        <h1 className="mt-5 text-2xl font-black uppercase">
                            Tu carrito está vacío
                        </h1>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Agrega productos antes
                            de continuar con tu
                            compra.
                        </p>

                        <Link
                            to="/productos"
                            className="mt-6 inline-flex bg-yellow-400 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300"
                        >
                            Explorar productos
                        </Link>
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
                    to="/carrito"
                    className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-yellow-400"
                >
                    <ArrowLeft
                        size={16}
                    />

                    Volver al carrito
                </Link>

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-white/10 pb-8">

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        NetRunner Checkout
                    </p>

                    <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                        Finalizar{" "}
                        <span className="text-yellow-400">
                            compra
                        </span>
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
                        Revisa tu pedido,
                        selecciona la dirección
                        donde quieres recibirlo y
                        escoge tu método de envío.
                    </p>
                </div>

                {/* ================================= */}
                {/* FORMULARIO */}
                {/* ================================= */}

                <form
                    onSubmit={
                        handleSubmit(
                            onSubmit
                        )
                    }
                    noValidate
                >
                    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

                        {/* ================================= */}
                        {/* COLUMNA IZQUIERDA */}
                        {/* ================================= */}

                        <div className="space-y-8">

                            {/* ================================= */}
                            {/* DIRECCIÓN */}
                            {/* ================================= */}

                            <div>

                                <div className="mb-4 flex items-center gap-2">

                                    <MapPin
                                        size={18}
                                        className="text-yellow-400"
                                    />

                                    <h2 className="text-lg font-black uppercase">
                                        Dirección de despacho
                                    </h2>
                                </div>

                                {addresses.length >
                                0 ? (
                                    <div className="grid gap-4 md:grid-cols-2">

                                        {addresses.map(
                                            (
                                                address
                                            ) => {
                                                const addressReady =
                                                    Boolean(
                                                        address
                                                            .shipping_region_code &&
                                                        address
                                                            .shipping_district_code
                                                    );

                                                return (
                                                    <label
                                                        key={
                                                            address.id
                                                        }
                                                        className="relative cursor-pointer"
                                                    >
                                                        <input
                                                            type="radio"
                                                            value={
                                                                address.id
                                                            }
                                                            {...register(
                                                                "addressId"
                                                            )}
                                                            className="peer sr-only"
                                                        />

                                                        <div className="h-full border border-white/10 bg-[#101416] p-5 transition-colors peer-checked:border-yellow-400/60 peer-checked:bg-yellow-400/[0.03]">

                                                            <div className="mb-4 flex items-start justify-between gap-3">

                                                                <MapPin
                                                                    size={20}
                                                                    className="text-yellow-400"
                                                                />

                                                                <div className="flex items-center gap-2">

                                                                    {address.is_default && (
                                                                        <span className="text-[9px] font-black uppercase tracking-wider text-yellow-400">
                                                                            Predeterminada
                                                                        </span>
                                                                    )}

                                                                    <span className="flex h-5 w-5 items-center justify-center border border-white/20">

                                                                        <Check
                                                                            size={12}
                                                                            className={
                                                                                selectedAddressId ===
                                                                                address.id
                                                                                    ? "text-yellow-400"
                                                                                    : "text-transparent"
                                                                            }
                                                                        />
                                                                    </span>
                                                                </div>
                                                            </div>

                                                            {address.recipient_name && (
                                                                <p className="mb-3 text-xs font-bold text-gray-400">
                                                                    {
                                                                        address.recipient_name
                                                                    }
                                                                </p>
                                                            )}

                                                            <p className="text-sm font-black text-gray-200">
                                                                {
                                                                    address.address_line1
                                                                }
                                                            </p>

                                                            {address.address_line2 && (
                                                                <p className="mt-1 text-sm text-gray-500">
                                                                    {
                                                                        address.address_line2
                                                                    }
                                                                </p>
                                                            )}

                                                            <p className="mt-4 text-sm text-gray-500">
                                                                {
                                                                    address.city
                                                                }
                                                                ,{" "}
                                                                {
                                                                    address.state
                                                                }
                                                            </p>

                                                            <p className="text-sm text-gray-600">
                                                                {
                                                                    address.country
                                                                }
                                                            </p>

                                                            {address.postal_code && (
                                                                <p className="mt-2 text-xs text-gray-600">
                                                                    Código postal:{" "}
                                                                    {
                                                                        address.postal_code
                                                                    }
                                                                </p>
                                                            )}

                                                            {!addressReady && (
                                                                <div className="mt-4 border border-orange-400/20 bg-orange-400/5 px-3 py-2">

                                                                    <p className="text-[10px] font-bold uppercase tracking-wider text-orange-300">
                                                                        Dirección pendiente de actualizar
                                                                    </p>

                                                                    <Link
                                                                        to="/mi-cuenta/direcciones"
                                                                        className="mt-1 inline-flex text-[10px] font-black uppercase tracking-wider text-yellow-400"
                                                                    >
                                                                        Editar dirección
                                                                    </Link>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </label>
                                                );
                                            }
                                        )}
                                    </div>
                                ) : (
                                    <div className="border border-yellow-400/20 bg-[#101416] p-6">

                                        <p className="text-sm font-bold text-gray-300">
                                            Necesitas una
                                            dirección de
                                            despacho antes
                                            de continuar.
                                        </p>

                                        <Link
                                            to="/mi-cuenta/direcciones"
                                            className="mt-4 inline-flex text-xs font-black uppercase tracking-wider text-yellow-400"
                                        >
                                            Agregar dirección
                                        </Link>
                                    </div>
                                )}

                                {errors.addressId && (
                                    <p className="mt-3 text-xs font-medium text-red-400">
                                        {
                                            errors
                                                .addressId
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* ================================= */}
                            {/* MÉTODO DE ENVÍO */}
                            {/* ================================= */}

                            <div>

                                <div className="mb-4 flex items-center gap-2">

                                    <Truck
                                        size={18}
                                        className="text-yellow-400"
                                    />

                                    <h2 className="text-lg font-black uppercase">
                                        Método de envío
                                    </h2>
                                </div>

                                {!selectedAddressId ? (
                                    <div className="border border-white/10 bg-[#101416] p-6">

                                        <p className="text-sm text-gray-500">
                                            Selecciona una
                                            dirección para
                                            calcular las
                                            opciones de envío.
                                        </p>
                                    </div>
                                ) : !selectedAddressIsReady ? (
                                    <div className="border border-orange-400/20 bg-[#101416] p-6">

                                        <p className="text-sm font-medium text-orange-300">
                                            Esta dirección fue
                                            creada antes de la
                                            integración de envíos.
                                        </p>

                                        <p className="mt-2 text-xs leading-5 text-gray-600">
                                            Edita la dirección y
                                            vuelve a seleccionar
                                            Región y Comuna para
                                            poder cotizar el envío.
                                        </p>

                                        <Link
                                            to="/mi-cuenta/direcciones"
                                            className="mt-4 inline-flex text-xs font-black uppercase tracking-wider text-yellow-400"
                                        >
                                            Actualizar dirección
                                        </Link>
                                    </div>
                                ) : isShippingLoading ? (
                                    <div className="border border-white/10 bg-[#101416] p-6">

                                        <p className="text-sm text-gray-500">
                                            Consultando tarifas
                                            de envío...
                                        </p>

                                        <p className="mt-2 text-xs text-gray-600">
                                            Comparando servicios
                                            disponibles para tu
                                            dirección.
                                        </p>
                                    </div>
                                ) : isShippingError ? (
                                    <div className="border border-red-400/20 bg-[#101416] p-6">

                                        <p className="text-sm font-medium text-red-400">
                                            No pudimos calcular
                                            los métodos de envío.
                                        </p>

                                        <p className="mt-2 text-xs text-gray-600">
                                            Intenta nuevamente
                                            o selecciona otra
                                            dirección.
                                        </p>
                                    </div>
                                ) : shippingOptions.length >
                                  0 ? (
                                    <div className="grid gap-4 md:grid-cols-2">

                                        {shippingOptions.map(
                                            (
                                                option
                                            ) => {
                                                const isSelected =
                                                    selectedShippingOptionId ===
                                                    option.id;

                                                return (
                                                    <label
                                                        key={
                                                            option.id
                                                        }
                                                        className="cursor-pointer"
                                                    >
                                                        <input
                                                            type="radio"
                                                            value={
                                                                option.id
                                                            }
                                                            {...register(
                                                                "shippingOptionId"
                                                            )}
                                                            className="peer sr-only"
                                                        />

                                                        <div className="h-full border border-white/10 bg-[#101416] p-5 transition-colors peer-checked:border-yellow-400/60 peer-checked:bg-yellow-400/[0.03]">

                                                            <div className="flex items-start justify-between gap-4">

                                                                <div>
                                                                    <div className="flex items-center gap-2">

                                                                        <Truck
                                                                            size={16}
                                                                            className="text-yellow-400"
                                                                        />

                                                                        <p className="text-[9px] font-black uppercase tracking-[0.15em] text-yellow-400">
                                                                            {
                                                                                option.provider
                                                                            }
                                                                        </p>
                                                                    </div>

                                                                    <h3 className="mt-2 text-sm font-black text-gray-200">
                                                                        {
                                                                            option.service
                                                                        }
                                                                    </h3>
                                                                </div>

                                                                <div className="flex items-start gap-3">

                                                                    <p className="text-lg font-black text-yellow-400">
                                                                        {formatCurrency(
                                                                            Number(
                                                                                option.price
                                                                            )
                                                                        )}
                                                                    </p>

                                                                    <span
                                                                        className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                                                            isSelected
                                                                                ? "border-yellow-400 bg-yellow-400 text-black"
                                                                                : "border-white/20 text-transparent"
                                                                        }`}
                                                                    >
                                                                        <Check
                                                                            size={12}
                                                                        />
                                                                    </span>
                                                                </div>
                                                            </div>

                                                            {option.estimatedDays && (
                                                                <p className="mt-4 text-xs text-gray-500">
                                                                    Entrega estimada:{" "}
                                                                    {formatEstimatedDelivery(
                                                                        option.estimatedDays
                                                                    )}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </label>
                                                );
                                            }
                                        )}
                                    </div>
                                ) : (
                                    <div className="border border-red-400/20 bg-[#101416] p-6">

                                        <p className="text-sm text-red-400">
                                            No encontramos
                                            métodos de envío
                                            disponibles para
                                            esta dirección.
                                        </p>
                                    </div>
                                )}

                                {errors.shippingOptionId && (
                                    <p className="mt-3 text-xs font-medium text-red-400">
                                        {
                                            errors
                                                .shippingOptionId
                                                .message
                                        }
                                    </p>
                                )}
                            </div>

                            {/* ================================= */}
                            {/* PRODUCTOS */}
                            {/* ================================= */}

                            <div>

                                <div className="mb-4 flex items-center gap-2">

                                    <Package
                                        size={18}
                                        className="text-yellow-400"
                                    />

                                    <h2 className="text-lg font-black uppercase">
                                        Productos
                                    </h2>
                                </div>

                                <div className="divide-y divide-white/10 border border-white/10 bg-[#101416]">

                                    {items.map(
                                        (
                                            item
                                        ) => (
                                            <div
                                                key={
                                                    item.id
                                                }
                                                className="flex gap-4 p-5"
                                            >
                                                <div className="flex h-24 w-24 shrink-0 items-center justify-center bg-[#080B0D] p-2">

                                                    {item.image ? (
                                                        <img
                                                            src={
                                                                item.image
                                                            }
                                                            alt={
                                                                item.name
                                                            }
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

                                                    <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-yellow-400">
                                                        {item.type ===
                                                        "single"
                                                            ? "Single"
                                                            : "Producto sellado"}
                                                    </p>

                                                    <h3 className="mt-1 line-clamp-2 text-sm font-bold text-gray-200">
                                                        {
                                                            item.name
                                                        }
                                                    </h3>

                                                    {item.language && (
                                                        <span className="mt-2 inline-flex border border-white/10 px-2 py-1 text-[9px] font-bold uppercase text-gray-500">
                                                            {
                                                                item.language
                                                            }
                                                        </span>
                                                    )}

                                                    <div className="mt-4 flex items-end justify-between gap-4">

                                                        <p className="text-xs text-gray-500">
                                                            {
                                                                item.quantity
                                                            }{" "}
                                                            ×{" "}
                                                            {formatCurrency(
                                                                item.price
                                                            )}
                                                        </p>

                                                        <p className="text-sm font-black text-yellow-400">
                                                            {formatCurrency(
                                                                item.price *
                                                                    item.quantity
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* ================================= */}
                        {/* RESUMEN */}
                        {/* ================================= */}

                        <aside className="h-fit border border-white/10 bg-[#101416] p-6 lg:sticky lg:top-6">

                            <p className="text-xs font-bold uppercase tracking-[0.15em] text-yellow-400">
                                Resumen
                            </p>

                            <h2 className="mt-2 text-xl font-black uppercase">
                                Tu pedido
                            </h2>

                            <div className="mt-6 space-y-4">

                                <div className="flex items-center justify-between text-sm">

                                    <span className="text-gray-500">
                                        Productos
                                    </span>

                                    <span className="font-bold text-gray-300">
                                        {
                                            totalItems
                                        }
                                    </span>
                                </div>

                                <div className="flex items-center justify-between text-sm">

                                    <span className="text-gray-500">
                                        Subtotal
                                    </span>

                                    <span className="font-bold text-gray-300">
                                        {formatCurrency(
                                            subtotal
                                        )}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-4 text-sm">

                                    <span className="text-gray-500">
                                        Envío
                                    </span>

                                    <span
                                        className={
                                            selectedShippingOption
                                                ? "font-bold text-gray-300"
                                                : "text-xs text-gray-600"
                                        }
                                    >
                                        {selectedShippingOption
                                            ? formatCurrency(
                                                  shippingAmount
                                              )
                                            : "Selecciona envío"}
                                    </span>
                                </div>

                                {selectedShippingOption && (
                                    <>
                                        <div className="flex items-start justify-between gap-4 text-xs">

                                            <span className="text-gray-600">
                                                Courier
                                            </span>

                                            <span className="text-right font-medium text-gray-500">
                                                {
                                                    selectedShippingOption.provider
                                                }
                                            </span>
                                        </div>

                                        <div className="flex items-start justify-between gap-4 text-xs">

                                            <span className="text-gray-600">
                                                Servicio
                                            </span>

                                            <span className="text-right font-medium text-gray-500">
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

                            <div className="mt-6 border-t border-white/10 pt-5">

                                <div className="flex items-end justify-between gap-4">

                                    <span className="text-xs font-black uppercase tracking-wider text-gray-400">
                                        Total
                                    </span>

                                    <span className="text-2xl font-black text-yellow-400">
                                        {formatCurrency(
                                            total
                                        )}
                                    </span>
                                </div>

                                {selectedShippingOption ? (
                                    <p className="mt-2 text-xs leading-5 text-gray-600">
                                        El total incluye
                                        el costo de envío.
                                    </p>
                                ) : (
                                    <p className="mt-2 text-xs leading-5 text-gray-600">
                                        Selecciona un
                                        método de envío
                                        para obtener el
                                        total final.
                                    </p>
                                )}
                            </div>

                            {/* ================================= */}
                            {/* WEBPAY */}
                            {/* ================================= */}

                            <button
                                type="submit"
                                disabled={
                                    paymentMutation.isPending ||
                                    addresses.length ===
                                        0 ||
                                    !selectedAddressIsReady ||
                                    isShippingLoading ||
                                    !selectedShippingOption
                                }
                                className="mt-6 flex w-full items-center justify-center gap-2 bg-yellow-400 px-5 py-4 text-xs font-black uppercase tracking-wider text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500"
                            >
                                <ShieldCheck
                                    size={17}
                                />

                                {paymentMutation.isPending
                                    ? "Preparando pago..."
                                    : "Ir a pagar con Webpay"}
                            </button>

                            <p className="mt-4 text-center text-[10px] leading-5 text-gray-600">
                                La tarifa de envío,
                                los precios y el stock
                                se validarán nuevamente
                                antes de crear el pedido.
                                Serás redirigido a Webpay
                                de Transbank para realizar
                                el pago.
                            </p>
                        </aside>
                    </div>
                </form>
            </div>
        </section>
    );
};