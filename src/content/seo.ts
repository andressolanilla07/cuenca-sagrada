import type { navigation } from './site.ts';

type PageRoute = (typeof navigation)[number]['href'];
export interface PageMetadata {
  title: string;
  description: string;
}

/** Descriptive page metadata; search demand and ranking have not been measured. */
export const pageSeo = {
  '/': {
    title: 'Productos naturales en Pereira | Cuenca Sagrada',
    description: 'Conoce los productos naturales de Cuenca Sagrada en La Florida, Pereira: elaboraciones botánicas, sales y aromas. Consulta por WhatsApp.',
  },
  '/nuestra-esencia/': {
    title: 'Nuestra esencia y Juanita Torres | Cuenca Sagrada',
    description: 'Conoce a Juanita Torres y Cuenca Sagrada: un proyecto de elaboraciones botánicas que conecta personas, plantas y saberes de la cuenca del Otún.',
  },
  '/productos/': {
    title: 'Productos botánicos, sales y aromas | Cuenca Sagrada',
    description: 'Explora Jarabe Cantor, Aroma de la Montaña, sales de baño, sales de cocina y ataditos de Cuenca Sagrada en Pereira. Consulta disponibilidad.',
  },
  '/nuestro-origen/': {
    title: 'Sol y Luna, La Florida, Pereira | Cuenca Sagrada',
    description: 'Descubre el origen de Cuenca Sagrada en la finca Sol y Luna, La Florida, Pereira: territorio, plantas, observación y saberes de la cuenca del Otún.',
  },
  '/contacto/': {
    title: 'Contacto en Pereira | Cuenca Sagrada',
    description: 'Conversa con Cuenca Sagrada por WhatsApp y conoce su Instagram oficial. Consulta productos y presentaciones desde La Florida, Pereira.',
  },
} as const satisfies Record<PageRoute, PageMetadata>;
