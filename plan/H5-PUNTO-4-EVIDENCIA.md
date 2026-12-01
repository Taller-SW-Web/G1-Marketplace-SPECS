# H5 · Punto 4: APIM y dos intercambios asíncronos

Actualización de evidencia al 28/11/2026. **REAL**: observado en un entorno compartido/autorizado; indicar si fue reportado por otro equipo. **LAB LOCAL**: infraestructura aislada con datos sintéticos. **LAB / CI**: prueba del candidato con PostgreSQL desechable y dobles donde se indique. **NOT_RUN**: no hay ejecución o traza acreditada para ese alcance. La fecha de una aprobación o un merge no es la fecha de una prueba.

## APIM · Política → prueba → resultado → enlace

| Política | Prueba | Resultado, HTTP y hora | Enlace de evidencia |
|---|---|---|---|
| JWT (`validate-jwt`) | Dos GET a `/v1/wishlist`: sin token y con valor sintético inválido, en la ronda QA del 28/11 | **REAL, 28/11:** ambos casos devolvieron `401` (sin JWT: `03d6cf29-972b-4fd8-af52-4ccbe7fc0bf4`; JWT inválido: `05a494be-2f9f-42e2-9ad8-59038430cfec`). Esto acredita los HTTP observados, no el XML efectivo de la revisión desplegada | [Retest #394](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/394#issuecomment-7235586795). Export sanitizado y cotejo con política efectiva **pendientes** |
| Rate limit | Solicitudes autorizadas a la ruta de prueba; detenerse en los `429` observados | **REAL, 28/11:** intentos 55 y 48 devolvieron `429`, con `Retry-After: 35` (`ad588c44-9101-4295-a5c0-e5a4e0440d89`) y `Retry-After: 26` (`e3404151-1c8c-408b-93d9-c64ef91ac4a2`). No inferir umbral efectivo ni causa a partir de estas observaciones | [Retest #394](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/394#issuecomment-7235586795) |
| Caché Redis | Dos GET idénticos a `/v1/docs/specs`, entrada fría y segunda lectura en el TTL de 60 s | **NOT_RUN:** sigue pendiente la evidencia MISS/HIT. El owner confirmó que la caché está conectada; esa confirmación no demuestra un `MISS` seguido de `HIT`. Catálogo y privadas quedan `no-store` | [Retest #394](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/394#issuecomment-7235586795) |
| Correlación APIM → BFF | GET de catálogo y cotejo del request ID entre APIM y los registros de Render | **REAL, 28/11, alcance observado:** `GET /v1/catalog/products` devolvió `200` y `x-catalog-source: REAL`; APIM y Render correlacionaron `2d08b1e6-443b-409c-b56d-f66400724ade`. Render registró `catalog_read` y `http_access`, ambos `200`. El portal mostraba revisión 2 `Current` y revisión 1 `Online`. Esto acredita la solicitud correlacionada, no el export del XML efectivo ni un salto del frontend | [Retest #394](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/394#issuecomment-7235586795). Export sanitizado y cotejo del XML efectivo **pendientes** |

Por ejecución nueva: guardar hora UTC, método/ruta, HTTP y solo las cabeceras o campos necesarios. Los resultados observados el 28/11 están enlazados por política; no permiten inferir el umbral de rate limit ni el MISS/HIT de caché. No incluir claves de suscripción, tokens, payloads o PII.

### Políticas como código: referencia de Git ≠ export de Azure

El [XML de #359 en `develop` (`b45c608`)](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/blob/b45c608/azure-apim/policies/api-policy.xml) es la referencia versionada, **no** el export de la revisión desplegada. [Solicitud de export a Andrés](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/394#issuecomment-7204663475): **pendiente**. En Azure Portal, identificar primero la revisión y API que atienden `/v1`. En el editor de código, tomar en solo lectura el XML de **All operations** y de los scopes relevantes que se hereden o sobreescriban (global/producto/operación; registrar los que no aplican). No guardar ni aplicar cambios en el portal. Conservar las referencias `{{named-value}}`, nunca resolverlas al valor, y revisar literales y comentarios antes de versionar. No incluir secretos, payloads ni IDs de cuentas o suscripciones.

Tras revisión de Andrés: guardar el snapshot por ámbito mediante PR en Backend, bajo `azure-apim/evidence/marketplace-api/`, con metadatos (revisión efectiva, fecha UTC, persona que verificó, ETag si está disponible y diferencias con #359). Anotar redacciones y SHA del snapshot sanitizado; no mezclarlo con `azure-apim/policies/api-policy.xml` ni promoverlo como plantilla de despliegue. La traza HTTP y el snapshot acreditan cosas distintas.

## A · Seguridad (G7) → RabbitMQ → Marketplace

Contrato: [SPECS #22, G7 v1](https://github.com/Taller-SW-Web/G1-Marketplace-SPECS/blob/ca7700679b8093bfecc0aead9e666f9f183958b1/plan/ACUERDO-RABBITMQ-G7.md). El identificador del contrato es `eventoId`.

| Prueba | Resultado y alcance | Enlace |
|---|---|---|
| Recepción | **NOT_RUN** para el evento de Christian de esta ronda. Solo un consumidor tras confirmación de Jim, verificar hora, conteo antes/después y una fila. No sumar entregas previas de otra ronda. | [#314](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/314) / [#315](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/315) |
| Deduplicación | **LAB LOCAL**, una fila para dos entregas del mismo evento; no duplicado REAL en broker compartido | [#317, `5991457`](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/317#issuecomment-7203197884) |
| Reintento con backoff | **LAB LOCAL**, `1005/2006/4006 ms` y DLQ tras agotar intentos; no medición en el compartido | Ensayo `7a75c1c` (candidato distinto al de la reconexión); [implementación #363](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/363) |
| Caída/recuperación | **LAB LOCAL**, corte de conexión del consumidor, dos entregas acumuladas, reconexión automática, cola drenada y una fila. No se cayó el broker completo | [#317, `5991457`](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/317#issuecomment-7203197884) |

**Bloqueo (#316) es otra prueba.** #389 está integrada, con el flag apagado por defecto. Acreditar invalidación de sesión y purga de la cuenta QA solo tras confirmar entorno, consumidor único y orden por usuario con G7. Un `usuario.creado` no acredita el bloqueo. No publicar `eventoId` ni identificadores de usuarios fuera del canal autorizado.

```mermaid
sequenceDiagram
    participant G7 as G7 / Seguridad
    participant MQ as RabbitMQ
    participant C as Consumidor Marketplace
    participant DB as PostgreSQL / inbox
    G7->>MQ: Publica evento v1 (eventoId)
    MQ-->>C: Entrega o vuelve a entregar
    C->>DB: Persiste una vez por eventoId
    alt Primera entrega o duplicado
        DB-->>C: Commit o evento ya registrado
        C-->>MQ: ACK sin segunda fila
    else Persistencia falla
        DB-->>C: Error, sin commit
        alt Quedan intentos
            C->>MQ: Publica reintento con espera (mismo eventoId)
            MQ-->>C: Confirma publicación
            C-->>MQ: ACK de la entrega anterior
            MQ-->>C: Nueva entrega tras la espera
        else Intentos agotados
            C-->>MQ: Descarte hacia DLQ
        end
    end
    Note over MQ,C: Si se corta la conexión, las entregas pendientes se retoman tras reconectar<br/>Backoff, DLQ y reconexión se demostraron en laboratorio
```

## B · Despacho → Ventas → webhook Marketplace

Contrato [SPECS #20, H-05](https://github.com/Taller-SW-Web/G1-Marketplace-SPECS/blob/ccb504f8f9ef276a73dac71f3661d780d9432d17/plan/ACUERDO-WEBHOOK-ENVIOS-H05.md). El `eventId` del webhook es UUID; si el productor usa `idEvento` distinto, documentar su correspondencia sin reemplazar los IDs en los reintentos.

| Prueba | Resultado y alcance | Enlace |
|---|---|---|
| Recepción | **REAL reportado:** siete eventos de ejemplo de Ventas, siete IDs únicos en el inbox de Render (`16:05:47–16:05:50 UTC`, 26/11). Esto acredita Ventas → Marketplace, no una traza desde Despacho para los siete | [#318](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/318#issuecomment-7202913749) |
| Deduplicación | **LAB / CI:** `200`, `duplicate:true` y una fila al repetir `eventId`. **REAL:** sin traza corroborada; el conteo de siete IDs únicos no prueba el caso | [Job PostgreSQL #399](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/actions/runs/45899560721/job/140181721101) · [solicitud de traza](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/320#issuecomment-7204663483) |
| Reintento con backoff | **LAB / CI:** error de persistencia, `503` sin fila → reintento con mismos IDs → `200` y una fila. **REAL:** #318 reportó reintento tras timeout, sin intervalo acreditado. #320 **NOT_RUN** intermodular: registrar hora de cada intento, intervalo y si el reintento lo disparó Ventas; no inferir una política de backoff a partir de un reintento | [#399](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/399) · [#320: ventana propuesta](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/320#issuecomment-7204900998) |
| Caída/recuperación | **LAB / CI:** recuperación de un fallo de escritura, no de una caída del servicio. Prueba de caída como tal **NOT_RUN**. El arranque en frío reportado no es caída controlada | [CI #399](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/actions/runs/45899560721/job/140181721101) · [#318](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/318#issuecomment-7202913749) |

```mermaid
sequenceDiagram
    participant D as G2 / Despacho
    participant V as G5 / Ventas
    participant H as Endpoint webhook H-05
    participant C as Receptor Marketplace
    participant DB as PostgreSQL / inbox
    D->>V: Actualización de envío
    V->>H: POST (eventId, correlationId)
    H->>C: Valida credencial y esquema
    C->>DB: Guarda por eventId único
    alt Persistencia correcta
        DB-->>C: Commit o duplicado
        C-->>H: accepted=true y duplicate según resultado
        H-->>V: HTTP 200
    else Fallo de persistencia controlado en QA (#320)
        DB-->>C: Error, sin commit
        C-->>H: Error temporal
        H-->>V: HTTP 503
        Note over V,H: Registrar intervalo y origen del reintento<br/>No asumir backoff ni caída verificados
        V->>H: Reintento, mismos eventId y correlationId
        H->>C: Valida y procesa
        C->>DB: Persiste el evento
        DB-->>C: Una fila
        C-->>H: Aceptado
        H-->>V: HTTP 200
    end
```

Diagramas **propuestos para revisión de Sebastián y Giuliano** en [#321](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/issues/321). Describen el contrato y los caminos de fallo, no certifican la ejecución de todos los escenarios. Ventana #320 propuesta: 27/11, 11:30–12:00 Lima, pendiente de confirmación de Ventas y Despacho y de un entorno QA aislado. APIM #394 mantiene las 10:30 Lima. Sin pedido real, fallos en Render compartido o reenvíos a ciegas.

## Extras después de P1

- **Punto 5:** la descripción recibida está incompleta. No crear colas en el compartido ni repetir #317. Si se refiere a descarte sin bloquear el siguiente válido, distinguir «llegó a DLQ» (laboratorio ya ejecutado) de «el válido posterior avanzó» (requiere su propia traza).
- **Fuera de orden (LAB LOCAL):** [BE #406](https://github.com/Taller-SW-Web/G1-Marketplace-Backend/pull/406), `16c42b9`. Con `npm run test:ventas:webhook:postgres`, PostgreSQL 16 desechable aplicó 11 migraciones y pasó la suite **6/6**. Llegó `ENTREGADO` y después `DESPACHADO` con otro UUID y timestamp posterior: dos `200`, dos filas y seguimiento en `ENTREGADO` después de ambos ingresos. La lectura de Ventas fue **MOCK**; no se cambió código de producción ni se usó un pedido real.
- **FE #140:** [FE #170](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/pull/170) está fusionada; prepara el proxy de catálogo y el prefijo configurable `/v1`. El deployment de `pruebas` no acredita por sí solo que use APIM. Pedir a Sebastián una navegación con un GET de catálogo, revisión FE, origen configurado y cotejo con APIM. Si el navegador solo llama a `/api/catalog`, la traza del proxy/servidor debe demostrar el salto a APIM. Clave exclusiva de servidor; no publicarla ni cambiar otro entorno.
