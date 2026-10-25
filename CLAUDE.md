# NetRunner — Tienda de cartas TCG

Tienda web de cartas coleccionables (Pokémon, Magic, Yu-Gi-Oh!, One Piece, etc.): singles, productos sellados, carrito, checkout y panel de administración.

## Stack

- **React** + **react-router-dom** + **Tailwind CSS**
- **Supabase** (PostgreSQL + Auth) como backend
- **react-query** para datos del servidor
- **react-hook-form** + **zod** para formularios (`login.schema`, `register.schema`, etc.)
- Stores globales: `cart.store` (removeItem, increaseQuantity, decreaseQuantity, clearCart) y `auth.store`
- Pago con **Webpay** (`createWebpayPayment`, `redirectToWebpay`)
- Envíos con **Chilenvíos** (`useChilenviosRegions`, `useChilenviosDistricts`, `useChilenviosQuote`)
- Iconos con `react-icons`

## Objetivo actual: estética Cyberpunk: Edgerunners

Todo el sitio se está rediseñando con la estética de **Cyberpunk: Edgerunners** (referencia: cyberpunk.net/es/edgerunners2).

**Antes de pasar cualquier componente o página nueva, lee los que ya están pasados y replica su estilo.** No inventes una paleta ni componentes visuales nuevos.

- Estilos del admin: unificados en **un solo archivo CSS**. No dupliques estilos; reutiliza clases existentes.
- Buenas referencias de lo ya pasado: `Footer`, `Navbar`, `CartDrawer`, `Banner`, `ProductGrid`, `SinglesPage`, `CheckoutPage`, `AdminDashboardPage`.
- Detalle importante: los **bordes con puntas / esquinas cortadas** estilo cyberpunk.net (ver Footer).

### Reglas al rediseñar

- **Solo cambia lo visual.** No toques la lógica: hooks, llamadas a Supabase, stores, validaciones zod, rutas y props deben quedar igual.
- Las páginas públicas mantienen `Navbar` y `Footer`.
- Textos de la interfaz en español (Chile): precios en CLP, RUT, teléfono +56.
- Tras cada cambio, corre el build o el dev server para comprobar que no haya errores.

## Estructura

### Home (`HomePage`, `/`)
Orden: `Banner` → `ProductGrid` (prop `title`, últimos 8 sellados) → `Brands` → `FeatureGrid` → `Newsletter`.
Imágenes en `/img/` (`logo.png`, `banner.jpg`, `newsletter.jpg`, `nosotros.jpg`, `brands/`).
El formulario del Newsletter aún no está conectado al backend (solo `preventDefault`).

### Páginas públicas
| Ruta | Página |
|---|---|
| `/juegos` | GamesPage |
| `/juegos/:gameSlug` | GameDetailPage (`useGameCatalog`) |
| `/singles` | SinglesPage (`useSingles`, filtros, 50 por página) |
| `/singles/:singleId` | SingleDetailPage (`useSingle`) |
| `/productos` | ProductPage (sellados, 28 por página) |
| `/productos/:productId` | ProductDetailPage (`useProduct`) |
| `/nosotros` | AboutPage |
| `/login` | LoginPage |
| `/registro` | RegisterPage |
| `/recuperar-password` | ForgotPasswordPage |
| `/restablecer-password` | ResetPasswordPage |
| `/carrito` | CartPage |
| `/checkout` | CheckoutPage |

### Mi cuenta
| Ruta | Página |
|---|---|
| `/mi-cuenta` | AccountPage |
| `/mi-cuenta/perfil` | ProfilePage (`useCustomer`, `updateCustomer`) |
| `/mi-cuenta/direcciones` | AddressesPage |
| `/mi-cuenta/pedidos` | OrdersPage (`useOrders`) |
| `/mi-cuenta/pedidos/:orderId` | OrderDetailPage (`useOrder`) |

### Admin
| Ruta | Página |
|---|---|
| `/admin` | AdminDashboardPage |
| `/admin/pedidos` | AdminOrdersPage |
| `/admin/pedidos/:orderId` | AdminOrderDetailPage |
| `/admin/productos` | AdminProductsPage |
| `/admin/productos/:productId/editar` | AdminProductEditPage |
| `/admin/catalogo` | AdminCatalogPage |
| `/admin/catalogo/juegos` | AdminGamesPage |
| `/admin/catalogo/sets` | AdminSetsPage |
| `/admin/catalogo/cartas` | AdminCardsPage |
| `/admin/catalogo/sellados` | AdminSealedProductsPage |
| `/admin/inventario` | AdminInventoryPage |
| `/admin/clientes` | AdminCustomersPage |
| `/admin/clientes/:customerId` | AdminCustomerDetailPage |

### Base de datos (Supabase)
Tablas: `games`, `sets`, `cards`, `products`, `sealed_products`, `customers`, `addresses`, `orders`, `order_items`, `user_roles`. RLS activado.

## Pendientes de rediseño

- [ ] Páginas de resultado del pago de Webpay
- [ ] `HomePage` (el contenedor; sus secciones ya están pasadas)
- [ ] Páginas de ayuda
- [ ] `AdminGalleryEditor`
- [ ] Layout del admin

Problema conocido: las secciones del Home no ocupaban todo el ancho ni la altura completa; revisarlo al pasar `HomePage`.
