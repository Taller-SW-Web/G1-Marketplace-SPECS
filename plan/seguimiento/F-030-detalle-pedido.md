# Tareas y seguimiento — F-030 Visualizar detalle de pedido

Versión 0.1.0 · Planificación inicial · F-030 no está implementada por estos documentos.

## Fuente y control

- [Plan F-030](../funcionalidades/F-030-detalle-pedido.md); [iteración S3](../iteraciones/S03-semanas-12-13.md).
- [Funcional](../../SPECS/funcional/F-030-detalle-pedido.md), [UI](../../SPECS/ui/F-030-detalle-pedido.md), [API](../../SPECS/contrato-api/F-030-detalle-pedido.md), [React](../../SPECS/componentes-react/F-030-detalle-pedido.md).
- [Reglas del seguimiento](README.md), [pruebas/DevSecOps](../DEVSECOPS-Y-PRUEBAS.md), [gates](../DECISIONES-Y-BLOQUEOS.md).
- Responsable asignado por el PO: **Fernando Saire**; revisor principal: **Jim Segovia** según la [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md). Estimación base fijada en la matriz; ejecución y evidencia pendientes. La semana objetivo es académica, no fecha de calendario.
- Mock y real se reportan por separado. QA local puede avanzar con fixtures; QA real requiere INT. Evidencia inicial pendiente, no pruebas ejecutadas.

## Corte de seguimiento — 27/11/2026

Este corte actualiza la trazabilidad a partir de GitHub, los documentos de contrato y artefactos locales consultables. El estado de una issue se informa aparte de lo que el código o las pruebas permiten comprobar. Las notas H4 del 03–04/11 que siguen abajo son registros históricos: no fijan SHA y no son evidencia de integración real ni de despliegue.

### Contexto y alcance por etapa

F-030 resuelve que una persona compradora pueda consultar el detalle histórico de un pedido propio sin recalcular precios desde el catálogo ni exponer datos personales completos. El detalle previsto reúne estado/fechas, líneas y precios históricos, total, hitos y una ubicación de entrega resumida. H4 cubría implementación y pruebas G1 con datos locales; el cierre base S03 conserva el tramo de integración y validación intermodular REAL. El cierre integral requiere además QA funcional y de seguridad; la asignación o una prueba con fixtures no satisface esos gates.

El contrato describe `GET /api/v1/orders/{orderId}` autenticado; el BFF consulta G5 `GET /api/v1/pedidos/{pedidoId}`. El acceso ajeno y el inexistente deben ser indistinguibles para el cliente (respuesta neutral `404 ORDER_NOT_AVAILABLE`). El detalle usa snapshots históricos; no debe actualizar precios con G6. La fuente consultada publica total y precio/cantidad por línea, pero no subtotal, descuentos ni envío autoritativos: no derivar ni inventar esos campos. La proyección excluye calle, referencia, documento, identificadores de contacto y datos completos de email/teléfono.

| Fuente o tarea | Estado GitHub al corte | Avance/evidencia comprobable y límite |
|---|---|---|
| [#152 DOC](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/152) | Abierta, asignada a `saire22`, 0 comentarios; sin PR específico localizado. | Esta actualización documental es trabajo local de seguimiento; aún no tiene revisión independiente. No acredita cierre de la función. |
| [#149 BE](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/149) | Abierta, asignada a `saire22`, 0 comentarios. | Su DoD pide DTO/validación/errores/ownership con fixtures y deja el adaptador REAL condicionado a gates. Hay código y evidencia local histórica abajo, pero los registros 03–04/11 no indican SHA ni prueban el estado actual de cada criterio. |
| [#150 INT](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/150) | Abierta, asignada a `saire22`, 0 comentarios; estado de origen bloqueado. | Bloqueo explícito I-03. La PR #364 referencia #150, pero no lo cierra; su propio texto deja la validación A/B desplegada pendiente. |
| [#75 FE](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/issues/75) | Abierta, asignada a `saire22`, 0 comentarios. | La [PR FE #173](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/173) está fusionada en `develop` y la descripción refiere #75 y #152. Reporta 26 pruebas focales locales, detalle resumido y neutralidad 403/404; deja A/B y el mismo pedido `DESPACHADO` pendientes de validación con Backend. No acredita aquí todos los requisitos de la vista ni cierre REAL. |
| [#76 QA funcional](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/issues/76) | Abierta, asignada a `saire22`, 0 comentarios; sin reporte específico localizado. | El registro H4 menciona pruebas MOCK/fixtures y E2E con fixtures, pero no está vinculado a un SHA. No acredita matriz completa, revisión, ejecución REAL ni despliegue. |
| [#151 QA seguridad](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/151) | Abierta, asignada a `saire22`, 0 comentarios; sin reporte específico localizado. | La documentación H4 describe exclusiones y respuesta neutral, pero no aporta aquí scans vigentes ni DAST; no afirmar completada la evidencia de seguridad. |

### Implementación y evidencia consultable

- **Histórico local H4, MOCK:** las entradas del 03–04/11 describen endpoint BFF, snapshot/proyección, respuesta neutral, UI y suites locales. Son evidencia registrada en su momento, pero sin SHA reproducible en esas entradas. `ORDERS_SOURCE=unconfigured` y la integración con Ventas estaba apagada. No presentar esos resultados como una nueva corrida ni como estado actual verificado.
- **BE / PR #364:** [PR #364](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/364) está merged; head `5118873ce24195eec35d1b76ef81a0fabec06340`, merge `9eabf0bb665fc4afb01387f8c4ae52a553de895a` (26/11/2026). Su descripción informa typecheck, 681 pruebas de cobertura y 16 casos HTTP de pedidos ejecutados localmente, y deja pendiente la validación A/B desplegada. En el worktree local `backend-142-historial-ventas`, la rama `feat/142-historial-ventas` apunta al head citado y contiene provider G5 y pruebas; su E2E incluye fixture de detalle propio y acceso ajeno. Esta inspección de archivos no es una nueva corrida de pruebas ni evidencia REAL de G5.
- **FE / PR #173:** [PR #173](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/173) está fusionada en `develop`, head `ef47186ca599dbaf032a0da15d791b29ca199656`, merge `2301ab1fc4fd4600c1cbf5713a769b7c4a15a041`; su descripción refiere #75/#152 y reporta 26 pruebas focales locales. El diff incluye rutas BFF de detalle/seguimiento con sesión, `OrderDetailContainer`, resumen del pedido y casos 403/404 neutrales. El texto de la PR deja la validación A/B y `DESPACHADO` del mismo pedido QA pendiente con BE #364/#365. Esto no demuestra integración real ni cierre de todas las expectativas de #152.
- **Relación precisa con issues:** el cuerpo de #150 incluye a #142 como dependencia y el cuerpo de PR #364 menciona explícitamente `Refs #142 #146 #150`; por eso se registra como integración relacionada con #150, sin atribuirla a #152, #149, #151, #75 o #76. La fusión de PR tampoco cambia por sí sola los estados de esas issues.
- **Frontend / rama local:** en `frontend-features-fernando`, rama `feat/f028-f035-fernando-frontend`, HEAD `f555110bea7cdeb6eb49b9f840c10f1a6ee13af1`, se localizaron el contenedor de detalle, pruebas de componente y E2E. Esta rama difiere del develop vigente y no se toma como una prueba integrada en develop; no se inspeccionó ni ejecutó de nuevo en este corte.

### Especificaciones, UI y decisiones

- F-030 funcional y contrato API definen pedido propio, snapshots históricos, minimización de datos y respuesta neutral ante pedido ajeno/inexistente. La integración y la autorización real siguen sujetas a I-03.
- La especificación React F-030 y la vista [V-016](../../SPECS/ui/vistas/V-016-detalle-reordenado.md) figuran **En revisión**; el enlace Figma de V-016 está **Pendiente**. Por tanto, no se declara aprobada la presentación visual ni la discrepancia de desglose (`V-016-OPEN-05`).
- La decisión de contrato vigente no autoriza a completar el desglose de subtotal/descuentos/envío con cálculos propios. Resolver esa discrepancia con G5/Producto antes de prometer esos importes en UI.

### Pendientes y liberación

1. Resolver/documentar I-03 y ejecutar validación autorizada de autorización A/B y contrato con G5; no usar credenciales no confirmadas ni concluir por mocks. Esto mantiene #150 bloqueada.
2. Completar y registrar QA propio de #76 y #151 con SHA, comandos, ambiente, casos y resultados. Las issues siguen abiertas y no se localizó un reporte específico para ellas en el material revisado.
3. Alinear o aprobar React/V-016 y resolver el enlace Figma pendiente y `V-016-OPEN-05` antes de certificar UI/desglose.
4. Ejecutar la revisión independiente y el cierre documental de #152 solo cuando la trazabilidad tenga referencias reproducibles. Falta además evidencia de despliegue para el cierre S03.

No se cambió código, issue, PR ni estado remoto. Revisión de fuentes: issues Backend #149/#150/#151/#152 y Frontend #75/#76, contratos y specs locales de F-030, worktrees BE/FE señalados arriba y descripción de PR #364. Los clones principales no se modificaron.

## Corte planificado de H4

**Implementación y pruebas G1 en H4; cierre intermodular posterior.** Implementar detalle FE+BFF de pedido propio y estados/errores, con pruebas de ajeno y acceso neutral; usar snapshot G5, sin refrescar importes históricos con G6. Cierre S03.

**Cierre base:** S03, semanas 12–13; implementación y pruebas propias comienzan en H4. Disponibilidad sin restricción horaria por decisión del PO. Las entregas «local» o «con dobles» son etapas del mismo TASK, no cierres de INT. DOC prepara desde specs y QA ejecuta casos propios antes de INT; el cierre completo conserva dependencias/DoD. [Alcance H4](../ALCANCE-H4-PRODUCTOS-SEGURIDAD.md). Los estados no cambian al replanificar.

| Nivel de evidencia | Registro del corte de esta F |
|---|---|
| Diseñado | Specs enlazadas arriba; añadir revisión del flujo/contrato/frame concreto de H4. Su existencia no acredita aprobación de todas las discrepancias |
| Implementado con datos de prueba | Enlazar commit FE/BE, fixture explícito, comando y resultado positivo/negativo. Recuperar evidencia del código existente antes de certificar cobertura completa |
| Integrado con otro módulo | Pendiente de evidencia por operación: proveedor/versión, entorno, auth, request/response REAL, negativos y traza; respetar gates de esta F |
| Probado en el despliegue | Pendiente: URLs/SHAs/run CI-CD y caso desde web/API desplegada con revisión independiente. No inferir de prueba local ni de provider directo |

La actualización del 19/10/2026 cambia planificación, no estados de ejecución ni aprobación de gates. Registrar aquí evidencia concreta a medida que exista, sin calificar todo el bloque por una sola prueba.

## Tablero

| ID | Área | Responsable | Revisor | Prioridad | Depende de | Semana objetivo | Estado |
|---|---|---|---|---|---|---|---|
| TASK-F030-FE-001 | Frontend | Fernando Saire | Jim Segovia | P0 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F030-BE-001 | Backend | Fernando Saire | Jim Segovia | P0 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F030-INT-001 | Integración | Fernando Saire | Jim Segovia | P0 | TASK-F030-BE-001 + I-03 + TASK-F028-INT-001 | 11 local H4; 13/S03 REAL | Bloqueado |
| TASK-F030-QA-001 | QA funcional | Fernando Saire | Jim Segovia | P0 | TASK-F030-FE-001 + TASK-F030-BE-001 | 11 local H4; 13/S03 REAL | Pendiente |
| TASK-F030-QA-002 | QA seguridad / DevSecOps | Fernando Saire | Jim Segovia | P0 | TASK-F030-FE-001 + TASK-F030-BE-001 + TASK-TRANS-S02-OPS-002 (local H4); TASK-TRANS-S03-OPS-002 (cierre posterior) | 11 local H4; 13/S03 REAL | Pendiente |
| TASK-F030-DOC-001 | Documentación | Fernando Saire | Jim Segovia | P0 | H4 diseño/implementación: specs y pruebas locales; cierre completo: TASK-F030-INT-001 + TASK-F030-QA-001 + TASK-F030-QA-002 | 11 local H4; 13/S03 REAL | Pendiente |

Referente de BD: Fernando Saire para este bloque, con revisión de Jim Segovia; Andres mantiene soporte transversal de migraciones. Ver [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md).

## Trabajo, Definition of Done y evidencia

### TASK-F030-FE-001

- **Trabajo:** Implementar OrderDetailContainer, HistoricalOrderLines, OrderStateTimeline y todos los estados de React/UI.
- **Terminado cuando:** Props/eventos tipados, estado específico, sin requests internos navegador; desktop/mobile aplicables y casos de spec React cubiertos.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F030-BE-001

- **Trabajo:** Autorizar detalle en Ventas, devolver snapshots históricos mínimos y neutralizar 403/404 sin filtrar existencia.
- **Terminado cuando:** DTO, validación, errores y ownership probados con fixtures; transacciones/versiones donde aplica. Adaptador real no activado si gate externo sigue abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F030-INT-001

- **Trabajo:** Homologar y probar integración real y condiciones: I-03; no sólo fixture.
- **Terminado cuando:** Contrato/configuración y gates enlazados, pruebas positivas/negativas y timeout autorizadas pasan; evidencia distingue sandbox de mock.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Falta cierre documentado de I-03. Contrato/configuración y prueba enlazados antes de cambiar a En progreso.

### TASK-F030-QA-001

- **Trabajo:** Probar precio histórico invariable si catálogo cambia; pedido ajeno neutral; sin tracking no CTA falso; timeline comprensible lector; incluir cada estado visual y transición documentada.
- **Terminado cuando:** Casos unitarios/componentes/API y E2E aplicables pasan con evidencias; pruebas mock y reales etiquetadas. Hallazgos corregidos/reprobados.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F030-QA-002

- **Trabajo:** 404 neutral para pedido ajeno, documento / tarjeta / email completo excluidos.
- **Terminado cuando:** Negativos de seguridad pasan en entorno propio/autorizado, scans SAST/SCA/secrets y DAST aplicable adjuntos sin secretos. Sin hallazgo crítico/alto explotable abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F030-DOC-001

- **Trabajo:** Actualizar trazabilidad specs↔implementación↔pruebas, enlaces Figma y decisiones resueltas; documentar operación/errores relevantes.
- **Terminado cuando:** Fuentes vigentes coherentes, evidencias reales y revisión independiente; no marcar funcionalidad terminada con integración pendiente.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.


## Registro de revisión

| Fecha/semana | Cambios de estado | Evidencia / bloqueo / decisión | Revisó |
|---|---|---|---|
| Semana 6, preparación | Creación de tareas; sin ejecución | Specs y plan elaborados; integración pendiente donde se indica | Revisión humana pendiente |

Actualizar filas existentes; no crear un segundo conjunto de tareas por variante desktop/mobile ni por cada estado visual. Si hace falta dividir una tarea, conservar ID padre y crear sufijo incremental con alcance/existencia verificable.
## Actualización de trazabilidad — 2 de diciembre de 2026

Este corte actualiza el estado del documento del 27/11. Distingue la implementación integrada, las evidencias locales y la integración real pendiente.

| Tarea | Estado en GitHub | Avance comprobado al corte | Pendiente / límite |
|---|---|---|---|
| Backend #149 — implementación | Abierta | `develop` contiene `GET /api/v1/orders/{orderId}` y autorización del pedido mediante el proveedor. Backend #364 está fusionada y conecta historial/detalle con Ventas. | La issue #149 sigue abierta; comprobar su DoD y evidencia específica antes de cerrarla. |
| Backend #150 — integración | Abierta | Backend #364 está fusionada con configuración y llamadas al proveedor G5. | Su descripción deja pendiente la validación A/B desplegada; I-03 sigue bloqueando el cierre real. |
| Backend #151 — QA seguridad | Abierta | Backend #465 está fusionada; registra respuesta neutral para pedido ajeno/inexistente y evidencia local/DAST. | La descripción de #465 deja SAST por confirmar; el merge no cierra #151 ni acredita prueba en despliegue. |
| Backend #152 — documentación | Abierta | Este corte actualiza la trazabilidad SPECS de F-030. | Requiere revisión independiente; no cierra implementación, QA o integración. |
| Frontend #75 — implementación | Abierta | Frontend #173 está fusionada y conecta historial, detalle y seguimiento con sesión; su PR reporta 26 pruebas locales focales y errores 403/404 neutrales. | La propia PR deja pendiente la validación A/B y el mismo pedido `DESPACHADO` con Backend. El merge no cierra #75. |
| Frontend #76 — QA funcional | Abierta | No se localizó una PR específica para #76 en las PR recientes de Fernando. | Falta evidencia QA específica y revisada para los criterios del issue; no atribuirle pruebas de #173. |

En `main`, la spec React F-030 y la vista V-016 siguen en revisión; el enlace Figma de V-016 continúa pendiente. La validación con fixtures/local no demuestra acceso autorizado en el G5 desplegado ni cierra I-03.
