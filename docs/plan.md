# Plan de trabajo

Actualizado: 19 de diciembre de 2026 (America/Bogota).

## Objetivo

Ayudar a las personas a conocer Cuenca Sagrada, comprender qué ofrece y de dónde vienen sus productos, y conversar con el negocio mediante WhatsApp.

## Primera versión

El usuario eligió un sitio multipágina: cada opción del menú abre una página independiente. La portada presenta la marca y enlaza al contenido completo, sin repetir todas las páginas interiores.

| Página | Ruta |
| --- | --- |
| Inicio | / |
| Nuestra esencia | /nuestra-esencia/ |
| Productos | /productos/ |
| Nuestro origen | /nuestro-origen/ |
| Contacto | /contacto/ |

| Sección | Función | Información pendiente |
| --- | --- | --- |
| Inicio | Presentar marca, territorio y llamada al catálogo | Fotografía principal y texto aprobado |
| Nuestra esencia | Explicar propósito, personas e historia | Historia y datos de trayectoria por validar |
| Productos | Mostrar fotografías, descripción y presentaciones | Vigencia, variantes, disponibilidad y decisión sobre precios |
| Nuestro origen | Relacionar plantas, elaboración y territorio | Detalles verificables del proceso y fotografías |
| Contacto | Facilitar conversación por WhatsApp | Horarios y cobertura; WhatsApp comercial e Instagram ya incorporados |

Las secciones sin datos se mantienen en la planificación. La interfaz pública no mostrará contenido inventado ni enlaces de reserva ficticios.

## Etapas

1. **Definición:** repositorio público, documentación, alcance e inventario de información.
2. **Recepción de datos:** confirmar contactos, catálogo vigente, textos e imágenes del negocio.
3. **Diseño:** propuesta de inicio para móvil y escritorio; ajustar jerarquía, paleta y patrón con material real.
4. **Implementación:** estructura Astro, contenido separado de las vistas, componentes reutilizables y enlace de WhatsApp.
5. **Verificación:** revisar enlaces, tipos, compilación, accesibilidad, responsive y rendimiento.
6. **Publicación:** elegir dominio y alojamiento según necesidades y condiciones vigentes; configurar HTTPS y verificar el sitio publicado.

## Siguiente entregable

El refinamiento visual de la opción 2, Botánica contemporánea, se implementó y verificó localmente el 19 de diciembre de 2026. El encargo y sus criterios están en [opencode-refinamiento-visual.md](opencode-refinamiento-visual.md), y los resultados reales en [verificacion.md](verificacion.md).

La segunda iteración de atmósfera botánica se desarrolla en `feat/atmosfera-botanica` desde el `main` publicado. Se centra en la jerarquía del bodegón y la integración del patrón; no cambia el contenido ni activa un despliegue desde la rama. Consultar [diseno-y-calidad.md](diseno-y-calidad.md) y [verificacion.md](verificacion.md).

Conservar las cinco rutas independientes y el material disponible. La historia y el contenido final requieren revisión del negocio antes de definir la publicación pública.

## Fuera de la primera versión

- Carrito, pasarela de pago, cuentas e inventario.
- Reservas automáticas o gestión de talleres.
- Panel de administración, CRM, backend y base de datos.
- Feed de Instagram, analítica o formularios que incorporen servicios de terceros sin necesidad confirmada.

Si cambia el objetivo comercial, se revisará el alcance y la arquitectura antes de añadir estas funciones.
