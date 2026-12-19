# Arquitectura propuesta

## Decisión: sitio estático con Astro y TypeScript

Estado: **implementada para la primera vista previa**. Juanita eligió la opción 2 y el usuario autorizó avanzar con el material disponible.

El sitio es principalmente informativo: marca, historia, pocas referencias de producto y salida a WhatsApp. Astro permite generar HTML y CSS y añadir JavaScript solo donde la interacción lo requiera.

Se recomienda CSS con variables de diseño y estilos por componente. Un framework visual adicional se valorará solo si ofrece una ventaja concreta.

| Opción | Ventaja para este proyecto | Costo o limitación |
| --- | --- | --- |
| Astro + TypeScript | Encaja con contenido, páginas estáticas e interacciones puntuales | Los cambios de contenido en archivos requieren reconstruir y publicar |
| Next.js + TypeScript | Conveniente si aparece una aplicación con flujos dinámicos complejos | Añade decisiones y capacidades que el portafolio actual no necesita |
| CMS administrado | Facilita que el negocio edite contenido directamente | Incorpora servicio, mantenimiento, permisos y posiblemente costo recurrente |

No se necesita React, un servidor propio o una base de datos para mostrar este portafolio. La decisión se revisará si el negocio requiere edición autónoma, pagos, usuarios o inventario.

## Separación de responsabilidades

Estructura de la primera versión:

- `src/pages/`: páginas y metadatos.
- `src/layouts/`: estructura común, navegación y pie.
- `src/components/`: tarjetas, secciones, botones y componentes accesibles.
- `src/content/`: catálogo tipado y configuración comercial compartida, comprobados en construcción y pruebas.
- `src/lib/`: configuración pública y construcción segura de enlaces.
- `src/styles/`: variables de color, tipografía, espaciado y estilos generales.
- `public/media/`: fotografías e ilustraciones seleccionadas del material recibido, optimizadas a WebP.
- `public/scripts/`: interacción progresiva del menú, servida como un archivo externo.
- `public/`: robots de vista previa y cabeceras para alojamientos compatibles.
- `docs/`: decisiones, guía editorial, mantenimiento y publicación.

Los datos de producto no se duplicarán entre tarjetas y futuras fichas. El contacto y las redes se definirán en una configuración compartida.

## Navegación multipágina

Cada entrada del menú corresponde a una ruta estática de Astro: /, /nuestra-esencia/, /productos/, /nuestro-origen/ y /contacto/.

BaseLayout centraliza cabecera, contenido principal, patrón y pie para las cinco páginas. Cada ruta tiene un único h1, título y descripción propios, y declara su enlace activo con aria-current="page" desde el HTML construido. El script móvil solo gestiona apertura, cierre y teclado; la navegación funciona con enlaces normales, incluso sin JavaScript.

La portada no contiene el catálogo completo, la presentación de Juanita ni la sección de origen. Esos contenidos están en sus páginas respectivas. No se añade un enrutador cliente ni una SPA para esta separación.

## Modelo mínimo de producto

Identificador, slug, nombre, categoría, descripción aprobada, fotografía y texto alternativo, presentación, variantes, disponibilidad y estado editorial. Precio en COP solo si el negocio decide publicarlo y confirma su vigencia.

Los campos desconocidos quedarán pendientes. Un contenido sin aprobación editorial no debe transformarse en una ficha pública por defecto.

## WhatsApp

Usar un enlace HTTPS `wa.me`, número en formato internacional y texto codificado con `encodeURIComponent`. El mensaje será de consulta y podrá incluir el nombre del producto.

Abrir WhatsApp no equivale a registrar un pedido, descontar existencias o confirmar una reserva. La interfaz debe comunicar «Consultar por WhatsApp».

No se integrará la API de WhatsApp ni se almacenarán mensajes de clientes.

## Seguridad y mantenimiento

- Mantener secretos, datos de clientes y cuentas de pago fuera del repositorio.
- Evitar HTML arbitrario procedente de contenido externo.
- Mantener dependencias mínimas, lockfile y versión compatible de Node documentada.
- Configurar HTTPS y cabeceras de seguridad compatibles con el alojamiento elegido.
- Verificar permisos y datos públicos antes de integrar recursos de terceros.
- Mantener accesible la navegación y el catálogo si falla una interacción secundaria.

## Publicación y evolución

GitHub almacena código y documentación. Andrés autorizó un enlace público de revisión con GitHub Pages; la configuración y el flujo de publicación están descritos en [despliegue.md](despliegue.md). La construcción para ese alojamiento utiliza la base /cuenca-sagrada/ sin cambiar las rutas lógicas ni el desarrollo local habitual.

El sitio estático podrá alojarse en un proveedor compatible con la salida generada. Al elegirlo se revisarán dominio, condiciones comerciales, límites, seguridad y mantenimiento. Por ahora se conserva fuera de indexación; no se declara el dominio provisional como URL canónica.

## Referencias técnicas

Consultadas durante la planificación:

- [Arquitectura de islas de Astro](https://docs.astro.build/en/concepts/islands/)
- [TypeScript en Astro](https://docs.astro.build/en/guides/typescript/)
- [Configuración de Astro](https://docs.astro.build/en/reference/configuration-reference/)

Versiones instaladas: Astro 7.5.2, TypeScript 6.0.3 y @astrojs/check 0.9.12. TypeScript 7 no satisface los pares declarados por @astrojs/check, por lo que se utiliza la versión 6 compatible. El lockfile conserva las dependencias exactas. Consultar docs/recursos.md para el override de seguridad transitorio.
