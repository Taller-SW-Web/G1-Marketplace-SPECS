# Tareas y seguimiento — F-035 Enviar actualización de despacho por correo

Versión 0.1.0 · Planificación inicial · F-035 no está implementada por estos documentos.

## Fuente y control

- [Plan F-035](../funcionalidades/F-035-enviar-actualizacion-despacho.md); [iteración S4](../iteraciones/S04-semana-14.md).
- [Funcional](../../SPECS/funcional/F-035-enviar-actualizacion-despacho.md), [UI](../../SPECS/ui/F-035-enviar-actualizacion-despacho.md), [API](../../SPECS/contrato-api/F-035-enviar-actualizacion-despacho.md), [React](../../SPECS/componentes-react/F-035-enviar-actualizacion-despacho.md).
- [Reglas del seguimiento](README.md), [pruebas/DevSecOps](../DEVSECOPS-Y-PRUEBAS.md), [gates](../DECISIONES-Y-BLOQUEOS.md).
- Responsable asignado por el PO: **Fernando Saire**; revisor principal: **Jim Segovia** según la [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md). Estimación base fijada en la matriz; ejecución y evidencia pendientes. La semana objetivo es académica, no fecha de calendario.
- Mock y real se reportan por separado. QA local puede avanzar con fixtures; QA real requiere INT. Evidencia inicial pendiente, no pruebas ejecutadas.

## Corte planificado de H4

**Implementación y pruebas G1 en H4; cierre intermodular posterior.** Implementar consumidor/lógica/plantilla de actualización donde exista contrato de evento G5/G2; probar auth/dedupe/retry con fixtures explícitos. No inventar emisor/transporte/esquema; intercambio real cierra S04/H5.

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
| TASK-F035-FE-001 | UI/render server-only | Fernando Saire | Jim Segovia | P0 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F035-BE-001 | Backend | Fernando Saire | Jim Segovia | P0 | TASK-TRANS-S01-OPS-001 + TASK-TRANS-S01-DB-001 | 9–11 implementación H4 | Pendiente |
| TASK-F035-DB-001 | BD / Prisma | Fernando Saire | Jim Segovia | P0 | TASK-TRANS-S01-DB-001 | 9–11 implementación H4 | Pendiente |
| TASK-F035-INT-001 | Integración | Fernando Saire | Jim Segovia | P0 | TASK-F035-BE-001 + TASK-F035-DB-001 + I-05 + G-MAIL + TASK-F032-INT-001 + TASK-F033-INT-001 + TASK-F034-INT-001 | 11 local H4; 14/S04 REAL | Bloqueado |
| TASK-F035-QA-001 | QA funcional | Fernando Saire | Jim Segovia | P0 | TASK-F035-FE-001 + TASK-F035-BE-001 + TASK-F035-DB-001 | 11 local H4; 14/S04 REAL | Pendiente |
| TASK-F035-QA-002 | QA seguridad / DevSecOps | Fernando Saire | Jim Segovia | P0 | TASK-F035-FE-001 + TASK-F035-BE-001 + TASK-TRANS-S04-OPS-002 | 11 local H4; 14/S04 REAL | Pendiente |
| TASK-F035-DOC-001 | Documentación | Fernando Saire | Jim Segovia | P0 | H4 diseño/implementación: specs y pruebas locales; cierre completo: TASK-F035-INT-001 + TASK-F035-QA-001 + TASK-F035-QA-002 | 11 local H4; 14/S04 REAL | Pendiente |

Referente de BD: Fernando Saire para este bloque, con revisión de Jim Segovia; Andres mantiene soporte transversal de migraciones. Ver [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md).

## Trabajo, Definition of Done y evidencia

### TASK-F035-FE-001

- **Trabajo:** Implementar ShipmentEmailTemplate y todos los estados de React/UI.
- **Terminado cuando:** Props/eventos tipados, estado específico, sin requests internos navegador; desktop/mobile aplicables y casos de spec React cubiertos.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F035-BE-001

- **Trabajo:** Consumir sólo evento homologado, validar/autenticar/deduplicar shipmentEventId y encolar sin alterar despacho.
- **Terminado cuando:** DTO, validación, errores y ownership probados con fixtures; transacciones/versiones donde aplica. Adaptador real no activado si gate externo sigue abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F035-DB-001

- **Trabajo:** Integrar/verificar persistencia NotificationDelivery; sin crear entidades externas. Reutilizar migración común, no recrear tablas por funcionalidad.
- **Terminado cuando:** Modelo Prisma/migraciones y documentación concuerdan con baseline; prueba constraints/ownership/concurrencia/rollback pertinente pasa en PostgreSQL 16 temporal.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F035-INT-001

- **Trabajo:** Homologar y probar integración real y condiciones: I-05, G-MAIL; no sólo fixture.
- **Terminado cuando:** Contrato/configuración y gates enlazados, pruebas positivas/negativas y timeout autorizadas pasan; evidencia distingue sandbox de mock.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Falta cierre documentado de I-05, G-MAIL. Contrato/configuración y prueba enlazados antes de cambiar a En progreso.

### TASK-F035-QA-001

- **Trabajo:** Probar evento repetido una entrega lógica; email render sin PII; enlace exige sesión/ownership; fallo correo no revierte estado; incluir cada estado visual y transición documentada.
- **Terminado cuando:** Casos unitarios/componentes/API y E2E aplicables pasan con evidencias; pruebas mock y reales etiquetadas. Hallazgos corregidos/reprobados.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F035-QA-002

- **Trabajo:** Evento falso/replay/fuera de orden y firmas/scopes según contrato; no notificación inventada desde GET.
- **Terminado cuando:** Negativos de seguridad pasan en entorno propio/autorizado, scans SAST/SCA/secrets y DAST aplicable adjuntos sin secretos. Sin hallazgo crítico/alto explotable abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F035-DOC-001

- **Trabajo:** Actualizar trazabilidad specs↔implementación↔pruebas, enlaces Figma y decisiones resueltas; documentar operación/errores relevantes.
- **Terminado cuando:** Fuentes vigentes coherentes, evidencias reales y revisión independiente; no marcar funcionalidad terminada con integración pendiente.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.


## Registro de revisión

| Fecha/semana | Cambios de estado | Evidencia / bloqueo / decisión | Revisó |
|---|---|---|---|
| Semana 6, preparación | Creación de tareas; sin ejecución | Specs y plan elaborados; integración pendiente donde se indica | Revisión humana pendiente |

Actualizar filas existentes; no crear un segundo conjunto de tareas por variante desktop/mobile ni por cada estado visual. Si hace falta dividir una tarea, conservar ID padre y crear sufijo incremental con alcance/existencia verificable.

## Corte de trazabilidad y evidencia — 01/12/2026

Este corte añade el estado comprobado en GitHub y las evidencias publicadas disponibles. El tablero de planificación de arriba conserva los estados de origen. Una PR abierta o fusionada no cierra por sí sola las issues relacionadas.

| Tarea / issue | Estado de GitHub al corte | Avance y evidencia | Qué sigue sin verificarse |
|---|---|---|---|
| TASK-F035-FE-001 / [Frontend #85](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/issues/85) | Abierta; asignada a `saire22`. [PR #207](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/207) abierta. | La PR implementa un renderer server-only C-002 y reporta typecheck, lint focal y 10 pruebas server. | La PR no consume el webhook ni encola/envía correo. Faltan aprobación de spec visual, integración y validación en el despliegue.
| TASK-F035-BE-001 / [Backend #170](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/170) | Cerrada. | Estado de GitHub verificado al corte. | El cierre no implica cierre de #171/#172 ni entrega de correo real.
| TASK-F035-DB-001 / [Backend #171](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/171) | Abierta; asignada a `saire22`. [PR #463](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/463) fusionada. | La PR registra PostgreSQL 16 temporal, 12 migraciones y 4/4 pruebas de `NotificationDelivery`, incluyendo persistencia, ownership, unicidad, rollback y concurrencia. | La issue sigue abierta. La prueba de BD no acredita entrega de correo ni integración G-MAIL/Brevo; corresponde a la frontera de #172.
| TASK-F035-INT-001 / [Backend #172](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/172) | Abierta; su descripción conserva estado de origen **Bloqueado** por I-05/G-MAIL. | [PR #381](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/381) conecta la cola C-002 con Brevo tras la fusión en `develop`; la PR usa un proveedor simulado en CI. El comentario de [Backend #162](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/162#issuecomment-7204545580) registra un ensayo de Render del 26/11 sobre el SHA histórico `f17896d`: Brevo aceptó C-002 con HTTP 201, se observó un mensaje en el buzón QA y repetir el mismo `eventId` no produjo un segundo mensaje. | El ensayo corresponde a un SHA histórico y no se repitió sobre el SHA Live actual. No acredita el origen G5 del evento ni una traza completa G5→G1→correo. No se infieren URL, credenciales o claims.
| TASK-F035-QA-001 / [Frontend #86](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/issues/86) | Abierta; asignada a `saire22`. [PR #208](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/208) abierta y apilada sobre #207. | La PR reporta 13 pruebas server y 6 de componentes para el renderer, detalle y forwarding de sesión con datos locales/simulados. | No acredita ownership real, llamada de proveedor, envío de correo, navegador conectado ni despliegue. Tras fusionar #207, retargetear #208 a `develop` y repetir CI.
| TASK-F035-QA-002 / [Backend #173](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/173) | Cerrada. | Estado de GitHub verificado al corte. | No interpretar el cierre como aprobación de C-002 ni como evidencia de envío real.
| TASK-F035-DOC-001 / [Backend #174](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/174) | Abierta; asignada a `saire22`. | Esta actualización enlaza los estados y evidencias publicadas y separa QA local, persistencia e integración. | La documentación necesita revisión independiente; no cierra #174, I-05, #172 ni la función completa.

### Dependencias y límites

- La secuencia FE #85 → QA #86 conserva la dependencia de revisión indicada en la PR #208. No cambiar esa PR apilada mientras #207 siga abierta.
- Backend #171 tiene su PR de persistencia fusionada, pero el issue sigue abierto y no representa un envío a G-MAIL. Para #172 hay evidencia histórica real de C-002 en un corte de Render, además de pruebas locales; falta repetir la verificación sobre el SHA Live actual y documentar la traza de origen G5. La integración continúa incompleta en la frontera I-05/G-MAIL.
- La spec React F-035/C-002 continúa en revisión y el enlace Figma está pendiente según las fuentes consultadas. Este registro no los aprueba ni propone un contrato de evento nuevo.
- La evidencia local o con fixtures no se presenta como integración o despliegue REAL. No se incluyeron secretos ni datos personales.
