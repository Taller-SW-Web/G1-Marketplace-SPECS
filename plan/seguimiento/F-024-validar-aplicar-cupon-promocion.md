# Tareas y seguimiento — F-024 Validar y aplicar cupón o promoción

Versión 0.2.0 · Evidencia REAL parcial en producción (06/12/2026) · F-024 no está cerrada por estos documentos.

## Fuente y control

- [Plan F-024](../funcionalidades/F-024-validar-aplicar-cupon-promocion.md); [iteración S3](../iteraciones/S03-semanas-12-13.md).
- [Funcional](../../SPECS/funcional/F-024-validar-aplicar-cupon-promocion.md), [UI](../../SPECS/ui/F-024-validar-aplicar-cupon-promocion.md), [API](../../SPECS/contrato-api/F-024-validar-aplicar-cupon-promocion.md), [React](../../SPECS/componentes-react/F-024-validar-aplicar-cupon-promocion.md).
- [Reglas del seguimiento](README.md), [pruebas/DevSecOps](../DEVSECOPS-Y-PRUEBAS.md), [gates](../DECISIONES-Y-BLOQUEOS.md).
- Responsable asignado por el PO: **Leonidas Garcia**; revisor principal: **Diego Espinoza** según la [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md). Estimación base fijada en la matriz; ejecución propia pendiente y verificación REAL puntual registrada abajo. La semana objetivo es académica, no fecha de calendario.
- Mock y real se reportan por separado. QA local puede avanzar con fixtures; QA real requiere INT. Existe una evaluación REAL de beneficios en producción; no hay suite de QA ejecutada ni cobertura de negativos.

## Corte planificado de H4

**Implementación y pruebas G1 en H4; cierre intermodular posterior.** Implementar cupón/promoción FE+BE, evaluación/validación G6 y errores/timeout; consumo/restauración sólo por G5/G6 y contrato G-BENEFIT/G-MONEY/G-COUPON-RELEASE. Cierre completo S03.

**Cierre base:** S03, semanas 12–13; implementación y pruebas propias comienzan en H4. Disponibilidad sin restricción horaria por decisión del PO. Las entregas «local» o «con dobles» son etapas del mismo TASK, no cierres de INT. DOC prepara desde specs y QA ejecuta casos propios antes de INT; el cierre completo conserva dependencias/DoD. [Alcance H4](../ALCANCE-H4-PRODUCTOS-SEGURIDAD.md). Los estados no cambian al replanificar.

Extensión por contratos: puede cerrar H4 si todas sus dependencias y pruebas reales pasan; mantener cierre base posterior hasta esa aceptación, sin duplicar conteo.

| Nivel de evidencia | Registro del corte de esta F |
|---|---|
| Diseñado | Specs enlazadas arriba; añadir revisión del flujo/contrato/frame concreto de H4. Su existencia no acredita aprobación de todas las discrepancias |
| Implementado con datos de prueba | Enlazar commit FE/BE, fixture explícito, comando y resultado positivo/negativo. Recuperar evidencia del código existente antes de certificar cobertura completa |
| Integrado con otro módulo | Parcial: una evaluación REAL de beneficios en producción el 06/12/2026 a través del BFF; el `X-Correlation-Id` enviado a G6 no quedó registrado y G6 no ha auditado esa traza. El resto de operaciones del contrato sigue sin evidencia |
| Probado en el despliegue | Parcial: caso positivo desde el Frontend desplegado (cupón aplicado, `G6 (REAL)`, descuento S/ 3,99); negativos, timeout y revisión independiente pendientes. No se creó pedido ni reserva |

La actualización del 19/10/2026 cambia planificación, no estados de ejecución ni aprobación de gates. Registrar aquí evidencia concreta a medida que exista, sin calificar todo el bloque por una sola prueba.

## Evidencia REAL desplegada — 2026-12-06

Frontend en Vercel → BFF Marketplace en Render → promociones G6. Solicitud `POST /api/v1/checkout/benefits` con cupón `ENTRENA5`, SKU `ADI-ENT22-AZU-M` × 1 y canal `MARKETPLACE`; sin fixtures MOCK.

- [x] **Caso positivo:** BFF HTTP 200 en 2.589 ms; `requestId` del BFF `8a8a8e71-b8bc-4f36-a662-8fb2d226ba67`. El resumen mostró cupón aplicado, fuente de beneficios `G6 (REAL)` y descuento S/ 3,99 (subtotal S/ 79,90; total estimado S/ 83,91 con envío G2 de S/ 8,00).
- [x] **Sin efectos transaccionales:** no se avanzó a pago ni se creó pedido o reserva de inventario.
- [ ] **Correlación con G6:** el adaptador genera un `X-Correlation-Id` propio para la solicitud upstream, pero no lo registra en el log ni en la respuesta; la evidencia conserva solo el `requestId` del BFF. Falta que G6 audite su traza.
- [ ] **Negativos:** rechazo por monto mínimo (`EQUIPATE5` con cesta de S/ 59,00), cupón vencido, quote ajena/vencida y timeout no se probaron en esta corrida.
- [ ] **Revisión independiente:** pendiente de la revisión asignada en la matriz.

La evaluación inicial del 02/12 había devuelto HTTP 503 (`ad9e56ca-3d96-409d-a929-c3ea3d2a0704`); esta corrida se hizo tras la corrección desplegada por G6. No se compartieron credenciales ni tokens. El registro completo está en el Backend, en `docs/evidencias/H5/sebastian-malca/F024-promociones-real-2026-12-06.md`, publicado en la [PR #545](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/545).

## Tablero

| ID | Área | Responsable | Revisor | Prioridad | Depende de | Semana objetivo | Estado |
|---|---|---|---|---|---|---|---|
| TASK-F024-FE-001 | Frontend | Leonidas Garcia | Diego Espinoza | P0 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F024-BE-001 | Backend | Leonidas Garcia | Diego Espinoza | P0 | TASK-TRANS-S01-OPS-001 | 9–11 implementación H4 | Pendiente |
| TASK-F024-INT-001 | Integración | Leonidas Garcia | Diego Espinoza | P0 | TASK-F024-BE-001 + I-01 + G-BENEFIT + TASK-F023-INT-001 | 11 H4 REAL si gates; 13/S03 REAL | En progreso |
| TASK-F024-QA-001 | QA funcional | Leonidas Garcia | Diego Espinoza | P0 | TASK-F024-FE-001 + TASK-F024-BE-001 | 11 H4 REAL si gates; 13/S03 REAL | Pendiente |
| TASK-F024-QA-002 | QA seguridad / DevSecOps | Leonidas Garcia | Diego Espinoza | P0 | TASK-F024-FE-001 + TASK-F024-BE-001 + TASK-TRANS-S02-OPS-002 (local H4); TASK-TRANS-S03-OPS-002 (cierre posterior) | 11 H4 REAL si gates; 13/S03 REAL | Pendiente |
| TASK-F024-DOC-001 | Documentación | Leonidas Garcia | Diego Espinoza | P0 | H4 diseño/implementación: specs y pruebas locales; cierre completo: TASK-F024-INT-001 + TASK-F024-QA-001 + TASK-F024-QA-002 | 11 H4 REAL si gates; 13/S03 REAL | Pendiente |

Referente de BD: Leonidas Garcia para este bloque, con revisión de Diego Espinoza; Andres mantiene soporte transversal de migraciones. Ver [matriz](../../SPECS/RESPONSABILIDADES-PUNTA-A-PUNTA.md).

## Trabajo, Definition of Done y evidencia

### TASK-F024-FE-001

- **Trabajo:** Implementar CouponForm, SelectedBenefit y todos los estados de React/UI.
- **Terminado cuando:** Props/eventos tipados, estado específico y sin requests internos navegador; usar los frames V-011 del [canvas Checkout en Figma](https://www.figma.com/design/k6JZRdgbO7YtZXeFqygE8p/Mockups?node-id=1-5&p=f&t=PXeKrikbDjSdUQ5l-0) como referencia visual. Cubrir estados desktop/mobile y casos de spec React.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F024-BE-001

- **Trabajo:** Validar/mejor beneficio con proveedor, sin consumo de cupón; sustituir quote, definir quitar y falla segura.
- **Terminado cuando:** DTO, validación, errores y ownership probados con fixtures; transacciones/versiones donde aplica. Adaptador real no activado si gate externo sigue abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F024-INT-001

- **Trabajo:** Homologar y probar integración real y condiciones: I-01, G-BENEFIT; no sólo fixture.
- **Terminado cuando:** Contrato/configuración y gates enlazados, pruebas positivas/negativas y timeout autorizadas pasan; evidencia distingue sandbox de mock.
- **Evidencia:** Caso positivo REAL en producción registrado arriba (`POST /api/v1/checkout/benefits`, HTTP 200, 2.589 ms, descuento G6 de S/ 3,99). No cubre negativos, timeout ni auditoría de correlación.
- **Bloqueo / liberación:** Timeout, negativos del contrato y traza G6 pendientes; mantener la tarea abierta hasta completarlos y hasta la revisión independiente.

### TASK-F024-QA-001

- **Trabajo:** Probar aplicar no acumula descuento manual; 422 no pierde quote válida; quitar recalcula y no consume; respuesta vieja no reemplaza última quote; incluir cada estado visual y transición documentada.
- **Terminado cuando:** Casos unitarios/componentes/API y E2E aplicables pasan con evidencias; pruebas mock y reales etiquetadas. Hallazgos corregidos/reprobados.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F024-QA-002

- **Trabajo:** Quote ajena/vencida, cupón no logs, no consumo en validación ni fraude por total del cliente.
- **Terminado cuando:** Negativos de seguridad pasan en entorno propio/autorizado, scans SAST/SCA/secrets y DAST aplicable adjuntos sin secretos. Sin hallazgo crítico/alto explotable abierto.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.

### TASK-F024-DOC-001

- **Trabajo:** Actualizar trazabilidad specs↔implementación↔pruebas, enlaces Figma y decisiones resueltas; documentar operación/errores relevantes.
- **Terminado cuando:** Fuentes vigentes coherentes, evidencias reales y revisión independiente; no marcar funcionalidad terminada con integración pendiente.
- **Evidencia:** Pendiente. Añadir revisión de código, comando/entorno/casos/resultados, hallazgos/retest y aprobación; sin secretos/PII.
- **Bloqueo / liberación:** Respetar dependencias del tablero y Ready; no existe evidencia de ejecución todavía.


## Registro de revisión

| Fecha/semana | Cambios de estado | Evidencia / bloqueo / decisión | Revisó |
|---|---|---|---|
| Semana 6, preparación | Creación de tareas; sin ejecución | Specs y plan elaborados; integración pendiente donde se indica | Revisión humana pendiente |
| 06/12/2026 | `TASK-F024-INT-001` pasa a **En progreso**; evidencia REAL parcial de F-024 | Evaluación REAL de `ENTRENA5` en producción (HTTP 200, descuento S/ 3,99, sin pedido ni reserva); faltan negativos, timeout, traza G6 y revisión independiente | Pendiente de revisión de Diego Espinoza |

Actualizar filas existentes; no crear un segundo conjunto de tareas por variante desktop/mobile ni por cada estado visual. Si hace falta dividir una tarea, conservar ID padre y crear sufijo incremental con alcance/existencia verificable.
