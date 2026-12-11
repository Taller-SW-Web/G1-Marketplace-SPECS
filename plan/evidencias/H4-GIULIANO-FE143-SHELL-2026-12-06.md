# FE #143 · implementación local del shell H5 · 6/12/2026

Adenda de evidencia local para [Frontend #143](https://github.com/Taller-SW-Web/G1-Marketplace-Frontend/issues/143). No publica cambios en GitHub.

## Referencias y decisiones de alcance

- La dirección visual aprobada H5 está en los frames [Shell / Desktop / Búsqueda activa](https://www.figma.com/design/k6JZRdgbO7YtZXeFqygE8p/Mockups?node-id=537-633), [Shell / Mobile / Menú abierto](https://www.figma.com/design/k6JZRdgbO7YtZXeFqygE8p/Mockups?node-id=537-711) y [Sugerencias del buscador](https://www.figma.com/design/k6JZRdgbO7YtZXeFqygE8p/Mockups?node-id=537-689). No había Code Connect para la cabecera consultada.
- Categorías vienen de `useCatalog("home", isHome)` y navegan a `/catalogo?categoryIds=…`; no se agregan categorías ni destinos.
- Las sugerencias reutilizan F-007 y `readCatalog("products?q=…&page=0&pageSize=6", …)`. El retardo es 250 ms, la petición anterior se cancela, se limitan resultados a seis, flechas/Enter seleccionan y Escape cierra sin limpiar la búsqueda. Si la consulta falla, se oculta la lista y se conserva el submit visible.
- El drawer móvil se implementó con `<dialog>.showModal()` para el foco modal, el fondo inerte, Escape, botón de cierre y retorno del foco.
- El frame muestra una barra con el texto «Descubre las ofertas del catálogo», pero el `HomeDTO` consumido por el shell sólo define categorías y productos destacados y no hay fuente de contenido promocional aprobado para esta cabecera. Como V-005 y DS-001 §8.1 permiten la barra sólo con contenido aprobado, la implementación la deja ausente hasta recibir ese dato; no fija el texto del frame como promoción permanente.
- Los footers reflejan el copy desktop (`Inka Athletics Marketplace`; «Ayuda con mi pedido · Envíos y devoluciones · Términos y privacidad») y mobile (`Inka Athletics Marketplace`; «Ayuda · Envíos · Privacidad»). Se muestran como texto, no como enlaces, porque no se encontraron destinos aprobados; ninguno de los dos frames inspeccionados muestra copyright.

## Cambios locales

Commit Frontend `f69c54556569af722d501d22dac1886522403c10` en la rama `feat/giuliano-hito4`:

La aserción específica de cancelación se reforzó en Frontend, commit 1bd406d6e25cebd3418303eb15ccd4613aca94c1: el test comprueba directamente el AbortSignal de la primera llamada antes y después del cambio de query, además de la segunda llamada. El test sigue sin ejecutarse porque Vitest no pudo cargar su binding nativo.

- `src/shared/ui/CategoryMenu.tsx`: menú desktop, drawer mobile, categorías activas y estados de carga/error/vacío.
- `src/features/catalog/SearchBox.tsx`: sugerencias de F-007, selección por teclado/clic, envío visible y degradación neutral.
- `src/shared/ui/Header.tsx`, `src/shared/ui/Footer.tsx`, `src/shared/ui/shell.css`, `src/app/layout.tsx`: composición desktop/mobile y estilos compartidos.
- `tests/components/category-menu-h5.test.tsx`, `tests/components/search-box-h5.test.tsx`: cobertura focal escrita para navegación/foco, query `pageSize=6`, seis resultados, cancelación, selección, Escape y error-neutral.
  - Para cancelar una petición ya iniciada, `aborts the started request when the query changes` espera los 250 ms con `ni`, comprueba que `readCatalog` inició una llamada y que su `AbortSignal` sigue activo, cambia a `nike` y comprueba que se abortó la primera señal; después espera el segundo debounce y contrasta la URL y la señal de la segunda llamada. Es una aserción escrita; Vitest no cargó la suite en este entorno.
- `tests/shell/global-shell.spec.ts` y `playwright.h5-shell.config.ts`: spec focal desktop 1366 px y mobile 390 px; define capturas `shell-desktop-after.png`, `shell-mobile-menu-after.png` y `shell-mobile-search-footer-after.png` bajo el directorio del runner.

`git show --check` del commit no reportó errores. Los cambios locales CRLF/LF preexistentes en el checkout se conservaron fuera del commit.

## Verificación observable

| Comando | Resultado | Alcance |
|---|---|---|
| `node_modules/.bin/tsc --noEmit --incremental false` | `exit_code=0` | Tipos de la rama local. |
| `node_modules/.bin/eslint src/shared/ui/CategoryMenu.tsx src/shared/ui/Header.tsx src/shared/ui/Footer.tsx src/features/catalog/SearchBox.tsx tests/components/search-box-h5.test.tsx tests/components/category-menu-h5.test.tsx tests/shell/global-shell.spec.ts playwright.h5-shell.config.ts` | `exit_code=0` | ESLint focal de los archivos cambiados. |
| `node_modules/.bin/vitest run --config vitest.config.mts tests/components/search-box-h5.test.tsx tests/components/category-menu-h5.test.tsx` | `exit_code=1` antes de cargar suites | `Cannot find native binding`; falta `@rolldown/binding-wasm32-wasi`. `0` suites y `0` tests ejecutados. |
| `node_modules/.bin/playwright test --config playwright.h5-shell.config.ts --list` | `exit_code=0`, 1 test descubierto | Sólo discovery; no ejecuta aserciones. |
| `node_modules/.bin/playwright test --config playwright.h5-shell.config.ts --output /tmp/qa-f014-shell-results` | `exit_code=1` al iniciar `webServer` | El runner no llegó a ejecutar el test. La reproducción local de este entorno reportó `listen EPERM 127.0.0.1:3216`; no se generaron capturas. |

## Clasificación

**#143 sigue incompleta.** El código tiene comprobación estática, pero las aserciones Vitest no cargaron y la corrida de navegador no inició. Por ello no hay screenshots implementados ni evidencia visual antes/después; el spec automatizado tampoco generó las capturas declaradas. También falta entregar contenido promocional aprobado como dato si Producto/UX exige que la barra aparezca. Falta revisión visual independiente y verificación del corte desplegado. No se afirma integración REAL ni aceptación.
