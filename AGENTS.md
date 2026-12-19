# Colaboración y continuidad

## Estado y alcance

Leer README.md y docs/ antes de cambiar el proyecto.

El usuario confirmó un portafolio responsive con productos, origen, quiénes somos y contacto por WhatsApp. Juanita eligió la opción 2, Botánica contemporánea.

El usuario autorizó continuar con el material disponible el 18 de diciembre de 2026. Instagram oficial: https://www.instagram.com/cuenca_sagrada_lab/. La marca sigue siendo Cuenca Sagrada; «lab» pertenece al identificador de Instagram.

Andrés autorizó el 19 de diciembre de 2026 habilitar un enlace público de revisión mediante GitHub Pages. El despliegue se realiza desde main tras las verificaciones, con las cinco rutas y sus recursos bajo /cuenca-sagrada/. El dominio definitivo, la indexación y las integraciones adicionales siguen pendientes. Mantener noindex en esta vista de revisión. Leer docs/despliegue.md.

El usuario pidió separar el sitio en cinco páginas independientes. Conservar Inicio, Nuestra esencia, Productos, Nuestro origen y Contacto como rutas propias; no volver a concentrar su contenido completo en la portada. El diseño de Botánica contemporánea se mantiene.

El 19 de diciembre de 2026, después de conocer el carácter público del repositorio y la autorización que faltaba, Andrés indicó subir la versión actual a GitHub. Esta autorización comprende el código, la documentación y los recursos web existentes, incluidas las dos fotografías de Juanita incorporadas al sitio. Después solicitó activar el enlace público para revisar el website. La fotografía de trabajo con tabaco y el catálogo original siguen fuera del repositorio; no activar la indexación ni otras integraciones por esta autorización.

## Al reanudar la implementación

El 19 de diciembre de 2026 se implementó localmente el refinamiento visual solicitado por Andrés. Leer `docs/opencode-refinamiento-visual.md`, `docs/diseno-y-calidad.md` y `docs/verificacion.md` para conocer el alcance, las decisiones y los límites verificados. La arquitectura y las cinco páginas independientes se conservan.

La segunda iteración se prepara en un clon limpio sobre `origin/main` (`8380116`), en la rama `feat/atmosfera-botanica`. La copia local antigua y sus cambios pendientes se conservaron aparte, sin incorporar su historial a esta rama. La mejora de atmósfera y patrón se documenta en `docs/diseno-y-calidad.md` y `docs/verificacion.md`. El workflow de Pages despliega únicamente al cambiar `main`; no desplegar esta rama durante la revisión.

Andrés solicitó después un detalle floral junto al puntero. Se implementa como decoración progresiva en `BotanicalCursor.astro` y `public/scripts/botanical-cursor.js`, conservando el cursor nativo. Leer las condiciones de activación y accesibilidad en `docs/diseno-y-calidad.md`; la antigua indicación de que no hacía falta un cursor personalizado correspondía al alcance anterior. Mantener la flor desactivada con tacto, teclado, movimiento reducido o colores forzados.

- Inspeccionar el repositorio y las instrucciones vigentes.
- Respetar la arquitectura existente y realizar cambios acotados.
- Explicar brevemente el enfoque antes de un cambio significativo.
- Mantener contenido, presentación y configuración separados.
- Añadir solo dependencias con una necesidad concreta y documentar decisiones.
- Utilizar tipado estricto, HTML semántico y diseño mobile first.
- Verificar las versiones y requisitos oficiales al instalar herramientas.
- Registrar comandos y resultados reales; no afirmar pruebas no realizadas.
- Probar los recorridos que cambien y documentar limitaciones pendientes.

## Contenido y recursos

- No inventar precios, contactos, beneficios terapéuticos, historia, testimonios ni acreditaciones.
- No copiar automáticamente indicaciones médicas del catálogo.
- Mantener elementos sin datos como pendientes en documentación, fuera de la interfaz pública.
- No subir el catálogo original, cuentas de pago, secretos ni datos de clientes.
- Los colores documentados son aproximaciones visuales hasta realizar muestreo.
- Mantener recursos de marca y fotografías fieles al material autorizado.
- No habilitar pagos, cuentas, reservas o integraciones comerciales fuera del alcance confirmado.

## Entrega

Documentar archivos modificados, motivo, comprobaciones ejecutadas y pendientes relevantes. No desplegar ni realizar cambios externos adicionales sin autorización aplicable.
