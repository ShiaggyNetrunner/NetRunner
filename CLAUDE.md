# NetRunner — Tienda de cartas TCG

Tienda web de cartas coleccionables (Pokémon, Magic, Yu-Gi-Oh!, One Piece, etc.): singles, productos sellados, carrito, checkout y panel de administración.

## Stack

- **React** + **react-router-dom** + **Tailwind CSS**
- **Supabase** (PostgreSQL + Auth) como backend
- **react-query** para datos del servidor
- **react-hook-form** + **zod** para formularios (`login.schema`, `register.schema`, etc.)
- Stores globales: `cart.store` (removeItem, increaseQuantity, decreaseQuantity, clearCart) y `auth.store`
- Pago con **Flow** (flow.cl): el checkout llama a `createFlowPayment` y redirige a la URL que devuelve. Edge Functions `flow-create`, `flow-confirm` (urlConfirmation), `flow-return` (urlReturn) y `flow-reconcile` (cron cada 5 min, pedidos vencidos); lógica común en `supabase/functions/_shared/flow.ts`. Secrets: `FLOW_API_KEY`, `FLOW_SECRET_KEY`, `FLOW_ENVIRONMENT` (`sandbox`/`production`), `FRONTEND_URL`, `RECONCILE_SECRET` (el mismo valor que envía el cron).
- Envíos con **Chilenvíos** (`useChilenviosRegions`, `useChilenviosDistricts`, `useChilenviosQuote`)
- Iconos con `react-icons`
- Hosting en **Cloudflare Pages** (antes Netlify), proyecto `netrunnertcg` → **https://netrunnertcg.pages.dev**. Deploy automático con cada push a `main` (`npm run build` → `dist`). Variables de build: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `NODE_VERSION`. Headers (seguridad, caché, noindex) en `public/_headers`; el fallback del SPA lo hace Cloudflare solo (no hay `_redirects` ni `404.html`). El sitemap se genera en cada build (`scripts/generate-sitemap.mjs`, dominio por `SITE_URL`). Si cambia el dominio, actualizar también: `index.html` (canonical, Open Graph, JSON-LD), `public/robots.txt`, el secret `FRONTEND_URL`, la Site URL y Redirect URLs de Supabase Auth y Google Search Console

## Objetivo actual: estética Cyberpunk: Edgerunners

Todo el sitio se está rediseñando con la estética de **Cyberpunk: Edgerunners** (referencia: cyberpunk.net/es/edgerunners2).

**Antes de pasar cualquier componente o página nueva, lee los que ya están pasados y replica su estilo.** No inventes una paleta ni componentes visuales nuevos.

- Estilos del admin: unificados en **un solo archivo CSS** (`src/styles/admin-netrunners.css`). No dupliques estilos; reutiliza clases existentes.
- Estilos del sitio público: todos en `src/styles/netrunner.css` (importado desde `index.css`). Las piezas comunes usan el prefijo `nr-*` (`nr-cut`, `nr-cut-sm`, `nr-mono`, `nr-glitch`, `nr-blink`, `nr-hazard`, `nr-frame`, `nr-inner`, `nr-btn`…); lo propio de cada página va con su prefijo `er-xx-*`. **No agregues bloques `<style>` en los componentes.**
- Buenas referencias de lo ya pasado: `Footer`, `Navbar`, `CartDrawer`, `Banner`, `ProductGrid`, `SinglesPage`, `CheckoutPage`, `AdminDashboardPage`.
- Detalle importante: los **bordes con puntas / esquinas cortadas** estilo cyberpunk.net (ver Footer).

### Reglas al rediseñar

- **Solo cambia lo visual.** No toques la lógica: hooks, llamadas a Supabase, stores, validaciones zod, rutas y props deben quedar igual.
- Las páginas públicas mantienen `Navbar` y `Footer`.
- Textos de la interfaz en español (Chile): precios en CLP, RUT, teléfono +56.
- Tras cada cambio, corre el build o el dev server para comprobar que no haya errores.

## Estructura

### Home (`HomePage`, `/`)
Orden: `Banner` → `ProductGrid` (prop `title`, últimos 8 sellados) → `GameExpansions` Cyberpunk TCG → `GameExpansions` Pokémon (cada una: las 6 expansiones más nuevas del juego por `release_date`, con `useLatestSets`; props `gameName` (patrón ilike), `title`, `accent`, `description`, `localCovers`; portada: `sets.image_url` → sellado del set → imagen local → código) → `FeatureGrid` → `Newsletter`.
Imágenes en `/img/` (`logo.webp`, `banner.jpg`, `newsletter.jpg`, `nosotros.jpg`, `brands/`).
El Newsletter guarda los correos en `newsletter_subscribers`.

### Páginas públicas
| Ruta | Página |
|---|---|
| `/juegos` | GamesPage (`useGames`: todos los juegos de la tabla `games`; portada = `games.image_url` → imagen del set más nuevo → de un sellado) |
| `/juegos/:gameSlug` | GameDetailPage (`useGameCatalog`: todos los sellados y singles activos del juego, filtrados con joins `!inner`; pestañas Todo/Sellados/Singles, filtro por expansión, "Cargar más" de 20 en 20; usa `ProductResultCard`) |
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
| `/buscar?q=` | SearchPage (`useCatalogSearch`: filtra `useSingles` + `useProducts` en el cliente, sin tildes ni mayúsculas). El Navbar muestra sugerencias desde 2 letras (`SearchSuggestions`) |
| `/preguntas-frecuentes` | FaqPage (`HelpShell`) |
| `/envios` | ShippingPage (`HelpShell`) |
| `/cambios-y-devoluciones` | ReturnsPage (`HelpShell`): sin derecho a retracto, garantía legal de 6 meses, reembolso en 15 días hábiles. El checkout muestra el aviso de "sin retracto" antes del botón de pago (la ley exige informarlo antes de comprar) |
| `/contacto` | ContactPage (`HelpShell`, `contact.schema`) |
| `/pago/exitoso`, `/pago/cancelado`, `/pago/error` | Páginas de resultado del pago (Flow) |

### Mi cuenta
| Ruta | Página |
|---|---|
| `/mi-cuenta` | AccountPage |
| `/mi-cuenta/perfil` | ProfilePage (`useCustomer`, `updateCustomer`) |
| `/mi-cuenta/direcciones` | AddressesPage |
| `/mi-cuenta/pedidos` | OrdersPage (`useOrders`) |
| `/mi-cuenta/pedidos/:orderId` | OrderDetailPage (`useOrder`) |
| `/mi-cuenta/favoritos` | FavoritesPage (`useFavorites`) |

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
| `/admin/mensajes` | AdminMessagesPage (mensajes de Contacto: leído/no leído, responder por correo, borrar; suscriptores del Newsletter: copiar correos, borrar) |
| `/admin/imagenes` | AdminImagesPage (`AdminStorageBrowser`: buckets, carpetas, subir, copiar URL, borrar) |

Mascota del admin: `AdminMascot` (en `AdminLayout`), Capri. Sprite en `/img/admin-mascot.webp` (recorte de `/img/capri/capri.webp`; mira a la izquierda; sin él muestra un marcador). Levita y se pasea por la parte inferior, comenta cada sección con los datos de `useAdminDashboard` y `useAdminContactMessages`, salta al hacerle clic, se puede arrastrar (cuelga balanceándose y al soltarla cae al suelo), se teletransporta con 5 clics, duerme tras 90 s sin actividad y se puede ocultar (`localStorage`). Cada 3–6 min (o con doble clic) su cara se acerca a pantalla completa (`FACE_X`/`FACE_Y` = posición de la cara en %).

### Base de datos (Supabase)
Tablas: `games`, `sets`, `cards`, `products`, `sealed_products`, `customers`, `addresses`, `orders`, `order_items`, `user_roles`, `favorites`. RLS activado.

`games.image_url` (texto, opcional): portada del juego en `/juegos`, se carga en AdminGamesPage.

`sets.image_url` (texto, opcional): portada del set, se carga en AdminSetsPage y se usa en `GameExpansions` del Home.

Storage: la galería del admin (`useAdminStorage`) usa políticas RLS en `storage.buckets` y `storage.objects` con `public.is_admin()`. Las imágenes de la tienda van en buckets **públicos** (URL fija). El botón `AdminImagePickerButton` ("Galería") abre el explorador en un modal junto a los campos de URL de sets, cartas, sellados y `AdminGalleryEditor`.

`contact_messages` (formulario de Contacto) y `newsletter_subscribers` (`email` único, en minúsculas): cualquiera (`anon`, `authenticated`) puede insertar; solo `is_admin()` puede leer, marcar como leído (columna `is_read`) y borrar. Los formularios tienen un campo oculto "website" contra bots.

`favorites` (`customer_id`, `product_id`, único por par; `grant select, insert, delete` a `authenticated`, porque el proyecto no da permisos automáticos a tablas nuevas). RLS: cada cliente solo ve, agrega y quita los suyos. El corazón (`FavoriteButton`) está en las tarjetas y fichas; sin sesión lleva al login.

## Pendientes de rediseño

- [x] Páginas de resultado del pago
- [x] `HomePage` (el contenedor; ahora incluye `Banner` y `Newsletter`, que antes estaban en `RootLayout`)
- [x] Páginas de ayuda (Preguntas frecuentes, Envíos, Contacto)
- [x] `AdminGalleryEditor` (mismo diseño que la galería de `AdminCardsPage`)
- [x] Layout del admin (`AdminLayout`, `AdminSidebar`, `AdminTopbar`; con menú horizontal en móvil)

El Home se revisó en desktop y en móvil (390px): todas las secciones ocupan el ancho completo.

## Pendientes de contenido / backend

- [ ] Dominio definitivo (idea: `netrunnertcg.cl` en NIC Chile, con DNS en Cloudflare) antes del lanzamiento; `pages.dev` es temporal
- [ ] Compra de prueba en `netrunnertcg.pages.dev` (que Flow devuelva a `pages.dev` y el pedido quede pagado)
- [ ] WhatsApp en `src/constants/contact.ts` (mientras sea `null`, Contacto muestra "Próximamente"). El correo ya está: netrunnerstcg@gmail.com.
