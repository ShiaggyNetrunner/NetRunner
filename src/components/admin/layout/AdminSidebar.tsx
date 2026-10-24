import {
    NavLink,
} from "react-router-dom";

import {
    adminNavigation,
} from "../../../constants/adminNavigation";

export const AdminSidebar =
    () => {
        return (
            <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0B0E10] lg:block">

                <div className="sticky top-0">

                    {/* ================================= */}
                    {/* BRAND */}
                    {/* ================================= */}

                    <div className="border-b border-white/10 px-6 py-6">

                        <p className="er-mono text-[10px] font-black uppercase tracking-[0.25em] text-[var(--er-yellow)]">
                            NetRunner
                        </p>

                        <h1 className="mt-2 text-xl font-black uppercase">
                            Administración
                        </h1>

                    </div>

                    {/* ================================= */}
                    {/* NAVIGATION */}
                    {/* ================================= */}

                    <nav className="space-y-1 p-4">

                        {adminNavigation.map(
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
                                        `group relative flex items-center gap-3 overflow-hidden px-4 py-3 text-xs font-black uppercase tracking-wider transition-all ${
                                            isActive
                                                ? "bg-[var(--er-yellow)] text-black"
                                                : "text-gray-400 hover:bg-white/[0.03] hover:text-[var(--er-yellow)]"
                                        }`
                                    }
                                >
                                    <Icon
                                        size={
                                            17
                                        }
                                        className="shrink-0"
                                    />

                                    <span>
                                        {
                                            name
                                        }
                                    </span>

                                </NavLink>
                            )
                        )}

                    </nav>

                    {/* ================================= */}
                    {/* DECORACIÓN */}
                    {/* ================================= */}

                    <div className="mx-4 mt-4">

                        <div className="er-hazard h-1 opacity-60" />

                        <p className="er-mono mt-3 text-[8px] uppercase tracking-[0.2em] text-gray-700">
                            Netrunner admin system
                        </p>

                    </div>

                </div>

            </aside>
        );
    };