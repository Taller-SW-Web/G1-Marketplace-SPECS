# Tareas y seguimiento — F-028 Consultar historial de pedidos

Versión 0.1.0 · Planificación inicial. Este documento traza requisitos y evidencia; no acredita por sí solo la integración o el despliegue de F-028.

## Fuente y control

- [Plan F-028](../funcionalidades/F-028-historial-pedidos.md); [iteración S3](../iteraciones/S03-semanas-12-13.md).
- [Funcional](../../SPECS/funcional/F-028-historial-pedidos.md), [UI](../../SPECS/ui/F-028-historial-pedidos.md), [API](../../SPECS/contrato-api/F-028-historial-pedidos.md), [React](../../SPECS/componentes-react/F-028-historial-pedidos.md).
- [Reglas del seguimiento](README.md), [pruebas/DevSecOps](../DEVSECOPS-Y-PRUEBAS.md), [gates](../DECISIONES-Y-BLOQUEOS.md).
- Responsable asignado por el PO: **Fernando Saire**; revisor principal: **Jim Segovia** según la [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md). La semana objetivo es académica, no fecha de calendario.
- El tablero siguiente conserva el estado del plan inicial, no el estado vivo de GitHub ni la medición actual del código. Consultar el [corte de trazabilidad del 27/11/2026](#corte-de-trazabilidad-y-evidencia-27-11-2026) para distinguir estado remoto, avance, evidencia y límites. Mock y real se reportan por separado.

## Corte planificado de H4

**Implementación y pruebas G1 en H4; cierre intermodular posterior.** Implementar historial FE+BFF con fixture o Ventas autorizado, paginación/vacío/error y usuarios A/B; integrar G5 donde esté habilitado. Cierre integral S03 con titularidad y despliegue.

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
| TASK-F028-FE-001 | Frontend | Fernando Saire | Jim Segovia | P0 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F028-BE-001 | Backend | Fernando Saire | Jim Segovia | P0 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F028-INT-001 | Integración | Fernando Saire | Jim Segovia | P0 | TASK-F028-BE-001 + I-03 + TASK-F002-INT-001 | 11 local H4; 13/S03 REAL | Bloqueado |
| TASK-F028-QA-001 | QA funcional | Fernando Saire | Jim Segovia | P0 | TASK-F028-FE-001 + TASK-F028-BE-001 | 11 local H4; 13/S03 REAL | Pendiente |
| TASK-F028-QA-002 | QA seguridad / DevSecOps | Fernando Saire | Jim Segovia | P0 | TASK-F028-FE-001 + TASK-F028-BE-001 + TASK-TRANS-S02-OPS-002 (local H4); TASK-TRANS-S03-OPS-002 (cierre posterior) | 11 local H4; 13/S03 REAL | Pendiente |
| TASK-F028-DOC-001 | Documentación | Fernando Saire | Jim Segovia | P0 | H4 diseño/implementación: specs y pruebas locales; cierre completo: TASK-F028-INT-001 + TASK-F028-QA-001 + TASK-F028-QA-002 | 11 local H4; 13/S03 REAL | Pendiente |

Referente de BD: Fernando Saire para este bloque, con revisión de Jim Segovia; Andres mantiene soporte transversal de migraciones. Ver [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md).

## Trabajo, Definition of Done y evidencia

### TASK-F028-FE-001

- **Trabajo:** Implementar OrdersHistoryContainer, OrderList y todos los estados de React/UI.
- **Terminado cuando:** Props/eventos tipados, estado específico, sin requests internos navegador; desktop/mobile aplicables y casos de spec React cubiertos.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F028-BE-001

- **Trabajo:** Adaptar historial/me con titular del JWT validado en Ventas y paginación, sin clienteId del navegador ni réplica.
- **Terminado cuando:** DTO, validación, errores y ownership probados con fixtures; transacciones/versiones donde aplica. Adaptador real no activado si gate externo sigue abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F028-INT-001

- **Trabajo:** Homologar y probar integración real y condiciones: I-03; no sólo fixture.
- **Terminado cuando:** Contrato/configuración y gates enlazados, pruebas positivas/negativas y timeout autorizadas pasan; evidencia distingue sandbox de mock.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Falta cierre documentado de I-03. Contrato/configuración y prueba enlazados antes de cambiar a En progreso.

### TASK-F028-QA-001

- **Trabajo:** Probar request no clienteId; vacío catálogo; 401 retira lista previa; meta pagina y conserva filtros; incluir cada estado visual y transición documentada.
- **Terminado cuando:** Casos unitarios/componentes/API y E2E aplicables pasan con evidencias; pruebas mock y reales etiquetadas. Hallazgos corregidos/reprobados.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F028-QA-002

- **Trabajo:** IDOR con JWT con clienteId forjado y cachés entre usuarios, sólo pedidos propios.
- **Terminado cuando:** Negativos de seguridad pasan en entorno propio/autorizado, scans SAST/SCA/secrets y DAST aplicable adjuntos sin secretos. Sin hallazgo crítico/alto explotable abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F028-DOC-001

- **Trabajo:** Actualizar trazabilidad specs↔implementación↔pruebas, enlaces Figma y decisiones resueltas; documentar operación/errores relevantes.
- **Terminado cuando:** Fuentes vigentes coherentes, evidencias reales y revisión independiente; no marcar funcionalidad terminada con integración pendiente.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.


## Registro de revisión

| Fecha/semana | Cambios de estado | Evidencia / bloqueo / decisión | Revisó |
|---|---|---|---|
| Semana 6, preparación | Creación de tareas; sin ejecución | Specs y plan elaborados; integración pendiente donde se indica | Revisión humana pendiente |

Actualizar filas existentes; no crear un segundo conjunto de tareas por variante desktop/mobile ni por cada estado visual. Si hace falta dividir una tarea, conservar ID padre y crear sufijo incremental con alcance/existencia verificable.

## Corte de trazabilidad y evidencia — 27/11/2026

Este corte complementa el tablero de planificación. Los estados GitHub se consultaron en esa fuente. Los worktrees y ramas `codex/...` citados son locales; no se afirma que estén publicados. Las pruebas locales o de PR no se presentan como validación A/B desplegada.

| Tarea / referencia | Estado GitHub al corte | Avance y evidencia comprobada | Límite actual |
|---|---|---|---|
| TASK-F028-FE-001 / FE #71 | Cerrado | Estado del issue verificado en GitHub. | No implica cierre de QA funcional #72 ni seguridad #143. |
| TASK-F028-BE-001 / BE #141 | Cerrado | Estado del issue verificado en GitHub. | No implica integración autorizada #142. |
| TASK-F028-INT-001 / BE #142 | Abierto, bloqueado por I-03 | El issue exige contrato y pruebas REAL de integración conforme I-03; depende también de BE #141 y BE #29 (F-002-INT-001). | El issue no registra evidencia de integración/despliegue que libere I-03. La PR #364 menciona pendiente validación A/B en despliegue. |
| TASK-F028-QA-001 / FE #72 | Abierto; asignado a `saire22` | Se buscó evidencia local atribuida específicamente a #72 en el worktree Frontend de Fernando, la copia Frontend y el worktree Backend #142. No se localizó un reporte reproducible de ejecución con comandos/resultados para #72. | No atribuirle tests de #98 u otros issues. QA funcional #72 sigue abierta y sin evidencia propia localizada en este corte. |
| TASK-F028-QA-002 / BE #143 | Abierto; asignado a `saire22` | Se buscó evidencia local atribuida específicamente a #143 en el worktree Backend #142, la copia Backend y los artefactos de QA disponibles. No se localizó un reporte reproducible de ejecución con comandos/resultados para #143. | No atribuirle resultados de #98 u otras tareas. Los negativos IDOR/caché entre usuarios y scans/DAST exigidos por el issue no se dan por aprobados por falta de reporte específico. |
| TASK-F028-DOC-001 / BE #144 | Abierto; asignado a `saire22`, 0 comentarios y sin PR específico localizado | Este corte incorpora estado, fuentes y límites. La comprobación de issues y PR se hizo contra GitHub. | Documentación parcial; requiere revisión independiente y no suplanta #142/#72/#143 ni A/B desplegado. |
| PR Backend #364 / relacionada con #142 | Merged el 26/11/2026 | [PR #364](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/364), HEAD `5118873ce24195eec35d1b76ef81a0fabec06340`, merge commit `9eabf0bb665fc4afb01387f8c4ae52a553de895a`. La descripción reporta typecheck, 681 pruebas de cobertura y 16 casos HTTP locales aprobados. | La propia descripción mantiene pendiente validar A/B desplegado. Sus resultados son locales; no cierran BE #142 ni #144. |
| Issue H5 #319 / contexto relacionado | Abierto | [Issue Backend #319](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/319) sigue abierto. El trabajo relacionado de proyección al seguimiento y enqueue C-002 quedó merged en [PR #365](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/365). | Es contexto de tracking H5, no evidencia de cierre para F-028 #142, #72, #143 o #144. No se atribuye a estos issues. |

### QA específica y repositorios consultados

En Frontend se encontró `docs/checklists/CHECKLIST-H3-F028-FRONTEND.md`; en Backend, `docs/checklists/CHECKLIST-H3-F028-BACKEND.md`. Son checklists de implementación/criterios. No localicé dentro de los worktrees/copies consultados un informe de ejecución vinculado a #72 o #143 con su ambiente, comandos y resultado de aceptación. Por eso no convierto esas listas en pruebas QA ni traslado a F-028 evidencias de #98 u otros issues.

La PR #364 sí presenta una validación local general de su código (typecheck, 681 pruebas de cobertura y 16 casos HTTP). Esa descripción no sustituye evidencias específicas de QA de #72/#143, una prueba A/B en el despliegue, ni el cierre del gate I-03.

### I-03, specs y dependencias

- **I-03 / H-03:** el registro de gates indica que Ventas publicó `/pedidos/me` con identidad JWT y el detalle del pedido propio, respondiendo `403` para pedidos ajenos. Para cerrar #142 falta probar la integración y autorización en el entorno acordado con evidencia positiva/negativa; los mocks/fixtures no liberan el gate. #142 depende además de #141 (cerrada) y de #29 (F-002-INT-001).
- **QA #72:** requiere request sin `clienteId` aportado por el cliente, catálogo vacío, 401 que retire la lista previa y metadatos de página/filtros conservados; el issue pide casos unitarios, componente, API y E2E aplicables con mock y real etiquetados. No se localizó informe QA específico en este corte.
- **QA #143:** requiere negativos IDOR con `clienteId` forjado y cachés entre usuarios, limitados a pedidos propios, además de scans SAST/SCA/secrets y DAST aplicables. No se localizó informe QA específico que permita marcar esos criterios como verificados.
- **Estado de specs:** la spec funcional F-028 registra publicado el contrato de historial propio H-03 y mantiene integración/I-03 pendiente. La spec React F-028 `0.1.0` está **En revisión**. La vista V-015 `0.1.0` está **En revisión** y su enlace Figma figura **Pendiente**. Este documento solo registra esos estados.
- **PR #364 y #142:** PR #364 fue merged a develop con cambio de filtros de estado/fechas y traducción a G5; su validación A/B desplegada sigue pendiente según su descripción. No inferir que eso completa I-03 ni las pruebas A/B exigidas por #142.

### Pendiente para #144

Queda revisión independiente de esta actualización; evidencia de QA ligada a #72 y #143; resolución/prueba autorizada de I-03 para #142; y evidencia A/B del entorno acordado. #144 sigue abierto y no se declara completa mientras sus dependencias y la revisión independiente estén pendientes.
## Actualización de trazabilidad — 2 de diciembre de 2026

Este corte actualiza el estado del documento del 27/11. El estado del issue y las PR fusionadas se registran por separado; una PR fusionada no cierra automáticamente una issue.

| Tarea | Estado en GitHub | Avance comprobado al corte | Pendiente / límite |
|---|---|---|---|
| Backend #142 — integración | Abierta | Backend #364 está fusionada en `develop`; su PR reporta typecheck, pruebas locales y casos HTTP de pedidos. | Sigue pendiente el A/B desplegado y la validación real bajo I-03. La PR #364 no cierra #142. |
| Backend #143 — QA seguridad | Abierta | Backend #467 está fusionada y añade evidencia de QA sintética A/B y trazabilidad. | La descripción de #467 dice que el intento local de Jest no ejecutó suites por un binding nativo y que CI debía validar el commit actualizado; no afirma que se repitieran los scans sobre ese HEAD. No cerrar #143 por el merge. |
| Backend #144 — documentación | Abierta | Backend #467 está fusionada y registra trazabilidad para #144. | Requiere revisión/cierre de la issue; el merge no la cerró. |
| Frontend #72 — QA funcional | Abierta | Frontend #210 está fusionada; reporta 16/16 pruebas de componente y 2/2 E2E focales con fixtures. | Evidencia MOCK/local; no prueba Ventas/G5 ni despliegue. El merge no cerró #72. |

Las especificaciones React F-028 y V-015 siguen en revisión en el `main` consultado; el enlace Figma de V-015 continúa pendiente. La integración G5 y las pruebas MOCK se mantienen como evidencias distintas.
