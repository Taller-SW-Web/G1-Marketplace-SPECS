# Spec de componentes React — F-031 Reordenar una compra anterior

> Traducción técnica de las specs vigentes; no es código implementado ni aprobación de un contrato externo pendiente.

## 1. Metadatos y trazabilidad

| Campo | Valor |
|---|---|
| ID funcional | `F-031` |
| Versión / estado | `0.1.0` / En revisión |
| Fecha | 2026-10-02 |
| Funcional | [F-031](../funcional/F-031-reordenar-compra.md) |
| UI funcional | [F-031](../ui/F-031-reordenar-compra.md) |
| Contrato API | [F-031](../contrato-api/F-031-reordenar-compra.md) |
| Entregables visuales | [V-016](../ui/vistas/V-016-detalle-reordenado.md), [O-008](../ui/overlays/O-008-resultado-reordenado.md) |
| Base transversal | [Arquitectura React](ARQUITECTURA-REACT.md), [DS-001 v0.2.0](../ui/DS-001-sistema-diseno-marketplace.md) |
| Stack | React + TypeScript + Next.js App Router (PO, 2026-10-10); FE main@ec1acfb observado el 18/10: Next.js 16.4.1, React 19.3.1 y TypeScript 5.9.3 con lockfile; kit global pendiente de DS-OPEN-03. Es corte de código, no aprobación de esta spec |
| Responsables de implementación | Asignación del PO en [plan F-031](../../plan/funcionalidades/F-031-reordenar-compra.md); no reemplaza el reparto de mockups |
| Iteración objetivo | Sprint 5, sujeto a puertas de entrada y capacidad confirmada |

## 2. Rutas y pantallas

| Ruta / superficie | Acceso | Composición |
|---|---|---|
| `/mis-pedidos/{orderId} (reordenar)` | Pedido propio + JWT | `ReorderAction` + `ReorderResultDialog` |

Los enlaces de vistas/overlays definen todos los frames y variantes; no crear un nuevo ID V para un estado de la misma pantalla. Desktop y mobile siguen dentro del alcance; consultar frames y estados vigentes en las specs UI enlazadas. Mobile no se simula reduciendo el desktop.

## 3. Árbol de componentes

```text
Layout de ruta → límite público/privado correspondiente
├── ReorderAction
└── ReorderResultDialog
    └── Feedback accesible compartido según estado
```

El contenedor coordina transporte/estado; los componentes presentacionales no llaman servicios externos ni contienen reglas de descuento, stock o autorización.

## 4. Contratos de componentes

| ID / componente | Responsabilidad | Props tipadas (propuesta) | Eventos |
|---|---|---|---|
| `CMP-F031-001` · `ReorderAction` | Agregar productos al carrito, no crear nueva orden. | `orderId: string; busy: boolean` | onReorder() |
| `CMP-F031-002` · `ReorderResultDialog` | O-008 separa agregadas, ajustadas y no disponibles. | `added: ReorderedLine[]; adjustments: ReorderAdjustment[]; opened: boolean` | onViewCart(); onClose() |

Los nombres de DTO y drafts son contratos TypeScript de implementación, no nuevos campos de la API. Su estructura se deriva exclusivamente del contrato enlazado; aplicar las convenciones de tipos de [ARQUITECTURA-REACT](ARQUITECTURA-REACT.md#3-tipos-y-contratos). Props con `busy` no habilitan dobles mutaciones. Eventos se invocan una vez y devuelven control al contenedor.

## 5. Estado y flujo de datos

- **Local:** Solicitud única y resultado; no precio/dirección/cupón histórico copiado.
- **Compartido:** sólo sesión no sensible, identidad del contexto y contexto transitorio del flujo; no duplicar datos remotos en stores independientes.
- **Remoto / caché:** Después de éxito invalidar cart y quote; detalle histórico no cambia.
- **Flujo específico:** Mostrar respuesta y dejar checkout explícito. Tras timeout releer cart y no repetir hasta garantía de ejecución; no sugerencias sustitutas automáticas fuera alcance.
- Cancelar o ignorar respuestas de identidad/selección anterior. No guardar cuerpos sensibles en devtools, logs o analítica. Los cachés privados se eliminan al cerrar o cambiar de sesión.

## 6. Hooks, formularios y validaciones

| Elemento | Responsabilidad | Fuente |
|---|---|---|
| `useReorder` | Orquestar el flujo descrito; presentación consume estado discriminado y callbacks | Funcional F-031, UI F-031, API F-031 |
| Adaptador tipado | Validar DTO y mapear error público; sin aceptar shape externo no homologado | Contrato API enlazado |
| Validación local | Ayuda inmediata, nunca reemplaza validación ni autorización del servidor | Reglas siguientes |

SKU revalidado por BFF, no convertir productId a SKU. El cliente conserva una clave pendiente por pedido y por sesión de pestaña en `sessionStorage`; Historial y Detalle en esa pestaña reutilizan la misma clave al reintentar, incluso después de navegar o recargar. El cliente no reintenta automáticamente. Después de un `200` confirmado elimina la clave y una acción posterior genera otro UUID v4. El servidor deduplica por titular autenticado + `orderId` + clave; la clave del cliente no sustituye la autorización. No guardar token ni datos del pedido en ese almacenamiento. El formato, el alcance y los errores están definidos en el [contrato API F-031](../contrato-api/F-031-reordenar-compra.md), cuya aprobación e integración en SPECS `main` siguen pendientes.

### Operaciones documentadas

- `POST /api/v1/orders/{orderId}/reorder`

Auth y rutas `/password` se traducen mediante el límite de integración aprobado; no se presupone que ya exista proxy BFF ni CORS habilitado. Rutas `/internal` jamás se consumen desde el navegador. Header, request y response exactos pertenecen al contrato API, no a las props.

## 7. Estados, errores y recuperación

READY → REORDERING → COMPLETE | PARTIAL | NONE_ADDED | CONFLICT | ERROR; solicitud incierta no POST automático.

- **Carga:** skeleton de la región que consulta, o progreso local de mutación; nunca datos o importes de ejemplo.
- **Vacío / no aplicable:** sólo ante respuesta válida o condición explícita; errores nunca se convierten en colección vacía, precio cero o stock agotado.
- **Error:** mensaje público y recuperación específica del flujo; errores de campo se asocian a su control. Conservar valores no sensibles cuando sea seguro.
- **Éxito:** se deriva de la respuesta confirmada y actualiza sólo los recursos indicados; no usar navegación, color o cierre del modal como prueba de persistencia.
- **Reintentos:** lecturas acotadas/manuales; mutaciones no se repiten automáticamente si el contrato no garantiza idempotencia. `401` limpia datos privados y ofrece retorno interno seguro.

## 8. Accesibilidad, responsive y pruebas previstas

- Aplicar DS-001: etiquetas visibles, orden semántico, foco visible, controles de 44 px, contraste AA y movimiento reducido. No anidar botones de favoritos dentro de enlaces de tarjeta.
- Anunciar progreso/resultado sin duplicar anuncios; error de campo con `aria-describedby`, feedback con `status`/`alert` según severidad.
- Modal/drawer: nombre accesible, foco atrapado cuando modal, cierre permitido según spec y retorno a un elemento existente. Tras eliminar, foco a siguiente elemento/título.
- Probar desktop y, cuando estén listos los frames, mobile con teclado, zoom/reflow y sin depender de hover. Si es correo: HTML/texto legible sin imágenes/scripts, no aplicar roles de app interactiva.

| Caso técnico | Verificación mínima |
|---|---|
| `RC-F-031-01` | agotado excluido con razón. |
| `RC-F-031-02` | resultado parcial conserva elegibles. |
| `RC-F-031-03` | sin añadidos no éxito falso. |
| `RC-F-031-04` | doble click no repetir y timeout no auto retry. |
| `RC-F-031-05` | Timeout o pérdida de respuesta seguida de navegación entre lista y detalle conserva la misma clave; tras resultado confirmado, la siguiente acción usa una clave nueva. |
| Estados UI | Render y transición de cada estado de la sección 7 y de la spec visual relacionada. |
| Transporte | Fixture de éxito, vacío/no aplicable, validación, autorización, conflicto, timeout y fallo externo que realmente correspondan al contrato. |
| Accesibilidad | Teclado/foco, nombre de controles, anuncios y contraste; pruebas automáticas más revisión manual. |

Pruebas de componentes con mocks del contrato Marketplace; pruebas reales del adaptador externo sólo al cerrar la homologación aplicable. Una demo con mocks no acredita integración real.

## 9. Criterios de aceptación técnica

- [ ] `RC-F-031-CONTRATO`: props, callbacks, DTO y operaciones respetan las specs enlazadas sin campos/endpoints inventados.
- [ ] `RC-F-031-ESTADOS`: todos los estados aplicables tienen render, transición, foco y prueba, incluidos vacíos y errores.
- [ ] `RC-F-031-DATOS`: autorización en servidor, caché aislada por sesión y ninguna persistencia de datos externos o secretos prohibidos.
- [ ] `RC-F-031-PRUEBAS`: casos de la sección 8 pasan y quedan evidencias vinculadas a las tareas.
- [ ] `RC-F-031-INTEGRACION`: condiciones de entrada resueltas y prueba de contrato externa aprobada antes de habilitar el flujo real.

## 10. Condiciones pendientes y límites de implementación

I-01/I-03 y garantía reintento reordenado.

Estos pendientes no se resuelven inventando rutas ni comportamiento. El [registro de decisiones](../../plan/DECISIONES-Y-BLOQUEOS.md) separa las soluciones locales propuestas de las confirmaciones externas. Se puede diseñar, construir componentes puros y probar mocks sin activar una integración bloqueada.

