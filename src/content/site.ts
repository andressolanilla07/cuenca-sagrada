export const site = {
  name: 'Cuenca Sagrada',
  tagline: 'Medicinas de la Tierra',
  description: 'Productos naturales, botánica y saberes de la cuenca del Otún. Conoce Cuenca Sagrada desde la finca Sol y Luna, La Florida, Pereira.',
  location: 'La Florida, Pereira',
  place: 'Finca Sol y Luna',
  whatsapp: '573046802530',
  whatsappDisplay: '+57 304 680 2530',
  instagram: {
    label: '@cuenca_sagrada_lab',
    url: 'https://www.instagram.com/cuenca_sagrada_lab/',
  },
} as const;

export const navigation = [
  { href: '/', label: 'Inicio' },
  { href: '/nuestra-esencia/', label: 'Nuestra esencia' },
  { href: '/productos/', label: 'Productos' },
  { href: '/nuestro-origen/', label: 'Nuestro origen' },
  { href: '/contacto/', label: 'Contacto' },
] as const;
