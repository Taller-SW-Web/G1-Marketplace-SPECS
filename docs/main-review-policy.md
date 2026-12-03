# Piloto de revisión de PRs a main

El workflow de SPECS evalúa las PRs a `main` de Frontend, Backend y SPECS. Cada ejecución reconstruye la lista de revisores individuales desde el historial de solicitudes y comprueba las aprobaciones del SHA actual. Una solicitud pendiente a un equipo requiere que un mantenedor la reemplace por revisores individuales. El check se publica en el commit de prueba de merge.

## Configuración del piloto

1. Registrar una GitHub App privada en Taller-SW-Web e instalarla únicamente en los tres repositorios. Otorgar **Checks** en escritura, **Issues** y **Pull requests** en lectura. La ejecución programada usa la API de GitHub y permite desactivar los webhooks en esta fase.
2. Crear el entorno `main-review-policy` en SPECS y limitarlo a la rama `main`. Guardar la clave privada como secreto de ese entorno con el nombre `REVIEW_APP_PRIVATE_KEY` y el identificador como variable de repositorio `REVIEW_APP_ID`.
3. Ejecutar el workflow `Main review policy` desde `main` y verificar que los resultados se muestran en las PRs y corresponden al commit de prueba de merge. El workflow queda deshabilitado hasta definir la variable de la App.

## Verificación

`node --test scripts/main-review-policy.test.mjs` cubre unanimidad, decisiones obsoletas, solicitudes de cambios y retiro autorizado. `node scripts/run-main-review-policy.mjs --inspect` usa `GITHUB_TOKEN` y se limita a leer la API.

Las ejecuciones programadas son adecuadas para un piloto informativo. Entre ejecuciones, GitHub puede mostrar el resultado anterior si se agrega un revisor o se descarta una aprobación. Antes de usar el check como requisito estricto, hay que probar un mecanismo que valide el estado actual al autorizar el merge.
