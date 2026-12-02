# Tareas y seguimiento — F-029 Filtrar el historial de pedidos

Versión 0.1.0 · Planificación inicial. Este documento traza requisitos y evidencia; no acredita por sí solo la integración o el despliegue de F-029.

## Fuente y control

- [Plan F-029](../funcionalidades/F-029-filtrar-historial-pedidos.md); [iteración S5](../iteraciones/S05-semanas-15-16.md).
- [Funcional](../../SPECS/funcional/F-029-filtrar-historial-pedidos.md), [UI](../../SPECS/ui/F-029-filtrar-historial-pedidos.md), [API](../../SPECS/contrato-api/F-029-filtrar-historial-pedidos.md), [React](../../SPECS/componentes-react/F-029-filtrar-historial-pedidos.md).
- [Reglas del seguimiento](README.md), [pruebas/DevSecOps](../DEVSECOPS-Y-PRUEBAS.md), [gates](../DECISIONES-Y-BLOQUEOS.md).
- Responsable asignado por el PO: **Fernando Saire**; revisor principal: **Jim Segovia** según la [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md). La semana objetivo es académica, no fecha de calendario.
- El tablero siguiente conserva el estado del plan inicial, no el estado vivo de GitHub ni la medición actual del código. Consultar el [corte de trazabilidad del 27/11/2026](#corte-de-trazabilidad-y-evidencia-27-11-2026) para separar estado remoto, avance, evidencia y límites. MOCK, CI y REAL se reportan por separado.

## Corte planificado de H4

**Implementación y pruebas G1 en H4; cierre intermodular posterior.** Implementar filtros/estado UI y lógica G1 con dobles; aislar el adaptador de la brecha de fechas de /me G5. No inventar endpoint ni declarar filtro REAL sin contrato; cierre S05.

**Cierre base:** S05/H6, semanas 15–16; implementación propia y pruebas con dobles en H4. Disponibilidad sin restricción horaria por decisión del PO. Las entregas «local» o «con dobles» son etapas del mismo TASK, no cierres de INT. DOC prepara desde specs y QA ejecuta casos propios antes de INT; el cierre completo conserva dependencias/DoD. [Alcance H4](../ALCANCE-H4-PRODUCTOS-SEGURIDAD.md). Los estados no cambian al replanificar.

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
| TASK-F029-FE-001 | Frontend | Fernando Saire | Jim Segovia | P1 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F029-BE-001 | Backend | Fernando Saire | Jim Segovia | P1 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F029-INT-001 | Integración | Fernando Saire | Jim Segovia | P1 | TASK-F029-BE-001 + I-03 + TASK-F028-INT-001 | 11 local H4; 16/S05 REAL | Bloqueado |
| TASK-F029-QA-001 | QA funcional | Fernando Saire | Jim Segovia | P1 | TASK-F029-FE-001 + TASK-F029-BE-001 | 11 local H4; 16/S05 REAL | Pendiente |
| TASK-F029-QA-002 | QA seguridad / DevSecOps | Fernando Saire | Jim Segovia | P1 | TASK-F029-FE-001 + TASK-F029-BE-001 + TASK-TRANS-S02-OPS-002 (local H4); TASK-TRANS-S05-OPS-002 (cierre posterior) | 11 local H4; 16/S05 REAL | Pendiente |
| TASK-F029-DOC-001 | Documentación | Fernando Saire | Jim Segovia | P1 | H4 diseño/implementación: specs y pruebas locales; cierre completo: TASK-F029-INT-001 + TASK-F029-QA-001 + TASK-F029-QA-002 | 11 local H4; 16/S05 REAL | Pendiente |

Referente de BD: Fernando Saire para este bloque, con revisión de Jim Segovia; Andres mantiene soporte transversal de migraciones. Ver [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md).

## Trabajo, Definition of Done y evidencia

### TASK-F029-FE-001

- **Trabajo:** Implementar OrdersFilterForm, OrdersFilterSummary y todos los estados de React/UI.
- **Terminado cuando:** Props/eventos tipados, estado específico, sin requests internos navegador; desktop/mobile aplicables y casos de spec React cubiertos.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F029-BE-001

- **Trabajo:** Mapear estado/fechas ISO / rango <= 1 año a historial propio con reinicio página y validación antes de proveedor.
- **Terminado cuando:** DTO, validación, errores y ownership probados con fixtures; transacciones/versiones donde aplica. Adaptador real no activado si gate externo sigue abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F029-INT-001

- **Trabajo:** Homologar y probar integración real y condiciones: I-03; no sólo fixture.
- **Terminado cuando:** Contrato/configuración y gates enlazados, pruebas positivas/negativas y timeout autorizadas pasan; evidencia distingue sandbox de mock.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Falta cierre documentado de I-03. Contrato/configuración y prueba enlazados antes de cambiar a En progreso.

### TASK-F029-QA-001

- **Trabajo:** Probar rango invertido no consulta; más un año no consulta; cero resultados permite limpiar; día local no cambia al serializar; incluir cada estado visual y transición documentada.
- **Terminado cuando:** Casos unitarios/componentes/API y E2E aplicables pasan con evidencias; pruebas mock y reales etiquetadas. Hallazgos corregidos/reprobados.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F029-QA-002

- **Trabajo:** Filtros no alteran titular, fechas abusivas no proveedor.
- **Terminado cuando:** Negativos de seguridad pasan en entorno propio/autorizado, scans SAST/SCA/secrets y DAST aplicable adjuntos sin secretos. Sin hallazgo crítico/alto explotable abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F029-DOC-001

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

Este corte complementa el tablero de planificación y conserva como histórico el registro local del 03–04/11. Los estados GitHub se consultaron en esa fuente; las ramas/worktrees `codex/...` citados son locales y no se presentan como ramas publicadas.

| Tarea / referencia | Estado GitHub al corte | Avance y evidencia comprobada | Límite actual |
|---|---|---|---|
| TASK-F029-FE-001 / FE #73 | Cerrado | Estado del issue verificado en GitHub. | No equivale al cierre de QA funcional FE #74 ni a la integración BE #146. |
| TASK-F029-BE-001 / BE #145 | Cerrado; 1 comentario de cierre | [Comentario del revisor](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/145#issuecomment-7206146168): aprobación del alcance BE F-029; `parseOrdersQuery` valida catálogo de estado, fechas ISO reales, rango no invertido y máximo de un año, paginación y parámetros no admitidos. Refiere 17 negativos en `orders-query.dto.spec.ts` y mapeo a G5 en `g5-orders.provider.spec.ts`, con dobles. | El propio comentario deja la ejecución REAL con filtros para #146. Es evidencia específica de #145, no prueba de integración. |
| TASK-F029-QA-002 / BE #147 | Cerrado; 1 comentario de cierre | [Comentario del revisor](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/147#issuecomment-7206147157): aprobación QA; `customerId` devuelve 400 `PARAMETRO_INVALIDO`, rangos invertidos/mayores a un año/fechas imposibles no llaman a Ventas; refiere Security Gates y DAST ZAP Baseline en `develop` `b45c608`, MOCK/CI en entorno propio. | Afirmación limitada a lo registrado en el comentario y a ese SHA corto. No usar como evidencia de #74 ni de F-029 REAL. |
| TASK-F029-INT-001 / BE #146 | Abierto; bloqueado por I-03 | El issue requiere homologación REAL; sigue pendiente el cierre documentado del gate I-03 y de la prueba autorizada con Ventas. | No hay validación REAL de filtros ni A/B desplegada en este corte. |
| TASK-F029-QA-001 / FE #74 | Abierto; asignado a `saire22`, sin comentarios | Issue solicita casos para rango invertido/no llamar al provider, rango de más de un año/no llamar al provider, cero resultados limpiables y preservar el día local al serializar. Búsqueda de evidencia local específica de #74: no se localizó un reporte QA con SHA, comandos y resultados verificables. | No atribuirle resultados del corte F-029 03–04/11, #98 u otros issues como cierre de #74. |
| TASK-F029-DOC-001 / BE #148 | Abierto; asignado a `saire22`, 0 comentarios y sin PR específico localizado | Este corte distingue plan, cierre GitHub y evidencia reproducible/disponible. | Documentación parcial; requiere revisión independiente y no cierra #146 ni #74. |
| PR Backend #364 / relacionada con #145/#146 | Merged el 26/11/2026 | [PR #364](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/364), HEAD `5118873ce24195eec35d1b76ef81a0fabec06340`, merge commit `9eabf0bb665fc4afb01387f8c4ae52a553de895a`. Su descripción informa typecheck, 681 pruebas de cobertura y 16 casos HTTP de pedidos aprobados localmente; el cambio incluye filtros de estado/fechas y su traducción a G5. | La propia PR deja validación A/B en despliegue pendiente. Sus resultados locales no prueban filtros contra el G5 desplegado ni liberan I-03. |

### Registro local 03–04/11: alcance y vigencia

El bloque histórico de esta página informa pruebas FE/BE de las ramas de Fernando, filtros y preparación de timeouts con dobles. Mantiene explícito que no tiene SHA de commit, que no hubo request REAL ni despliegue, y que los providers estaban desactivados. Se conserva como evidencia temporal LOCAL/MOCK de aquel corte; no se actualiza retroactivamente con la PR #364 ni se usa para cerrar #74 o #146. El PR describe validación local separada, pero deja el A/B desplegado pendiente.

### Contrato externo y rango de fechas

- El contrato H-03 actual de `GET /api/v1/pedidos/me` permite filtro externo `estado` y `page` (desde 1); deriva la identidad del JWT. `from/to` no aparecen como filtros publicados en ese endpoint.
- La spec de F-029 y la UI establecen que el rango de fechas permanece como diseño y no se activa hasta que Ventas publique soporte equivalente para `/pedidos/me`. No filtrar una sola página como sustituto ni afirmar disponibilidad por la traducción local de la PR #364.
- El filtro de estado y la paginación se pueden mapear al contrato vigente; el rango `from/to` queda deshabilitado en integración hasta extensión/acuerdo del proveedor. BE #146 permanece abierto/bloqueado por I-03.

### Especificaciones y QA pendiente

- F-029 funcional registra estado y paginación homologados en H-03, con rango de fechas pendiente de contrato externo. La spec React F-029 `0.1.0` está **En revisión**.
- La vista V-015 `0.1.0` está **En revisión** y su enlace de Figma figura **Pendiente**. El diseño de rango no autoriza activarlo como funcional.
- El cierre de BE #145 y #147 incluye comentarios concretos y limitados a esas tareas. FE #74 sigue abierto sin reporte QA local específico encontrado; no se trasladan resultados #98 u otros issues.
- **Pendiente #148:** completar revisión independiente y actualizar esta trazabilidad con evidencia QA específica de FE #74 si aparece y con el resultado de la integración autorizada de #146; esa validación corresponde a #146. Mantener fecha `from/to` inactiva hasta que exista contrato externo publicado. No declarar F-029/#148 terminada mientras #146, #74 o la revisión estén pendientes.
## Actualización de trazabilidad — 2 de diciembre de 2026

Este corte actualiza el estado del documento del 27/11. Los issues conservan su propio estado aunque haya PRs fusionadas.

| Tarea | Estado en GitHub | Avance comprobado al corte | Pendiente / límite |
|---|---|---|---|
| Backend #145 — implementación | Cerrada | La issue está cerrada. Backend #364 está fusionada y su alcance incluye filtros de estado/fechas y traducción a G5. | La PR #364 deja pendiente validación A/B desplegada. |
| Backend #147 — QA seguridad | Cerrada | La issue está cerrada. El comentario de cierre registra sus verificaciones para ese corte. | No usar ese cierre como evidencia de integración real de filtros. |
| Backend #146 — integración | Abierta | Backend #364 está fusionada y contiene código de filtros para el proveedor. | La PR #469 registra que el contrato publicado de Ventas no permite afirmar soporte real de `from/to`; I-03 y la validación autorizada siguen pendientes. |
| Backend #148 — documentación | Abierta | Backend #469 está fusionada y agrega trazabilidad F-029 y límites del contrato de fechas. | No cierra #148; sigue pendiente revisión/cierre independiente. |
| Frontend #74 — QA funcional | Abierta | Frontend #210 está fusionada; reporta 16/16 pruebas de componente y 2/2 E2E con fixtures para F-028/F-029. | MOCK/local; no valida filtros reales en G5 ni despliegue. El merge no cierra #74. |

La especificación React F-029 y la vista V-015 siguen en revisión en el `main` consultado; el enlace Figma de V-015 continúa pendiente. Mantener inactivo el filtro de fechas externas hasta que Ventas publique soporte y se valide la integración.
