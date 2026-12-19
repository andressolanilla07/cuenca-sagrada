# Procedencia de recursos y decisiones confirmadas

## Continuación autorizada

El 18 de diciembre de 2026 (America/Bogota), Andrés confirmó que Juanita eligió la **opción 2: Botánica contemporánea** y autorizó avanzar con el material disponible.

La marca del sitio continúa siendo **Cuenca Sagrada**. El sufijo «lab» pertenece al identificador de Instagram: el usuario indicó que se añadió porque el nombre anterior ya estaba ocupado.

Instagram oficial facilitado por el usuario: https://www.instagram.com/cuenca_sagrada_lab/

Se intentó abrir el perfil con el buscador, pero no se pudo leer su contenido. Se integra el enlace proporcionado, sin atribuir información nueva al perfil ni cargar un feed externo.

## Recursos de la primera versión

Los archivos de `public/media/` se extrajeron del catálogo recibido. Se conservó su contenido y se optimizaron dimensiones y formato a WebP. Las fotografías de producto y las ilustraciones botánicas pertenecen al material facilitado por el negocio. No se utilizan los envases o paisajes generados para los bocetos.

| Recurso web | Procedencia en el catálogo |
| --- | --- |
| marca.webp | Marca y textura originales, página 3 |
| jarabe-cantor.webp | Fotografía de producto, página 3 |
| aroma-montana.webp | Fotografía de roll-on, página 7 |
| sales-bano.webp | Fotografía de frasco en una mano, página 9 |
| ataditos.webp | Fotografía de atados, página 5 |
| sales-cocina.webp | Fotografía de frasco, página 11 |
| plantas.webp | Ilustración de hierbas, página 13 |
| botanica.webp | Ilustración botánica, página 9 |
| lavanda.webp | Ilustración de lavanda, página 7 |
| citricos.webp | Ilustración de cítricos, página 3 |
| hojas.webp | Ilustración de hojas, página 3 |
| identidad-original.webp | Imagen original del logo y patrón aportada en la conversación |

Las fotografías e ilustraciones se distinguen en los textos alternativos cuando corresponde. El PDF original, los medios de pago y los datos personales de Andrés no se incorporan al sitio.

## Fotografías de Juanita facilitadas durante la implementación

Andrés identificó a la persona de las tres fotografías como Juanita Torres y explicó sus contextos:

- **Juanita presentando sus productos:** se incorpora en Nuestra esencia con el nombre de Juanita, sin atribuirle títulos profesionales, una biografía o cargos que no se hayan confirmado.
- **Trabajo con tabaco:** se mantiene pendiente de contexto editorial y fuera de la promoción comercial del sitio.
- **Trabajo de cultivo de hongos:** se incorpora en Nuestro origen. La imagen muestra a Juanita revisando una pieza cubierta de musgo en un entorno boscoso. El contexto del cultivo procede de lo indicado por el usuario; no se identifica especie, técnica o propiedades medicinales a partir de la fotografía.

Los originales recibidos incluyen elementos de una interfaz social. Se conserva la fotografía recibida y solo se utiliza el encuadre visual de CSS; solicitar archivos originales de mayor calidad para la versión definitiva.

## Límites editoriales

- La versión actual utiliza una síntesis descriptiva del catálogo y datos confirmados por el usuario.
- La historia del equipo, fotografías de la finca, testimonios, cobertura y horarios siguen pendientes.
- No se publican precios hasta confirmar su vigencia.
- No se trasladan promesas terapéuticas ni instrucciones clínicas.
- No se ofrecen especies restringidas del listado de plantas.
- La disponibilidad de las mezclas se consulta por WhatsApp.
- El número comercial es +57 304 680 2530, tomado del catálogo y señalado por el usuario como el contacto disponible.
- El dominio cuencasagrada.co sigue siendo provisional. No se declara como URL canónica ni se publica un sitemap con ese dominio.
- La vista previa lleva `noindex, nofollow` y robots de exclusión, pendientes de revisar al definir la publicación real.

## Dependencia transitoria corregida

La instalación inicial de Astro 7.5.2 incorporó SVGO 4.1.0 con css-what 7, para el que npm informó avisos moderados del analizador de selectores. Se fija `css-what: 8.1.0` mediante `overrides`, conservando las versiones del framework y SVGO.

Se comprueba su compatibilidad con la construcción de Astro y una prueba de optimización SVG con selectores. Revisar este override cuando SVGO declare directamente una versión corregida.


## Autorización de respaldo en GitHub

El 19 de diciembre de 2026, Andrés autorizó subir la versión actual al repositorio público `andressolanilla07/cuenca-sagrada`, después de ser informado de la publicación de los recursos web. Incluye el logo, las imágenes seleccionadas del catálogo y las dos fotografías de Juanita utilizadas en el sitio. No incluye el PDF original, cuentas de pago, información privada, la fotografía de tabaco ni el despliegue del sitio.
