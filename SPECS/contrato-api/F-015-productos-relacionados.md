# Spec de contrato API — F-015 Visualizar productos relacionados

`GET /api/v1/catalog/products/{slug}/recommendations` — lectura pública del BFF Marketplace.

```json
{"data":[{"productId":"PRD-REC-1","slug":"medias-runner","name":"Medias Runner","image":{"url":"https://cdn.example.com/medias.webp","alt":"Medias Runner"},"type":"CROSS_SELL","price":{"amount":89.90,"currency":"PEN"},"presentationOrder":1}],"meta":{"sourceProductId":"PRD-1"}}
```

`type` admite `CROSS_SELL` o `UPSELL`; precio puede ser `null`. Se devuelve un máximo de 8 tarjetas completas, activas y deduplicadas. El BFF consulta la ruta G6 `/api/v1/recomendaciones` con el scope `recomendaciones:leer` y enriquece cada `product_id` con Catálogo; candidatos no enriquecibles se omiten. `200` con arreglo vacío es un resultado de negocio válido. Los fallos técnicos producen un `5xx` neutro y correlacionado con `X-Request-Id`, para que el cliente pueda distinguirlos del vacío; no se exponen errores externos al visitante.

El request es `GET /api/v1/recomendaciones?productoId={productId}&canal=MARKETPLACE`. El contrato G6 0.7.0-rc.3 marca la ruta y el scope como provisionales/pendientes de registro de seguridad. El Backend mantiene gate por operación y pin independiente; la homologación, grants y prueba REAL siguen pendientes.

- [ ] **API-CA-F015-01:** La salida no contiene duplicados ni el producto origen.
- [ ] **API-CA-F015-02:** Una recomendación sin slug/nombre/imagen comercial válida no llega al frontend.
