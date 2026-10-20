import { useEffect } from "react";

import {
    Outlet,
    useLocation,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import { Navbar } from "../components/shared/Navbar";
import { Footer } from "../components/shared/Footer";
import { Banner } from "../components/home/Banner";
import { Newsletter } from "../components/home/Newsletter";

import { supabase } from "../utils/client";
import { useAuthStore } from "../store/auth.store";

export const RootLayout = () => {
    const { pathname } =
        useLocation();

    const setSession =
        useAuthStore(
            (state) =>
                state.setSession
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
                    _event,
                    session
                ) => {
                    setSession(
                        session
                    );
                }
            );

        return () => {
            subscription.unsubscribe();
        };
    }, [setSession]);

    return (
        <div className="flex min-h-screen flex-col bg-[#080B0D]">
            <Navbar />

            {pathname === "/" && (
                <Banner />
            )}

            <main className="w-full flex-1">
                <Outlet />
            </main>

            {pathname === "/" && (
                <Newsletter />
            )}

            <Footer />

            <Toaster
                position="bottom-right"
                reverseOrder={false}
                gutter={10}
                containerStyle={{
                    bottom: 24,
                    right: 24,
                }}
                toastOptions={{
                    duration: 2600,

                    style: {
                        background:
                            "#101416",

                        color:
                            "#E5E7EB",

                        border:
                            "1px solid rgba(250, 204, 21, 0.25)",

                        borderLeft:
                            "3px solid #FACC15",

                        borderRadius:
                            "0px",

                        padding:
                            "14px 18px",

                        fontSize:
                            "13px",

                        fontWeight:
                            "600",

                        lineHeight:
                            "1.5",

                        maxWidth:
                            "420px",

                        boxShadow:
                            "0 10px 35px rgba(0, 0, 0, 0.45), 0 0 16px rgba(250, 204, 21, 0.05)",
                    },

                    success: {
                        duration:
                            2500,

                        iconTheme: {
                            primary:
                                "#FACC15",

                            secondary:
                                "#080B0D",
                        },
                    },

                    error: {
                        duration:
                            3200,

                        iconTheme: {
                            primary:
                                "#F87171",

                            secondary:
                                "#080B0D",
                        },

                        style: {
                            background:
                                "#101416",

                            color:
                                "#F3F4F6",

                            border:
                                "1px solid rgba(248, 113, 113, 0.25)",

                            borderLeft:
                                "3px solid #F87171",

                            borderRadius:
                                "0px",
                        },
                    },
                }}
            />
        </div>
    );
};