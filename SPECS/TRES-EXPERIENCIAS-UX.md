# Tres propuestas de experiencia de usuario — Marketplace
> Guía para Sebastián Matías Malca Agüero. Referencias a la documentación local de `G1-Marketplace-SPECS`; fecha: 2026-10-02.

Las tres mejoras son **favoritos**, **reordenar productos de una compra anterior** y **evaluación postentrega**. No son tres pantallas independientes: cada propuesta reúne funcionalidades y recursos visuales del catálogo vigente.

Las especificaciones son la fuente del comportamiento. Este resumen no aprueba pendientes ni cambia el reparto. Se puede diseñar primero desktop; las variantes mobile siguen dentro del alcance y se completarán después.

## 1. Favoritos: guardar productos y retomarlos después

**Aporte UX:** conservar productos de interés, recuperarlos sin buscarlos nuevamente y moverlos al carrito cuando el usuario decida comprar.

### Specs relacionadas

- **F-021:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-021-mover-carrito-favoritos.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-021-mover-carrito-favoritos.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-021-mover-carrito-favoritos.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-021-mover-carrito-favoritos.md).
- **F-036:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-036-agregar-favorito.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-036-agregar-favorito.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-036-agregar-favorito.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-036-agregar-favorito.md).
- **F-037:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-037-visualizar-favoritos.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-037-visualizar-favoritos.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-037-visualizar-favoritos.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-037-visualizar-favoritos.md).
- **F-038:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-038-quitar-favorito.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-038-quitar-favorito.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-038-quitar-favorito.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-038-quitar-favorito.md).
- **F-039:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-039-mover-favorito-carrito.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-039-mover-favorito-carrito.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-039-mover-favorito-carrito.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-039-mover-favorito-carrito.md).

### Vistas relacionadas

- [V-009 — Favoritos](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-009-favoritos.md): vista principal de la propuesta; lista guardada, vacío, producto no disponible, quitar y mover al carrito.
- [V-005 — Inicio](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-005-inicio.md), [V-006 — Catálogo](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-006-catalogo-resultados.md) y [V-007 — Ficha del producto](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-007-ficha-producto.md): permiten guardar mediante el corazón. La ficha también permite seleccionar la variante cuando es necesaria.
- [V-008 — Carrito](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-008-carrito.md): permite mover un ítem a favoritos y recibe los productos trasladados desde favoritos.

### Overlays y material visual

- [O-003 — Autenticación requerida](../repositories/G1-Marketplace-SPECS/SPECS/ui/overlays/O-003-autenticacion-requerida.md): iniciar sesión conservando el retorno/intención cuando la acción exige autenticación.
- [O-006 — Deshacer eliminación](../repositories/G1-Marketplace-SPECS/SPECS/ui/overlays/O-006-deshacer-eliminacion.md): feedback con acción para deshacer al quitar un favorito.
- [O-010 — Alertas y feedback global](../repositories/G1-Marketplace-SPECS/SPECS/ui/overlays/O-010-alertas-feedback-global.md): confirmación de guardado/movimiento, error e indisponibilidad.
- Recursos gráficos: corazón sin guardar/guardado, `ProductCard` y `FavoriteCard`, imágenes de producto, etiquetas de disponibilidad, skeleton de tarjetas, ilustración o composición de estado vacío y feedback accesible.
- Diseñar estados de guardado en curso/confirmado/error; favoritos con contenido/vacío/no disponible; traslado en curso/exitoso/error y variante requerida. Los estados deben usar texto e iconos, no solamente color.
- **Reparto:** Sebastián tiene `V-008`, `V-009` y `O-006`; las acciones en inicio, catálogo, ficha y los overlays compartidos se coordinan con sus responsables. Ver [Paquete de Sebastián](../repositories/G1-Marketplace-SPECS/SPECS/ui/reparto/PAQUETE-SEBASTIAN.md).

**Regla importante:** un favorito guarda el producto, no inventa talla/color. Si exige variante, se conduce a la ficha; mover al carrito sólo retira el favorito cuando la operación se confirma.

## 2. Reordenar: recuperar productos de una compra anterior

**Aporte UX:** reducir el esfuerzo de volver a buscar y agregar productos ya comprados, explicando qué puede añadirse hoy y qué cambió.

### Specs relacionadas

- **F-031:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-031-reordenar-compra.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-031-reordenar-compra.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-031-reordenar-compra.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-031-reordenar-compra.md).
- **F-030:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-030-detalle-pedido.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-030-detalle-pedido.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-030-detalle-pedido.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-030-detalle-pedido.md).
- **F-028:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-028-historial-pedidos.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-028-historial-pedidos.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-028-historial-pedidos.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-028-historial-pedidos.md).
- **F-019:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-019-visualizar-carrito.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-019-visualizar-carrito.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-019-visualizar-carrito.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-019-visualizar-carrito.md).
- `F-031` es la mejora principal; `F-028`, `F-030` y `F-019` son soporte de acceso, contexto y destino.

### Vistas relacionadas

- [V-016 — Detalle y reordenado](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-016-detalle-reordenado.md): superficie principal; muestra el pedido anterior y el CTA **“Agregar productos al carrito”**.
- [V-015 — Historial de pedidos](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-015-historial-pedidos.md): punto de entrada para elegir la compra anterior.
- [V-008 — Carrito](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-008-carrito.md): destino para revisar los productos añadidos y continuar la compra.

### Overlays y material visual

- [O-008 — Resultado de reordenado](../repositories/G1-Marketplace-SPECS/SPECS/ui/overlays/O-008-resultado-reordenado.md): presenta productos agregados, cantidades ajustadas y productos no disponibles.
- [O-010 — Alertas y feedback global](../repositories/G1-Marketplace-SPECS/SPECS/ui/overlays/O-010-alertas-feedback-global.md): errores técnicos y avisos que no representan un resultado confirmado.
- Recursos gráficos: tarjeta de pedido, lista de líneas con imagen/SKU/cantidad, CTA ocupado, iconos y etiquetas para agregado/ajustado/no disponible, comparación de cantidad solicitada y confirmada.
- Diseñar resultado completo, parcial, con ajustes y ninguno agregado; incluir listas extensas y acción **“Ver carrito”** sólo cuando haya productos agregados.
- **Reparto:** Diego tiene `V-015`, `V-016` y `O-008`; Sebastián es revisor y coordina el destino `V-008`. Ver [Paquete de Diego](../repositories/G1-Marketplace-SPECS/SPECS/ui/reparto/PAQUETE-DIEGO.md).

**Regla importante:** reordenar agrega al carrito; no crea un pedido ni confirma una compra. Se usan disponibilidad y condiciones actuales, sin recuperar automáticamente precios, cupones o direcciones históricos. No ofrecer reintentos automáticos que puedan duplicar cantidades.

## 3. Evaluación postentrega: escuchar cómo fue la experiencia

**Aporte UX:** permitir una evaluación rápida y no invasiva de un pedido entregado, con motivos según la respuesta y comentario opcional.

### Specs relacionadas

- **F-040:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-040-evaluacion-postentrega.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-040-evaluacion-postentrega.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-040-evaluacion-postentrega.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-040-evaluacion-postentrega.md).
- **F-030:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-030-detalle-pedido.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-030-detalle-pedido.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-030-detalle-pedido.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-030-detalle-pedido.md).
- **F-032:** [Funcional](../repositories/G1-Marketplace-SPECS/SPECS/funcional/F-032-seguimiento-despacho.md) · [UI](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-032-seguimiento-despacho.md) · [Contrato API](../repositories/G1-Marketplace-SPECS/SPECS/contrato-api/F-032-seguimiento-despacho.md) · [Componentes React](../repositories/G1-Marketplace-SPECS/SPECS/componentes-react/F-032-seguimiento-despacho.md).
- `F-040` es la mejora principal. `F-030` y `F-032` aportan contexto del pedido y entrega; no son encuestas adicionales.
- [F-035 — UI de actualización de despacho](../repositories/G1-Marketplace-SPECS/SPECS/ui/F-035-enviar-actualizacion-despacho.md) aporta la comunicación de estado; no implica que deba diseñarse un correo nuevo para la encuesta.

### Vistas relacionadas

- [V-016 — Detalle y reordenado](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-016-detalle-reordenado.md) y/o [V-017 — Seguimiento](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/V-017-seguimiento.md): superficies previstas para invitar a evaluar un pedido entregado. La elección exacta sigue pendiente en `O-009-OPEN-04`.
- No requiere una nueva vista `V-018`: se representa mediante banner y formulario/modal sobre una vista existente.
- No se activa en el pago ni en la confirmación de compra `V-014`.

### Overlays y material visual

- [O-009 — Evaluación postentrega](../repositories/G1-Marketplace-SPECS/SPECS/ui/overlays/O-009-evaluacion-postentrega.md): banner de invitación, formulario, respuestas **Bien / Regular / Mal**, motivos contextuales, comentario opcional, enviar y **“Ahora no”**.
- [O-010 — Alertas y feedback global](../repositories/G1-Marketplace-SPECS/SPECS/ui/overlays/O-010-alertas-feedback-global.md): patrón compartido de mensajes cuando corresponda; el agradecimiento y los errores propios también están definidos dentro de `O-009`.
- Recursos gráficos: iconos/caras con etiquetas de sentimiento, controles de selección, chips o casillas para motivos, campo de comentario, estado de envío, agradecimiento y mensaje de error.
- Diseñar invitación, formulario sin selección, Bien, Regular, Mal, enviando, enviada, ya no elegible y error recuperable conservando la respuesta.
- [C-002 — Correo de actualización de despacho](../repositories/G1-Marketplace-SPECS/SPECS/ui/comunicaciones/C-002-correo-actualizacion-despacho.md): comunicación de soporte del flujo de entrega, **no un correo de encuesta**.
- **Reparto:** Diego tiene `V-016`, `V-017`, `O-009` y `C-002`; Sebastián revisa su paquete.

**Reglas importantes:** sólo aplica a un pedido propio entregado. Una respuesta negativa no crea un reclamo automáticamente. No diseñar un selector de cinco estrellas como sustituto de Bien/Regular/Mal. El catálogo definitivo de motivos, la política de descarte y la integración de elegibilidad siguen pendientes de validación.

## Fuentes comunes para diseñar y revisar

- [DS-001 — Sistema de diseño Marketplace](../repositories/G1-Marketplace-SPECS/SPECS/ui/DS-001-sistema-diseno-marketplace.md): colores, tipografía, iconografía, componentes, estados y accesibilidad.
- [Catálogo de vistas](../repositories/G1-Marketplace-SPECS/SPECS/ui/vistas/README.md) y [Catálogo de overlays](../repositories/G1-Marketplace-SPECS/SPECS/ui/overlays/README.md): IDs y ubicación de cada entregable.
- [Inventario visual y estimación](../repositories/G1-Marketplace-SPECS/SPECS/ui/INVENTARIO-VISUAL-Y-ESTIMACION.md) y [Reparto de diseño](../repositories/G1-Marketplace-SPECS/SPECS/ui/reparto/README.md): alcance y coordinación.
- En cada spec de vista/overlay, consultar **Estados y variantes**, **Frames requeridos** y **Decisiones pendientes** antes de dar el diseño por completo.
- Conservar los IDs en los nombres de frames de Figma y registrar sus enlaces en las specs correspondientes.

Este archivo es una guía para compartir; no modifica las specs ni el reparto. Los enlaces relativos funcionan desde `Pendientes por hacer` en esta copia local. Si se envía únicamente este documento, Sebastián debe consultar las mismas rutas dentro de su clon del repositorio.

