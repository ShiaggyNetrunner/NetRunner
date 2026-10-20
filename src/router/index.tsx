import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "../layouts/RootLayout";
import { HomePage, GamesPage, SinglesPage, ProductPage, AboutPage, RegisterPage, LoginPage, OrdersPage, OrderDetailPage } from "../pages";
import { ProductDetailPage } from "../pages/ProductDetailPage";
import { SingleDetailPage } from "../pages/SingleDetailPage";
import { GameDetailPage } from "../pages/GameDetailPage";
import { CartPage } from "../pages/CartPage";
import { ResetPasswordPage } from "../pages/ResetPasswordPage";
import { ForgotPasswordPage } from "../pages/ForgotPasswordPage";
import { AccountPage } from "../pages/AccountPage";
import { ProtectedRoute } from "../components/auth/ProtectedRoute";
import { ProfilePage } from "../pages/ProfilePage";
import { AddressesPage } from "../pages/AddressesPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { PaymentSuccessPage } from "../pages/payment/PaymentSuccessPage";
import { PaymentCancelledPage } from "../pages/payment/PaymentCancelledPage";
import { PaymentErrorPage } from "../pages/payment/PaymentErrorPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "juegos",
                element: <GamesPage />,
            },
            {
                path: "juegos/:gameSlug",
                element: <GameDetailPage />,
            },
            {
                path: "singles",
                element: <SinglesPage />,
            },
            {
                path: "singles/:singleId",
                element: <SingleDetailPage />,
            },
            {
                path: "productos",
                element: <ProductPage />,
            },
            {
                path: "productos/:productId",
                element: <ProductDetailPage />,
            },
            {
                path: "nosotros",
                element: <AboutPage />,
            },
            {
                path: "carrito",
                element: <CartPage />,
            },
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
            {
                element: <ProtectedRoute />,
                children: [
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
                        path: "checkout",
                        element: <CheckoutPage />,
                    },
                    {
                        path: "/pago/exitoso",
                        element: <PaymentSuccessPage />,
                    },
                    {
                        path: "/pago/cancelado",
                        element: <PaymentCancelledPage />,
                    },
                    {
                        path: "/pago/error",
                        element: <PaymentErrorPage />,
                    },
                ],
            },
        ],
    },
]);