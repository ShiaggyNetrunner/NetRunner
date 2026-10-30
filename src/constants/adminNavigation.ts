import {
    Boxes,
    ClipboardList,
    Images,
    LayoutDashboard,
    Mail,
    Package,
    Tags,
    Users,
    type LucideIcon,
} from "lucide-react";

export interface AdminNavigationItem {
    name: string;
    path: string;
    icon: LucideIcon;
    end?: boolean;
}

export const adminNavigation: AdminNavigationItem[] = [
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
    {
        name: "Mensajes",
        path: "/admin/mensajes",
        icon: Mail,
    },
    {
        name: "Imágenes",
        path: "/admin/imagenes",
        icon: Images,
    },
];