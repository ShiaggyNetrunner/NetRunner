# NetRunner

## Historias de usuarios

### Gestión de usuarios
US-001 — Registro
Como visitante, quiero registrarme en NetRunner para poder crear una cuenta y realizar compras.

US-002 — Inicio de sesión
Como usuario registrado, quiero iniciar sesión en NetRunner para acceder a mi cuenta y utilizar las funciones asociadas a ella.

US-003 — Cierre de sesión
Como usuario autenticado, quiero cerrar sesión para proteger el acceso a mi cuenta cuando termine de utilizar la plataforma.

US-004 — Recuperación de contraseña
Como usuario registrado, quiero recuperar mi contraseña cuando la haya olvidado para volver a acceder a mi cuenta.

US-005 — Modificación de datos personales
Como usuario registrado, quiero modificar mis datos personales y dirección de despacho para mantener mi información actualizada.

US-006 — Gestión de cuentas
Como administrador, quiero gestionar las cuentas de los usuarios para mantener el control y funcionamiento adecuado de la plataforma.

### Catálogo de productos
US-007 — Visualizar catálogo
Como visitante o usuario, quiero visualizar un catálogo de cartas y productos TCG para explorar los productos disponibles en NetRunner.

US-008 — Ver información de producto
Como visitante o usuario, quiero consultar la información de un producto para conocer sus características, precio y disponibilidad antes de comprarlo.

La información incluye:
    -Nombre
    -Imagen
    -Precio
    -Descripción
    -Stock

US-009 — Filtrar productos por juego
Como usuario, quiero filtrar los productos por juego TCG para encontrar productos relacionados con el juego que me interesa.

Ejemplo:
    -Pokémon
    -Magic: The Gathering
    -Yu-Gi-Oh!
    -One Piece

US-010 — Filtrar por expansión/set
Como usuario, quiero filtrar productos por expansión o set para encontrar cartas y productos pertenecientes a una colección específica.

US-011 — Filtrar por tipo de producto
Como usuario, quiero filtrar productos según su tipo para encontrar más fácilmente cartas o productos sellados.

US-012 — Filtrar por precio
Como usuario, quiero filtrar productos por precio para encontrar productos dentro de mi presupuesto.

US-013 — Filtrar por rareza
Como usuario, quiero filtrar cartas por rareza para encontrar cartas con características de rareza específicas.

US-014 — Filtrar por idioma
Como usuario, quiero filtrar cartas por idioma para encontrar cartas en el idioma que busco.

US-015 — Filtrar por disponibilidad
Como usuario, quiero filtrar productos según su disponibilidad de stock para encontrar productos que estén disponibles para comprar.

US-016 — Buscar productos
Como usuario, quiero buscar productos mediante palabras clave para encontrar rápidamente una carta o producto específico.

US-017 — Gestión de productos
Como administrador, quiero crear, modificar y eliminar productos para mantener actualizado el catálogo de NetRunner.

### Carrito de compras
US-018 — Agregar producto al carrito
Como usuario, quiero agregar productos al carrito para poder comprarlos posteriormente.

US-019 — Modificar cantidad
Como usuario, quiero modificar la cantidad de un producto en mi carrito para ajustar mi compra según mis necesidades.

US-020 — Eliminar producto
Como usuario, quiero eliminar productos de mi carrito para modificar mi compra antes de realizar el pedido.

US-021 — Calcular total
Como usuario, quiero que el sistema calcule automáticamente el subtotal y total de mi carrito para conocer cuánto debo pagar.

US-022 — Validación de stock
Como usuario, quiero que el sistema valide la disponibilidad de stock antes de realizar mi compra para evitar comprar productos que ya no están disponibles.

### Compras y pedidos
US-023 — Confirmar compra
Como usuario, quiero confirmar mi compra para generar un pedido con los productos seleccionados.

US-024 — Seleccionar despacho
Como usuario, quiero seleccionar un método de despacho para elegir cómo recibir mi pedido.

US-025 — Número de pedido
Como usuario, quiero recibir un número único de pedido para poder identificar y consultar mi compra.

US-026 — Consultar pedido
Como usuario, quiero consultar el estado de mis pedidos para conocer el progreso de mis compras.

US-027 — Gestionar estado del pedido
Como administrador, quiero cambiar el estado de los pedidos para mantener actualizada la información sobre su procesamiento y despacho.

### Pagos
US-028 — Seleccionar método de pago
Como usuario, quiero seleccionar un método de pago para poder completar mi compra utilizando la opción disponible que prefiera.

US-029 — Registrar resultado del pago
Como sistema, quiero registrar el resultado de una transacción para mantener el estado correcto del pago asociado a un pedido.

US-030 — Resultado del pago
Como usuario, quiero saber si mi pago fue aprobado o rechazado para conocer el resultado de mi compra.

US-031 — Protección de información de pago
Como usuario, quiero que mis datos sensibles de pago no sean almacenados directamente por NetRunner para proteger mi información financiera.

### Administración
US-032 — Gestionar productos
Como administrador, quiero gestionar los productos del catálogo para mantener actualizada la oferta de NetRunner.

US-033 — Gestionar categorías y sets
Como administrador, quiero gestionar las categorías y expansiones/set para organizar correctamente el catálogo TCG.

US-034 — Consultar pedidos
Como administrador, quiero consultar los pedidos realizados para poder gestionar las compras de los clientes.

US-035 — Gestionar inventario
Como administrador, quiero gestionar el inventario para mantener actualizado el stock disponible de los productos.

US-036 — Consultar ventas
Como administrador, quiero consultar información de ventas para conocer el rendimiento comercial de NetRunner.

### Inventario
US-037 — Evitar venta sin stock
Como sistema, quiero impedir la compra de productos sin stock disponible para evitar generar pedidos que no puedan ser completados.

US-038 — Mantener stock
Como administrador, quiero conocer el stock disponible de cada producto para mantener un inventario actualizado.

US-039 — Registrar movimientos de inventario
Como administrador, quiero consultar los movimientos de inventario para conocer cuándo y por qué cambió el stock de un producto.

Por ejemplo:

    -Producto: Booster Box X
    -Stock anterior: 10
    -Movimiento: -2
    -Motivo: Venta
    -Stock nuevo: 8

### Favoritos
US-040 — Agregar favorito
Como usuario, quiero agregar productos a favoritos para guardarlos y encontrarlos fácilmente posteriormente.

US-041 — Productos relacionados
Como usuario, quiero visualizar cartas y productos relacionados con el producto que estoy consultando para descubrir productos similares o complementarios.

US-042 — Eliminar favorito
Como usuario, quiero eliminar productos de mis favoritos para mantener actualizada mi lista de productos guardados.

US-043 — Consultar favoritos
Como usuario, quiero consultar mi lista de favoritos para acceder rápidamente a los productos que he guardado.

### Catálogo TCG especializado
US-044 — Identificar juego TCG
Como administrador, quiero asociar cada carta con su juego TCG correspondiente para organizar correctamente el catálogo.

US-045 — Asociar carta a un set
Como administrador, quiero asociar una carta con su expansión o set para identificar correctamente su procedencia dentro del juego TCG.

US-046 — Especificar idioma
Como administrador, quiero especificar el idioma de una carta para proporcionar información precisa a los clientes.

US-047 — Gestionar variantes
Como administrador, quiero gestionar diferentes variantes de una misma carta para poder ofrecer correctamente las distintas versiones disponibles.

Por ejemplo:

    -Normal
    -Holo
    -Reverse Holo
    -Full Art
    -Alternate Art

### Productos sellados
US-048 — Registrar productos sellados
Como administrador, quiero registrar productos sellados para ofrecer productos TCG diferentes de las cartas individuales.

US-049 — Clasificar productos sellados
Como administrador, quiero clasificar los productos sellados según su tipo para organizar correctamente el catálogo.

Tipos iniciales:

    -Booster
    -Booster Box
    -Elite Trainer Box
    -Starter Deck
    -Collection Box
    -Bundle
    -Display

### Precios
US-050 — Modificar precio
Como administrador, quiero modificar el precio de un producto para mantener actualizados sus valores de venta.

US-051 — Mantener precio histórico del pedido
Como sistema, quiero conservar el precio del producto en el momento en que se genera el pedido para mantener correctamente el valor histórico de la compra.

### Promociones
US-052 — Crear promociones
Como administrador, quiero crear promociones y descuentos para ofrecer precios especiales en determinados productos.

### Roles
US-053 — Gestionar roles
Como administrador, quiero asignar diferentes roles de usuario para controlar qué funcionalidades puede utilizar cada tipo de usuario.