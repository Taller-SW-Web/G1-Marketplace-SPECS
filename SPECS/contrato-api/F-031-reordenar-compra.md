# Contrato API — F-031 Reordenar una compra anterior

> Propuesta para revisión conjunta de Backend, Frontend y SPECS. Este contrato sólo se considera vigente cuando SPECS lo apruebe e integre en `main`. No acredita homologación con Ventas/G5 ni integración comercial real con Catálogo/G6.

## Operación

`POST /api/v1/orders/{orderId}/reorder` requiere identidad autenticada del titular y la cabecera `Idempotency-Key`. El cuerpo debe estar vacío. El BFF de Marketplace conserva el valor de la cabecera y lo reenvía sin cambios al API de Marketplace.

| Elemento | Contrato |
| --- | --- |
| `orderId` | Identificador del pedido de origen; la API verifica que pertenezca al titular autenticado. |
| `Idempotency-Key` | Obligatoria. UUID versión 4 en formato canónico `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`; los dígitos hexadecimales aceptan mayúsculas o minúsculas. El Backend normaliza la clave a minúsculas antes de persistirla. |
| Cuerpo | Vacío. No se envían líneas, cantidades, precios ni SKU desde el navegador. |
| Éxito | `200` con `data` que contiene `cartId`, `version`, `added` y `adjustments`. |

Ejemplo de respuesta:

```json
{"data":{"cartId":"CART-1","version":9,"added":[{"sku":"AERO-42-BLK","quantity":1}],"adjustments":[{"sku":"OLD-1","reason":"NOT_AVAILABLE"}]}}
```

## Alcance y reintentos

En el servidor, un intento queda identificado por la tupla **titular autenticado + `orderId` + `Idempotency-Key`**. Repetir la misma tupla devuelve el recibo de éxito persistido y no vuelve a consultar Ventas ni Catálogo/Pricing/Inventario, ni vuelve a modificar el carrito. El servidor nunca devuelve el recibo a otro titular; la autorización del pedido sigue aplicándose.

La misma clave con otro `orderId` o con otro titular pertenece a otra tupla y no reutiliza el recibo anterior. Una nueva acción explícita del usuario después de un resultado exitoso genera una clave nueva, incluso si usa el mismo pedido. La idempotencia sólo deduplica solicitudes que reutilizan la misma clave; dos claves diferentes son dos intentos diferentes.

El Frontend conserva **una clave pendiente por pedido y por sesión de pestaña** en `sessionStorage`. Así puede reutilizarla desde Historial o Detalle tras navegar entre ambas vistas y tras una recarga de esa pestaña. El Frontend no reintenta automáticamente. Si no puede confirmar el resultado, ofrece una acción manual que conserva la misma clave. Después de un `200` confirmado, elimina la clave pendiente; la acción posterior genera otra. El almacenamiento no contiene el token ni los datos del pedido.

El contrato no fija un TTL para el recibo. En esta versión no se presume que el servidor pueda olvidar un recibo mientras siga persistido; cualquier política de expiración deberá acordarse y probarse antes de añadirse.

## Errores

Los errores conservan el sobre `{ "error": { "code": "..." } }`.

| HTTP | Código | Condición |
| --- | --- | --- |
| `400` | `IDEMPOTENCY_KEY_REQUIRED` | Falta la clave o no tiene formato UUID v4. |
| `400` | `EMPTY_BODY_REQUIRED` | El cuerpo contiene datos. |
| `401` | `UNAUTHENTICATED` | No se validó una identidad autenticada. |
| `404` | `ORDER_NOT_AVAILABLE` | El pedido no existe o no está disponible para el titular. |
| `409` | `CART_CONFLICT` | El carrito cambió durante la operación. |
| `503` | `ORDERS_INTEGRATION_UNAVAILABLE` | No se pudo obtener o validar el pedido. |
| `503` | `COMMERCE_DATA_UNAVAILABLE` | No se pudo confirmar la disponibilidad/precio actuales. |
| `503` | `REORDER_UNAVAILABLE` | La función no está habilitada o configurada para ese entorno. |

Un error no confirma que el carrito haya cambiado. Ante timeout, pérdida de conexión o respuesta de disponibilidad incierta, el usuario puede revisar el carrito y reintentar explícitamente con la misma clave. Los errores previos al commit no crean un recibo exitoso.

## Revalidación y límites

Antes de agregar líneas, el Backend autoriza el pedido con Ventas, revalida cada SKU con Catálogo/Pricing/Inventario y actualiza el carrito de forma transaccional. Los precios y cantidades históricos no se reutilizan como valores actuales. El contrato define el comportamiento esperado; no convierte los proveedores mock de las PR #468 y #211 en integraciones reales.

La autenticación del API requiere JWT validado. La resolución de la sesión web opaca del BFF a la identidad que recibe el API pertenece al límite de integración de autenticación aprobado; este documento no define ni inventa una conversión de cookie a JWT.

## Criterio de conformidad

- [ ] **API-CA-F031-01:** misma tupla titular/pedido/clave devuelve el recibo sin duplicar cantidades, incluso si el proveedor del pedido falla durante el reintento.
- [ ] **API-CA-F031-02:** mismo titular y clave con otro pedido crea un intento independiente; otro titular no recibe el recibo ni accede al pedido ajeno.
- [ ] **API-CA-F031-03:** Frontend conserva la clave pendiente por pedido en la pestaña, el BFF reenvía la misma cabecera y Backend aplica la tupla de deduplicación.
- [ ] **API-CA-F031-04:** el contrato queda aprobado e integrado en SPECS `main`; el test de conformidad asociado pasa en CI.

Depende de `I-01`, `I-03` y de los gates de identidad/autorización aplicables. Los proveedores externos y sus contratos siguen sujetos a sus propias aprobaciones y pruebas.
