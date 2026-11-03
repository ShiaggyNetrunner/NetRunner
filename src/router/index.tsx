import { createBrowserRouter } from "react-router-dom";

// =====================================================
// LAYOUTS
// =====================================================

import { RootLayout } from "../layouts/RootLayout";

// =====================================================
// PÁGINAS
// =====================================================

// Solo la Home (la entrada más común) y la 404 (la usan las
// fichas) van en el paquete principal; el resto se carga al
// visitarlo (ver CARGA DIFERIDA). Importes directos, no desde
// ../pages: el barril arrastraría las páginas diferidas.
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";

// =====================================================
// PROTECCIÓN DE RUTAS
// =====================================================

import { ProtectedRoute } from "../components/auth/ProtectedRoute";
import { AdminRoute } from "../components/auth/AdminRoute";
import { AdminInventoryRedirect } from "../components/admin/AdminInventoryRedirect";

// =====================================================
// CARGA DIFERIDA
// Todas las páginas salvo la Home y la 404 (tienda, ayuda,
// admin, cuenta, checkout, pago y login) son archivos aparte
// que se descargan al visitarlos: no pesan en la primera
// carga. El router espera el archivo antes de cambiar de
// página, así que no hay parpadeo al navegar.
// =====================================================

const lazyPage =
    <T extends Record<string, React.ComponentType>>(
        load: () => Promise<T>,
        name: keyof T
    ) =>
    async () => ({
        Component: (await load())[name],
    });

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
                handle: { seo: {} },
            },

            // =====================================================
            // JUEGOS
            // =====================================================

            {
                path: "juegos",
                lazy: lazyPage(() => import("../pages/GamesPage"), "GamesPage"),
                handle: { seo: { title: "Juegos de cartas TCG", description: "Explora los juegos de cartas coleccionables que vendemos en Chile: Pokémon, One Piece, Cyberpunk TCG y más." } },
            },
            {
                path: "juegos/:gameSlug",
                lazy: lazyPage(() => import("../pages/GameDetailPage"), "GameDetailPage"),
                handle: { seo: "page" },
            },

            // =====================================================
            // SINGLES
            // =====================================================

            {
                path: "singles",
                lazy: lazyPage(() => import("../pages/SinglesPage"), "SinglesPage"),
                handle: { seo: { title: "Singles: cartas sueltas", description: "Compra cartas sueltas (singles) de tus juegos TCG favoritos con envío a todo Chile." } },
            },
            {
                path: "singles/:singleId",
                lazy: lazyPage(() => import("../pages/SingleDetailPage"), "SingleDetailPage"),
                handle: { seo: "page" },
            },

            // =====================================================
            // PRODUCTOS
            // =====================================================

            {
                path: "productos",
                lazy: lazyPage(() => import("../pages/ProductPage"), "ProductPage"),
                handle: { seo: { title: "Productos sellados", description: "Booster boxes, sobres y productos sellados de cartas TCG con envío a todo Chile y pago seguro." } },
            },
            {
                path: "productos/:productId",
                lazy: lazyPage(() => import("../pages/ProductDetailPage"), "ProductDetailPage"),
                handle: { seo: "page" },
            },

            // =====================================================
            // INFORMACIÓN
            // =====================================================

            {
                path: "nosotros",
                lazy: lazyPage(() => import("../pages/AboutPage"), "AboutPage"),
                handle: { seo: { title: "Nosotros", description: "Conoce NetRunner, tienda online de cartas coleccionables TCG en Chile." } },
            },

            // =====================================================
            // BÚSQUEDA
            // =====================================================

            {
                path: "buscar",
                lazy: lazyPage(() => import("../pages/SearchPage"), "SearchPage"),
                handle: { seo: { title: "Buscar", noindex: true } },
            },

            // =====================================================
            // AYUDA
            // =====================================================

            {
                path: "preguntas-frecuentes",
                lazy: lazyPage(() => import("../pages/FaqPage"), "FaqPage"),
                handle: { seo: { title: "Preguntas frecuentes", description: "Respuestas sobre compras, pagos, envíos y cambios en NetRunner." } },
            },
            {
                path: "envios",
                lazy: lazyPage(() => import("../pages/ShippingPage"), "ShippingPage"),
                handle: { seo: { title: "Envíos", description: "Cómo funcionan los envíos de NetRunner a todo Chile con Chilenvíos." } },
            },
            {
                path: "cambios-y-devoluciones",
                lazy: lazyPage(() => import("../pages/ReturnsPage"), "ReturnsPage"),
                handle: { seo: { title: "Cambios y devoluciones", description: "Política de cambios, devoluciones y garantía legal de 6 meses de NetRunner." } },
            },
            {
                path: "contacto",
                lazy: lazyPage(() => import("../pages/ContactPage"), "ContactPage"),
                handle: { seo: { title: "Contacto", description: "Escríbenos por el formulario de contacto o a nuestro correo." } },
            },
            {
                path: "terminos-y-condiciones",
                lazy: lazyPage(() => import("../pages/TermsPage"), "TermsPage"),
                handle: { seo: { title: "Términos y condiciones", description: "Condiciones de compra en NetRunner: precios, pagos con Flow, envíos, retracto y garantía." } },
            },
            {
                path: "politica-de-privacidad",
                lazy: lazyPage(() => import("../pages/PrivacyPage"), "PrivacyPage"),
                handle: { seo: { title: "Política de privacidad", description: "Qué datos personales guarda NetRunner, para qué y cómo ejercer tus derechos." } },
            },
            {
                path: "newsletter/baja",
                lazy: lazyPage(() => import("../pages/NewsletterUnsubscribePage"), "NewsletterUnsubscribePage"),
                handle: { seo: { title: "Darse de baja del newsletter", noindex: true } },
            },

            // =====================================================
            // CARRITO
            // =====================================================

            {
                path: "carrito",
                lazy: lazyPage(() => import("../pages/CartPage"), "CartPage"),
                handle: { seo: { title: "Carrito", noindex: true } },
            },

            // =====================================================
            // AUTH
            // =====================================================

            {
                path: "login",
                lazy: lazyPage(() => import("../pages/LoginPage"), "LoginPage"),
                handle: { seo: { title: "Iniciar sesión", noindex: true } },
            },
            {
                path: "registro",
                lazy: lazyPage(() => import("../pages/RegisterPage"), "RegisterPage"),
                handle: { seo: { title: "Crear cuenta", noindex: true } },
            },
            {
                path: "recuperar-password",
                lazy: lazyPage(() => import("../pages/ForgotPasswordPage"), "ForgotPasswordPage"),
                handle: { seo: { title: "Recuperar contraseña", noindex: true } },
            },
            {
                path: "restablecer-password",
                lazy: lazyPage(() => import("../pages/ResetPasswordPage"), "ResetPasswordPage"),
                handle: { seo: { title: "Restablecer contraseña", noindex: true } },
            },

            // =====================================================
            // RUTAS PROTEGIDAS DEL CLIENTE
            // =====================================================

            {
                element: <ProtectedRoute />,
                handle: { seo: { title: "Mi cuenta", noindex: true } },
                children: [
                    // =====================================================
                    // MI CUENTA
                    // =====================================================

                    {
                        path: "mi-cuenta",
                        lazy: lazyPage(() => import("../pages/AccountPage"), "AccountPage"),
                    },
                    {
                        path: "mi-cuenta/perfil",
                        lazy: lazyPage(() => import("../pages/ProfilePage"), "ProfilePage"),
                    },
                    {
                        path: "mi-cuenta/direcciones",
                        lazy: lazyPage(() => import("../pages/AddressesPage"), "AddressesPage"),
                    },
                    {
                        path: "mi-cuenta/pedidos",
                        lazy: lazyPage(() => import("../pages/OrdersPage"), "OrdersPage"),
                    },
                    {
                        path: "mi-cuenta/pedidos/:orderId",
                        lazy: lazyPage(() => import("../pages/OrderDetailPage"), "OrderDetailPage"),
                    },
                    {
                        path: "mi-cuenta/favoritos",
                        lazy: lazyPage(() => import("../pages/FavoritesPage"), "FavoritesPage"),
                    },

                    // =====================================================
                    // CHECKOUT
                    // =====================================================

                    {
                        path: "checkout",
                        lazy: lazyPage(() => import("../pages/CheckoutPage"), "CheckoutPage"),
                    },

                    // =====================================================
                    // RESULTADO DEL PAGO
                    // =====================================================

                    {
                        path: "pago/exitoso",
                        lazy: lazyPage(() => import("../pages/payment/PaymentSuccessPage"), "PaymentSuccessPage"),
                    },
                    {
                        path: "pago/cancelado",
                        lazy: lazyPage(() => import("../pages/payment/PaymentCancelledPage"), "PaymentCancelledPage"),
                    },
                    {
                        path: "pago/error",
                        lazy: lazyPage(() => import("../pages/payment/PaymentErrorPage"), "PaymentErrorPage"),
                    },
                ],
            },

            // =====================================================
            // 404 (cualquier ruta que no exista)
            // =====================================================

            {
                path: "*",
                element: <NotFoundPage />,
                handle: { seo: { title: "Página no encontrada", noindex: true } },
            },
        ],
    },

    // =====================================================
    // ADMINISTRACIÓN
    // =====================================================

    {
        path: "/admin",
        handle: { seo: { title: "Administración", noindex: true } },

        // El admin se descarga solo al entrar: no pesa en la tienda
        lazy: async () => {
            const { AdminLayout } = await import("../layouts/AdminLayout");

            return {
                element: (
                    <AdminRoute>
                        <AdminLayout />
                    </AdminRoute>
                ),
            };
        },

        children: [
            // =====================================================
            // DASHBOARD
            // =====================================================

            {
                index: true,
                lazy: lazyPage(() => import("../pages/admin/AdminDashboardPage"), "AdminDashboardPage"),
            },
            {
                path: "pedidos",
                lazy: lazyPage(() => import("../pages/admin/AdminOrdersPage"), "AdminOrdersPage"),
            },
            {
                path: "pedidos/:orderId",
                lazy: lazyPage(() => import("../pages/admin/AdminOrderDetailPage"), "AdminOrderDetailPage"),
            },
            {
                path: "productos",
                lazy: lazyPage(() => import("../pages/admin/AdminProductsPage"), "AdminProductsPage"),
            },
            {
                path: "productos/:productId/editar",
                lazy: lazyPage(() => import("../pages/admin/AdminProductEditPage"), "AdminProductEditPage"),
            },
            {
                path: "catalogo",
                lazy: lazyPage(() => import("../pages/admin/AdminCatalogPage"), "AdminCatalogPage"),
            },
            {
                path: "catalogo/juegos",
                lazy: lazyPage(() => import("../pages/admin/AdminGamesPage"), "AdminGamesPage"),
            },
            {
                path: "catalogo/sets",
                lazy: lazyPage(() => import("../pages/admin/AdminSetsPage"), "AdminSetsPage"),
            },
            {
                path: "catalogo/cartas",
                lazy: lazyPage(() => import("../pages/admin/AdminCardsPage"), "AdminCardsPage"),
            },
            {
                path: "catalogo/sellados",
                lazy: lazyPage(() => import("../pages/admin/AdminSealedProductsPage"), "AdminSealedProductsPage"),
            },
            {
                path: "inventario",
                // Inventario se juntó con Productos
                element: <AdminInventoryRedirect />,
            },
            {
                path: "clientes",
                lazy: lazyPage(() => import("../pages/admin/AdminCustomersPage"), "AdminCustomersPage"),
            },
            {
                path: "clientes/:customerId",
                lazy: lazyPage(() => import("../pages/admin/AdminCustomerDetailPage"), "AdminCustomerDetailPage"),
            },
            {
                path: "imagenes",
                lazy: lazyPage(() => import("../pages/admin/AdminImagesPage"), "AdminImagesPage"),
            },
            {
                path: "mensajes",
                lazy: lazyPage(() => import("../pages/admin/AdminMessagesPage"), "AdminMessagesPage"),
            },
        ],
    },
]);