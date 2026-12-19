# Base SEO de Cuenca Sagrada

## Estado real

La primera versión tiene cinco rutas HTML independientes, títulos y descripciones propios, un h1 por página, enlaces internos rastreables, imágenes locales con texto alternativo y contenido descriptivo del catálogo.

Los metadatos se editan en `src/content/seo.ts`. No se utiliza la etiqueta meta keywords: Google indica que no tiene efecto en indexación ni posicionamiento.

El usuario autorizó una vista pública de revisión en GitHub Pages, además del desarrollo local. Conserva `noindex, nofollow` en cada página y el robots de exclusión del proyecto. No se ha presentado el sitio a Google ni medido posicionamiento, impresiones o tráfico. El dominio provisional no se declara como una dirección real. La URL de revisión y sus límites están en `despliegue.md`.

## Temas de búsqueda iniciales

Son hipótesis editoriales basadas en lo que el negocio ofrece y en su ubicación. No equivalen a un estudio de volumen, competencia o intención de búsqueda validada con datos.

| Página | Intención y términos descriptivos |
| --- | --- |
| Inicio | Productos naturales en Pereira; productos botánicos en La Florida |
| Nuestra esencia | Cuenca Sagrada; Juanita Torres; saberes de la cuenca del Otún |
| Productos | Sales de baño en Pereira; sales de cocina con plantas; Aroma de la Montaña; Jarabe Cantor; ataditos de plantas |
| Nuestro origen | Cuenca Sagrada en Sol y Luna; La Florida, Pereira; cuenca del Otún |
| Contacto | Contacto y WhatsApp de Cuenca Sagrada en Pereira |

Las palabras se integran en frases comprensibles y coherentes con el contenido. No se repiten como listas ocultas ni se añaden productos, ubicaciones de atención o servicios que el proyecto no haya confirmado.

La expresión «medicina natural» puede estar relacionada con la identidad de la marca, pero no se utiliza para anunciar consultas médicas, tratamientos o beneficios no confirmados. La estrategia inicial describe la oferta de productos existente.

## Qué puede aportar la descripción

La meta description resume la página. Google puede usarla para el fragmento del resultado o seleccionar otro texto de la propia página según la consulta. No hay garantía de que muestre exactamente la descripción escrita, y colocar palabras clave en ella no asegura una posición determinada.

Cada página mantiene un título breve y descriptivo y una descripción propia. El título y Open Graph proceden de la misma configuración para conservar coherencia al compartir enlaces.

## Publicación y medición posteriores

1. Confirmar dominio, alojamiento, contenidos y autorizaciones de los recursos.
2. Publicar el sitio con HTTPS y comprobar las cinco rutas reales.
3. Revisar conscientemente la retirada de noindex y de las restricciones de robots al pasar a producción.
4. Configurar el dominio real en Astro, URLs canónicas y sitemap. No generar estos elementos con localhost o un dominio no registrado.
5. Verificar la propiedad del sitio en Google Search Console y enviar el sitemap desde la cuenta autorizada del negocio.
6. Observar indexación, consultas, impresiones y clics; ajustar contenido según los datos reales.
7. Evaluar también la presentación en otros buscadores y en los enlaces compartidos, manteniendo datos de contacto y marca consistentes.

La velocidad, la lectura en móvil, la claridad del contenido y la fiabilidad de la información forman parte del trabajo. No se ofrecen posiciones garantizadas ni plazos de posicionamiento.

## Referencias oficiales consultadas

- [Guía de SEO para principiantes de Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=es)
- [Cómo escribir metadescripciones](https://developers.google.com/search/docs/appearance/snippet?hl=es)
- [Etiquetas meta que admite Google](https://developers.google.com/search/docs/crawling-indexing/special-tags?hl=es)
- [Cómo utilizar Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start?hl=es)
