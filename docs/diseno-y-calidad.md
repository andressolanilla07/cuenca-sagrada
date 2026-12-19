# Diseño y criterios de calidad

## Dirección visual elegida

Juanita seleccionó la opción 2: Botánica contemporánea. El usuario autorizó implementar la primera versión con el material recibido.

Nombre del sitio: **Cuenca Sagrada**.
Descriptor propuesto: **Naturaleza y saberes del Otún**.
Lema existente en el logotipo: **Medicinas de la Tierra**.

El descriptor es una propuesta; no reemplaza el logotipo ni presupone un cambio de marca.

Composición editorial cálida, fotografías auténticas, aire entre secciones y jerarquía clara. La portada debe explicar la oferta y permitir llegar al catálogo y a WhatsApp con facilidad.

## Paleta provisional

Los códigos son aproximaciones visuales del logotipo. No se han medido píxeles ni aprobado colores finales.

| Función | Color propuesto | HEX orientativo |
| --- | --- | --- |
| Principal | Oliva | #3D4C2B |
| Fondos oscuros | Verde profundo | #26351D |
| Fondos secundarios y detalles | Salvia | #B8C2A7 |
| Fondo general | Marfil | #F5F3E8 |
| Texto principal | Carbón vegetal | #293024 |

Comprobar cada combinación usada para texto, controles, foco y estados. El salvia no se utilizará como texto pequeño sobre marfil sin verificar contraste.

## Tratamiento de los recursos

- Preservar la identidad del logo y su legibilidad.
- Reservar la caligrafía para la marca; usar tipografía clara para contenido y controles.
- Usar la textura orgánica en zonas acotadas.
- Convertir el patrón geométrico en un recurso repetible limpio, conservando su diseño.
- Mostrar el patrón con intensidad que permita leer cómodamente el contenido.
- Obtener originales antes de ampliar o reconstruir recursos; no usar una captura como fondo de toda la página.
- Optimizar fotografías con dimensiones, formatos y variantes apropiados para cada dispositivo.
- No generar fotos que se presenten como instalaciones, equipo o productos reales del negocio.

## Responsive y accesibilidad

Objetivo: WCAG 2.2 AA en los componentes y recorridos implementados.

- Diseño mobile first y revisión a 360, 390, 768, 1024 y 1440 px, además de anchos intermedios.
- Sin desplazamiento horizontal ni contenido recortado.
- Menú, controles y catálogo utilizables con teclado, foco visible y estructura semántica.
- Contraste mínimo de 4,5:1 para texto normal y 3:1 para texto grande.
- Textos alternativos apropiados; decoración excluida del árbol de accesibilidad.
- Respetar reducción de movimiento y ampliación de texto.
- Botón flotante de WhatsApp con nombre accesible, área táctil suficiente y posición que respete el área segura del móvil.
- El botón no debe tapar información, navegación ni controles.
- Revisar Chromium y Safari en iPhone; registrar si solo se realizó emulación.

## Criterios de aceptación de la primera versión

1. El sitio comunica qué es Cuenca Sagrada, su oferta y el origen de sus productos.
2. Cada producto publicado utiliza información e imágenes confirmadas.
3. Quiénes somos identifica al equipo con el nivel de detalle aprobado.
4. Los enlaces de WhatsApp usan el número confirmado y mensajes de consulta correctamente codificados.
5. La navegación, productos y contacto funcionan en móvil y escritorio.
6. No hay precios ficticios, testimonios inventados, enlaces muertos ni reservas simuladas.
7. Tipos, validación de contenido y compilación de la aplicación pasan mediante los scripts existentes.
8. Se comprueban menú móvil, navegación, consulta por producto y accesibilidad de los controles.
9. Se revisan metadatos, idioma español, favicon, imagen social y URL canónica una vez definido el dominio.
10. Se registra evidencia de responsive, accesibilidad y rendimiento antes de publicar.

## Verificación prevista

Las comprobaciones se elegirán según el código implementado. Los recorridos de navegación y WhatsApp justificarán pruebas funcionales; no se crearán pruebas que solo repitan valores de CSS o contenido estático.

La revisión automática de accesibilidad se complementará con teclado y lectura visual. No equivale por sí sola a certificar conformidad completa.

**Estado actual:** primera interfaz y refinamiento visual implementados localmente. Los resultados concretos se registran en docs/verificacion.md. No atribuir resultados de Lighthouse o Safari que no se hayan obtenido.

## Refinamiento visual solicitado

El 19 de diciembre de 2026 se refinó la interfaz local, conservando la opción 2 y las cinco rutas. Se introdujeron variables para superficies, sombras en capas, bordes, radio y tiempos, sin dependencias nuevas. La portada conserva la composición dividida: un marco y sombra ambiental la separan del fondo; una luz difusa y una base con volumen asientan las fotografías reales de los envases. El verde combina dos luces localizadas de baja intensidad, el recurso botánico original y una línea de latón apagado. No se añadió ninguna animación continua.

Las tarjetas tienen fondos iluminados por familia, una sombra de contacto discreta, una superficie marfil y un tratamiento consistente de borde y detalle. Las dos fotografías interiores mantienen su encuadre y reciben marcos, sombra y pies de foto más legibles; Contacto y el pie comparten la nueva iluminación. El texto secundario y los controles aumentaron de tamaño. El acento de latón se limita a líneas y bordes, no a texto pequeño sobre marfil. La elevación al pasar el puntero se limita a dispositivos con hover fino; el foco conserva un contorno visible y `prefers-reduced-motion` suprime transiciones.

Son decisiones de interfaz, **no colores oficiales muestreados del logotipo**. Los originales fotográficos de mayor calidad siguen pendientes. El alcance y los criterios están en [opencode-refinamiento-visual.md](opencode-refinamiento-visual.md); las medidas reales y los límites de comprobación en [verificacion.md](verificacion.md).

## Segunda iteración: atmósfera botánica

Partiendo de la instantánea publicada de `main`, se reforzó la jerarquía del bodegón sin cambiar sus fotografías: **Jarabe Cantor** es el protagonista; sales y aroma son acompañantes, las hojas y lavanda enmarcan el centro y los cítricos se reducen a un acento frontal. El halo es difuso y localizado; la sombra bajo los envases y la base se ajustaron para que el frasco principal se perciba apoyado. El panel verde, los textos y los botones no se alteraron.

La franja del pie usa ahora el recurso geométrico original mezclado con una superficie oliva-marfil y una veladura de baja intensidad. Pequeños fragmentos del borde superior de ese mismo recurso aparecen en Nuestra esencia, Productos y Nuestro origen, en espacios libres de texto y controles. La URL de la imagen procede del layout compartido y respeta tanto `/` como `/cuenca-sagrada/`. No se extrajo ni reprodujo el logotipo del centro de la imagen para estos detalles; solo se muestra su banda geométrica superior. La decoración no recibe foco ni intercepta punteros.

No se añadieron animaciones, recursos nuevos o dependencias. La identidad, las cinco rutas, los datos comerciales y la vista no indexable siguen intactos. Las capturas comparativas y las verificaciones se documentan en [verificacion.md](verificacion.md).

## Detalle botánico junto al cursor

Andrés solicitó después una florecita discreta junto al puntero. Un componente compartido añade un SVG decorativo de 16 px, en oliva con contorno marfil para distinguirlo sobre ambas superficies. La primera implementación conservaba íntegramente el cursor del sistema, incluidos sus estados de enlace y selección.

La flor solo se muestra con ratón, hover y puntero fino, sin movimiento reducido ni colores forzados. Se oculta al usar teclado, pulsar, arrastrar, desplazar la página, abandonar la ventana o entrar en un campo editable. No recibe foco ni intercepta clics, queda fuera del árbol de accesibilidad y limita su posición al viewport. El script externo usa la base del alojamiento; solo solicita un fotograma cuando cambia la posición, sin bucle, retraso, giro ni estela. No añade dependencias. Sin JavaScript, la decoración permanece oculta y la navegación conserva su funcionamiento.

Como ajuste posterior, en esos dispositivos con hover y puntero fino se ofrece una flecha SVG negra de 24 px con contorno blanco fino y punto activo en la punta. Su declaración termina en `auto`: si no se carga el recurso embebido, queda el cursor estándar. En enlaces y controles se conserva la mano (`pointer`), y sobre texto seleccionable o campos editables la barra (`text`). Con tacto o colores forzados se conserva el cursor del sistema; la preferencia de movimiento reducido oculta la flor, pero no altera la flecha estática. No se utiliza `cursor: none` ni se sustituye la flor existente.
