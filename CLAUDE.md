# NetRunner — Tienda de cartas TCG

Tienda web de cartas coleccionables (Pokémon, Magic, Yu-Gi-Oh!, One Piece, etc.): singles, productos sellados, carrito, checkout y panel de administración.

## Stack

- **React** + **react-router-dom** + **Tailwind CSS**
- **Supabase** (PostgreSQL + Auth) como backend
- **react-query** para datos del servidor
- **react-hook-form** + **zod** para formularios (`login.schema`, `register.schema`, etc.)
- Stores globales: `cart.store` (removeItem, increaseQuantity, decreaseQuantity, clearCart) y `auth.store`
- Pago con **Flow** (flow.cl): el checkout llama a `createFlowPayment` y redirige a la URL que devuelve. Edge Functions `flow-create`, `flow-confirm` (urlConfirmation), `flow-return` (urlReturn) y `flow-reconcile` (cron cada 5 min, pedidos vencidos); lógica común en `supabase/functions/_shared/flow.ts`. Secrets: `FLOW_API_KEY`, `FLOW_SECRET_KEY`, `FLOW_ENVIRONMENT` (`sandbox`/`production`), `FRONTEND_URL`, `RECONCILE_SECRET` (el mismo valor que envía el cron). El cron `flow-reconcile-every-5-minutes` lo lee del **Vault** con el nombre `flow_reconcile_secret`: si se borra o cambia uno de los dos, el cron falla con 500 (el historial de pg_cron igual dice "succeeded"; el resultado real está en `net._http_response`). Sin el cron, los pedidos no pagados no se cancelan y el stock queda reservado.
- Correo de confirmación del pedido (Ley 19.496 art. 12 A): `_shared/order-email.ts` (plantilla + envío una sola vez por pedido, reclamando `orders.confirmation_email_sent_at`), llamado desde `applyFlowStatus` al quedar pagado; nunca rompe la confirmación del pago. `_shared/email.ts` envía por **Resend** si existe `RESEND_API_KEY` (requiere dominio propio), si no por **SMTP de Gmail** (puerto 465; Supabase bloquea 25 y 587). Secrets: `EMAIL_FROM`, `SMTP_USER`, `SMTP_PASSWORD` (contraseña de aplicación de Google), opcionales `SMTP_HOST`, `SMTP_PORT`, `EMAIL_REPLY_TO`, `RESEND_API_KEY`. Sin secrets, el correo se omite (log `Order email skipped`). Correo "tu pedido va en camino": Edge Function `order-shipped-email` (`_shared/order-shipped-email.ts`, `verify_jwt = false`, comprueba `is_admin()` con el JWT del usuario); el admin la llama al marcar el pedido como Enviado y con "Reenviar correo al cliente". No guarda registro de envío (sin migración)
- Envíos con **Chilenvíos** (`useChilenviosRegions`, `useChilenviosDistricts`, `useChilenviosQuote`)
- Iconos con `react-icons`
- Hosting en **Cloudflare Pages** (antes Netlify), proyecto `netrunnertcg` → **https://netrunnertcg.pages.dev**. Deploy automático con cada push a `main` (`npm run build` → `dist`). Variables de build: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `NODE_VERSION`. Headers (seguridad, caché, noindex) en `public/_headers`; el fallback del SPA lo hace Cloudflare solo (no hay `_redirects` ni `404.html`). El sitemap se genera en cada build (`scripts/generate-sitemap.mjs`, dominio por `SITE_URL`). Si cambia el dominio, actualizar también: `index.html` (og:image, JSON-LD), `public/robots.txt`, el secret `FRONTEND_URL`, la Site URL y Redirect URLs de Supabase Auth y Google Search Console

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
Orden: `Banner` → `ProductGrid` (prop `title`, últimos 8 sellados) → `GameExpansions` Cyberpunk TCG → `GameExpansions` Pokémon (cada una: las 6 expansiones más nuevas del juego por `release_date`, con `useLatestSets`; props `gameName` (patrón ilike), `title`, `accent`, `description`, portada: `sets.image_url` → sellado del set → código) → `FeatureGrid` → `Newsletter`.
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
| `/terminos-y-condiciones` | TermsPage (`HelpShell` + `LegalSections`): Ley 19.496 y Reglamento de Comercio Electrónico. Enlazada desde footer, registro y checkout |
| `/politica-de-privacidad` | PrivacyPage (`HelpShell` + `LegalSections`): Ley 21.719 (vigente desde el 1-dic-2026). Sin cookies de seguimiento, así que no hay banner; **si se agrega analítica o publicidad, hace falta banner de consentimiento** y actualizar la sección "Cookies". Enlazada desde footer, registro, newsletter, contacto y checkout. El footer muestra la identificación del vendedor (Concepción, Biobío + correo); no se publica persona natural/empresa ni RUT |
| `/newsletter/baja` | NewsletterUnsubscribePage (pública, noindex): con `?token=` confirma con un botón (no al abrir, por los antivirus de correo); sin token, pide el correo. RPC `unsubscribe_newsletter(p_token, p_email)` (security definer, `anon`); no revela si el correo estaba suscrito. En `/admin/mensajes`, "Copiar enlace de baja" da el enlace genérico para pegar al final de cada newsletter enviado a mano (art. 28 B) |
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
| `/admin` | AdminDashboardPage (franja "pedidos por despachar" si hay pagados en Confirmado/En preparación; ventas del mes; estados e inventario cliqueables; "Acciones rápidas": agregar single/sellado, inventario, imágenes, mensajes sin leer. Stock crítico solo de productos activos) |
| `/admin/pedidos` | AdminOrdersPage (filtro en la URL: `?estado=<status>`, o los grupos `por-despachar` y `pendientes`) |
| `/admin/pedidos/:orderId` | AdminOrderDetailPage |
| `/admin/productos` | AdminProductsPage (precio, publicación y stock en una sola tabla: botones + / − abren el ajuste de stock, `AdminStockAdjustPanel`; `?producto=<id>` lo abre al llegar; pestaña "Movimientos de stock" con `?vista=movimientos`, `AdminInventoryMovements`) |
| `/admin/productos/:productId/editar` | AdminProductEditPage |
| `/admin/catalogo` | AdminCatalogPage |
| `/admin/catalogo/juegos` | AdminGamesPage |
| `/admin/catalogo/sets` | AdminSetsPage |
| `/admin/catalogo/cartas` | AdminCardsPage (`?nuevo=1` abre el formulario de creación; campo "Stock inicial": tras crear, `useInitialStock` lo registra con `admin_adjust_product_stock`, motivo "Stock inicial") |
| `/admin/catalogo/sellados` | AdminSealedProductsPage (`?nuevo=1` abre el formulario de creación; mismo campo "Stock inicial" al crear el sellado o su producto comercial) |
| `/admin/inventario` | Redirige a `/admin/productos` conservando `?producto=` (`AdminInventoryRedirect`; Inventario se juntó con Productos el 2-nov-2026) |
| `/admin/clientes` | AdminCustomersPage |
| `/admin/clientes/:customerId` | AdminCustomerDetailPage |
| `/admin/mensajes` | AdminMessagesPage (mensajes de Contacto: leído/no leído, responder por correo, borrar; suscriptores del Newsletter: copiar correos, borrar) |
| `/admin/imagenes` | AdminImagesPage (`AdminStorageBrowser`: buckets, carpetas, subir, copiar URL, borrar) |

Mascota del admin: `AdminMascot` (en `AdminLayout`), Capri. Sprite en `/img/admin-mascot.webp` (recorte de `/img/capri/capri.webp`; mira a la izquierda; sin él muestra un marcador). Levita y se pasea por la parte inferior, comenta cada sección con los datos de `useAdminDashboard` y `useAdminContactMessages`, salta al hacerle clic, se puede arrastrar (cuelga balanceándose y al soltarla cae al suelo), se teletransporta con 5 clics, duerme tras 90 s sin actividad y se puede ocultar (`localStorage`). Cada 3–6 min (o con doble clic) su cara se acerca a pantalla completa (`FACE_X`/`FACE_Y` = posición de la cara en %).

### Base de datos (Supabase)
Tablas: `games`, `sets`, `cards`, `products`, `sealed_products`, `customers`, `addresses`, `orders`, `order_items`, `user_roles`, `favorites`. RLS activado.

**Permisos:** el proyecto no da grants automáticos, **ni siquiera a `service_role`** (las Edge Functions). Si una función nueva lee o escribe una tabla, revisa sus grants (`information_schema.role_table_grants`) y otorga solo lo necesario con una migración; si no, falla con `permission denied for table ...`.

SKU automático al crear (Cartas y Sellados, `src/utils/sku.ts`, editable; "Generar" lo recalcula): single `JUEGO-SET-NÚMERO-IDIOMA-ESTADO` (`PKM-SSP-125-ES-NM`), sellado `JUEGO-SET-TIPO-IDIOMA` (`PKM-SSP-ETB-EN`); SET = `sets.code` (o iniciales del nombre); si ya existe, `-2`, `-3`… (se compara con los productos que carga el admin; las migraciones del repo no definen una restricción única en `products.sku`).

`products.condition` (NM, LP, MP, HP, DMG): estado del single; obligatorio en singles y NULL en sellados (constraints `products_condition_check` y `products_condition_by_type_check`). La escala y sus textos están en `src/constants/conditions.ts` (los usan la ficha, las tarjetas, el carrito, el admin y los Términos). La RPC `admin_create_single_product` recibe `p_condition` (por defecto `NM`). En el JSON-LD, los singles van como `UsedCondition` (DMG: `DamagedCondition`) y los sellados como `NewCondition`.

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

## Flujo de trabajo (git)

- Trabajar en la rama **`desarrollo`** (también en GitHub). `main` es lo publicado: cada push a `main` despliega a Cloudflare Pages (~1–2 min). Para publicar: fast-forward de `main` a `desarrollo` y push, cuando el dueño lo pida.
- La BD de Supabase es **una sola** para las dos ramas: una migración afecta al sitio publicado apenas se aplica. Hacerlas compatibles con el código que está en `main` (columnas nuevas opcionales, parámetros con `DEFAULT`) y aplicarlas antes de juntar las ramas.
- Aplicar migraciones o cambiar datos en producción requiere permiso explícito del dueño. Él puede correrlas en el SQL Editor; en ese caso no quedan en el historial de migraciones de Supabase (el archivo sí queda en `supabase/migrations/`).
- Para probar el admin: abrir un navegador visible (`agent-browser` con `AGENT_BROWSER_HEADED=1` en **todos** los comandos; si no, se reinicia y se pierde la sesión) y que el dueño inicie sesión ahí. Nunca pedir la contraseña por el chat.

## Sesión del 1-nov-2026: auditoría SEO (hecho y publicado)

Auditoría SEO: **65/100** (antes 33/100 el 30-oct). Informe, plan y detalle en `C:\Users\Kevin\seo-audits\netrunnertcg.pages.dev-audit\` (`FULL-AUDIT-REPORT.md`, `ACTION-PLAN.md`, `findings/*.md`). Todo lo siguiente está en `main` y desplegado; se verificó en el sitio publicado y en el admin:

- **Canonical:** sin `<link rel="canonical">` ni `og:url` fijos en `index.html` (los pone `src/utils/seo.ts` por ruta)
- **HSTS** en `public/_headers` (`max-age=31536000; includeSubDomains`; sin `preload` hasta tener el dominio definitivo)
- **Estado de los singles** (`products.condition`, ver Base de datos): etiqueta en ficha, tarjetas, carrito, checkout y pedido; selector en el admin; escala en los Términos (resolvió la contradicción de "Productos y stock")
- **Soft-404** en `/juegos/<slug>`, `/singles/:id` y `/productos/:id` inexistentes: las acciones lanzan `NotFoundError` (`src/utils/errors.ts`; un ID que no es UUID ni se consulta), los hooks no lo reintentan (`retryUnlessNotFound`) y la página muestra `NotFoundPage`. Mientras carga, `useSeo(null)` pone `noindex` con el canonical de la ruta. El HTTP sigue siendo 200 (Cloudflare Pages no da 404 real en un SPA sin prerender ni Functions)
- **JSON-LD de las Offer:** `shippingDetails` (CL, días hábiles, sin `shippingRate` porque Chilenvíos cotiza por comuna; plazos en `src/constants/shipping.ts`: preparación 1–3 y tránsito 1–7, los mismos que muestra `/envios`), `hasMerchantReturnPolicy` (`MerchantReturnNotPermitted`: sin retracto) y `seller` con el `@id` de la tienda. `address` (Concepción, Biobío) en el `OnlineStore` de `index.html`
- **Rendimiento:** solo `HomePage` y `NotFoundPage` en el paquete principal (el resto con `lazyPage` en el router); React y Supabase en chunks propios (`build.rolldownOptions.output.codeSplitting` en `vite.config.ts`; sin grupo `vendor` general, porque metía en la primera carga librerías de páginas diferidas). Primera carga: 957 → 765 kB (274 → 228 kB gzip). Sin portadas locales en `GameExpansions` (`/img/brands` no existía). Primera fila de `/productos`, `/singles` y `/juegos` sin `loading="lazy"`
- **Móvil:** iconos del navbar con área táctil de 44x45 (`gap-[23px]` + `::before` de `.er-nav-icon`); zona táctil invisible en footer, redes, índice legal y "Volver a…" (`.nr-hit`, `.er-footer-link::before`, `.er-footer-social::before`). Etiquetas de 9–10 px → 12 px en el sitio público (decisión del dueño; el admin no se tocó). Quedan textos de 11 px
- **Fecha "Última actualización"** en Preguntas frecuentes, Envíos y Cambios (prop `updatedAt` de `HelpShell`, constante `UPDATED_AT` en cada página; Términos y Privacidad la tienen en `LegalSections`). **Al editar el contenido de una de esas 5 páginas, actualizar su `UPDATED_AT`:** una fecha vieja da peor impresión que ninguna
- **Datos (BD):** Magneton con "Edición: Surging Sparks"; Booster Pack Cyberpunk como edición retail (12 cartas por sobre), sin la beta de Kickstarter. El lema del footer ("Built for the TCG community") se queda en inglés por decisión del dueño, con `lang="en"`

**Re-auditoría final (misma tarde): 75/100** (técnico 80, contenido 64, on-page 79, schema 88, rendimiento 82 inferido, IA 52, imágenes 84). Informe en `C:\Users\Kevin\seo-audits\netrunnertcg.pages.dev-audit-final\`. El dueño dio el tema SEO por cerrado; detalles opcionales que quedaron: la FAQ "¿Cuánto demora en llegar mi pedido?" no usa los plazos de `src/constants/shipping.ts`; CLS de escritorio en Términos 0,133 (faltan width/height en imágenes); `public/llms.txt` (sin `404.html`).

**Siguiente:** lo que más frena el SEO ahora es el catálogo (7 productos, pocos con stock): subir productos. El prerender quedó para el lanzamiento (ver abajo). Volver a correr la auditoría cuando haya más catálogo o con el dominio `.cl`.

## Pendientes de contenido / backend

- [ ] Dominio definitivo (idea: `netrunnertcg.cl` en NIC Chile, con DNS en Cloudflare) antes del lanzamiento; `pages.dev` es temporal
- [ ] **Prerender de rutas públicas (con el dominio `.cl`, decidido el 1-nov-2026).** Script después de `vite build` que genere un HTML por ruta del sitemap (y por ficha, leyendo Supabase con la llave pública) con título, descripción, canonical, Open Graph, JSON-LD y un texto básico; React lo reemplaza al montar. Sirve para las vistas previas al compartir (WhatsApp, Instagram, Discord muestran hoy lo genérico de la tienda en todas las fichas) y para los buscadores con IA, que no ejecutan JS; para Google el efecto es chico. Antes de subirlo: probar con `wrangler pages dev dist` que Cloudflare sirva `ruta.html` sin agregar `/` al final (con `ruta/index.html` redirige a `/ruta/`). Las fichas quedan desactualizadas hasta el siguiente deploy (se puede automatizar con un deploy hook). No agregar `404.html`: rompe el fallback del SPA
- [ ] ⚠️ **ANTES DEL LANZAMIENTO: Flow está en SANDBOX (a propósito, para seguir probando; nov-2026).** Ningún pago es real mientras siga así. Para lanzar, en Supabase → Edge Functions → Secrets: `FLOW_ENVIRONMENT` = `production`, y `FLOW_API_KEY` / `FLOW_SECRET_KEY` = las llaves de la cuenta **real** de Flow (las de sandbox son de otra cuenta). Después: una compra real de bajo monto para confirmar, y cancelar/limpiar los pedidos de prueba de sandbox (descuentan stock real). **Y quitar el aviso de sitio de prueba:** `SHOW_DEMO_NOTICE = false` en `src/components/shared/DemoNotice.tsx` (modal "Esta tienda no es real" que sale al entrar, una vez por pestaña con `sessionStorage`; está en `RootLayout`)
- [ ] Al tener el `.cl`: verificar el dominio en Resend, agregar `RESEND_API_KEY` y cambiar `EMAIL_FROM` (no hay que tocar código)
- [x] Funciones de Flow desplegadas con el correo de pedido; secrets de correo (Gmail) cargados
- [x] Compra de prueba en sandbox (1-nov-2026): pedido pagado y correo de confirmación recibido
- [ ] WhatsApp en `src/constants/contact.ts` (mientras sea `null`, Contacto muestra "Próximamente"). El correo ya está: netrunnerstcg@gmail.com.
