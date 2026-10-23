import {
    Boxes,
    ClipboardList,
    LayoutDashboard,
    Package,
    Tags,
    Users,
} from "lucide-react";

import {
    NavLink,
    Outlet,
} from "react-router-dom";

const adminLinks = [
    {
        name: "Dashboard",
        path: "/admin",
        icon: LayoutDashboard,
        end: true,
    },
    {
        name: "Pedidos",
        path: "/admin/pedidos",
        icon: ClipboardList,
    },
    {
        name: "Productos",
        path: "/admin/productos",
        icon: Package,
    },
    {
        name: "Catálogo",
        path: "/admin/catalogo",
        icon: Tags,
    },
    {
        name: "Inventario",
        path: "/admin/inventario",
        icon: Boxes,
    },
    {
        name: "Clientes",
        path: "/admin/clientes",
        icon: Users,
    },
];

export const AdminLayout = () => {
    return (
        <div className="min-h-screen bg-[#080B0D] text-white">

            <div className="flex min-h-screen">

                {/* ================================= */}
                {/* SIDEBAR */}
                {/* ================================= */}

                <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0B0E10] lg:block">

                    <div className="sticky top-0">

                        <div className="border-b border-white/10 px-6 py-6">

                            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-yellow-400">
                                NetRunner
                            </p>

                            <h1 className="mt-2 text-xl font-black uppercase">
                                Administración
                            </h1>

                        </div>

                        <nav className="space-y-1 p-4">

                            {adminLinks.map(
                                ({
                                    name,
                                    path,
                                    icon: Icon,
                                    end,
                                }) => (
                                    <NavLink
                                        key={
                                            path
                                        }
                                        to={
                                            path
                                        }
                                        end={
                                            end
                                        }
                                        className={({
                                            isActive,
                                        }) =>
                                            `flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-wider transition-colors ${
                                                isActive
                                                    ? "bg-yellow-400 text-black"
                                                    : "text-gray-400 hover:bg-white/[0.03] hover:text-yellow-400"
                                            }`
                                        }
                                    >
                                        <Icon
                                            size={
                                                17
                                            }
                                        />

                                        {
                                            name
                                        }
                                    </NavLink>
                                )
                            )}

                        </nav>

                    </div>

                </aside>

                {/* ================================= */}
                {/* CONTENIDO */}
                {/* ================================= */}

                <main className="min-w-0 flex-1">

                    <header className="border-b border-white/10 bg-[#0B0E10] px-5 py-5 lg:px-8">

                        <div className="flex items-center justify-between gap-4">

                            <div>

                                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-yellow-400">
                                    Panel administrativo
                                </p>

                                <p className="mt-1 text-sm font-bold text-gray-300">
                                    Gestión de NetRunner
                                </p>

                            </div>

                            <NavLink
                                to="/"
                                className="text-xs font-black uppercase tracking-wider text-gray-500 transition-colors hover:text-yellow-400"
                            >
                                Volver a la tienda
                            </NavLink>

                        </div>

                    </header>

                    <div className="p-5 lg:p-8">

                        <Outlet />

                    </div>

                </main>

            </div>

        </div>
    );
};