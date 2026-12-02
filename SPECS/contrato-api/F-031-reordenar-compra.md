# Spec de contrato API — F-031 Reordenar

> Propuesta para revisión conjunta de Backend, Frontend y SPECS. Describe el comportamiento implementado en la rama de Backend #468; no acredita aprobación de módulos externos ni integración REAL.

`POST /api/v1/orders/{orderId}/reorder` requiere JWT y `Idempotency-Key: <UUIDv4>`; el cuerpo debe estar vacío. El BFF de Marketplace reenvía el valor del header sin cambiarlo. `200`: `{"data":{"cartId":"CART-1","version":9,"added":[{"sku":"AERO-42-BLK","quantity":1}],"adjustments":[{"sku":"OLD-1","reason":"NOT_AVAILABLE"}]}}`.

La clave identifica un intento bajo la combinación de cliente autenticado, `orderId` y clave. Si el mismo cliente repite la misma combinación, la API devuelve el resultado persistido de ese intento sin volver a consultar Ventas o Catálogo/Pricing/Inventario ni volver a modificar el carrito. La respuesta confirmada cierra ese intento; una acción explícita posterior crea una clave nueva. El cliente conserva la clave cuando no puede confirmar el resultado y no reintenta automáticamente.

El BFF autoriza el pedido en Ventas, revalida cada SKU con Catálogo/Pricing/Inventario y actualiza Cart atómicamente antes de persistir el recibo de éxito. `400 IDEMPOTENCY_KEY_REQUIRED` si falta o no es UUID v4; `401 UNAUTHENTICATED` si falta la identidad válida; `404 ORDER_NOT_AVAILABLE` si el pedido no está disponible para el titular; `409 CART_CONFLICT` si el carrito cambió durante la operación; `503 COMMERCE_DATA_UNAVAILABLE` si no se puede verificar el estado comercial. Depende de `I-01` e `I-03`; sus implementaciones externas siguen sujetas a sus contratos y gates propios.

- [ ] **API-CA-F031-01:** Una repetición de la misma clave para el mismo titular y pedido devuelve el recibo sin duplicar cantidades, incluso si el proveedor de pedidos no está disponible en el reintento; otro intento explícito usa una clave nueva.
