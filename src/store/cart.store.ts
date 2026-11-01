import { create } from "zustand";

import {
    devtools,
    persist,
} from "zustand/middleware";

import toast from "react-hot-toast";

export type CartItemType =
    | "single"
    | "sealed";

export interface CartItem {
    id: string;
    name: string;
    image: string | null;
    price: number;
    stock: number;
    quantity: number;
    type: CartItemType;
    language?: string | null;
    // Estado del single (NM, LP...); NULL en sellados
    condition?: string | null;
}

interface CartState {
    items: CartItem[];

    addItem: (
        item: Omit<CartItem, "quantity">,
        quantity?: number
    ) => void;

    removeItem: (
        productId: string
    ) => void;

    increaseQuantity: (
        productId: string
    ) => void;

    decreaseQuantity: (
        productId: string
    ) => void;

    setQuantity: (
        productId: string,
        quantity: number
    ) => void;

    clearCart: () => void;

    getTotalItems: () => number;

    getSubtotal: () => number;
}

export const useCartStore =
    create<CartState>()(
        devtools(
            persist(
                (set, get) => ({
                    items: [],

                    // =========================================
                    // AGREGAR PRODUCTO
                    // =========================================

                    addItem: (
                        item,
                        quantity = 1
                    ) => {
                        if (
                            item.stock <= 0
                        ) {
                            toast.error(
                                "Este producto no tiene stock."
                            );

                            return;
                        }

                        if (quantity <= 0) {
                            return;
                        }

                        const existingItem =
                            get().items.find(
                                (cartItem) =>
                                    cartItem.id ===
                                    item.id
                            );

                        // Ya está en el carrito
                        if (existingItem) {
                            if (
                                existingItem.quantity >=
                                item.stock
                            ) {
                                toast.error(
                                    "Ya alcanzaste el stock disponible."
                                );

                                return;
                            }

                            const newQuantity =
                                Math.min(
                                    existingItem.quantity +
                                        quantity,
                                    item.stock
                                );

                            set((state) => ({
                                items:
                                    state.items.map(
                                        (
                                            cartItem
                                        ) =>
                                            cartItem.id ===
                                            item.id
                                                ? {
                                                      ...cartItem,

                                                      quantity:
                                                          newQuantity,

                                                      stock:
                                                          item.stock,
                                                  }
                                                : cartItem
                                    ),
                            }));

                            toast.success(
                                `${item.name} · Cantidad actualizada`
                            );

                            return;
                        }

                        // Producto nuevo
                        const finalQuantity =
                            Math.min(
                                quantity,
                                item.stock
                            );

                        set((state) => ({
                            items: [
                                ...state.items,

                                {
                                    ...item,

                                    quantity:
                                        finalQuantity,
                                },
                            ],
                        }));

                        toast.success(
                            `${item.name} · Agregado al carrito`
                        );
                    },

                    // =========================================
                    // ELIMINAR PRODUCTO
                    // =========================================

                    removeItem: (
                        productId
                    ) => {
                        const item =
                            get().items.find(
                                (cartItem) =>
                                    cartItem.id ===
                                    productId
                            );

                        set((state) => ({
                            items:
                                state.items.filter(
                                    (cartItem) =>
                                        cartItem.id !==
                                        productId
                                ),
                        }));

                        if (item) {
                            toast.success(
                                `${item.name} · Eliminado del carrito`
                            );
                        }
                    },

                    // =========================================
                    // AUMENTAR CANTIDAD
                    // =========================================

                    increaseQuantity: (
                        productId
                    ) => {
                        const item =
                            get().items.find(
                                (cartItem) =>
                                    cartItem.id ===
                                    productId
                            );

                        if (!item) {
                            return;
                        }

                        if (
                            item.quantity >=
                            item.stock
                        ) {
                            toast.error(
                                "Ya alcanzaste el stock disponible."
                            );

                            return;
                        }

                        set((state) => ({
                            items:
                                state.items.map(
                                    (cartItem) =>
                                        cartItem.id ===
                                        productId
                                            ? {
                                                  ...cartItem,

                                                  quantity:
                                                      cartItem.quantity +
                                                      1,
                                              }
                                            : cartItem
                                ),
                        }));
                    },

                    // =========================================
                    // DISMINUIR CANTIDAD
                    // =========================================

                    decreaseQuantity: (
                        productId
                    ) => {
                        set((state) => ({
                            items:
                                state.items.map(
                                    (item) => {
                                        if (
                                            item.id !==
                                            productId
                                        ) {
                                            return item;
                                        }

                                        return {
                                            ...item,

                                            quantity:
                                                Math.max(
                                                    1,
                                                    item.quantity -
                                                        1
                                                ),
                                        };
                                    }
                                ),
                        }));
                    },

                    // =========================================
                    // ESTABLECER CANTIDAD
                    // =========================================

                    setQuantity: (
                        productId,
                        quantity
                    ) => {
                        const item =
                            get().items.find(
                                (cartItem) =>
                                    cartItem.id ===
                                    productId
                            );

                        if (!item) {
                            return;
                        }

                        const finalQuantity =
                            Math.min(
                                Math.max(
                                    1,
                                    quantity
                                ),
                                item.stock
                            );

                        set((state) => ({
                            items:
                                state.items.map(
                                    (cartItem) =>
                                        cartItem.id ===
                                        productId
                                            ? {
                                                  ...cartItem,

                                                  quantity:
                                                      finalQuantity,
                                              }
                                            : cartItem
                                ),
                        }));
                    },

                    // =========================================
                    // VACIAR CARRITO
                    // =========================================

                    clearCart: () => {
                        if (
                            get().items.length ===
                            0
                        ) {
                            return;
                        }

                        set({
                            items: [],
                        });

                        toast.success(
                            "Carrito vaciado correctamente"
                        );
                    },

                    // =========================================
                    // TOTAL DE UNIDADES
                    // =========================================

                    getTotalItems: () => {
                        return get().items.reduce(
                            (
                                total,
                                item
                            ) =>
                                total +
                                item.quantity,
                            0
                        );
                    },

                    // =========================================
                    // SUBTOTAL
                    // =========================================

                    getSubtotal: () => {
                        return get().items.reduce(
                            (
                                total,
                                item
                            ) =>
                                total +
                                item.price *
                                    item.quantity,
                            0
                        );
                    },
                }),

                {
                    name:
                        "netrunner-cart",
                }
            ),

            {
                name:
                    "NetRunner Cart",
            }
        )
    );