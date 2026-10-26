import {
    Outlet,
} from "react-router-dom";

import {
    AdminSidebar,
} from "../components/admin/layout/AdminSidebar";

import {
    AdminTopbar,
} from "../components/admin/layout/AdminTopbar";

import "../styles/admin-netrunners.css";

export const AdminLayout =
    () => {
        return (
            <div className="er-root er-scan min-h-screen bg-[#07070d] text-white">

                <div className="flex min-h-screen">

                    {/* ================================= */}
                    {/* SIDEBAR */}
                    {/* ================================= */}

                    <AdminSidebar />

                    {/* ================================= */}
                    {/* CONTENT */}
                    {/* ================================= */}

                    <div className="min-w-0 flex-1">

                        <AdminTopbar />

                        <main className="p-5 lg:p-8">

                            <Outlet />

                        </main>

                    </div>

                </div>

            </div>
        );
    };