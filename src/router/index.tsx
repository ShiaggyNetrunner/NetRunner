import { createBrowserRouter } from "react-router-dom";

// =====================================================
// LAYOUTS
// =====================================================

import { RootLayout } from "../layouts/RootLayout";
import { AdminLayout } from "../layouts/AdminLayout";

// =====================================================
// PÁGINAS
// =====================================================

import {
    HomePage,
    GamesPage,
    SinglesPage,
    ProductPage,
    AboutPage,
    RegisterPage,
    LoginPage,
    OrdersPage,
    OrderDetailPage,
} from "../pages";

import { ProductDetailPage } from "../pages/ProductDetailPage";
import { SingleDetailPage } from "../pages/SingleDetailPage";
import { GameDetailPage } from "../pages/GameDetailPage";
import { CartPage } from "../pages/CartPage";
import { FaqPage } from "../pages/FaqPage";
import { ShippingPage } from "../pages/ShippingPage";
import { ReturnsPage } from "../pages/ReturnsPage";
import { ContactPage } from "../pages/ContactPage";
import { SearchPage } from "../pages/SearchPage";
import { FavoritesPage } from "../pages/FavoritesPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { ResetPasswordPage } from "../pages/ResetPasswordPage";
import { ForgotPasswordPage } from "../pages/ForgotPasswordPage";
import { AccountPage } from "../pages/AccountPage";
import { ProfilePage } from "../pages/ProfilePage";
import { AddressesPage } from "../pages/AddressesPage";
import { CheckoutPage } from "../pages/CheckoutPage";

// =====================================================
// PAYMENT
// =====================================================

import { PaymentSuccessPage } from "../pages/payment/PaymentSuccessPage";
import { PaymentCancelledPage } from "../pages/payment/PaymentCancelledPage";
import { PaymentErrorPage } from "../pages/payment/PaymentErrorPage";

// =====================================================
// ADMIN
// =====================================================

import { AdminDashboardPage } from "../pages/admin/AdminDashboardPage";
import { AdminOrdersPage } from "../pages/admin/AdminOrdersPage";
import { AdminOrderDetailPage } from "../pages/admin/AdminOrderDetailPage";
import { AdminProductsPage } from "../pages/admin/AdminProductsPage";
import { AdminCatalogPage } from "../pages/admin/AdminCatalogPage";
import { AdminGamesPage } from "../pages/admin/AdminGamesPage";
import { AdminSetsPage } from "../pages/admin/AdminSetsPage";
import { AdminCardsPage } from "../pages/admin/AdminCardsPage";
import { AdminSealedProductsPage } from "../pages/admin/AdminSealedProductsPage";
import { AdminProductEditPage } from "../pages/admin/AdminProductEditPage";
import { AdminInventoryPage } from "../pages/admin/AdminInventoryPage";
import { AdminCustomersPage } from "../pages/admin/AdminCustomersPage";
import { AdminImagesPage } from "../pages/admin/AdminImagesPage";
import { AdminMessagesPage } from "../pages/admin/AdminMessagesPage";

import {
    AdminCustomerDetailPage,
} from "../pages/admin/AdminCustomerDetailPage";

// =====================================================
// PROTECCIÓN DE RUTAS
// =====================================================

import { ProtectedRoute } from "../components/auth/ProtectedRoute";
import { AdminRoute } from "../components/auth/AdminRoute";

// =====================================================
// ROUTER
// =====================================================

export const router = createBrowserRouter([
    // =====================================================
    // TIENDA
    // =====================================================

    {
        path: "/",
        element: <RootLayout />,
        children: [
            // =====================================================
            // HOME
            // =====================================================

            {
                index: true,
                element: <HomePage />,
            },

            // =====================================================
            // JUEGOS
            // =====================================================

            {
                path: "juegos",
                element: <GamesPage />,
            },
            {
                path: "juegos/:gameSlug",
                element: <GameDetailPage />,
            },

            // =====================================================
            // SINGLES
            // =====================================================

            {
                path: "singles",
                element: <SinglesPage />,
            },
            {
                path: "singles/:singleId",
                element: <SingleDetailPage />,
            },

            // =====================================================
            // PRODUCTOS
            // =====================================================

            {
                path: "productos",
                element: <ProductPage />,
            },
            {
                path: "productos/:productId",
                element: <ProductDetailPage />,
            },

            // =====================================================
            // INFORMACIÓN
            // =====================================================

            {
                path: "nosotros",
                element: <AboutPage />,
            },

            // =====================================================
            // BÚSQUEDA
            // =====================================================

            {
                path: "buscar",
                element: <SearchPage />,
            },

            // =====================================================
            // AYUDA
            // =====================================================

            {
                path: "preguntas-frecuentes",
                element: <FaqPage />,
            },
            {
                path: "envios",
                element: <ShippingPage />,
            },
            {
                path: "cambios-y-devoluciones",
                element: <ReturnsPage />,
            },
            {
                path: "contacto",
                element: <ContactPage />,
            },

            // =====================================================
            // CARRITO
            // =====================================================

            {
                path: "carrito",
                element: <CartPage />,
            },

            // =====================================================
            // AUTH
            // =====================================================

            {
                path: "login",
                element: <LoginPage />,
            },
            {
                path: "registro",
                element: <RegisterPage />,
            },
            {
                path: "recuperar-password",
                element: <ForgotPasswordPage />,
            },
            {
                path: "restablecer-password",
                element: <ResetPasswordPage />,
            },

            // =====================================================
            // RUTAS PROTEGIDAS DEL CLIENTE
            // =====================================================

            {
                element: <ProtectedRoute />,
                children: [
                    // =====================================================
                    // MI CUENTA
                    // =====================================================

                    {
                        path: "mi-cuenta",
                        element: <AccountPage />,
                    },
                    {
                        path: "mi-cuenta/perfil",
                        element: <ProfilePage />,
                    },
                    {
                        path: "mi-cuenta/direcciones",
                        element: <AddressesPage />,
                    },
                    {
                        path: "mi-cuenta/pedidos",
                        element: <OrdersPage />,
                    },
                    {
                        path: "mi-cuenta/pedidos/:orderId",
                        element: <OrderDetailPage />,
                    },
                    {
                        path: "mi-cuenta/favoritos",
                        element: <FavoritesPage />,
                    },

                    // =====================================================
                    // CHECKOUT
                    // =====================================================

                    {
                        path: "checkout",
                        element: <CheckoutPage />,
                    },

                    // =====================================================
                    // WEBPAY
                    // =====================================================

                    {
                        path: "pago/exitoso",
                        element: <PaymentSuccessPage />,
                    },
                    {
                        path: "pago/cancelado",
                        element: <PaymentCancelledPage />,
                    },
                    {
                        path: "pago/error",
                        element: <PaymentErrorPage />,
                    },
                ],
            },

            // =====================================================
            // 404 (cualquier ruta que no exista)
            // =====================================================

            {
                path: "*",
                element: <NotFoundPage />,
            },
        ],
    },

    // =====================================================
    // ADMINISTRACIÓN
    // =====================================================

    {
        path: "/admin",

        element: (
            <AdminRoute>
                <AdminLayout />
            </AdminRoute>
        ),

        children: [
            // =====================================================
            // DASHBOARD
            // =====================================================

            {
                index: true,
                element: <AdminDashboardPage />,
            },
            {
                path: "pedidos",
                element: <AdminOrdersPage />,
            },
            {
                path: "pedidos/:orderId",
                element: <AdminOrderDetailPage />,
            },
            {
                path: "productos",
                element: <AdminProductsPage />,
            },
            {
                path: "productos/:productId/editar",
                element: <AdminProductEditPage />,
            },
            {
                path: "catalogo",
                element: <AdminCatalogPage />,
            },
            {
                path: "catalogo/juegos",
                element: <AdminGamesPage />,
            },
            {
                path: "catalogo/sets",
                element: <AdminSetsPage />,
            },
            {
                path: "catalogo/cartas",
                element: <AdminCardsPage />,
            },
            {
                path: "catalogo/sellados",
                element: <AdminSealedProductsPage />,
            },
            {
                path: "inventario",
                element: <AdminInventoryPage />,
            },
            {
                path: "clientes",
                element: <AdminCustomersPage />,
            },
            {
                path: "clientes/:customerId",
                element: <AdminCustomerDetailPage />,
            },
            {
                path: "imagenes",
                element: <AdminImagesPage />,
            },
            {
                path: "mensajes",
                element: <AdminMessagesPage />,
            },
        ],
    },
]);