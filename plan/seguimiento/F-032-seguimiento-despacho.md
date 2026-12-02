# Tareas y seguimiento — F-032 Consultar seguimiento de despacho

Versión 0.1.0 · Planificación inicial. Este documento traza requisitos y evidencia; no acredita por sí solo que F-032 esté integrada o desplegada.

## Fuente y control

- [Plan F-032](../funcionalidades/F-032-seguimiento-despacho.md); [iteración S4](../iteraciones/S04-semana-14.md).
- [Funcional](../../SPECS/funcional/F-032-seguimiento-despacho.md), [UI](../../SPECS/ui/F-032-seguimiento-despacho.md), [API](../../SPECS/contrato-api/F-032-seguimiento-despacho.md), [React](../../SPECS/componentes-react/F-032-seguimiento-despacho.md).
- [Reglas del seguimiento](README.md), [pruebas/DevSecOps](../DEVSECOPS-Y-PRUEBAS.md), [gates](../DECISIONES-Y-BLOQUEOS.md).
- Responsable asignado por el PO: **Fernando Saire**; revisor principal: **Jim Segovia** según la [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md). La semana objetivo es académica, no fecha de calendario.
- El tablero siguiente conserva el estado del plan inicial, no el estado vivo de GitHub ni la medición actual del código. Consultar el [corte de trazabilidad del 27/11/2026](#corte-de-trazabilidad-y-evidencia-27-11-2026) para separar estado remoto, avance y límites. Mock, DB, CI y REAL se reportan por separado.

## Corte planificado de H4

**Implementación y pruebas G1 en H4; cierre intermodular posterior.** Implementar vista/BFF/adaptador de seguimiento conforme G2/G5, estados/errores y pruebas con dobles/entorno autorizado. Consulta titular y trazas reales cierran S04/H5.

**Cierre base:** S04/H5, semana 14; implementación y preparación de integración en H4. Disponibilidad sin restricción horaria por decisión del PO. Las entregas «local» o «con dobles» son etapas del mismo TASK, no cierres de INT. DOC prepara desde specs y QA ejecuta casos propios antes de INT; el cierre completo conserva dependencias/DoD. [Alcance H4](../ALCANCE-H4-PRODUCTOS-SEGURIDAD.md). Los estados no cambian al replanificar.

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
| TASK-F032-FE-001 | Frontend | Fernando Saire | Jim Segovia | P0 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F032-BE-001 | Backend | Fernando Saire | Jim Segovia | P0 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F032-INT-001 | Integración | Fernando Saire | Jim Segovia | P0 | TASK-F032-BE-001 + I-03 + I-06 + TASK-F030-INT-001 | 11 local H4; 14/S04 REAL | Bloqueado |
| TASK-F032-QA-001 | QA funcional | Fernando Saire | Jim Segovia | P0 | TASK-F032-FE-001 + TASK-F032-BE-001 | 11 local H4; 14/S04 REAL | Pendiente |
| TASK-F032-QA-002 | QA seguridad / DevSecOps | Fernando Saire | Jim Segovia | P0 | TASK-F032-FE-001 + TASK-F032-BE-001 + TASK-TRANS-S04-OPS-002 | 11 local H4; 14/S04 REAL | Pendiente |
| TASK-F032-DOC-001 | Documentación | Fernando Saire | Jim Segovia | P0 | H4 diseño/implementación: specs y pruebas locales; cierre completo: TASK-F032-INT-001 + TASK-F032-QA-001 + TASK-F032-QA-002 | 11 local H4; 14/S04 REAL | Pendiente |

Referente de BD: Fernando Saire para este bloque, con revisión de Jim Segovia; Andres mantiene soporte transversal de migraciones. Ver [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md).

## Trabajo, Definition of Done y evidencia

### TASK-F032-FE-001

- **Trabajo:** Implementar ShipmentTrackingContainer, ShipmentTimeline y todos los estados de React/UI.
- **Terminado cuando:** Props/eventos tipados, estado específico, sin requests internos navegador; desktop/mobile aplicables y casos de spec React cubiertos.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F032-BE-001

- **Trabajo:** Autorizar pedido en Ventas y leer Despacho con seguimientos:leer;202 sin tracking distinto de 503, sin PII/coordenadas.
- **Terminado cuando:** DTO, validación, errores y ownership probados con fixtures; transacciones/versiones donde aplica. Adaptador real no activado si gate externo sigue abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F032-INT-001

- **Trabajo:** Homologar y probar integración real y condiciones: I-03, I-06; no sólo fixture.
- **Terminado cuando:** Contrato/configuración y gates enlazados, pruebas positivas/negativas y timeout autorizadas pasan; evidencia distingue sandbox de mock.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Falta cierre documentado de I-03, I-06. Contrato/configuración y prueba enlazados antes de cambiar a En progreso.

### TASK-F032-QA-001

- **Trabajo:** Probar 202 distinto de503; ajeno no tracking; sin scope técnico no fallback token usuario; no mapa/PII; refresh único en vuelo; incluir cada estado visual y transición documentada.
- **Terminado cuando:** Casos unitarios/componentes/API y E2E aplicables pasan con evidencias; pruebas mock y reales etiquetadas. Hallazgos corregidos/reprobados.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F032-QA-002

- **Trabajo:** Propiedad antes Despacho, token técnico fuera bundle, respuesta sin repartidor/coordenadas.
- **Terminado cuando:** Negativos de seguridad pasan en entorno propio/autorizado, scans SAST/SCA/secrets y DAST aplicable adjuntos sin secretos. Sin hallazgo crítico/alto explotable abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F032-DOC-001

- **Trabajo:** Actualizar trazabilidad specs↔implementación↔pruebas, enlaces Figma y decisiones resueltas; documentar operación/errores relevantes.
- **Terminado cuando:** Fuentes vigentes coherentes, evidencias reales y revisión independiente; no marcar funcionalidad terminada con integración pendiente.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.


## Registro de revisión

### Avance local de H4 — 03/11/2026

En las ramas locales de Fernando se añadió la ruta de consulta `GET /api/v1/orders/{orderId}/tracking`, con respuesta mock-only: `200` con hitos públicos para el fixture `PED-MOCK-004`, `202 TRACKING_NOT_READY` para un pedido propio todavía sin despacho, `404 ORDER_NOT_AVAILABLE` neutral y `503 TRACKING_UNAVAILABLE` cuando el proveedor mock no está habilitado. Frontend añade BFF same-origin, vista `/mis-pedidos/{orderId}/seguimiento` y `ShipmentTimeline`, que recibe estado, hitos y fecha estimada públicos. No presenta mapa, coordenadas ni repartidor.

El fixture sólo acredita comportamiento MOCK/LOCAL. Pruebas Backend dirigidas (46/46 entre cinco suites) y Frontend (presentación y BFF preservan 202/`no-store`) pasan; el corte de presentación historial/detalle/recompra/seguimiento fue 23/23 y la suite Frontend de componentes revalidada aprobó 37 archivos/294 pruebas. No se invoca G2; siguen pendientes I-06/I-03, servicio `seguimientos:leer`, prueba autorizada, E2E dedicado y despliegue. Falta revisión de Jim; no cerrar #158 ni H5.

| Fecha/semana | Cambios de estado | Evidencia / bloqueo / decisión | Revisó |
|---|---|---|---|
| Semana 6, preparación | Creación de tareas; sin ejecución | Specs y plan elaborados; integración pendiente donde se indica | Revisión humana pendiente |

Actualizar filas existentes; no crear un segundo conjunto de tareas por variante desktop/mobile ni por cada estado visual. Si hace falta dividir una tarea, conservar ID padre y crear sufijo incremental con alcance/existencia verificable.

## Corte de trazabilidad y evidencia — 01/12/2026

Este corte complementa el tablero de planificación. Los estados de issues se consultaron en GitHub el 01/12/2026. Las pruebas locales, los worktrees y las ramas sin PR no son evidencia publicada ni prueban integración o despliegue. Los IDs y criterios de aceptación se conservan; este documento no cambia los contratos externos.

| Tarea / referencia | Estado GitHub al corte | Avance comprobado y evidencia | Límite actual |
|---|---|---|---|
| TASK-F032-FE-001 / [FE #79](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/issues/79) | Cerrado | Estado consultado en GitHub. | El cierre de #79 no cierra QA #80 ni integración #158. |
| TASK-F032-BE-001 / [BE #157](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/157) | Cerrado | Estado consultado en GitHub. | El cierre no demuestra consumo real de Despacho ni cierra #158. |
| TASK-F032-INT-001 / [BE #158](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/158) | Abierto; su descripción lo mantiene bloqueado por I-03 e I-06 | El issue requiere contrato y pruebas autorizadas de consulta con identidad, scope seguimientos:leer, resultados positivos/negativos y timeout. | No hay evidencia consultada de integración real, autorización de pedido contra Despacho ni despliegue. |
| TASK-F030-INT-001 / [BE #150](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/150), dependencia | Abierto; su descripción lo mantiene bloqueado por I-03 | El issue exige contrato y pruebas reales de pedido propio y ajeno. | Sigue siendo una dependencia abierta; la evidencia local de F-032 no lo resuelve. |
| TASK-F032-QA-001 / [FE #80](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/issues/80) | Abierto; asignado a saire22 | Hay dos worktrees locales (codex/h5-fe80-qa y codex/f032-fe80-current) basados en 2c402a3; contienen cambios locales sin commit/PR. Se reportaron pruebas locales de ruta 5/5 y componentes 10/10 para una de las variantes. | Las ramas están desactualizadas respecto a origin/develop y no se publicaron; el reporte local no está disponible en GitHub. Playwright no obtuvo resultado de la aplicación porque Edge se cerró antes de abrirla. Ownership real, estados/transiciones reales, single-flight concurrente, móvil y despliegue siguen sin verificar. |
| TASK-F032-QA-002 / [BE #159](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/159) | Abierto; asignado a saire22 | La rama `codex/f032-qa159-security-current-20261201` parte del `develop` vigente `4865931`; [PR #466](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/466) está abierto en borrador y aporta ficha + ZAP sanitizado. 28/28 unitarias, 2/2 E2E y typecheck; Semgrep 0/235, Gitleaks 0 en src/test; npm audit: 20 moderadas/0 altas-críticas, producción 0; OSV: 8 avisos moderados; ZAP: 59 PASS, 0 FAIL, 2 Low. La solicitud anónima `GET /api/v1/orders/DAST-159-SYNTHETIC-ORDER-0001/tracking` devolvió 401 y no filtró el ID. | QA local/MOCK; esto prueba autenticación anónima, no autorización de titularidad entre dos sesiones ni webhook. No valida Ventas/Despacho/Frontend/despliegue REAL; #158 sigue bloqueado por I-03/I-06. Pendientes revisión independiente, triage SCA y caso autorizado de pedido propio/ajeno; #159 no se declara terminado. |
| [BE #319](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/319), relacionado con la proyección de seguimiento | Abierto; asignado a saire22 | [PR #365](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/365) está integrada y [PR #464](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/464) está abierta con pruebas de proyección/enqueue en PostgreSQL local: 22/22 y typecheck aprobados en el worktree. | #464 usa evento/proveedor sintéticos y transporte de correo stub; no valida mapeo real del ID de evento, webhook G5, migración en entorno acordado ni entrega con Brevo. El issue #319 permanece abierto. |
| TASK-F032-DOC-001 / [BE #160](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/160) | Abierto; asignado a saire22, sin comentarios al corte | Esta actualización consolida el alcance, el estado remoto y las limitaciones; [PR de documentación #27](https://github.com/Taller-SW-Web/G1-Marketplace-SPECS/pull/27) está abierta para revisión. | La documentación de F-032 sigue parcial hasta integrar evidencia vigente de #158, #80 y #159 y obtener revisión independiente. Esta PR mejora trazabilidad; no declara F-032 terminada. |

### Dependencias y contratos vigentes

- **I-03 / H-03:** el registro de gates describe /pedidos/me con identidad JWT, pedido propio y rechazo 403 para pedido ajeno. Para F-032 aún hace falta acreditar el consumo integrado y la proyección mínima; fixtures y el cierre de #157 no prueban la frontera intermodular.
- **I-06 / H-06:** la consulta requiere cliente técnico por ambiente y scope seguimientos:leer acordados con Despacho. El issue #158 sigue abierto y enumera I-03/I-06 como bloqueos. No se asignan URLs, tokens ni claims que no estén documentados.
- **Proyección y correo:** PR #365 está integrada y PR #464 propone pruebas locales adicionales. Ninguna de las dos acredita autorización de I-03/I-06, despliegue ni recepción real del correo. #319 permanece abierto.
- **#80 y #159:** #80 conserva trabajo local que necesita revisión de vigencia; #159 ya tiene [PR de evidencia #466](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/466) en borrador, basado en el develop actual. El DAST anónimo de tracking devolvió 401, pero aún falta probar pedido propio/ajeno con dos sesiones sintéticas, cubrir el webhook si aplica, revisar independientemente y triagear el SCA moderado; el PR no cierra el issue.

### Especificaciones, operación y límites

- F-032 funcional figura como **Aprobada para planificación**; esto no aprueba el contrato externo. La spec React F-032 continúa **En revisión**. V-017 continúa **En revisión** y su enlace Figma **Pendiente**; aquí no se inventan una URL ni decisiones.
- La evidencia FE disponible en worktrees es **LOCAL/MOCK**; la evidencia BE de #159 usa dobles. La ejecución de #464 es **LOCAL/DB** con proveedor sintético y correo stub. No se ha verificado una llamada real a Despacho ni entrega real de correo.
- Continúan sin verificar: cliente/scope integrado y autorizado, respuestas reales para titular y pedido ajeno, transiciones acordadas, single-flight concurrente, E2E móvil y despliegue.
- #160 sigue abierto. Este registro documenta el avance disponible y sus límites; no cambia issues, PRs, contratos ni el estado de la función.