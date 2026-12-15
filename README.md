# ⚡ NetRunner TCG

**Una tienda e-commerce de cartas coleccionables TCG con una estética inspirada en Cyberpunk: Edgerunners.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[🌐 Visitar NetRunner](https://netrunnertcg.pages.dev)

---

## 📖 Sobre el proyecto

**NetRunner TCG** es una aplicación web de comercio electrónico especializada en cartas coleccionables (Trading Card Games).

El proyecto busca ofrecer una experiencia de compra completa para coleccionistas y jugadores de diferentes TCG, incluyendo Pokémon, Magic: The Gathering, Yu-Gi-Oh! y One Piece.

La plataforma permite explorar catálogos, consultar cartas individuales (*singles*), adquirir productos sellados y gestionar pedidos mediante un sistema de compra integrado.

Su identidad visual está inspirada en el universo de **Cyberpunk: Edgerunners**, combinando una interfaz moderna con elementos visuales futuristas.

## ✨ Funcionalidades principales

### 🛒 Tienda online
- Catálogo de cartas individuales y productos sellados.
- Exploración de productos por juego y expansión.
- Búsqueda de productos y filtros.
- Paginación y carga progresiva de resultados.
- Páginas de detalle para cartas y productos.
- Carrito de compras con gestión de cantidades.
- Proceso de checkout.
- Sistema de favoritos.

### 👤 Gestión de usuarios
- Registro e inicio de sesión.
- Recuperación y restablecimiento de contraseñas.
- Perfil de usuario.
- Gestión de direcciones.
- Historial y seguimiento de pedidos.

### 💳 Pagos y envíos
- Integración con Flow para el procesamiento de pagos.
- Confirmación y conciliación de transacciones.
- Gestión de pedidos y estados de pago.
- Cotización de envíos mediante Chilenvíos.
- Correos electrónicos de confirmación de pedidos.

### ⚙️ Panel de administración
- Dashboard administrativo.
- Gestión de productos y cartas.
- Administración de juegos y expansiones.
- Control de inventario y stock.
- Gestión de pedidos y clientes.
- Administración de imágenes.
- Gestión de mensajes de contacto y suscriptores.

## 🧰 Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| React 19 | Desarrollo de interfaces |
| TypeScript | Tipado estático |
| Vite | Herramienta de desarrollo y construcción |
| Tailwind CSS 4 | Estilos y diseño responsive |
| React Router | Navegación y enrutamiento |
| Supabase | Backend, base de datos y autenticación |
| PostgreSQL | Gestión de datos relacionales |
| TanStack Query | Gestión de datos del servidor |
| Zustand | Estado global de la aplicación |
| React Hook Form | Gestión de formularios |
| Zod | Validación de datos |
| Lucide React | Iconografía |

### Servicios externos
- **Flow:** procesamiento de pagos.
- **Chilenvíos:** cotización de envíos.
- **Cloudflare Pages:** alojamiento y despliegue.
- **Resend / SMTP:** envío de correos electrónicos.

## 🏗️ Arquitectura general

El proyecto utiliza una arquitectura basada en un frontend desarrollado con React y un backend gestionado mediante Supabase.

- **Frontend:** aplicación SPA con React, TypeScript y React Router.
- **Backend:** Supabase proporciona los servicios de autenticación y acceso a PostgreSQL.
- **Base de datos:** modelo relacional para administrar juegos, expansiones, cartas, productos, clientes y pedidos.
- **Seguridad:** políticas Row Level Security (RLS) para controlar el acceso a los datos.
- **Estado:** Zustand para el estado global y TanStack Query para los datos provenientes del servidor.
- **Pagos:** integración con Flow mediante Supabase Edge Functions.

## 🚀 Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Una cuenta y un proyecto de Supabase.

### 1. Clonar el repositorio

```bash
git clone https://github.com/ShiaggyNetrunner/NetRunner.git
```

### 2. Ingresar al proyecto

```bash
cd NetRunner
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_PUBLISHABLE_KEY=tu_clave_publica
```

Completar las variables con las credenciales correspondientes a tu proyecto de Supabase.

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en la dirección local que indique Vite, normalmente `http://localhost:5173`.

## 📦 Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción |
| `npm run preview` | Previsualiza la versión compilada |
| `npm run lint` | Ejecuta ESLint |
| `npm run sitemap` | Genera el sitemap |

## 🌐 Despliegue

La aplicación está alojada en **Cloudflare Pages**, con despliegue automatizado a partir de los cambios publicados en la rama principal.

🔗 [https://netrunnertcg.pages.dev](https://netrunnertcg.pages.dev)

> **Nota:** La integración de Flow se encuentra configurada en entorno Sandbox para pruebas. Para procesar pagos reales se requiere configurar las credenciales de producción correspondientes.

## 🎨 Diseño

La interfaz utiliza una identidad visual inspirada en Cyberpunk: Edgerunners, con especial atención a:

- Diseño responsive.
- Elementos visuales futuristas.
- Bordes y formas geométricas.
- Tipografía y colores de inspiración cyberpunk.
- Componentes reutilizables.
- Experiencia de usuario consistente entre la tienda y el panel administrativo.

## 👨‍💻 Autor

**Kevin Carvajal**

Ingeniero en Informática interesado en el desarrollo de software, tecnologías web y análisis de datos.

- GitHub: [@ShiaggyNetrunner](https://github.com/ShiaggyNetrunner)

---

*NetRunner TCG — Built for collectors, powered by technology.*
