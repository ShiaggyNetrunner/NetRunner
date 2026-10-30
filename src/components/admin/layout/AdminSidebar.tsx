import {
    NavLink,
} from "react-router-dom";

import {
    adminNavigation,
} from "../../../constants/adminNavigation";

export const AdminSidebar =
    () => {
        return (
            <aside className="hidden w-64 shrink-0 border-r border-[#fcee0a]/30 bg-[#0a0a12] lg:block">

                <div className="sticky top-0 flex h-screen flex-col">

                    {/* ================================= */}
                    {/* BRAND */}
                    {/* ================================= */}

                    <div className="border-b border-dashed border-[#00f0ff]/25 px-6 py-6">

                        <img
                            src="/img/logo.webp"
                            alt="NetRunner"
                            className="h-12 w-auto object-contain"
                        />

                        <div className="mt-4 flex items-center gap-3">

                            <div
                                aria-hidden="true"
                                className="er-hazard h-3 w-12"
                            />

                            <p className="er-mono text-[10px] uppercase tracking-[0.35em] text-[#fcee0a]">
                                // Admin
                            </p>

                        </div>

                    </div>

                    {/* ================================= */}
                    {/* NAVIGATION */}
                    {/* ================================= */}

                    <nav className="flex flex-col gap-1.5 p-4">

                        {adminNavigation.map(
                            ({
                                name,
                                path,
                                icon: Icon,
                                end,
                            }, index) => (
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
                                        `er-side-link er-cut-sm flex items-center gap-3 px-4 py-3 text-base font-bold uppercase tracking-wider ${
                                            isActive
                                                ? "is-active"
                                                : ""
                                        }`
                                    }
                                >
                                    <Icon
                                        size={
                                            17
                                        }
                                        className="shrink-0"
                                    />

                                    <span className="flex-1">
                                        {
                                            name
                                        }
                                    </span>

                                    <span
                                        aria-hidden="true"
                                        className="er-side-code er-mono text-[10px]"
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                </NavLink>
                            )
                        )}

                    </nav>

                    {/* ================================= */}
                    {/* ESTADO */}
                    {/* ================================= */}

                    <div className="mt-auto px-6 pb-6">

                        <div
                            aria-hidden="true"
                            className="er-hazard h-1 opacity-60"
                        />

                        <div className="mt-3 flex items-center gap-2">

                            <span className="er-blink h-1.5 w-1.5 bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]" />

                            <p className="er-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                Sistema en línea
                            </p>

                        </div>

                        <p className="er-mono mt-1 text-[9px] uppercase tracking-[0.2em] text-gray-700">
                            Netrunner admin system
                        </p>

                    </div>

                </div>

            </aside>
        );
    };
