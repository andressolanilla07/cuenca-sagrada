# Vista de revisión en GitHub Pages

Andrés solicitó el 19 de diciembre de 2026 un enlace público para revisar el sitio. Esta autorización permite desplegar la implementación y sus recursos web ya publicados en el repositorio.

URL configurada: **https://andressolanilla07.github.io/cuenca-sagrada/**.

## Construcción y publicación

- `astro.config.mjs` usa el sitio `https://andressolanilla07.github.io` y la base `/cuenca-sagrada/` cuando `DEPLOY_TARGET=github-pages`.
- Sin esa variable, el desarrollo y la construcción locales conservan la base `/`.
- Las cinco páginas conservan sus rutas propias bajo la base del alojamiento. Imágenes, favicon, estilos y script de navegación utilizan la misma base.
- El workflow `.github/workflows/verify.yml` comprueba ambas modalidades. Las pruebas validan enlaces activos, destinos internos y existencia de imágenes, estilos y scripts generados.
- `.github/workflows/deploy-pages.yml` se activa al cambiar main o mediante `workflow_dispatch`. Instala con `npm ci`, ejecuta tipos, construcción, pruebas y auditoría antes de subir el artefacto de `dist/` y desplegarlo en el entorno `github-pages`.
- Las acciones están fijadas por SHA. Solo el trabajo de despliegue recibe `pages: write` e `id-token: write`; el trabajo de construcción recibe lectura de contenidos y Pages.
- En Settings → Pages se selecciona GitHub Actions como origen. El workflow no solicita tokens personales ni configura un dominio de pago.

## Revisión local de esta modalidad

```powershell
$env:ASTRO_TELEMETRY_DISABLED = '1'
$env:DEPLOY_TARGET = 'github-pages'
npm run verify
npm run preview
```

Abrir la URL local con `/cuenca-sagrada/`. Para volver a la modalidad local habitual, retirar `DEPLOY_TARGET` del entorno del terminal.

## Qué comprobar después del despliegue

1. Trabajo de despliegue aprobado y URL del entorno disponible.
2. Respuesta correcta en Inicio, Nuestra esencia, Productos, Nuestro origen y Contacto, también al abrir directamente cada ruta.
3. Imágenes, hojas de estilo, fuentes y navegación móvil cargadas desde la base del proyecto.
4. Enlaces de consulta al WhatsApp comercial, sin enviar mensajes de prueba.

El estado y la evidencia reales se registran en `docs/verificacion.md`; preparar un workflow no prueba por sí solo que un despliegue haya finalizado.

## Límites de esta vista

La web es pública para revisión y conserva `noindex, nofollow` en cada página. Esto no es un control de acceso ni una promesa de ausencia en buscadores. El archivo robots del proyecto se sirve bajo `/cuenca-sagrada/`; no sustituye al robots del dominio raíz.

No se activa sitemap, dominio personalizado, analítica, pagos ni nuevas integraciones. El archivo `_headers` se conserva para alojamientos compatibles; GitHub Pages no lo utiliza para configurar cabeceras HTTP.

Antes de modificar desde una copia local antigua, sincronizar sus archivos y su historia con la versión remota revisada. No volver a subir los commits antiguos que contenían datos privados en una prueba.

La segunda iteración visual parte de un clon limpio de `origin/main` y se revisa en `feat/atmosfera-botanica`. El workflow de verificación se ejecuta al abrir un PR; `deploy-pages.yml` solo despliega al actualizar `main` o por ejecución manual. La vista previa local de la base publicada se obtiene con `DEPLOY_TARGET=github-pages npm run build` y `npm run preview`, abriendo `/cuenca-sagrada/`. Preparar o abrir el PR no actualiza por sí mismo la web publicada.

## Referencias oficiales

- [Astro en GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [Workflows personalizados de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
