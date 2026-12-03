# Spec de contrato API — F-015 Visualizar productos relacionados

`GET /api/v1/catalog/products/{slug}/recommendations` — lectura pública del BFF Marketplace.

```json
{"data":[{"productId":"PRD-REC-1","slug":"medias-runner","name":"Medias Runner","image":{"url":"https://cdn.example.com/medias.webp","alt":"Medias Runner"},"type":"CROSS_SELL","price":{"amount":89.90,"currency":"PEN"},"presentationOrder":1}],"meta":{"sourceProductId":"PRD-1"}}
```

`type` admite `CROSS_SELL` o `UPSELL`; precio puede ser `null`. Se devuelve un máximo de 8 tarjetas completas, activas y deduplicadas. Para resolver el slug de origen y enriquecer cada `product_id`, el BFF consulta Catálogo con `catalogo:leer`; la llamada a G6 `/api/v1/recomendaciones` requiere además `recomendaciones:leer`. Ambos scopes deben pertenecer a un token con audiencia `api-productos`. Candidatos no enriquecibles se omiten.

`200` con `data: []` es un resultado de negocio válido cuando G6 responde correctamente sin candidatos. Un fallo técnico, de autenticación, de contrato o de timeout produce un `5xx` neutro y correlacionado con `X-Request-Id`; nunca se convierte en `200` vacío. Así el cliente distingue vacío real de fallo y puede omitir la región sin bloquear la ficha.

El recorrido REAL tiene un deadline upstream de 15.5 s compartido por toda la petición, incluido un token G7 frío. Dentro de ese límite, las recomendaciones G6 tienen un tope de 8 s y las lecturas de origen/enriquecimiento tienen un tope individual de 2.5 s; hasta 8 enriquecimientos se ejecutan en paralelo y conservan el orden de G6. El proxy Frontend espera 18 s para F-015, dejando 2.5 s de margen sobre el deadline upstream. Son límites configurados, no una medición de latencia REAL; la evidencia de latencia queda pendiente de la prueba autorizada.

El request es `GET /api/v1/recomendaciones?productoId={productId}&canal=MARKETPLACE`. El contrato G6 0.7.0-rc.3 marca la ruta y el scope como provisionales/pendientes de registro de seguridad. El Backend mantiene gate por operación y pin independiente; la homologación, grants y prueba REAL siguen pendientes.

- [ ] **API-CA-F015-01:** La salida no contiene duplicados ni el producto origen.
- [ ] **API-CA-F015-02:** Una recomendación sin slug/nombre/imagen comercial válida no llega al frontend.
