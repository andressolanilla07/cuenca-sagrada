# Encargo para OpenCode: refinamiento visual de Cuenca Sagrada

Fecha: 19 de diciembre de 2026 (America/Bogota).

Estado: **implementado localmente y verificado el 19 de diciembre de 2026**. Este documento conserva el alcance y los criterios originales; las decisiones y la evidencia se registran en [diseno-y-calidad.md](diseno-y-calidad.md) y [verificacion.md](verificacion.md).

## Objetivo

Elevar la calidad visual de la opción 2, **Botánica contemporánea**, con profundidad, iluminación suave y una atmósfera botánica más envolvente. La impresión buscada es cálida, cuidada y algo mística, conservando la claridad de un portafolio de productos naturales.

La mejora debe percibirse en la composición, los materiales y la jerarquía, además de las sombras. Mantener el verde oliva, el marfil, la identidad del logotipo y las fotografías reales.

## Contexto y arquitectura que deben conservarse

- Proyecto existente en Astro y TypeScript estricto, con HTML estático e interacción progresiva del menú. Leer las versiones instaladas en `package.json` y el lockfile; no actualizar dependencias para este encargo.
- Cinco rutas independientes: `/`, `/nuestra-esencia/`, `/productos/`, `/nuestro-origen/` y `/contacto/`. Inicio presenta la marca y enlaza a las páginas interiores; no concentrar sus contenidos completos en la portada.
- Estructura común en `src/layouts/BaseLayout.astro`; navegación y pie compartidos. Datos en `src/content/`, enlaces en `src/lib/` y estilos actuales en `src/styles/global.css`.
- WhatsApp comercial y mensajes por producto proceden de la configuración existente. Conservar el botón flotante y el destino comercial sin enviar mensajes de prueba.
- La marca es **Cuenca Sagrada**. El sufijo `lab` pertenece únicamente al identificador de Instagram.
- Tipografías actuales: Cormorant Garamond y DM Sans, servidas localmente. Refinar su uso antes de considerar sustituciones.

## Inspección previa obligatoria

1. Leer `AGENTS.md`, `README.md` y los documentos de arquitectura, diseño, recursos, contenido, SEO y verificación.
2. Revisar `git status`, la rama activa y los cambios existentes. La aplicación completa está en la rama local de trabajo; no sustituirla por el contenido de `main` remoto. Preservar trabajo ajeno y no usar restablecimientos destructivos.
3. Ejecutar o abrir la aplicación local y revisar las cinco páginas en escritorio y móvil. Registrar una referencia visual local del estado inicial si las herramientas disponibles lo permiten.
4. Resumir brevemente el diagnóstico, la dirección visual y los archivos que se prevé modificar. Después implementar y verificar; no limitar la entrega a un plan.

## Dirección visual concreta

| Área | Cambio solicitado | Cuidado necesario |
| --- | --- | --- |
| Sistema visual | Definir variables reutilizables para superficies, sombras en capas, bordes, radios y duración de transiciones | Editar las reglas existentes y mantener una cascada comprensible; evitar bloques de sobrescrituras repetidas |
| Portada | Dar profundidad a la composición dividida con un marco fino, sombra ambiental amplia y mayor separación del fondo donde el ancho lo permita | Conservar la composición y el contenido aprobados; adaptar márgenes y altura a móvil |
| Bodegón de productos | Crear una luz suave detrás de las plantas, volumen en la base y sombras de contacto que asienten los envases | Usar los recursos reales; no sustituirlos por envases ficticios ni alterar sus etiquetas |
| Panel verde | Introducir un degradado de verde profundo con iluminación localizada, hojas sutiles y una ornamentación botánica discreta | Mantener la legibilidad; evitar símbolos esotéricos, neón, humo continuo y exceso de destellos |
| Acentos | Explorar un latón o dorado apagado en líneas ornamentales y detalles pequeños | Debe ser secundario al oliva; no usarlo en texto pequeño sobre marfil sin medir contraste |
| Cabecera y botones | Afinar bordes, superficies, sombra y estados de interacción; valorar una cabecera ligeramente translúcida | Proporcionar fondo opaco de respaldo; preservar el foco, la navegación y el menú móvil |
| Tarjetas de producto | Usar superficies iluminadas, sombras consistentes, mejores espacios y una elevación sutil al interactuar | Las seis familias deben seguir siendo fáciles de comparar; no ocultar datos ni consultas detrás del hover |
| Fotografías interiores | Mejorar marcos, profundidad y tratamiento de los pies de foto en Nuestra esencia y Nuestro origen | No recortar rostros ni elementos importantes; no generar ni retocar identidades o escenas |
| Contacto y pie | Llevar la misma iluminación y calidad de materiales a estas páginas y componentes | Mantener WhatsApp e Instagram claramente identificables y sus enlaces funcionales |
| Tipografía | Afinar tamaños, longitud de línea y ritmo entre títulos, párrafos y controles | Aumentar los textos secundarios demasiado pequeños; mantener lectura cómoda en móvil |

Los tonos nuevos son propuestas de interfaz, no colores oficiales extraídos o aprobados del logotipo. Ajustarlos al observar las imágenes reales y comprobar contraste sobre los fondos finales.

## Implementación y límites

- Concentrar inicialmente el cambio en `src/styles/global.css`. Modificar `src/pages/*.astro`, `src/components/*.astro` o el layout solo cuando la composición lo necesite.
- Mantener contenido, presentación y construcción de enlaces separados. No duplicar cabecera, pie, tarjetas o datos comerciales para conseguir un efecto visual.
- Usar CSS y los recursos existentes. No añadir librerías de animación, un framework de interfaz, canvas, WebGL, React, backend ni base de datos.
- No cambiar rutas, navegación activa, metadatos, textos comerciales, número de WhatsApp o catálogo como parte de un retoque visual.
- No inventar historia, testimonios, certificaciones, precios, propiedades medicinales ni nuevas funciones.
- Mantener decoración con `aria-hidden` o como fondo/pseudoelementos, sin interceptar clics ni foco.
- Aplicar movimientos de hover solo cuando correspondan al dispositivo; conservar estados de foco equivalentes y acceso táctil completo. Respetar `prefers-reduced-motion`. No hace falta un cursor personalizado.
- Evitar animaciones continuas, filtros costosos sobre grandes superficies y efectos que retrasen la lectura. Conservar dimensiones de imágenes, carga diferida donde corresponde y fuentes locales.
- Mantener el estado de vista previa con `noindex, nofollow` y robots de exclusión. No declarar el dominio provisional como real ni activar sitemap o indexación.
- El refinamiento se realizó localmente. Andrés autorizó después, el 19 de diciembre de 2026, subir la versión actual y sus recursos web al repositorio público. Esta autorización no activa el despliegue, la indexación ni servicios adicionales.

## Criterios de aceptación

1. El cambio se aprecia claramente en Inicio y mantiene un lenguaje visual coherente en las otras cuatro páginas. No consiste solo en añadir sombras a todos los bloques.
2. Las cinco rutas siguen separadas, con su enlace activo correcto, un único h1 y la estructura semántica existente.
3. No aparecen superposiciones, recortes importantes o desplazamiento horizontal a 320, 360, 390, 768, 1024 y 1440 px. Revisar también el ancho cercano al cambio del menú móvil y ampliación de texto al 200 %.
4. Navegación, menú móvil, detalles de productos y consultas por WhatsApp siguen siendo utilizables con teclado y tacto. El botón flotante no tapa controles ni contenido.
5. Contraste mínimo de 4,5:1 para texto normal y 3:1 para texto grande. Verificar las nuevas combinaciones y estados, especialmente los acentos y degradados; registrar cómo se comprobaron.
6. La preferencia de movimiento reducido elimina los movimientos decorativos. El contenido y la navegación siguen disponibles si JavaScript no se ejecuta.
7. No se añaden dependencias, recursos externos de seguimiento ni imágenes ficticias. No hay imágenes rotas ni enlaces internos nuevos sin destino.
8. Pasan `npm run verify` y `git diff --check`. Si se cambia comportamiento funcional, añadir o ajustar solo las pruebas que protejan ese comportamiento; no crear pruebas que repitan valores de CSS.
9. Se revisa visualmente escritorio y móvil, incluyendo las seis tarjetas, ambas fotografías y Contacto. Comparar el resultado con la referencia inicial y corregir regresiones antes de terminar.
10. La entrega enumera archivos modificados, decisiones, comandos y resultados reales, tamaños de viewport comprobados y limitaciones. No declarar Lighthouse, Safari, iPhone físico, auditoría completa de accesibilidad ni métricas que no se hayan ejecutado.

## Ejecución y verificación

Usar los scripts existentes. Si las dependencias no están instaladas, ejecutar `npm ci` sin cambiar versiones. En PowerShell, cuando el entorno restringe escrituras de telemetría:

```powershell
$env:ASTRO_TELEMETRY_DISABLED = '1'
npm run verify
git diff --check
```

`verify` incluye tipos, construcción y pruebas. `npm test` por separado requiere `dist/` construido. Para iterar en interfaz usar `npm run dev`; si se revisa mediante `npm run preview`, reconstruir y recargar después de los cambios.

Actualizar `docs/diseno-y-calidad.md` con las decisiones finales y `docs/verificacion.md` con evidencia real. Cambiar el estado de este encargo únicamente al completar la implementación. El material fotográfico disponible tiene límites de resolución y encuadre; registrar lo que requiera originales de mejor calidad sin simular que ya se recibieron.
