export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  presentation: string;
  ingredients: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
}

/** Descriptive facts from the supplied catalogue. No therapeutic claims or prices. */
export const products = [
  {
    id: 'jarabe-cantor',
    name: 'Jarabe Cantor',
    category: 'Elaboraciones botánicas',
    description: 'Jengibre, naranja y plantas de temporada en un almíbar de panela.',
    presentation: 'Frasco de vidrio · 120 ml',
    ingredients: 'Jengibre, naranja, cebolla, panela y una mezcla de plantas de temporada.',
    image: 'jarabe-cantor.webp',
    imageWidth: 675, imageHeight: 900,
    alt: 'Frasco ámbar de Jarabe Cantor, fotografiado en el catálogo de Cuenca Sagrada.',
  },
  {
    id: 'aroma-montana',
    name: 'Aroma de la Montaña',
    category: 'Aromas de la tierra',
    description: 'Una mezcla botánica en aceite de almendras, con aceites esenciales.',
    presentation: 'Roll-on de vidrio · 10 ml',
    ingredients: 'Aceite de almendras, plantas maceradas y aceites esenciales de menta, lavanda, naranja y pino.',
    image: 'aroma-montana.webp',
    imageWidth: 662, imageHeight: 900,
    alt: 'Roll-on ámbar de Aroma de la Montaña con su tapa, del catálogo de Cuenca Sagrada.',
  },
  {
    id: 'sales-bano',
    name: 'Sales de baño',
    category: 'Cuidado personal',
    description: 'Sales marinas y de magnesio acompañadas de plantas seleccionadas.',
    presentation: 'Frasco de vidrio · Consulta presentaciones',
    ingredients: 'Sal marina, sales de magnesio y mezclas dulces o amargas de plantas, según la temporada.',
    image: 'sales-bano.webp',
    imageWidth: 786, imageHeight: 800,
    alt: 'Frasco de sales de baño con etiqueta de Cuenca Sagrada, sostenido por una mano.',
  },
  {
    id: 'ataditos',
    name: 'Ataditos de plantas',
    category: 'Aromas de la tierra',
    description: 'Plantas secas de temporada, reunidas y atadas con fibras naturales.',
    presentation: 'Grande · Pequeño · Mini',
    ingredients: 'Mezclas de plantas secas y fibras naturales. Consulta las variedades disponibles.',
    image: 'ataditos.webp',
    imageWidth: 850, imageHeight: 638,
    alt: 'Ataditos de plantas secas y flores del catálogo de Cuenca Sagrada.',
  },
  {
    id: 'sales-cocina',
    name: 'Sales de cocina',
    category: 'Sabores del territorio',
    description: 'Sal marina, plantas, cítricos y especias para acompañar tus preparaciones.',
    presentation: 'Frasco de vidrio · Consulta sabores',
    ingredients: 'Sal marina y plantas de temporada. El catálogo presenta opciones de cítricos, cebolla y ajo, y ají.',
    image: 'sales-cocina.webp',
    imageWidth: 675, imageHeight: 900,
    alt: 'Frasco de sales de cocina con etiqueta de Cuenca Sagrada.',
  },
  {
    id: 'plantas',
    name: 'Plantas y flores',
    category: 'De temporada',
    description: 'Una selección de plantas y flores del territorio. Conoce las opciones de temporada.',
    presentation: 'Consulta disponibilidad',
    ingredients: 'La selección cambia con la temporada. Escríbenos para conocer las opciones disponibles.',
    image: 'plantas.webp',
    imageWidth: 499, imageHeight: 800,
    alt: 'Ilustración de un manojo de hierbas utilizada en el catálogo de Cuenca Sagrada.',
  },
] as const satisfies readonly Product[];
