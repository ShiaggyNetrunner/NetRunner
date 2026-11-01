-- El correo de confirmación (_shared/order-email.ts) lee el detalle
-- del pedido con service_role. Este proyecto no da permisos
-- automáticos, así que se otorga solo lectura en lo que falta
-- (orders, customers y products ya tenían SELECT).

grant select on public.order_items, public.cards, public.sealed_products to service_role;
