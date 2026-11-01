import { useEffect } from "react";

import { Outlet, ScrollRestoration } from "react-router-dom";

import { Toaster } from "react-hot-toast";

import { Navbar } from "../components/shared/Navbar";
import { Footer } from "../components/shared/Footer";
import { DemoNotice } from "../components/shared/DemoNotice";

import { supabase } from "../utils/client";
import { useAuthStore } from "../store/auth.store";
import { useCartStore } from "../store/cart.store";
import { useRouteSeo } from "../hooks/useSeo";

export const RootLayout = () => {
    useRouteSeo();

    const setSession =
        useAuthStore(
            (state) =>
                state.setSession
        );

    const clearCart =
        useCartStore(
            (state) =>
                state.clearCart
        );

    useEffect(() => {
        // =============================================
        // SESIÓN INICIAL
        // =============================================

        const getInitialSession =
            async () => {
                const {
                    data: {
                        session,
                    },
                } =
                    await supabase.auth.getSession();

                setSession(session);
            };

        void getInitialSession();

        // =============================================
        // CAMBIOS DE AUTENTICACIÓN
        // =============================================

        const {
            data: {
                subscription,
            },
        } =
            supabase.auth.onAuthStateChange(
                (
                    event,
                    session
                ) => {
                    setSession(
                        session
                    );

                    // En un computador compartido, el siguiente
                    // usuario no debe ver el carrito anterior.
                    if (
                        event ===
                        "SIGNED_OUT"
                    ) {
                        clearCart();
                    }
                }
            );

        return () => {
            subscription.unsubscribe();
        };
    }, [setSession, clearCart]);

    return (
        <div className="flex min-h-screen flex-col bg-[#07070d]">
            {/* Vuelve arriba al cambiar de página (y recupera la posición con "Atrás") */}
            <ScrollRestoration />

            <Navbar />

            <main className="flex w-full flex-1 flex-col">
                <Outlet />
            </main>

            <Footer />

            {/* Aviso de sitio de prueba (quitar antes del lanzamiento) */}
            <DemoNotice />

            <Toaster
                position="bottom-left"
                reverseOrder={false}
                gutter={12}
                containerStyle={{
                    bottom: 24,
                    left: 24,
                }}
                toastOptions={{
                    duration: 2600,

                    className:
                        "er-toast",

                    style: {
                        background:
                            "repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.015) 0px, rgba(255, 255, 255, 0.015) 1px, transparent 1px, transparent 3px), #0d0d16",

                        color:
                            "#E5E7EB",

                        border:
                            "1px solid rgba(0, 240, 255, 0.35)",

                        borderLeft:
                            "4px solid #fcee0a",

                        borderRadius:
                            "0px",

                        padding:
                            "14px 22px 16px 16px",

                        maxWidth:
                            "420px",

                        boxShadow:
                            "inset 0 0 30px rgba(252, 238, 10, 0.06)",
                    },

                    success: {
                        duration:
                            2500,

                        iconTheme: {
                            primary:
                                "#fcee0a",

                            secondary:
                                "#07070d",
                        },
                    },

                    error: {
                        duration:
                            3200,

                        iconTheme: {
                            primary:
                                "#ff2a6d",

                            secondary:
                                "#07070d",
                        },

                        style: {
                            color:
                                "#F3F4F6",

                            border:
                                "1px solid rgba(255, 42, 109, 0.4)",

                            borderLeft:
                                "4px solid #ff2a6d",

                            boxShadow:
                                "inset 0 0 30px rgba(255, 42, 109, 0.08)",
                        },
                    },
                }}
            />
        </div>
    );
};