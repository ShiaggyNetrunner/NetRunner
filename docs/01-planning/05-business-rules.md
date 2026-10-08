# NetRunner

## Reglas de Negocio

### Productos e inventario

BR-001 — Venta condicionada por stock
Un producto no puede ser vendido si no existe stock disponible.

BR-002 — Validación de stock
El sistema deberá validar que exista stock suficiente antes de permitir la confirmación de una compra.

BR-003 — Descuento de stock
El stock disponible de un producto deberá disminuir cuando una compra sea confirmada correctamente.

BR-004 — Stock no negativo
El stock disponible de un producto nunca podrá ser inferior a cero.

BR-005 — Registro de movimientos
Toda modificación relevante del inventario deberá generar un registro del movimiento realizado.

BR-006 — Trazabilidad del inventario
Los movimientos de inventario deberán permitir identificar, cuando corresponda, el producto afectado, cantidad, tipo de movimiento, fecha y usuario responsable.

### Cartas individuales

BR-007 — Identificación del juego
Toda carta individual deberá estar asociada a un juego TCG.

BR-008 — Asociación a expansión
Una carta podrá estar asociada a una expansión o set perteneciente al juego TCG correspondiente.

BR-009 — Idioma
Una carta podrá estar disponible en uno o más idiomas.

BR-010 — Variantes
Una misma carta podrá tener múltiples variantes.

Las variantes deberán representar diferencias propias de la carta,
como por ejemplo:

    -Normal
    -Holo
    -Reverse Holo
    -Full Art
    -Alternate Art

BR-011 — Variantes como productos diferenciables
Cuando una variante tenga un precio o stock independiente, deberá poder ser gestionada como una unidad comercial diferenciada.

BR-012 — Sin condición física
NetRunner no utilizará un modelo de condición física de las cartas para representar estados como Near Mint, Lightly Played, Moderately Played o Damaged.

### Productos sellados

BR-013 — Identificación de productos sellados
Los productos sellados deberán identificarse como productos diferentes de las cartas individuales.

BR-014 — Tipos de productos sellados
Los productos sellados podrán clasificarse según los siguientes tipos:

    -Booster
    -Booster Box
    -Elite Trainer Box
    -Starter Deck
    -Collection Box
    -Bundle
    -Display

BR-015 — Sin condición de carta
Los productos sellados no deberán utilizar atributos destinados a representar condiciones físicas de cartas individuales.

BR-016 — Stock independiente
Cada producto sellado deberá mantener su propio stock disponible, independientemente del stock de cartas individuales.

### Precios

BR-017 — Precio actual
Cada producto disponible para la venta deberá tener un precio vigente.

BR-018 — Modificación de precios
Los administradores podrán modificar el precio vigente de un producto.

BR-019 — Precio histórico del pedido
Cuando se genere un pedido, el sistema deberá conservar el precio que tenía cada producto en el momento de la compra.

BR-020 — Independencia del precio histórico
Una modificación posterior del precio de un producto no deberá alterar el precio registrado en pedidos realizados anteriormente.

### Carrito de compras

BR-021 — Cantidad válida
La cantidad de unidades agregadas al carrito deberá ser mayor que cero.

BR-022 — Límite de stock
La cantidad solicitada de un producto no podrá superar su stock disponible.

BR-023 — Revalidación de stock
El sistema deberá volver a validar el stock antes de confirmar definitivamente una compra.

BR-024 — Total del carrito
El total de una compra deberá calcularse utilizando el precio vigente del producto y las cantidades seleccionadas.

BR-025 — Actualización del carrito
Los cambios en cantidades o productos deberán actualizar automáticamente los subtotales y el total de la compra.

### Pedidos

BR-026 — Identificador único
Cada pedido deberá poseer un identificador o número de pedido único.

BR-027 — Estado del pedido
Cada pedido deberá mantener un estado que permita conocer su situación dentro del proceso de compra.

BR-028 — Conservación de información
Un pedido confirmado deberá conservar la información comercial necesaria para representar la compra realizada.

BR-029 — Precio de los productos
Cada producto incluido en un pedido deberá conservar el precio aplicado al momento de realizar la compra.

BR-030 — Stock asociado al pedido
La confirmación de una compra deberá provocar la actualización correspondiente del inventario.

### Pagos

BR-031 — Resultado del pago
El sistema deberá registrar el resultado de la transacción de pago asociada al pedido.

BR-032 — Compra condicionada por pago
Un pedido no deberá considerarse correctamente pagado cuando la transacción haya sido rechazada o haya fallado.

BR-033 — Datos sensibles de pago
NetRunner no deberá almacenar directamente información sensible de tarjetas bancarias.

Los datos de pago deberán ser gestionados mediante el proveedor de pago correspondiente.

### Promociones y descuentos

BR-034 — Aplicación de promociones
Las promociones deberán aplicarse únicamente cuando el producto y las condiciones de la promoción sean válidos.

BR-035 — Precio final
Cuando corresponda aplicar una promoción, el sistema deberá calcular el precio final antes de confirmar la compra.

BR-036 — Registro del descuento
El pedido deberá conservar la información necesaria para conocer el descuento aplicado en el momento de la compra.

BR-037 — No modificación de pedidos históricos
La modificación o eliminación de una promoción no deberá alterar los pedidos que ya hayan sido confirmados.

### Usuarios y roles

BR-038 — Roles de usuario
El sistema deberá permitir diferentes roles de usuario.

BR-039 — Control de acceso
Las funcionalidades administrativas deberán estar disponibles únicamente para usuarios con los permisos correspondientes.

BR-040 — Información del usuario
Un usuario solo podrá consultar o modificar información que le corresponda según sus permisos.

BR-041 — Administración de usuarios
Las operaciones de administración de cuentas deberán estar restringidas a usuarios autorizados.

### Favoritos

BR-042 — Productos favoritos
Un usuario autenticado podrá agregar productos a su lista de favoritos.

BR-043 — Eliminación de favoritos
Un usuario podrá eliminar productos de su lista de favoritos.

BR-044 — Favoritos por usuario
La lista de favoritos deberá pertenecer al usuario correspondiente y no deberá ser accesible por otros usuarios.

### Catálogo TCG

BR-045 — Juegos TCG independientes
Cada juego TCG deberá ser una entidad independiente dentro del catálogo.

BR-046 — Incorporación de nuevos TCG
La incorporación de un nuevo juego TCG no deberá requerir modificaciones estructurales importantes en el modelo de datos.

BR-047 — Sets pertenecientes a un TCG
Cada expansión o set deberá estar asociado a un juego TCG.

BR-048 — Productos pertenecientes al catálogo Cada producto deberá estar correctamente identificado dentro del catálogo para permitir su búsqueda, filtrado y administración.

### Seguridad y auditoría

BR-049 — Protección de datos
El acceso a los datos deberá estar restringido de acuerdo con los permisos correspondientes del usuario.

BR-050 — Autorización a nivel de base de datos
Las operaciones sobre información protegida deberán estar respaldadas por políticas de autorización a nivel de base de datos.

BR-051 — Operaciones administrativas
Las operaciones administrativas críticas deberán poder ser auditadas.

BR-052 — Integridad de la información
El sistema deberá impedir operaciones que generen información inconsistente, como pedidos sin productos, cantidades inválidas o stock negativo.

### Integridad de pedidos

BR-053 — Productos del pedido
Un pedido confirmado deberá contener al menos un producto.

BR-054 — Cantidades del pedido
La cantidad registrada para cada producto de un pedido deberá ser siempre mayor que cero.

BR-055 — Inmutabilidad comercial
Una vez confirmado un pedido, los datos comerciales fundamentales de la compra no deberán depender de los cambios posteriores realizados en el catálogo.

    -Producto adquirido
    -Cantidad
    -Precio aplicado
    -Descuento aplicado, cuando corresponda

BR-056 — Consistencia del total
El total registrado en el pedido deberá ser consistente con los productos, cantidades, precios y descuentos aplicados al momento de la compra.

### Principios generales

BR-057 — Integridad del catálogo
Un producto no deberá publicarse en el catálogo si carece de la información mínima necesaria para su comercialización.

BR-058 — Separación entre catálogo e inventario
La existencia de un producto en el catálogo no implica necesariamente que exista stock disponible para su venta.

BR-059 — Separación entre producto y pedido
Los cambios realizados posteriormente en el catálogo no deberán modificar la representación histórica de pedidos ya confirmados.

BR-060 — Consistencia de información
La información mostrada al usuario deberá mantenerse consistente con la información registrada en el sistema.