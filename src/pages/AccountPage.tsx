import {
    ChevronRight,
    LogOut,
    MapPin,
    Package,
    UserRound,
} from "lucide-react";

import {
    Link,
    useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import { supabase } from "../utils/client";
import { useAuthStore } from "../store/auth.store";

export const AccountPage = () => {
    const navigate = useNavigate();

    const user = useAuthStore(
        (state) => state.user
    );

    const firstName =
        typeof user?.user_metadata?.first_name === "string"
            ? user.user_metadata.first_name
            : "";

    const lastName =
        typeof user?.user_metadata?.last_name === "string"
            ? user.user_metadata.last_name
            : "";

    const fullName =
        `${firstName} ${lastName}`.trim() ||
        "Usuario NetRunner";

    const email =
        user?.email ?? "Sin correo";

    // =====================================================
    // CERRAR SESIÓN
    // =====================================================

    const handleSignOut = async () => {
        try {
            const { error } =
                await supabase.auth.signOut();

            if (error) {
                throw error;
            }

            toast.success(
                "Sesión cerrada correctamente"
            );

            navigate("/");
        } catch (error) {
            console.error(
                "Error cerrando sesión:",
                error
            );

            toast.error(
                "No se pudo cerrar la sesión."
            );
        }
    };

    return (
        <section className="min-h-screen bg-[#080B0D] py-12 text-white sm:py-16">
            <div className="mx-auto w-full max-w-[1600px] px-5 lg:px-12">

                {/* ================================= */}
                {/* ENCABEZADO */}
                {/* ================================= */}

                <div className="mb-10 border-b border-white/10 pb-8">

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                        NetRunner
                    </p>

                    <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">
                        Mi{" "}
                        <span className="text-yellow-400">
                            cuenta
                        </span>
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        Administra tu información,
                        direcciones de despacho y
                        revisa el estado de tus
                        pedidos.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[360px_1fr]">

                    {/* ================================= */}
                    {/* INFORMACIÓN DEL USUARIO */}
                    {/* ================================= */}

                    <aside className="h-fit border border-white/10 bg-[#101416]">

                        {/* Perfil superior */}
                        <div className="border-b border-white/10 p-6">

                            <div className="mb-5 flex h-16 w-16 items-center justify-center border border-yellow-400/30 bg-yellow-400/5">
                                <UserRound
                                    size={28}
                                    className="text-yellow-400"
                                />
                            </div>

                            <p className="text-xs font-bold uppercase tracking-[0.15em] text-yellow-400">
                                Cuenta
                            </p>

                            <h2 className="mt-2 text-xl font-black text-white">
                                {fullName}
                            </h2>

                            <p className="mt-2 break-all text-sm text-gray-500">
                                {email}
                            </p>
                        </div>

                        {/* Navegación */}
                        <nav className="p-3">

                            <Link
                                to="/mi-cuenta/perfil"
                                className="group flex items-center justify-between gap-4 border-b border-white/5 px-3 py-4 text-sm font-bold text-gray-300 transition-colors hover:text-yellow-400"
                            >
                                <span className="flex items-center gap-3">
                                    <UserRound
                                        size={18}
                                        className="text-gray-500 transition-colors group-hover:text-yellow-400"
                                    />

                                    Perfil
                                </span>

                                <ChevronRight
                                    size={16}
                                    className="text-gray-600"
                                />
                            </Link>

                            <Link
                                to="/mi-cuenta/direcciones"
                                className="group flex items-center justify-between gap-4 border-b border-white/5 px-3 py-4 text-sm font-bold text-gray-300 transition-colors hover:text-yellow-400"
                            >
                                <span className="flex items-center gap-3">
                                    <MapPin
                                        size={18}
                                        className="text-gray-500 transition-colors group-hover:text-yellow-400"
                                    />

                                    Direcciones
                                </span>

                                <ChevronRight
                                    size={16}
                                    className="text-gray-600"
                                />
                            </Link>

                            <Link
                                to="/mi-cuenta/pedidos"
                                className="group flex items-center justify-between gap-4 px-3 py-4 text-sm font-bold text-gray-300 transition-colors hover:text-yellow-400"
                            >
                                <span className="flex items-center gap-3">
                                    <Package
                                        size={18}
                                        className="text-gray-500 transition-colors group-hover:text-yellow-400"
                                    />

                                    Mis pedidos
                                </span>

                                <ChevronRight
                                    size={16}
                                    className="text-gray-600"
                                />
                            </Link>
                        </nav>

                        {/* Logout */}
                        <div className="border-t border-white/10 p-4">

                            <button
                                type="button"
                                onClick={
                                    handleSignOut
                                }
                                className="flex w-full items-center justify-center gap-2 border border-white/10 bg-[#080B0D] px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 transition-colors hover:border-red-400/50 hover:text-red-400"
                            >
                                <LogOut
                                    size={16}
                                />

                                Cerrar sesión
                            </button>
                        </div>
                    </aside>

                    {/* ================================= */}
                    {/* CONTENIDO PRINCIPAL */}
                    {/* ================================= */}

                    <div>

                        <div className="mb-7">

                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                                Bienvenido
                            </p>

                            <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                Hola,{" "}
                                {firstName ||
                                    "Runner"}
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-gray-400">
                                Desde aquí puedes
                                administrar toda la
                                información relacionada
                                con tu cuenta.
                            </p>
                        </div>

                        {/* ================================= */}
                        {/* TARJETAS */}
                        {/* ================================= */}

                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                            {/* Perfil */}
                            <Link
                                to="/mi-cuenta/perfil"
                                className="group border border-white/10 bg-[#101416] p-6 transition-colors hover:border-yellow-400/40"
                            >
                                <div className="mb-6 flex h-11 w-11 items-center justify-center border border-white/10 bg-[#080B0D]">
                                    <UserRound
                                        size={21}
                                        className="text-yellow-400"
                                    />
                                </div>

                                <div className="flex items-start justify-between gap-4">

                                    <div>
                                        <h3 className="text-lg font-black uppercase">
                                            Mi perfil
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-gray-500">
                                            Revisa y
                                            modifica tus
                                            datos
                                            personales.
                                        </p>
                                    </div>

                                    <ChevronRight
                                        size={18}
                                        className="mt-1 shrink-0 text-gray-600 transition-colors group-hover:text-yellow-400"
                                    />
                                </div>
                            </Link>

                            {/* Direcciones */}
                            <Link
                                to="/mi-cuenta/direcciones"
                                className="group border border-white/10 bg-[#101416] p-6 transition-colors hover:border-yellow-400/40"
                            >
                                <div className="mb-6 flex h-11 w-11 items-center justify-center border border-white/10 bg-[#080B0D]">
                                    <MapPin
                                        size={21}
                                        className="text-yellow-400"
                                    />
                                </div>

                                <div className="flex items-start justify-between gap-4">

                                    <div>
                                        <h3 className="text-lg font-black uppercase">
                                            Direcciones
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-gray-500">
                                            Administra tus
                                            direcciones de
                                            despacho.
                                        </p>
                                    </div>

                                    <ChevronRight
                                        size={18}
                                        className="mt-1 shrink-0 text-gray-600 transition-colors group-hover:text-yellow-400"
                                    />
                                </div>
                            </Link>

                            {/* Pedidos */}
                            <Link
                                to="/mi-cuenta/pedidos"
                                className="group border border-white/10 bg-[#101416] p-6 transition-colors hover:border-yellow-400/40"
                            >
                                <div className="mb-6 flex h-11 w-11 items-center justify-center border border-white/10 bg-[#080B0D]">
                                    <Package
                                        size={21}
                                        className="text-yellow-400"
                                    />
                                </div>

                                <div className="flex items-start justify-between gap-4">

                                    <div>
                                        <h3 className="text-lg font-black uppercase">
                                            Mis pedidos
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-gray-500">
                                            Consulta tus
                                            compras y el
                                            estado de cada
                                            pedido.
                                        </p>
                                    </div>

                                    <ChevronRight
                                        size={18}
                                        className="mt-1 shrink-0 text-gray-600 transition-colors group-hover:text-yellow-400"
                                    />
                                </div>
                            </Link>
                        </div>

                        {/* ================================= */}
                        {/* INFORMACIÓN DE LA CUENTA */}
                        {/* ================================= */}

                        <div className="mt-8 border border-white/10 bg-[#101416] p-6">

                            <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-gray-500">
                                Información de la cuenta
                            </p>

                            <div className="grid gap-6 sm:grid-cols-2">

                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
                                        Nombre
                                    </p>

                                    <p className="mt-2 text-sm font-bold text-gray-300">
                                        {fullName}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
                                        Correo electrónico
                                    </p>

                                    <p className="mt-2 break-all text-sm font-bold text-gray-300">
                                        {email}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};