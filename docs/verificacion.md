# Verificación de la primera versión

Fecha: 18 de diciembre de 2026 (America/Bogota).

## Comprobaciones ejecutadas

- Astro/TypeScript: sin errores, advertencias o sugerencias en la comprobación inicial de la aplicación y sus pruebas.
- Construcción estática: cinco páginas, recursos locales y salida en `dist/`.
- Pruebas funcionales de código: enlaces y mensajes de WhatsApp, contacto del negocio, rutas de recursos, catálogo, navegación, enlaces externos, datos de la vista previa, imágenes y compatibilidad del optimizador SVG.
- Auditoría de npm después del override de css-what: cero vulnerabilidades informadas.
- `git diff --check`: sin problemas de espacios o parches.

El workflow configurado repite tipos, construcción, pruebas y auditoría con instalación limpia al abrir un PR o actualizar main. La autorización para respaldar la versión actual en el repositorio público se registró el 19 de diciembre de 2026; el despliegue del sitio sigue pendiente.

## Revisión en navegador

Se revisó la aplicación local con Chromium mediante el navegador integrado, incluyendo las fotografías reales recibidas durante el trabajo.

| Ancho de viewport | Ancho medido del documento | Desbordamiento horizontal | Menú móvil |
| --- | --- | --- | --- |
| 360 px | 345 px | No | Visible |
| 390 px | 375 px | No | Visible |
| 768 px | 753 px | No | Visible |
| 1024 px | 1009 px | No | Oculto |
| 1440 px | 1425 px | No | Oculto |

La diferencia de 15 px corresponde al espacio ocupado por la barra de desplazamiento del navegador de prueba.

Se comprobó:

- Apertura del menú móvil y disponibilidad de sus cinco destinos.
- Cierre al elegir Productos y navegación al identificador correspondiente.
- Cierre con Escape y retorno del foco al botón del menú.
- Apertura de la información adicional de Jarabe Cantor.
- Destino comercial de los enlaces de WhatsApp: `https://wa.me/573046802530`.
- Ausencia de imágenes visibles rotas en los anchos comprobados.
- Carga y encuadre de Juanita presentando los productos y de la escena de cultivo.
- Botón flotante de 54 × 54 px en la vista de 390 px, dentro del viewport y con nombre accesible.

Se conservaron los recursos del catálogo y las fotografías aportadas. No se descargaron medios del perfil de Instagram ni se enviaron mensajes de prueba a WhatsApp.

## Actualización multipágina y metadatos

Se construyeron y comprobaron con respuesta HTTP 200 las rutas /, /nuestra-esencia/, /productos/, /nuestro-origen/ y /contacto/.

En el navegador se recorrieron las cinco páginas desde el menú. Cada una mostró su propia URL, un solo h1 y un solo bloque principal de contenido, con el enlace activo correcto y sin desbordamiento horizontal en la revisión de escritorio. En 390 px se comprobó el paso desde Inicio a Productos mediante el menú móvil, su cierre tras navegar y la presencia de las seis fichas.

Cada página tiene título y descripción propios desde src/content/seo.ts, coherentes con Open Graph. Se comprobó su salida en el HTML construido. Esto prepara la base técnica y editorial; no equivale a estar indexado o posicionado en Google.

## Límites actuales

- Las medidas móviles son emulación por tamaño de viewport; no son pruebas en un iPhone físico ni en Safari.
- No se ha ejecutado Lighthouse ni una auditoría automatizada completa de accesibilidad. No se declara certificación WCAG.
- No hay publicación pública, dominio configurado, indexación o pasarela de pagos.
- Los textos de historia y la oferta final requieren revisión del negocio.
- Los archivos fotográficos recibidos son copias con elementos de una interfaz social; reemplazarlos por originales de mayor calidad cuando estén disponibles.

## Preparación del encargo de OpenCode — 19 de diciembre de 2026

Se revisaron las instrucciones, la arquitectura, los estilos, los componentes compartidos y la documentación para preparar el refinamiento visual. En esta intervención solo se modificó documentación; la interfaz conserva su diseño anterior.

Se volvió a ejecutar `npm run verify` sobre la implementación local existente:

- Astro/TypeScript: 18 archivos comprobados, cero errores, advertencias o sugerencias de Astro.
- Construcción: cinco páginas estáticas generadas correctamente.
- Pruebas: 14 aprobadas y cero fallos.
- `git diff --check`: sin errores de espacios.

npm mostró un aviso de configuración del entorno sobre `http-proxy`; no impidió completar los comandos. No se actualizó npm ni se cambió la configuración del entorno.

No se repitió en esta intervención la auditoría de dependencias ni la revisión visual en navegador. Los resultados anteriores no acreditan las mejoras solicitadas: OpenCode deberá implementarlas y realizar las comprobaciones visuales definidas en `opencode-refinamiento-visual.md`.

## Refinamiento visual local — 19 de diciembre de 2026

Se trabajó sobre la rama `feat/portafolio-botanica`, inicialmente limpia. El cambio visual está concentrado en `src/styles/global.css`; no se modificaron rutas, contenido comercial, fotografías, enlaces, scripts ni dependencias. Se actualizaron `AGENTS.md`, `docs/diseno-y-calidad.md`, `docs/opencode-refinamiento-visual.md`, `docs/plan.md` y este registro para reflejar el estado real.

### Comandos y recorridos ejecutados

- `npm run verify` con telemetría de Astro desactivada: 18 archivos Astro/TypeScript, **0 errores, 0 advertencias, 0 sugerencias**; 5 rutas estáticas construidas; **14 pruebas aprobadas, 0 fallidas**.
- `git diff --check`: sin errores de espacios. Git mostró avisos de normalización CRLF→LF en archivos existentes; no se hizo reset ni se alteró la configuración.
- Chromium local: emulación mediante Chrome DevTools Protocol de **320, 360, 390, 768, 939, 940, 1024 y 1440 px**, en las **cinco rutas** (40 combinaciones). Se midieron ancho de documento, elementos fuera del área visible, un h1, enlace activo, presencia de seis tarjetas y posición del botón flotante. No se detectó desbordamiento horizontal tras corregir la disposición de los pasos de Nuestra esencia en móvil. El cambio de menú se comprobó a 939 y 940 px.
- Capturas locales iniciales en el navegador integrado (484 px) y posteriores en la carpeta de trabajo temporal `.scratch-cuenca`, fuera del repositorio; se revisaron visualmente Inicio, las seis tarjetas con sus imágenes cargadas, ambas fotos interiores y Contacto a 390 y 1440 px. Se corrigió un estado intermedio en que los frascos parecían suspendidos sobre la base. Para capturas completas se forzó únicamente en la sesión de prueba la carga de imágenes diferidas; el sitio conserva `loading="lazy"`.
- Navegador integrado: menú móvil abierto por clic con sus cinco destinos, Escape que cierra y devuelve foco visible al botón; navegación a Productos que cierra el menú; detalle de Jarabe Cantor abierto por clic y cerrado con Espacio, con contorno de foco de 3 px; inspección de los siete enlaces `wa.me` (seis consultas específicas y el botón flotante), todos al número comercial `573046802530` con mensajes codificados. **No se abrió WhatsApp ni se envió mensaje.**
- Contraste: cálculo de luminancia relativa WCAG sobre los colores CSS de texto y superficies, usando también tonos claros conservadores para los fondos con gradiente. Muestras: tinta/marfil **11,32:1**; secundario `#535d44`/verde claro `#dce3cf` **5,28:1**; texto claro `#e8eddc`/verde iluminado `#52673d` **5,22:1**; etiqueta clara `#e4ead5`/`#526541` **5,17:1**; blanco/botón WhatsApp **5,68:1**. El latón queda en bordes y ornamentos, no en texto pequeño sobre marfil. No es una auditoría de contraste píxel por píxel de todas las fotografías.
- Emulación de `prefers-reduced-motion: reduce` en Chromium: `scroll-behavior: auto` y transición del botón flotante de `0s`. Simulación adicional de raíz tipográfica al **200 %** en las cinco rutas a 390 y 768 px: sin desbordamiento después de limitar las columnas móviles y permitir que los títulos largos se partan cuando sea necesario. Esto no equivale a probar el zoom del navegador en todos los equipos.

La vista previa mantiene `noindex, nofollow` y robots de exclusión, verificados por las pruebas existentes. La navegación sigue siendo HTML estático con mejora progresiva; el menú no depende de JavaScript para mostrar enlaces cuando el script no se ejecuta.

### Límites pendientes

No se ejecutaron Lighthouse, Safari, lector de pantalla, auditoría completa WCAG, prueba táctil en dispositivo físico ni mediciones de rendimiento. Los tamaños móviles se emularon en Chromium. Las fotografías conservan la resolución y el encuadre de las copias recibidas, incluidos elementos de interfaz social: solicitar originales antes de una publicación definitiva. Tampoco se realizó despliegue, push ni publicación de fotografías; continúa pendiente la autorización explícita correspondiente.

## Preparación del respaldo en GitHub — 19 de diciembre de 2026

Andrés autorizó subir la versión actual, incluidos sus recursos web, al repositorio público. Durante la revisión se detectaron datos personales y bancarios literales dentro de una prueba negativa. Se sustituyeron por comprobaciones de formato y validación del contacto comercial, sin conservar esos valores en la instantánea pública.

La primera rama pública de implementación se prepara como una instantánea revisada sobre la documentación inicial de main; no incorpora los commits locales anteriores que contenían esos datos. Antes de volver a subir cambios desde una copia local antigua, sincronizar su historia y archivos con la rama remota revisada. Conservar cualquier respaldo del historial anterior únicamente en almacenamiento privado.

En la instantánea revisada se ejecutó `npm run verify`: 18 archivos comprobados, cero errores de Astro/TypeScript, cinco páginas construidas y 14 pruebas aprobadas. Se normalizaron espacios al final de línea y líneas vacías finales heredadas antes de comprobar `git diff --cached --check`. La primera ejecución de comprobación en la carpeta temporal se inició antes de terminar de copiar las dependencias y falló por un módulo ausente; la ejecución posterior con la copia completa pasó. CI se consulta en el PR; no se le atribuyen resultados anticipados. Publicar el repositorio no activa un alojamiento del sitio ni cambia noindex.

## Enlace público de revisión — 19 de diciembre de 2026

El usuario solicitó activar el enlace del website. Se prepararon la configuración de Astro para GitHub Pages, un workflow de despliegue desde main y comprobaciones de rutas bajo `/cuenca-sagrada/`, conservando las cinco páginas, WhatsApp y noindex.

En la preparación local se ejecutó `npm run verify` con la base `/`: 18 archivos sin errores, advertencias o sugerencias, cinco páginas construidas y **15 pruebas aprobadas**. Después se ejecutaron `npm run build` y `npm test` con `DEPLOY_TARGET=github-pages`: cinco páginas y **15 pruebas aprobadas**. Las pruebas comprueban enlaces internos, enlace activo y existencia de imágenes, estilos y script bajo la base correspondiente. `git diff --cached --check` no encontró errores.

El despliegue y las respuestas de la URL pública deben comprobarse en Actions y en el navegador; los resultados de construcción local no acreditan por sí solos que el enlace esté disponible. El procedimiento y las limitaciones del alojamiento están en `despliegue.md`.

## Segunda iteración visual — 19 de diciembre de 2026

Se clonó `origin/main` en una carpeta nueva y se creó `feat/atmosfera-botanica` desde `8380116`, sin arrastrar los commits de la copia local antigua. Sus cambios pendientes se preservaron en la carpeta original y en un parche de respaldo local privado fuera del repositorio. No se modificó `main` ni la configuración del despliegue.

### Comparación visual local

Capturas **antes y después** en la carpeta privada `D:\proyectos\SOL Y LUNA\.scratch-cuenca\atmosfera\`, fuera de Git:

| Ruta | Móvil | Escritorio |
| --- | --- | --- |
| Inicio | `antes-inicio-390.png` / `despues-inicio-390.png` | `antes-inicio-1440.png` / `despues-inicio-1440.png` |
| Nuestra esencia | `antes-nuestra-esencia-390.png` / `despues-nuestra-esencia-390.png` | `antes-nuestra-esencia-1440.png` / `despues-nuestra-esencia-1440.png` |
| Productos | `antes-productos-390.png` / `despues-productos-390.png` | `antes-productos-1440.png` / `despues-productos-1440.png` |
| Nuestro origen | `antes-nuestro-origen-390.png` / `despues-nuestro-origen-390.png` | `antes-nuestro-origen-1440.png` / `despues-nuestro-origen-1440.png` |
| Contacto | `antes-contacto-390.png` / `despues-contacto-390.png` | `antes-contacto-1440.png` / `despues-contacto-1440.png` |

El Jarabe Cantor se distingue ahora del resto del bodegón, las plantas enmarcan la escena y la franja blanca del pie se sustituye por un patrón oliva-marfil de baja intensidad. En las páginas interiores se ven pequeños fragmentos del motivo por encima del contenido. Se revisaron las seis tarjetas y ambas fotografías reales; no se editaron los medios originales. Las capturas de página completa forzaron **solo en la sesión de prueba** la carga de imágenes diferidas para no confundir placeholders con imágenes rotas.

### Comprobaciones ejecutadas

- `npm.cmd ci`: instalación limpia del lockfile, 273 paquetes y cero vulnerabilidades informadas por npm.
- `npm.cmd run verify` con base `/`: Astro comprobó 18 archivos sin errores, advertencias ni sugerencias; se construyeron cinco páginas; **15 pruebas aprobaron**.
- Con `DEPLOY_TARGET=github-pages`, `npm.cmd run build` y `npm.cmd test`: cinco páginas bajo `/cuenca-sagrada/` y **15 pruebas aprobadas**. La vista previa local quedó en `http://127.0.0.1:4323/cuenca-sagrada/` mientras el servidor de preview esté activo.
- Chromium local, antes y después: **35 combinaciones** de cinco rutas y anchos **320, 390, 768, 939, 940, 1024 y 1440 px**. Sin desplazamiento horizontal ni imágenes rotas una vez cargadas. Se midieron enlace activo, un h1 por página, las seis tarjetas y el cambio de menú a 939/940 px. Capturas comparadas a 390 y 1440 px.
- En la vista construida de Pages: menú móvil abierto con cinco destinos; Escape lo cerró y devolvió foco al botón con contorno de **3 px**; el enlace Productos navegó a `/cuenca-sagrada/productos/` y cerró el menú. El detalle de Jarabe Cantor se abrió por clic y se cerró con Espacio conservando el foco visible. Los seis enlaces de consulta y el botón flotante conservan `wa.me/573046802530` y mensajes codificados; **no se enviaron mensajes**.
- La vista previa local devolvió HTTP **200** para las cinco rutas y para `/cuenca-sagrada/media/identidad-original.webp`. El fondo de la franja y el detalle interior computan esa URL bajo la base de Pages, no `/media/` desde la raíz.
- Contraste por luminancia relativa WCAG de las combinaciones conservadas más relevantes: tinta/marfil **11,32:1**; texto secundario/verde claro **5,28:1**; texto claro/verde iluminado **5,22:1**; etiqueta clara/verde iluminado **5,17:1**; blanco/botón WhatsApp **5,68:1**. Los motivos nuevos son decorativos y no se sitúan detrás del texto. No se realizó medición píxel a píxel de fotografías.
- `prefers-reduced-motion: reduce` emulado en Chromium: desplazamiento `auto` y transición del botón flotante `0s`; no se añadieron animaciones. Una simulación de raíz tipográfica al **200 %** a 390 y 768 px en las cinco páginas no produjo desbordamiento; no sustituye una prueba de zoom real en cada navegador.

Se conserva `noindex, nofollow` y el robots de exclusión, cubiertos por las pruebas de salida. **Pendientes:** Safari/iPhone físico, lector de pantalla, auditoría completa WCAG y fotografías originales de mejor calidad. Las pruebas visuales son emulación de Chromium; no se ejecutó Lighthouse ni se midió rendimiento. La rama de revisión no despliega Pages.

## Detalle floral del cursor — 19 de diciembre de 2026

Se añadió `src/components/BotanicalCursor.astro`, con SVG decorativo y estilos acotados, y `public/scripts/botanical-cursor.js`, con activación progresiva por capacidades y preferencias. `BaseLayout.astro` los comparte entre las cinco rutas y construye la URL del script con la base del alojamiento. Se actualizaron las decisiones de diseño y las instrucciones de continuidad; no se cambiaron dependencias, contenido, medios, navegación ni despliegue.

### Comprobaciones de esta intervención

- `npm.cmd run verify` con base `/` y telemetría desactivada: **20 archivos comprobados, cero errores, advertencias y sugerencias**; cinco páginas construidas y **15 pruebas aprobadas**.
- `DEPLOY_TARGET=github-pages`, `npm.cmd run build` y `npm.cmd test`: cinco páginas y **15 pruebas aprobadas**. Las pruebas existentes comprueban también la existencia del nuevo script externo bajo `/cuenca-sagrada/`.
- `node --check public/scripts/botanical-cursor.js`: sin errores de sintaxis.
- Chromium, vista construida: flor visible al mover el ratón en las cinco rutas; en Inicio se midieron **16 × 16 px**, `pointer-events: none`, `aria-hidden="true"` y el desplazamiento respecto al puntero. Se comprobó su presencia sobre los paneles claro y oscuro, el cursor nativo `auto` y el cursor `pointer` sobre el enlace de productos. La prueba de impacto en el centro de ese enlace devolvió el propio enlace y el clic navegó correctamente a Productos.
- Tab ocultó la flor y conservó el foco visible de **3 px**. Inicio a **390 px** no mostró desbordamiento: el menú abrió sus cinco enlaces y Escape lo cerró, devolvió el foco a «Abrir menú» y mantuvo oculta la flor. Las otras cuatro rutas tampoco mostraron desbordamiento ni imágenes rotas dentro del área visible en la revisión de escritorio.
- La vista de `4323` seguía sirviendo la construcción anterior. Se dejó una vista nueva de la construcción comprobada en **http://127.0.0.1:4324/cuenca-sagrada/**, servida solo en localhost mientras el servidor permanezca activo. No es un enlace accesible desde el teléfono de Juanita.

Se inspeccionaron las condiciones de tacto, movimiento reducido y colores forzados en CSS y JavaScript; **no se emularon esas preferencias ni se probó un dispositivo táctil físico en esta intervención**. Siguen pendientes Safari, lector de pantalla y auditoría completa de accesibilidad. No se enviaron mensajes ni se modificó `main` o la web pública.

Por las restricciones de escritura del entorno, esta intervención se preparó en una copia de trabajo temporal del mismo commit público. La carpeta de D permanece sin estos cambios hasta sincronizarla con la rama remota actualizada; antes de continuar allí, comprobar el estado, conservar cualquier cambio local y hacer una actualización por avance rápido. No copiar el historial de la carpeta antigua.

## Ajuste final de la flecha — 19 de diciembre de 2026

En `D:\proyectos\SOL Y LUNA\cuenca-sagrada-atmosfera`, la rama limpia `feat/atmosfera-botanica` avanzó con `git pull --ff-only` hasta `2050477`. Se reutilizaron `BotanicalCursor.astro` y `botanical-cursor.js`; el único cambio de interfaz de este ajuste está en los estilos del componente. No se duplicó el script ni se cambió el diseño de las páginas.

- `npm.cmd run verify` con base `/`: **20 archivos** sin diagnósticos de Astro, cinco páginas y **15 pruebas aprobadas**.
- `DEPLOY_TARGET=github-pages`, `npm.cmd run build` y `npm.cmd test`: cinco páginas construidas y **15 pruebas aprobadas**.
- Chromium, vista local `/`: la flecha SVG se decodificó a **24 × 24 px**; el muestreo sobre canvas encontró píxeles negros y claros y transparencia. El cursor calculado del cuerpo terminó en `auto` como respaldo; `pointer` en el enlace y su icono, y `text` en la descripción. En la construcción de Pages se comprobó además la flecha sobre las superficies verde y marfil. La flor existente mide **16 px**. Al mover el ratón sobre el enlace se hizo visible sin interceptarlo (`pointer-events: none`); Tab la ocultó y dejó foco con contorno de **3 px**.
- Chromium, vista construida bajo `/cuenca-sagrada/`: el enlace «Explorar productos» llegó a su ruta propia con seis fichas. En las cinco páginas hubo **un único** elemento floral, enlace activo correcto, `noindex, nofollow`, sin imágenes rotas tras cargar las diferidas y sin desbordamiento horizontal en el viewport del navegador. Las seis consultas de producto conservaron `wa.me/573046802530`; no se enviaron mensajes.
- Emulación de Chromium a **390 px** con una página de la construcción de Pages: ratón fino mostró la flor tras mover el puntero; al activar `prefers-reduced-motion: reduce`, quedó oculta sin retirar la flecha estática. La emulación táctil devolvió `auto` y ocultó la flor; `forced-colors: active` hizo lo mismo. Se dejó que las notificaciones de cambio de medios alcanzaran el script antes de medir. Estas emulaciones **no** sustituyen pruebas en un teléfono o Safari reales.

Vista local de la rama: `http://127.0.0.1:4325/` (servidor de desarrollo). Vista de la construcción para Pages: `http://127.0.0.1:4323/cuenca-sagrada/` mientras siga activo el servidor de vista previa. Ambas URLs son locales; preparar este PR no cambia el sitio público. Quedan pendientes la revisión visual del usuario, Safari/iPhone físico y lector de pantalla.
