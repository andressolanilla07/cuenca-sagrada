import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { products } from '../src/content/products.ts';
import { navigation, site } from '../src/content/site.ts';
import { pageSeo } from '../src/content/seo.ts';
import { assetUrl, whatsappUrl } from '../src/lib/links.ts';

const buildBase = process.env.DEPLOY_TARGET === 'github-pages' ? '/cuenca-sagrada/' : '/';

const builtPages = navigation.map(({ href, label }) => ({
  href,
  label,
  html: readFileSync(new URL('../dist' + href + 'index.html', import.meta.url), 'utf8'),
}));
const html = builtPages.map((page) => page.html).join('\n');

test('la marca y el identificador social mantienen sus funciones', () => {
  assert.equal(site.name, 'Cuenca Sagrada');
  assert.equal(site.instagram.url, 'https://www.instagram.com/cuenca_sagrada_lab/');
  assert.match(html, /cuenca_sagrada_lab/);
});

test('las consultas utilizan el contacto del negocio', () => {
  const link = new URL(whatsappUrl(site.whatsapp));
  assert.equal(link.origin, 'https://wa.me');
  assert.equal(link.pathname, '/573046802530');
  assert.match(link.searchParams.get('text') ?? '', /Cuenca Sagrada/);
});

test('el mensaje conserva acentos y caracteres especiales dentro del parámetro', () => {
  const name = 'Aroma & flores / Montaña?';
  const link = new URL(whatsappUrl(site.whatsapp, name));
  assert.equal(link.searchParams.size, 1);
  assert.equal(link.hash, '');
  assert.ok(link.searchParams.get('text')?.includes(name));
});

test('no se aceptan números con signos o destinos arbitrarios', () => {
  for (const value of ['+573046802530', 'https://example.com', '304 680 2530', '0', '']) {
    assert.throws(() => whatsappUrl(value));
  }
});

test('las rutas públicas soportan un directorio de alojamiento', () => {
  assert.equal(assetUrl('media/marca.webp'), '/media/marca.webp');
  assert.equal(assetUrl('/media/marca.webp', '/propuesta/'), '/propuesta/media/marca.webp');
  assert.equal(assetUrl('scripts/navigation.js', '/'), '/scripts/navigation.js');
});

test('cada producto tiene identidad, información y un recurso existente', () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  for (const product of products) {
    assert.ok(product.name.trim());
    assert.ok(product.description.trim());
    assert.ok(product.alt.trim());
    assert.ok(product.imageWidth > 0 && product.imageHeight > 0);
    assert.ok(existsSync(new URL('../public/media/' + product.image, import.meta.url)), product.image);
    assert.ok(html.includes('producto-' + product.id), product.id);
  }
});

test('las cinco páginas se construyen con navegación propia y un título principal', () => {
  assert.equal(builtPages.length, 5);
  const titles = new Set<string>();
  for (const page of builtPages) {
    assert.equal([...page.html.matchAll(/<h1(?:\s|>)/g)].length, 1, page.href);
    const ids = [...page.html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, new Set(ids).size, page.href);
    for (const match of page.html.matchAll(/href="#([^"]+)"/g)) {
      assert.ok(ids.includes(match[1]), page.href + ': ' + match[1]);
    }
    const nav = page.html.match(/<nav\b[^>]*id="main-navigation"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(nav, page.href);
    for (const item of navigation) assert.ok(nav.includes('href="' + assetUrl(item.href, buildBase) + '"'), item.href);
    const active = [...nav.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)];
    assert.equal(active.length, 1, page.href);
    assert.ok(active[0]?.[0].includes('href="' + assetUrl(page.href, buildBase) + '"'), page.href);
    for (const link of page.html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) {
      assert.ok(navigation.some((item) => assetUrl(item.href, buildBase) === link[1]), link[1]);
    }
    const title = page.html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title);
    titles.add(title);
    assert.match(page.html, /<html lang="es"/);
    assert.match(page.html, /<main\b/);
    assert.match(page.html, /aria-controls="main-navigation"/);
  }
  assert.equal(titles.size, 5, 'Cada página debe tener metadatos propios.');
});

test('el contenido completo aparece solo en su página correspondiente', () => {
  const expectedSections = ['inicio', 'nuestra-esencia', 'productos', 'nuestro-origen', 'contacto'];
  for (const [index, page] of builtPages.entries()) {
    const main = page.html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main);
    assert.equal([...main.matchAll(/<section\b/g)].length, 1, page.href);
    assert.ok(main.includes('id="' + expectedSections[index] + '"'), page.href);
    assert.equal(main.includes('producto-jarabe-cantor'), page.href === '/productos/');
    assert.equal(main.includes('juanita-productos.webp'), page.href === '/nuestra-esencia/');
    assert.equal(main.includes('juanita-cultivo.webp'), page.href === '/nuestro-origen/');
  }
});

test('los encabezados de cada página mantienen una jerarquía sin saltos', () => {
  for (const page of builtPages) {
    let previous = 0;
    for (const match of page.html.matchAll(/<h([1-6])(?:\s|>)/g)) {
      const level = Number(match[1]);
      assert.ok(level <= previous + 1, page.href + ': salto de h' + previous + ' a h' + level);
      previous = level;
    }
  }
});

test('cada ruta publica su descripción y comparte el mismo título con Open Graph', () => {
  const descriptions = new Set<string>();
  for (const page of builtPages) {
    const metadata = pageSeo[page.href];
    const description = page.html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.equal(description, metadata.description, page.href);
    assert.ok(page.html.includes('<title>' + metadata.title + '</title>'), page.href);
    assert.ok(page.html.includes('property="og:title" content="' + metadata.title + '"'), page.href);
    assert.ok(description);
    descriptions.add(description);
    assert.doesNotMatch(page.html, /name="keywords"/);
  }
  assert.equal(descriptions.size, builtPages.length);
});

test('todas las imágenes del documento tienen recurso y texto alternativo', () => {
  for (const match of html.matchAll(/<img\s[^>]*>/g)) {
    const src = match[0].match(/\bsrc="([^"]+)"/)?.[1];
    assert.ok(src);
    assert.ok(src.startsWith(assetUrl('media/', buildBase)));
    assert.ok(existsSync(new URL('../dist' + src.slice(buildBase.length - 1), import.meta.url)), src);
    assert.match(match[0], /\balt="/);
  }
  assert.ok(html.includes('juanita-productos.webp'));
  assert.ok(html.includes('juanita-cultivo.webp'));
});

test('los estilos y scripts construidos respetan la ruta del alojamiento', () => {
  const resources = new Set([...html.matchAll(/<(?:link|script)\b[^>]*\b(?:href|src)="(\/[^\"]+)"/g)].map((match) => {
    assert.ok(match[1]);
    return match[1];
  }));
  assert.ok([...resources].some((resource) => resource.endsWith('.css')));
  assert.ok(resources.has(assetUrl('scripts/navigation.js', buildBase)));
  for (const resource of resources) {
    assert.ok(resource.startsWith(buildBase), resource);
    const path = resource.slice(buildBase.length - 1).split(/[?#]/)[0];
    assert.ok(path);
    assert.ok(existsSync(new URL('../dist' + path, import.meta.url)), resource);
  }
});

test('los enlaces externos están completos y aíslan las pestañas nuevas', () => {
  const anchors = [...html.matchAll(/<a\s[^>]*>/g)].map((m) => m[0]);
  for (const anchor of anchors) {
    const href = anchor.match(/href="([^"]+)"/)?.[1];
    assert.ok(href && href !== '#', anchor);
    if (anchor.includes('target="_blank"')) {
      assert.match(anchor, /rel="[^"]*noopener/);
      assert.match(anchor, /rel="[^"]*noreferrer/);
    }
    if (href?.startsWith('https://wa.me/')) {
      const url = new URL(href.replaceAll('&amp;', '&'));
      assert.equal(url.pathname, '/573046802530');
      assert.ok(url.searchParams.get('text'));
    }
  }
});

test('la vista previa mantiene sus límites de publicación y datos personales', () => {
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  const phoneCandidates = html.match(/\b(?:57[\s.-]*)?3\d{2}[\s.-]*\d{3}[\s.-]*\d{4}\b/g) ?? [];
  for (const phone of phoneCandidates) {
    assert.ok(phone.replace(/\D/g, '').endsWith(site.whatsapp.slice(-10)), 'Solo debe aparecer el contacto comercial.');
  }
  assert.doesNotMatch(html, /\b\d{11}\b|Bancolombia|cuencasagrada\.co/);
  assert.doesNotMatch(html, /iframe|facebook\.net|googletagmanager/);
  assert.equal(readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8').trim(), 'User-agent: *\nDisallow: /');
});

test('la actualización del analizador conserva la optimización SVG utilizada por Astro', async () => {
  const { optimize } = await import('svgo');
  const result = optimize('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><style>.accent > path{fill:#345623}</style><g class="accent"><path d="M2 2h20v20H2z"/></g></svg>');
  assert.match(result.data, /<svg/);
  assert.match(result.data, /#345623/);
  assert.doesNotMatch(result.data, /<style/);
});
