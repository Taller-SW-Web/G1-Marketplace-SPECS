# Spec funcional — F-030 Visualizar detalle de pedido

| Campo | Valor |
|---|---|
| ID | `F-030` |
| Estado | Detalle y autorización del titular publicados por Ventas; integración/pruebas de `I-03` pendientes. |

Muestra detalle de un pedido propio: líneas históricas, importes, estado, dirección de envío e historial de estados. Excluye modificar pedido, seguimiento de Despacho (F-032) y datos de pago sensibles.

- **RN-F030-01:** Ventas autoriza propiedad; Marketplace no usa `orderId` como permiso suficiente.
- **RN-F030-02:** Se presentan snapshots históricos, no información vigente de catálogo.
- **RN-F030-03:** La dirección de envío corresponde al destino elegido en el checkout y guardado para ese pedido. El detalle muestra al titular la calle y el número, el distrito, la provincia y el departamento, según los campos registrados. Omite la dirección de facturación, el contacto completo, el documento y la tarjeta.

- [ ] **CA-F030-01:** Pedido ajeno responde no disponible sin filtrar existencia.
- [ ] **CA-F030-02:** El detalle conserva precios históricos aunque catálogo cambie.
