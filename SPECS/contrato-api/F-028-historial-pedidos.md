# Spec de contrato API — F-028 Historial

`GET /api/v1/orders/me?page=0&pageSize=10` requiere JWT. El BFF adapta `page` local desde 0 a `GET /api/v1/pedidos/me?page=1&pageSize=10` de Ventas (página inicial 1, máximo 50) con scope `ventas:pedidos:leer`; la identidad proviene de `sub`/`customerId` del JWT.

`200`: `{"data":[{"orderId":"PED-1","state":"PAGADO","total":{"amount":355,"currency":"PEN"},"createdAt":"2026-09-27T18:30:00Z"}],"page":{"number":0,"size":10,"totalElements":1,"totalPages":1}}`.

El BFF deriva el titular del JWT y adapta la respuesta de Ventas (`items`, `total`, `page`, `pageSize`); no expone/acepta `clienteId`. El contrato H-03 está publicado; quedan implementación y prueba de autorización/paginación (`I-03`).

El rediseño de V-015 consulta además `GET /api/v1/orders/{orderId}/lines` para los pedidos de la página visible. Requiere la sesión del comprador; G1 reutiliza el detalle autorizado `GET /api/v1/pedidos/{id}` de Ventas y devuelve únicamente `data: [{sku, description?, quantity}]`. El frontend consulta por separado el catálogo para imagen, nombre y precio actual; un fallo del catálogo no debe ocultar el pedido. El total del listado sigue siendo el total pagado históricamente, incluido el envío. Las lecturas de líneas se limitan a tres pedidos simultáneos.

- [ ] **API-CA-F028-01:** Un parámetro cliente no altera el ámbito.
- [ ] **API-CA-F028-02:** La primera página local consulta la página 1 externa; lista vacía de Ventas se presenta como lista vacía, no error.
