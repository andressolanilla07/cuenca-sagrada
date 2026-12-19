# Cuenca Sagrada

Primera versión del portafolio responsive de **Cuenca Sagrada**, basada en la opción 2 **Botánica contemporánea**, elegida por Juanita Torres.

La marca se mantiene como Cuenca Sagrada. Instagram oficial: [@cuenca_sagrada_lab](https://www.instagram.com/cuenca_sagrada_lab/).

## Estado

Implementación inicial para revisión, con contenido descriptivo del catálogo y las fotografías disponibles. El usuario autorizó continuar con este material el 18 de diciembre de 2026 (America/Bogota).

Incluye:

- Cinco páginas independientes: Inicio, Nuestra esencia, Productos, Nuestro origen y Contacto. Cada opción del menú abre su propia dirección y muestra su contenido completo.
- Seis familias de producto con fotografías o ilustraciones del catálogo.
- Fotografías de Juanita presentando sus productos y en su trabajo de cultivo.
- Consultas por producto y botón flotante de WhatsApp al número comercial.
- Navegación móvil accesible y fichas desplegables nativas.
- Tipografías locales, imágenes WebP y HTML estático.
- Contenido, componentes, enlaces y estilos separados.

Vista de revisión configurada en GitHub Pages: **[Abrir Cuenca Sagrada](https://andressolanilla07.github.io/cuenca-sagrada/)**. La disponibilidad del despliegue se comprueba en Actions y en la URL publicada.

La vista previa lleva `noindex, nofollow` y un archivo robots de exclusión. El dominio `cuencasagrada.co` sigue siendo provisional.

## Ejecutar

Node **24.18.0** (ver [.nvmrc](.nvmrc)) y npm. Astro requiere Node >=22.23.4.

```sh
npm ci
npm run dev
```

El servidor de desarrollo se inicia en una dirección local que muestra la terminal. Para revisar la versión construida:

```sh
npm run build
npm run preview
```

En entornos que restringen escrituras fuera del proyecto, se puede desactivar la telemetría de Astro con `ASTRO_TELEMETRY_DISABLED=1`. En PowerShell:

```powershell
$env:ASTRO_TELEMETRY_DISABLED = '1'
npm run verify
```

## Verificación

```sh
npm run verify
npm audit --audit-level=moderate
```

`verify` ejecuta comprobación de tipos de Astro/TypeScript, construcción estática y pruebas con Node. `npm test` comprueba la salida de `dist/`, por lo que requiere construir antes.

Las pruebas cubren enlaces y mensajes de WhatsApp, contacto comercial, rutas de recursos, catálogo, destinos de navegación, enlaces externos, límites de la vista previa y compatibilidad del analizador SVG actualizado.

La automatización verifica tanto las rutas locales como las rutas de GitHub Pages en cada PR y en cambios de `main`. El flujo `deploy-pages.yml` verifica y publica `dist/` cuando cambia `main`; también puede ejecutarse manualmente desde Actions.

## Actualizar contenido

- [src/content/site.ts](src/content/site.ts): marca, WhatsApp, Instagram y navegación.
- [src/content/products.ts](src/content/products.ts): fichas de producto.
- [src/content/seo.ts](src/content/seo.ts): títulos y descripciones propios de cada página.
- [src/pages/](src/pages/): Inicio, Nuestra esencia, Productos, Nuestro origen y Contacto, cada una en un archivo propio.
- [src/styles/global.css](src/styles/global.css): identidad visual y responsive.
- [public/media](public/media): recursos seleccionados y optimizados.

No se deben añadir precios, testimonios, promesas terapéuticas, credenciales o datos de historia sin validación. Las especies restringidas del catálogo no forman parte de la oferta del sitio.

## Documentación

| Documento | Contenido |
| --- | --- |
| [Plan de trabajo](docs/plan.md) | Alcance y siguientes entregables |
| [Arquitectura](docs/arquitectura.md) | Tecnología, estructura y decisiones |
| [Contenido](docs/contenido.md) | Referencias y pendientes editoriales |
| [Diseño y calidad](docs/diseno-y-calidad.md) | Dirección visual y criterios de aceptación |
| [Recursos](docs/recursos.md) | Procedencia de fotografías y decisiones confirmadas |
| [Verificación](docs/verificacion.md) | Resultados de comprobación y límites |
| [Base SEO](docs/seo.md) | Temas de búsqueda, metadatos y pasos para publicación e indexación |
| [Despliegue](docs/despliegue.md) | Enlace de revisión, GitHub Pages y comprobación de las rutas |
| [Encargo visual para OpenCode](docs/opencode-refinamiento-visual.md) | Refinamiento premium, alcance, archivos previstos y criterios de aceptación |
| [Colaboración](AGENTS.md) | Continuidad para colaboradores y OpenCode |

## Pendientes para publicación

Andrés autorizó el 19 de diciembre de 2026 subir esta versión, incluidos sus recursos web, al repositorio público y después activar un enlace de revisión con GitHub Pages. El dominio definitivo y la indexación siguen pendientes.

Historia completa, revisión editorial final, fotografías de mayor calidad, vigencia de oferta, cobertura de entregas y horarios. Definir dominio y alojamiento antes de activar indexación, URL canónica y sitemap.

El PDF original del catálogo, sus cuentas de pago y los contactos personales de Andrés no se incorporan al sitio. La visibilidad pública del repositorio no otorga una licencia de reutilización para la marca, las fotografías o el contenido.
