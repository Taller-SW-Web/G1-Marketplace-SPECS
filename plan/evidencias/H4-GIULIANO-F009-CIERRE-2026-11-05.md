# F009 — cierre por tarea al 05/11/2026

## Adenda de revisión de INT #57 — 06/12/2026

Esta adenda reconcilia la evidencia más reciente de #57. No modifica el issue remoto ni vuelve a ejecutar llamadas.

- La decisión del PO [#7225273408](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/57#issuecomment-7225273408) permite tratar #57 por separado de #45 después de revisar su evidencia; no declara aceptación por sí sola.
- El retest posterior al cambio de BFF a APIM de G6, documentado en [#7226499356](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/57#issuecomment-7226499356) y el artefacto [TASK-F009-INT-001-apim-retest.md](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/blob/e386f35ff7b4479fde303b57139463a50ea1f69b/docs/evidencias/H4/giuliano/2026-11-27/TASK-F009-INT-001-apim-retest.md), usó BFF SHA comunicado bcac2f6b279954c43bfa067a773c6629c6bbc502. Las cuatro lecturas HTTP 200 / REAL fueron: NAME_ASC página 0, ord-002, 18:42:15 UTC, request ID BFF 0088eb53-710c-4d7e-93ec-36a11101a83f; NAME_ASC página 1, ord-001, 18:42:34 UTC, 4afd4a2d-c2e3-4656-b00f-49ff04213103; NAME_DESC página 0, ord-002, 18:42:52 UTC, 5f0d10a8-c26e-4222-a1df-317bd7fb0f82; NAME_DESC página 1, ord-001, 18:43:10 UTC, be02fbca-29d3-4e5b-b2d6-f774755f6bfa. Cada respuesta indicó size 1, totalElements 2 y totalPages 2.
- En [#7229190208](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/57#issuecomment-7229190208), Sebastián dio conformidad independiente al orden y continuidad entre páginas para ese par de productos homónimos y ese corte. La observación limita el alcance a los dos productos y señala que no hay versión ni correlation ID upstream de G6. Es una limitación de alcance/traza, no una falla funcional observada.
- La revisión independiente ya está registrada; no se atribuye garantía global ni de disponibilidad continua. El issue remoto sigue abierto y esta nota no cambia su estado.


## Auditoría del DoD completo de BE #57 — 06/12/2026

El criterio exige contrato/configuración y gates enlazados, además de pruebas positivas/negativas y timeout autorizadas que pasen, separando REAL, sandbox y MOCK.

- Positivo live y conformado: retest APIM del 27/11 (#7226499356), cuatro lecturas 200/REAL para NAME_ASC/NAME_DESC × páginas 0/1, ord-002 → ord-001, size 1, totalElements 2 y totalPages 2. El BFF comunicado fue bcac2f6; Sebastián conformó el orden/continuidad sólo para esos dos homónimos y ese corte (#7229190208).
- Negativos locales/sintéticos: el artefacto TASK-F009-INT-001.md (#7222046105) reporta 5 suites / 50 PASS con fixtures y stubs; los mocks cubren desempate y errores/timeout del adaptador, no a G6. test/catalog-g6-contract.e2e-spec.ts usa un servidor HTTP local y credencial sintética para simular 401/403/429/503; catalog-security-h4.spec.ts valida sort inválido/duplicado con fuente MOCK. No son pruebas autorizadas de negativo en el despliegue G6.
- Observaciones negativas live no equivalentes a un caso aprobado: el 503 de Vercel/Render del 27/11 se asoció en logs con PROVIDER_HTTP_403, sin causa ni fallo inducido (#7222046105). El 401 anónimo directo a G6 se menciona sin respuesta upstream adjunta en TASK-F009-INT-001.md. Ninguno prueba el tratamiento de un negativo autorizado en el recorrido aprobado.
- Timeout live: el sondeo del 27/11 falló por EAI_AGAIN a los 71 ms antes de HTTP (#7213592327); no llegó al BFF/G6 y no es timeout del servicio. No hay evidencia de un timeout autorizado integrado que pase.
- Configuración/traza: el código local referencia contrato 0.6.0-rc.1 / SHA f64bfe9, pero el retest no incluye versión/correlationId upstream de G6. Los request IDs de las cuatro respuestas son del BFF.

**Clasificación completa:** #57 sigue incompleta aunque el positivo REAL esté revisado. Faltan pruebas negativas y timeout autorizadas que pasen en el gate integrado, y evidencia upstream de contrato/configuración. El PO permite evaluar #57 separada de #45 (#7225273408), pero eso no elimina los criterios de su DoD. No se repitieron llamadas.

**Seguimiento del 26/11:** [Evidencia vigente para revisión de catálogo](H4-GIULIANO-CATALOGO-REVISION-2026-11-26.md). Este informe conserva el corte histórico del 05/11.

Responsable: Giuliano. Revisor principal asignado: Sebastián. Esta actualización documenta trabajo entregado y requisitos de cierre; no cambia el DoD, los responsables ni las dependencias. Son seis tareas trabajadas, no seis implementaciones ausentes.

## Ya realizado y qué permanece

**Entregado:** NAME_ASC/DESC → NOMBRE_ASC/DESC; sort explícito; rechazo de enum/inyección; fixtures con ID ascendente para empate, incluso entre páginas.

**Evidencia REAL disponible:** Ambos órdenes respondieron en ensayos reales previos. La muestra no tenía nombres iguales: el empate REAL sigue INCONCLUSIVE. El código G6 revisado contiene desempate por ID.

**Retirado de pendientes actuales:** No queda implementar otra vez sort ni el desempate del fixture. Una prueba MOCK o la mera existencia del SQL no acredita el desempate del despliegue.

**Frontera restante de la función:** Con datos G6 de nombres iguales y resultados esperados, comprobar orden global, ID ascendente en empate y continuidad entre páginas en el corte publicado. Registrar versión/garantía del proveedor y revisión de Leónidas/Sebastián.

## Matriz individual de las seis issues

| Tarea / issue | Commit individual original | Incorporado a develop | Qué falta para cerrar esta tarea |
| --- | --- | --- | --- |
| [TASK-F009-FE-001](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/issues/33) | [cec521ee23](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/commit/cec521ee231251383628c74b098e3e39cfdb9d09) | Entrega incorporada por squash de PR; SHA individual conservado en rama | Registrar la aceptación de los criterios FE de esta tarea con Sebastián (estados, props/eventos, desktop/mobile y navegación/URL aplicables) y de su dependencia OPS. El merge revisado por Jim ya está acreditado. Los pendientes de integración de la función no se convierten en falta de implementación del componente. |
| [TASK-F009-BE-001](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/56) | [afecaa8246](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/commit/afecaa8246e1f25d2c313e2fb34ad8a713118889) | Entrega incorporada por squash de PR; SHA individual conservado en rama | Registrar la aceptación del DoD Backend y dependencia OPS con el revisor asignado: DTO, validación, errores y proyección/ownership probados. Jim ya aprobó el merge; Leónidas revisó el alcance MOCK. Los casos REAL pendientes pertenecen al cierre de INT; no exigir reescribir el adaptador ya entregado. |
| [TASK-F009-INT-001](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/57) | [06f94bfee6](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/commit/06f94bfee6545f45235d378022c337883eeb38f3) | Entrega incorporada por squash de PR; SHA individual conservado en rama | Con datos G6 de nombres iguales y resultados esperados, comprobar orden global, ID ascendente en empate y continuidad entre páginas en el corte publicado. Registrar versión/garantía del proveedor y revisión de Leónidas/Sebastián. Confirmar configuración/acceso del entorno: public-read-only explícito tras integrar #273, o JWT con grant/emisión verificados. JWT no es un prerrequisito técnico del modo público acordado. Conservar las dependencias formales originales de esta INT. |
| [TASK-F009-QA-001](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/issues/34) | [822cf7c189](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/commit/822cf7c1897630dfd19eb356af148fbf0855f840) | Entrega incorporada por squash de PR; SHA individual conservado en rama | Completar y revisar la matriz por criterio de esta QA con Sebastián/QA, incluyendo el recorrido REAL y los casos pendientes de la función en el entorno acordado. Con datos G6 de nombres iguales y resultados esperados, comprobar orden global, ID ascendente en empate y continuidad entre páginas en el corte publicado. Registrar versión/garantía del proveedor y revisión de Leónidas/Sebastián. Las pruebas locales/fixtures ya ejecutadas permanecen como evidencia y no se repiten por rutina. |
| [TASK-F009-QA-002](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/58) | [776017e94a](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/commit/776017e94a45ef3ab53cc59be97066c51a43b204) | Entrega incorporada por squash de PR; SHA individual conservado en rama | Adjuntar/revisar negativos del corte y SAST/SCA/secret scan ya existentes; completar DAST aplicable y revisión de riesgos con Andrés/seguridad en entorno propio/autorizado, corregir/reprobar hallazgos y acreditar la dependencia OPS de la tarea. No confundir controles locales/CI con aceptación de staging. |
| [TASK-F009-DOC-001](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/59) | [758ce2787e](https://github.com/Taller-SW-Web/G1-Marketplace-SPECS/commit/758ce2787e3ae3e4136a344ecbf8aafcf1c9b681) | No; documento entregado en SPECS #16 | Revisión independiente y merge de esta actualización en SPECS #16; coherencia de fuentes/specs/evidencias y dependencias INT/QA funcional/QA seguridad originales satisfechas. El texto y el commit documental ya están entregados; no falta redactar la tarea desde cero. |

Se verificaron los 30 commits individuales en sus ramas de entrega. Los 25 aportes FE/BE/INT/QA se incorporaron mediante los squash de FE #124 y BE #265; esos SHA individuales no son ancestros literales de develop. Los cinco DOC permanecen en SPECS #16. Incorporar el artefacto de INT/QA no acredita que sus pruebas externas o aceptación estén completas.

No se exige que las 30 issues cierren juntas. FE/BE se evalúan con su DoD y dependencias; INT exige evidencia REAL y despliegue; ambas QA conservan su alcance; DOC conserva sus dependencias INT/QA. La revisión de merge de Jim se registra y no se borra, pero no se atribuye una aceptación de todos los criterios a Sebastián sin su registro.

## Entregas y revisiones comprobadas al 05/11

- [Frontend #124](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/124) y [Backend #265](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/265) aprobados por Jim y fusionados. HEAD de código revisado: FE dcd949374ee173a70be621bac3c61401637313df; BE 9a1909522aa80b2abdc117b9a7c0c9e729b5dc28. La aprobación se refiere al alcance MOCK revisado, no a una aceptación REAL por función.
- [Backend #273](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/273) prepara public-read-only, tiene aprobación técnica de Leónidas y tres CI correctas; sigue abierto a develop. Mantiene service-token por defecto y demo-no-auth prohibido en producción.
- [Backend #275](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/275) ya implementa F011 REAL por slug sobre #273; tres CI correctas, pendiente de revisión de Sebastián, cambio de base tras el merge del padre e integración. Es apoyo al bloque de detalle, no otra tarea nueva F006–F010.
- [Frontend #132](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/132) ya publica runner/guía REAL reproducibles y pins; cinco ejecuciones correctas. [Prueba desde otra red](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/actions/runs/42077019424): TLS verificado e instalación/build nuevos con Next→BFF→G6 REAL. Falta revisión/merge; al integrar el nuevo Backend, actualizar pins para el conjunto.
- [Leónidas #274](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/274) ya prepara client_credentials/caché/renovación, con CI correcta; falta grant/emisión real. Una simulación de merge reproduce conflicto en provider.ts entre los modos público y client-credentials. Si se integran ambos, reconciliar y retestar; el cliente F011 de #275 necesita integración explícita para usar client-credentials.

No se han solicitado nuevas revisiones formales ni modificado asignaciones con esta reconciliación. Mantener un revisor independiente del artefacto.

## Corte público y límites de la evidencia

Sondeo del 05/11/2026, inicio 13:45:09 Lima; GET acotados sin credenciales y con TLS, máximo tres lectores. G1 web Home/búsqueda/filtros: 503 CATALOG_TIMEOUT (aprox. 9,5 s); BFF directo: sin respuesta dentro de 20 s. No se identifica la causa, SHA o configuración activa sin evidencia OPS. G6: categorías 200 (ocho), listado 200 (cuatro; 12,2 s), marcas 503, precioMin=0 503 SERVICIO_NO_DISPONIBLE. Son observaciones puntuales, no un SLA. No conservar filtros 404 ni UNCONFIGURED del sondeo anterior como diagnóstico actual.

Andrés/Fernando verifican runtime/readiness/logs, SHA FE/BFF, destino Next y configuración efectiva de auth, contrato, medios y presupuestos; Giuliano prueba el recorrido publicado. El host slzglmtiyrzygpkiuthf.supabase.co continúa autorizado sólo para ensayo local hasta confirmación/aprobación remotas. El objetivo G6 de cinco segundos sigue pendiente de acreditación.

## Reproducir y completar la aceptación

1. Reutilizar scripts y comandos de [la evidencia del 03/11](H4-GIULIANO-F009-2026-11-03.md), con el SHA/modo realmente ensayados. No ejecutar contra BD/secretos productivos.
2. Registrar por caso: criterio, SHA FE/BFF/contrato/proveedor, URL/entorno, configuración sanitizada, entrada lógica, esperado, observado, estado PASS/FAIL/BLOCKED/INCONCLUSIVE, correlación y revisor. No publicar tokens/cookies/PII.
3. Separar fixture, doble HTTP, G6 REAL local, otro origen de red y G1 publicado. Los CI de #273/#275 incluyen pruebas sintéticas; #132 aporta una prueba viva local/CI. Ninguno declara por sí solo producción aceptada.
4. Giuliano: comprobación/registro; Gabriel/G6: dataset y comportamiento del corte; Leónidas: revisión Backend/contrato; Sebastián: revisión principal; OPS: publicación.
5. Atender observaciones y cerrar cada issue que cumpla su DoD; registrar explícitamente el pendiente de las demás.

## Procedencia

Reconciliación documental y lectura de API GitHub/código/CI existentes; no se ejecutaron suites de aplicación nuevas para esta edición de Markdown. Sondeo de sólo lectura descrito arriba. IA: Codex para contrastar fuentes y preparar documentación; aceptación humana independiente pendiente. Los informes privados de la raíz y .local-private no forman parte de esta entrega.
