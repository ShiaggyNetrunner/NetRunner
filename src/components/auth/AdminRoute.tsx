import {
    useEffect,
    type ReactNode,
} from "react";

import {
    Navigate,
} from "react-router-dom";

import { supabase } from "../../utils/client";

import { useAuthStore } from "../../store/auth.store";

import { useIsAdmin } from "../../hooks/admin/useIsAdmin";

interface AdminRouteProps {
    children: ReactNode;
}

export const AdminRoute = ({
    children,
}: AdminRouteProps) => {
    // =====================================================
    // AUTH STORE
    // =====================================================

    const user =
        useAuthStore(
            (state) =>
                state.user
        );

    const isAuthLoading =
        useAuthStore(
            (state) =>
                state.isLoading
        );

    const setSession =
        useAuthStore(
            (state) =>
                state.setSession
        );

    const clearAuth =
        useAuthStore(
            (state) =>
                state.clearAuth
        );

    // =====================================================
    // INICIALIZAR SESIÓN
    // =====================================================

    useEffect(() => {
        let isMounted = true;

        const loadSession =
            async () => {
                const {
                    data,
                    error,
                } =
                    await supabase.auth.getSession();

                if (!isMounted) {
                    return;
                }

                if (error) {
                    console.error(
                        "Error obteniendo sesión:",
                        error
                    );

                    clearAuth();

                    return;
                }

                setSession(
                    data.session
                );
            };

        loadSession();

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
                    if (
                        !isMounted
                    ) {
                        return;
                    }

                    setSession(
                        session
                    );
                }
            );

        return () => {
            isMounted = false;

            subscription.unsubscribe();
        };
    }, [
        clearAuth,
        setSession,
    ]);

    // =====================================================
    // COMPROBAR ADMIN
    // =====================================================

    const {
        data: isAdmin,
        isLoading:
            isAdminLoading,
        isError:
            isAdminError,
    } = useIsAdmin(
        user?.id
    );

    // =====================================================
    // AUTH CARGANDO
    // =====================================================

    if (
        isAuthLoading
    ) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#080B0D] text-white">

                <p className="text-sm text-gray-400">
                    Verificando sesión...
                </p>

            </div>
        );
    }

    // =====================================================
    // NO AUTENTICADO
    // =====================================================

    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    // =====================================================
    // ROL CARGANDO
    // =====================================================

    if (
        isAdminLoading
    ) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#080B0D] text-white">

                <p className="text-sm text-gray-400">
                    Verificando permisos...
                </p>

            </div>
        );
    }

    // =====================================================
    // ERROR VERIFICANDO ROL
    // =====================================================

    if (
        isAdminError
    ) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#080B0D] text-white">

                <div className="text-center">

                    <p className="text-sm font-bold text-red-400">
                        No pudimos verificar tus permisos.
                    </p>

                    <p className="mt-2 text-xs text-gray-600">
                        Revisa la consola para ver el error.
                    </p>

                </div>

            </div>
        );
    }

    // =====================================================
    // NO ADMINISTRADOR
    // =====================================================

    if (!isAdmin) {
        return (
            <Navigate
                to="/"
                replace
            />
        );
    }

    // =====================================================
    // ADMINISTRADOR
    // =====================================================

    return children;
};