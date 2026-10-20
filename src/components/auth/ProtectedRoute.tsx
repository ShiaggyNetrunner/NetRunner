import {
    Navigate,
    Outlet,
    useLocation,
} from "react-router-dom";

import { useAuthStore } from "../../store/auth.store";

export const ProtectedRoute =
    () => {
        const location =
            useLocation();

        const user =
            useAuthStore(
                (state) =>
                    state.user
            );

        const isLoading =
            useAuthStore(
                (state) =>
                    state.isLoading
            );

        if (isLoading) {
            return (
                <section className="min-h-[500px] bg-[#080B0D] py-16 text-white">
                    <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                        <p className="text-sm text-gray-400">
                            Verificando sesión...
                        </p>
                    </div>
                </section>
            );
        }

        if (!user) {
            return (
                <Navigate
                    to="/login"
                    replace
                    state={{
                        from:
                            location.pathname,
                    }}
                />
            );
        }

        return <Outlet />;
    };