# NetRunner

## Requisitos funcionales

### Gestión de usuarios
RF-001 El usuario podrá registrarse.
RF-002 El usuario podrá iniciar sesión.
RF-003 El usuario podrá cerrar sesión.
RF-004 El usuario podrá recuperar su contraseña.
RF-005 El usuario podrá modificar sus datos personales y dirección de despacho.
RF-006 El administrador podrá gestionar cuentas de usuarios.

### Catálogo de productos
RF-007 El sistema deberá mostrar un catálogo de cartas y productos TCG.
RF-008 Cada producto deberá mostrar nombre, imagen, precio, descripción y stock.
RF-009 El sistema permitirá filtrar productos por:
            -Juego TCG.
            -Expansión/set.
            -Producto.
            -Precio.
            -Rareza.
            -Idioma.
            -Stock.
RF-010 El usuario podrá buscar productos mediante palabras claves.
RF-011 El administrador podrá crear, modificar y eliminar productos.

### Carrito de compras
RF-012 El usuario podrá agregar productos al carrito.
RF-013 El usuario podrá modificar las cantidades.
RF-014 El usuario podrá eliminar productos del carrito.
RF-015 El sistema calculará automáticamente el subtotal y total de la compra.
RF-016 El sistema deberá validar que exista stock suficiente antes de realizar la compra.

### Compras y pedidos
RF-017 El usuario podrá comfirmar una compra.
RF-018 El usuario podrá seleccionar un método de despacho.
RF-019 El sistema generará un número único de pedido.
RF-020 El usuario podrá consultar el estado de sus pedidos.
RF-021 El administrador podrá cambiar el estado de un pedido.
RF-022 El sistema deberá actualizar el stock después de una compra.

### Pagos
RF-023 El sistema permitirá seleccionar un método de pago.
RF-024 El sistema deberá registrar el resultado de la transacción.
RF-025 El sistema deberá informar al usuario si el pago fue aprobado o rechazado.
RF-026 El sistema no deberá almacenar directamente datos sensibles de tarjetas.

### Administración
RF-027 El administrador podrá gestionar productos.
RF-028 El administrador podrá gestionar categorias y sets.
RF-029 El administrador podrá consultar pedidos.
RF-030 El administrador podrá gestionar el inventario.
RF-031 El administrador podrá consultar información de ventas.
RF-032 El sistema deberá impedir que un producto sea vendido cuando no exista stock disponible.
RF-033 El sistema deberá mantener el stock disponible de cada producto.
RF-034 El sistema deberá registrar los movimientos de inventario.

### Funciones adicionales
RF-035 El usuario podrá agregar productos a favoritos.
RF-036 El sistema podrá mostrar cartas/productos relacionados.
RF-037 El sistema podrá gestionar productos sellados y cartas individuales.
RF-038 El sistema deberá permitir identificar el juego TCG al que pertenece una carta.
RF-039 El sistema deberá permitir asociar una carta a una expansión/set.
RF-040 El sistema deberá permitir especificar el idioma de una carta.
RF-041 El sistema deberá permitir gestionar diferentes variantes de una misma carta.
RF-042 El sistema deberá permitir registrar productos sellados.
RF-043 El sistema deberá permitir clasificar productos sellados según su tipo.
            -Booster
            -Booster Box
            -Elite Trainer Box
            -Starter Deck
            -Collection Box
            -Bundle
            -Display
RF-044 El administrador podrá modificar el precio de los productos.
RF-045 El sistema deberá conservar el precio de cada producto al momento de generar un pedido.
RF-046 El administrador podrá crear promociones o descuentos.
RF-047 El usuario podrá eliminar productos de favoritos.
RF-048 El usuario podrá consultar su lista de favoritos.
RF-049 El sistema deberá permitir diferentes roles de usuario.

## Requisitos no funcionales

### Rendimiento
RNF-001: Las páginas principales deberán alcanzar tiempos de carga inferiores a 3 segundos bajo condiciones normales de conexión y carga.
RNF-002: Las operaciones de búsqueda deberán responder en menos de 2 segundos bajo condiciones normales de carga.
RNF-003: El sistema deberá soportar múltiples usuarios conectados simultáneamente.

### Seguridad
RNF-004: La autenticación deberá utilizar un mecanismo seguro de gestión de credenciales y no deberá almacenar contraseñas directamente en la base de datos de la aplicación.
RNF-005: Toda comunicación entre cliente y servidor deberá utilizar HTTPS.
RNF-006: El sistema deberá implementar control de acceso según el rol del usuario.
RNF-007: Los datos sensibles de pago no deberán almacenarse directamente en la aplicación.
RNF-008: El sistema deberá protegerse contra ataques comunes como SQL Injection, XSS y CSRF.

### Disponibilidad
RNF-009: El sistema deberá estar disponible al menos el 99 % del tiempo.
RNF-010: Se deberán realizar respaldos periódicos de la base de datos.

### Usabilidad
RNF-011: La interfaz deberá ser intuitiva y fácil de utilizar.
RNF-012: El sitio deberá ser responsive, funcionando correctamente en computador, tablet y celular.
RNF-013: El proceso de compra deberá poder completarse con la menor cantidad de pasos posible.
RNF-014: Los productos deberán presentar información clara y consistente.

### Escalabilidad
RNF-015: La arquitectura deberá permitir aumentar la cantidad de productos y usuarios sin realizar cambios importantes en el sistema.
RNF-016: La incorporación de un nuevo juego TCG no deberá requerir modificaciones estructurales significativas en la base de datos.

### Mantenibilidad
RNF-017: El código deberá estar organizado utilizando una arquitectura definida.
RNF-018: El sistema deberá utilizar control de versiones mediante Git.
RNF-019: Los componentes y funcionalidades deberán estar documentados.
RNF-020: El sistema deberá permitir realizar modificaciones sin afectar funcionalidades no relacionadas.

### Requisitos no funcionales adicionales
RNF-021: El acceso a los datos deberá estar protegido mediante políticas de autorización a nivel de base de datos.
RNF-022: Los usuarios únicamente podrán acceder o modificar información para la cual posean permisos.
RNF-023: Las operaciones administrativas críticas deberán poder ser auditadas.