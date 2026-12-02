# Matriz de integración y contratos — Marketplace

## 1. Regla de lectura

Esta matriz refleja lo encontrado el 27 de septiembre de 2026 en los repositorios de los módulos dueños. `Confirmado` significa que existe una ruta y payload documentados; `Semántico/TBD` significa que existe la intención y el esquema mínimo, pero aún no un OpenAPI/ruta definitiva; `Pendiente` requiere acuerdo entre equipos antes de implementar.

| Módulo dueño | Datos que Marketplace necesita | Interfaz encontrada | Identificadores | Estado y decisión para Marketplace |
| --- | --- | --- | --- | --- |
| Seguridad y Usuarios | Registro, login, recuperación, identidad y direcciones del cliente. | `POST /auth/registro`, `/auth/login`, `/password/recuperar`, `/password/restablecer`, `GET/POST /usuarios/{id}/direcciones`. | UUID de usuario y `addressId`. | **Confirmado.** La interfaz de direcciones permite acceso con token del titular. Marketplace no necesita una tabla de direcciones. |
| Productos y Ofertas | Catálogo, categorías, marcas, variantes, precios, stock, promociones, cupón y recomendados. | Contrato semántico EXT-OUT-CAT/PRICE/PROMO/COUPON/INV/REC. Varias rutas están `TBD`. | `productId`, `variantId`, `sku`. | **Semántico/TBD.** Usar `sku` como llave de carrito e integración; no implementar endpoint final hasta homologar OpenAPI. |
| Despacho y Entrega | Cobertura, costo/plazo de envío y seguimiento. | `POST /api/v1/cotizaciones`, `GET /api/v1/seguimientos/pedidos/{idPedido}`. | `sku`, `idPedido`. | **Confirmado.** Marketplace requiere token de servicio con `cotizaciones:calcular` y `seguimientos:leer`. |
| Ventas y Postventa | Crear pedido, historial, detalle, reorder y CSAT. | `POST /api/v1/pedidos`, `GET /api/v1/pedidos`, `GET /api/v1/pedidos/{pedidoId}`, `POST /api/v2/csat`. | `pedidoId`, `clienteId`, `sku`. | **Parcial.** Las rutas existen, pero historial, idempotencia y CSAT requieren ajustes descritos en el documento 03. |

## 2. Matriz por necesidad funcional

| Funcionalidades Marketplace | Operación externa | Datos que salen de Marketplace | Datos que regresan | Estado |
| --- | --- | --- | --- | --- |
| `F-001`–`F-005` | Seguridad: registro, login, recuperación y restablecimiento. | Datos de formulario; `canalOrigen=MARKETPLACE` en registro. | Estado de cuenta, token/sesión o resultado neutro. | Confirmado. |
| `F-006`–`F-015` | Productos y Ofertas: catálogo, variantes, precio, stock y recomendados. | Filtros, `productId`, `sku`, canal. | Productos activos, atributos, variantes, precios, disponibilidad, recomendaciones. | Semántico/TBD. |
| `F-016`–`F-021` | Productos y Ofertas: revalidación de SKU y precio. | `sku`, cantidad. | Disponibilidad, precio vigente. | Semántico/TBD. Persistencia de carrito/favoritos es local. |
| `F-022` | Seguridad: consultar/registrar dirección del titular. | Token de usuario y referencia de usuario. | Dirección con distrito, provincia, departamento, referencia y `addressId`. | Confirmado; no se replica localmente. |
| `F-023` | Despacho: cotización exacta; Productos y Ofertas: precios/promociones. | Destino y líneas `{sku, cantidad}`. | Cobertura, costo, moneda PEN, plazo y fecha estimada. | Despacho confirmado; precio/promoción semántico/TBD. |
| `F-024` | Productos y Ofertas: validación sin consumo de cupón. | Código, cliente si aplica, canal y líneas. | Validez, motivo, descuento, total. | Semántico/TBD. |
| `F-025`–`F-027` | Productos y Ofertas revalida; Ventas crea pedido. | SKU, cantidad, snapshot de precio/cupón, copia de dirección, cotización, clave de idempotencia. | Disponibilidad final, `pedidoId`, estado de creación. | Parcial; falta homologar idempotencia con Ventas. |
| `F-028`–`F-031` | Ventas y Postventa: historial, detalle y recompra. | JWT del cliente, filtros y `pedidoId`. | Pedidos propios, líneas históricas y estado. | Parcial; se debe reemplazar `clienteId` como query por identidad desde JWT. |
| `F-032` | Despacho: seguimiento por pedido. | `idPedido`. | Estado, hitos, fecha estimada e incidencias. | Confirmado. |
| `F-033`–`F-035` | Ventas y Despacho como emisores de cambios; proveedor de correo. | Según evento homologado. | Evento `OrderCreated` o actualización de despacho. | Pendiente de homologar una interfaz de eventos consumible por el servicio de notificaciones de Marketplace. |
| `F-040` | Ventas y Postventa: CSAT. | `pedidoId`, identidad autenticada y respuesta UX. | Confirmación de encuesta aceptada o ya existente. | Parcial; payload actual no contiene motivos ni la condición de pedido entregado. |

## 3. Contratos confirmados que condicionan el modelo

### 3.1 Cotización de envío

Despacho recibe `destino.distrito` y, para una cotización exacta, líneas por `{sku, cantidad}`. Devuelve cobertura, costo, moneda, plazo y fecha estimada. La cotización no crea pedido ni reserva stock. Por tanto Marketplace no guarda una entidad `ShippingRate`: la cotización se consulta de nuevo cuando sea necesario y se manda a Ventas sólo como dato de la orden aprobada.

### 3.2 Dirección del cliente

Seguridad publica direcciones con `id`, `departamento`, `provincia`, `distrito`, `direccion`, `referencia` y `esPredeterminada`. Marketplace consulta o registra la dirección en Seguridad usando el token del usuario; para la orden se transmite una copia de los campos de entrega a Ventas, sin asumir que `addressId` exista allí.

### 3.3 Producto y variante

Productos y Ofertas diferencia `variantId` de `sku`: el primero es identidad interna de Catálogo y el segundo es identidad comercial para precio, stock, cotización y Ventas. Esto respalda el modelo `CartItem(cartId, sku)` y evita tratar el `variantId` como un ID universal.

### 3.4 Seguimiento

Marketplace consulta a Despacho exclusivamente por `idPedido`. El evento de cambio de despacho actualmente se entrega de Despacho a Ventas y Postventa; Marketplace no debe asumir acceso directo a la base de datos ni a eventos internos de Despacho.

## 4. Seguridad y minimización de datos

- Las llamadas del navegador a Seguridad usan el token del titular; Marketplace no intercambia ni persiste contraseñas.
- Las llamadas servidor a servidor a Despacho requieren token de servicio y los scopes publicados por Despacho.
- Las direcciones, tarjetas, CVV, tokens JWT, respuestas completas de proveedores y documentos de identidad no se almacenan en la base local de Marketplace.
- Las referencias externas no llevan FK física; su vigencia se verifica mediante su API dueña.

## 5. Corte de avance Checkout — 2 de diciembre de 2026

> Esta sección actualiza los estados históricos de F-022–F-027 y F-034/C-001 de §2. Separa implementación, pruebas locales, llamadas externas y recorrido desplegado: un merge, test con dobles, `200` de una operación directa o `live` del proceso no prueban por sí solos el flujo completo.

### 5.1 Estado por funcionalidad

| Función | Avance/evidencia que sí existe | Estado real al corte y brecha para completar la spec |
| --- | --- | --- |
| **F-022 · Dirección** | UI/BFF y pruebas locales negativas/estados de dirección constan en la evidencia FE H4. El plan H5 contempla `CHECKOUT_ADDRESS_SOURCE=g7` y el uso de una cuenta/dirección autorizadas. | **Parcial; integración G7 en el checkout no acreditada en la evidencia revisada.** El retest UI del 2/dic utilizó dirección fixture local; falta comprobar titularidad, selección/cambio y errores en el despliegue/cuenta autorizados. |
| **F-023 · Resumen/envío** | Pruebas FE locales cubren cotización vencida, carrito cambiado y `503` sin tratarlo como envío gratis. El 1/dic, llamadas directas autenticadas a G6 devolvieron precio `79.90 PEN` y disponibilidad `SUFICIENTE` (sin cantidad exacta), ambas HTTP 200. | **Parcial.** No hay cotización real de Despacho ni snapshot comercial conjunto y autoritativo. El retest del checkout por BFF local el 2/dic terminó HTTP 503 antes de registrar respuesta/correlación de G6; por tanto, no verificó precio/disponibilidad desde ese flujo integrado. En la prueba G5 acordada envío/cotización seguirán MOCK. |
| **F-024 · Cupón/promoción** | FE tiene cobertura local de validar, quitar beneficio y volver a cotizar. El 1/dic la evaluación directa autorizada de `ENTRENA5`, con `customer_ref` de sesión humana, respondió HTTP 200: S/79.90 − S/3.99 = S/75.91; no consumió cupón. | **Parcial; no integrado ni ejercitado de punta a punta en Checkout.** La operación G6 fue una evaluación aislada, no una compra. Faltan conectar/probar la UI/BFF con esa operación y validar consumo/liberación y errores bajo el contrato acordado. No reutilizar la autorización de una sola llamada para repetirla. |
| **F-025 · Preparación/revalidación** | Hay pruebas FE y BE con dobles y PostgreSQL desechable. BE [#457](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/457) añade regresión para conservar `PREPARED` tras lectura G6; fue fusionada y promovida a `main` por [#471](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/471). La disponibilidad G6 directa fue no reservante (`binding=false`). | **Parcial.** La prueba G5 usa fixture aprobado y revalidación MOCK; no hay recorrido integrado desplegado que acredite cambios de carrito/precio/stock, vigencia, timeout y recuperación contra proveedores. `PREPARED` no es pedido, pago ni reserva. |
| **F-026 · Crear pedido** | BE [#366](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/366) incorporó preparación G5 detrás de flags/fail-closed y con pruebas offline. Jim reportó el 26/nov un alta REAL y lectura del pedido en Ventas para el titular; cotización y revalidación de ese caso fueron MOCK. BE [#383](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/383)/[#402](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/402) aportan regresión PostgreSQL local con Ventas MOCK (incluida persistencia/recuperación idempotente). | **Parcial; evidencia REAL reportada, no repetida independientemente en el corte.** La prueba nueva de ventana sigue pendiente. Falta cotejar payload/total, clave, recuperación ante resultado incierto y no duplicación con G5; no extrapolar el resultado MOCK de CI a Ventas REAL. |
| **F-027 · Confirmar pedido** | Jim reportó que Ventas alcanzó `PAGADO` para el mismo pedido del 26/nov y que se leyó desde el BFF. FE cubre en fixtures que `SUBMITTED`/`CREADO` no sean éxito y solo se confirme con `PAGADO`; BE [#383](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/383)/[#402](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/402) cubren estados/recuperación local. | **Parcial; `PAGADO` REAL reportado, no segunda lectura independiente ni UI de producción verificadas.** En la ventana falta cotejar estado e historial con G5 y verificar la visualización del resultado y la recuperación en el SHA desplegado. |
| **F-033/F-034 · C-001** | [#395](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/395) fue aprobada y fusionada a `develop`; [#471](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/471) promovió el backend a `main` (`79f7d506…`). La implementación QA valida `PAGADO` del mismo pedido, deduplicación lógica y envío Brevo; la PR reporta 65 pruebas dirigidas y PostgreSQL/CI con dobles. Mailpit y capturas Gmail/Outlook prueban render de mensajes sintéticos, no envío desde el pedido. | **Parcial; correo REAL no acreditado.** El deploy Render de #471 fue reportado `live` y `/live` dio HTTP 200 a las 19:59Z; la verificación de salud realizada para este corte expiró a los 20 s y no se reintentó, así que el estado actual no queda reconfirmado. No hay recepción de C-001 en buzón QA asociada a un pedido real ni evidencia de `SENT/FAILED` de esa corrida. |

### 5.2 Integración G6 y alcance de la ventana G5

| Frente | Evidencia y clasificación | Límite actual |
| --- | --- | --- |
| **G6 — precio** | Llamada directa autenticada, 1/dic: HTTP 200 para `ADI-ENT22-AZU-M`, precio regular 79.90 PEN, `price_version=1`; correlación request/response coincidente. Evidencia local: `G1-Marketplace-Backend-h5-g6-adapters/docs/evidencias/H5/g6-checkout/2026-12-01-real-checkout-evaluation.json`. | Prueba externa de una operación/SKU; no demuestra que el checkout completo ni su despliegue estén integrados. |
| **G6 — disponibilidad** | Llamada directa autenticada, 1/dic: HTTP 200, `SUFICIENTE`, `binding=false`, `available_quantity=null`; sin reserva. | No acredita cantidad exacta, reserva ni persistencia de inventario. |
| **G6 — promoción** | Evaluación autorizada directa, 1/dic: HTTP 200 con cupón y `customer_ref` humano; descuento 3.99 PEN, resultado 75.91 PEN; no consumió el cupón. Hubo 503 anteriores, luego diagnosticados como timeout, y una llamada posterior exitosa. | No hubo consumo ni compra; la autorización de repetición quedó consumida. |
| **G6 desde UI/BFF** | En el retest local del 2/dic, `/checkout` llamó `POST /api/checkout/quotes`; BFF respondió 503 en 219 ms. La evidencia no registró llamada/respuesta/correlación upstream, y no pudo determinar si falló token, transporte o G6. | **Retest fallido/no concluyente; no es prueba exitosa ni permite atribuir el fallo a G6.** No se reintentó. Artefacto local no versionado junto a esta matriz: `2026-12-02-checkout-g6-readonly-retest-503.json`. |
| **Ventana G5/C-001** | El protocolo acordado cubre un positivo nuevo hasta `PAGADO` y un negativo `ANULADO / PAGO_NO_COMPLETADO`; G5 aporta estado/historial/transacción y G1 estado/recepción del correo. Leo indica que estamos a la espera de G5. | **Sin resultado de ventana registrado todavía.** Usar Ventas/G7 reales en la cuenta autorizada; catálogo/precio de fixture, cotización y revalidación de inventario MOCK; un SKU, cantidad 1, sin cupón. GO abre la ventana; el preflight debe aprobarse antes de crear el positivo. Esperar confirmación de G5 de rechazo antes del negativo. No llamar al endpoint de pasarela reservado a G5. |

### 5.3 Código, ramas y despliegue

- **Frontend:** GitHub `main` está en `7d8766e067217248ed8f2e6d1ebec56be0e1c374` (merge [#212](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/212)); [#162](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/162) (UX V-011–V-014, capturas desktop/mobile con fixtures y aprobación/revisión) y [#204](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/204) (cotización G6 read-only, distingue MOCK/BFF y bloquea continuar a pago) están fusionadas en `develop` antes de esa promoción. El sitio `https://g1-marketplace-frontend.vercel.app/checkout` respondió HTTP 200 en este corte. Leo informa que Production ya apunta a `main`, pero no hay verificación independiente del SHA activo de Vercel; el workflow #46933750909 utilizó hook y omitió cotejarlo. **HTTP 200 no demuestra SHA.**
- **Backend:** GitHub `main` está en `79f7d50661f1d2280f3164855ce99b08b77f5c2e` (merge release #471), que incluye #395 (C-001), #457 (preparación/read-only G6) y el trabajo de Checkout previo. En CI de ese SHA, tres runs terminaron `success`; el workflow separado **“Deploy producción (aprobación manual)”** [46922413806](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/actions/runs/46922413806) sigue `pending`. Aparte, el registro operativo reportó un deployment Render `live` con ese SHA y HTTP 200 de `/live` a las 19:59Z; el probe posterior de esta actualización expiró a los 20 s. No asumir que el workflow manual y el autodeploy de Render son el mismo gate. No se hizo una compra ni un envío de correo en esta comprobación.
- **Copias locales:** varios clones de Backend/Frontend están en ramas de tarea y con HEAD de noviembre, no al día con `main`; no se usaron como autoridad para SHAs remotos. Hay archivos locales no rastreados en la copia `G1-Marketplace-Backend-h5-g6-adapters`; las evidencias citadas allí no están publicadas/versionadas y se identifican como tales.

### 5.4 Criterio de cierre y próximo orden

1. En la ventana coordinada, confirmar SHA del frontend Production y backend/servicio de prueba, autorización de cuenta, flags efectivos y fixture; no crear pedidos si falla el preflight.
2. Ejecutar positivo nuevo y cotejar con G5 `CREADO → PAGADO`, historial y transacción; comprobar una sola entrega lógica C-001 y recepción en buzón QA. Después del aviso de G5, ejecutar negativo y cotejar `ANULADO / PAGO_NO_COMPLETADO` y ausencia de C-001.
3. Investigar el 503 del BFF de lectura G6 sin repetir evaluación de cupón no autorizada; obtener evento/correlación sanitizados y probar precio/disponibilidad en el flujo integrado de solo lectura.
4. Para el cierre integral, añadir cotización real de Despacho y snapshot autoritativo, integrar promociones/cupones con política de consumo/liberación, y probar cambios, expiración, timeouts, idempotencia/recuperación y estados de UI. Completar revisión y evidencia propia por cada criterio de F-022–F-027 y F-034; la ventana G5 no sustituye este trabajo.

**Reglas:** C-001 se encola solo después de verificar `PAGADO` en Ventas para el mismo pedido; `CREADO`, `SUBMITTED` y `ANULADO` no lo disparan. Un fallo de correo no revierte el pedido. El GO no habilita crear pedidos antes del preflight. La solicitud `GET /live` de esta actualización expiró en 20 s; como una solicitud a Render puede despertar un servicio dormido, no se hicieron reintentos ni más probes para no alterar la ventana.
