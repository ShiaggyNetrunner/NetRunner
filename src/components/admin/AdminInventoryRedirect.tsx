import { Navigate, useLocation } from "react-router-dom";

// Inventario ahora vive dentro de Productos. Se mantiene la
// ruta vieja (y su ?producto=<id>) para no romper enlaces.
export const AdminInventoryRedirect = () => {
    const { search } = useLocation();

    return <Navigate to={{ pathname: "/admin/productos", search }} replace />;
};
