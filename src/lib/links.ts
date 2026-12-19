/** Public asset paths remain valid when hosted at a subdirectory. */
export function assetUrl(path: string, base = '/'): string {
  const prefix = `/${base.split('/').filter(Boolean).join('/')}`;
  return `${prefix === '/' ? '' : prefix}/${path.replace(/^\/+/, '')}`;
}

/** A consultation link; no order or reservation is created by opening it. */
export function whatsappUrl(phone: string, product?: string): string {
  if (!/^[1-9]\d{7,14}$/.test(phone)) {
    throw new Error('El número de WhatsApp debe incluir el código de país, sin signos.');
  }
  const message = product
    ? `Hola, Cuenca Sagrada. Me gustaría conocer las presentaciones y disponibilidad de ${product}.`
    : 'Hola, Cuenca Sagrada. Me gustaría conocer más sobre sus productos.';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
