// Versión en inglés del sitio, generada después de `astro build`.
// Copia cada página de dist/ a dist/en/, traduce sus textos con el diccionario src/i18n/en.json (español → inglés),
// reescribe los enlaces internos a /en, ajusta lang, canonical, hreflang, el selector de idioma y el sitemap.
//   node scripts/i18n.mjs            → genera /en (y avisa los textos sin traducir)
//   node scripts/i18n.mjs --extract  → escribe src/i18n/missing.json con los textos que faltan en el diccionario
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, 'dist');
const DICT_FILE = path.join(ROOT, 'src/i18n/en.json');
const EXTRACT = process.argv.includes('--extract');
const STRICT = process.argv.includes('--strict');
const DICT = JSON.parse(fs.readFileSync(DICT_FILE, 'utf8'));
const missing = new Map(); // texto → página donde aparece

const RICH = new Set(['b', 'strong', 'i', 'em', 'br', 'small', 'u', 'a', 'span', 'sup', 'abbr', 'time']);
const SKIP = new Set(['script', 'style', 'svg', 'noscript', 'template', 'code', 'pre']);
const ATTRS = ['alt', 'title', 'aria-label', 'placeholder', 'data-label', 'data-msg'];
const hasWords = (s) => /[A-Za-zÁÉÍÓÚáéíóúÑñ]{2,}/.test(s);
// Las marcas data-astro-cid-* (estilos con alcance) no forman parte de la clave del diccionario
const norm = (s) => s.replace(/ data-astro-cid-[a-z0-9]+(="")?/g, '').replace(/\s+/g, ' ').trim();
let page = '';

function tr(s) {
  const k = norm(s);
  if (!k || !hasWords(k)) return s;
  if (Object.prototype.hasOwnProperty.call(DICT, k)) return DICT[k];
  if (!missing.has(k)) missing.set(k, page);
  return s;
}
const keepWs = (orig, out) => { const a = orig.match(/^\s*/)[0], b = orig.match(/\s*$/)[0]; return a + out + b; };

function walk($, el) {
  $(el).contents().each((_, n) => {
    if (n.type === 'text') {
      if (hasWords(n.data)) n.data = keepWs(n.data, tr(n.data));
      return;
    }
    if (n.type !== 'tag' || SKIP.has(n.name) || $(n).is('[data-noi18n]')) return;
    for (const a of ATTRS) { const v = $(n).attr(a); if (v && hasWords(v)) $(n).attr(a, tr(v)); }
    // Unidad de texto con formato en línea (p. ej. <p>Texto con <b>negrita</b> y <a>enlace</a></p>)
    const kids = $(n).children().toArray();
    const directText = $(n).contents().toArray().some((c) => c.type === 'text' && hasWords(c.data));
    const inlineOnly = kids.every((k) => RICH.has(k.name) && $(k).find('svg, img, div, p, ul, li, h1, h2, h3').length === 0);
    if (directText && kids.length && inlineOnly) {
      const html = $(n).html();
      const k = norm(html);
      if (Object.prototype.hasOwnProperty.call(DICT, k)) { $(n).html(DICT[k]); return; }
      if (!missing.has(k)) missing.set(k, page);
      return; // el bloque se traduce completo (con su formato) para que la frase quede natural
    }
    walk($, n);
  });
}

function trJson(v) {
  if (typeof v === 'string') return hasWords(v) && !/^https?:|^\//.test(v) ? tr(v) : v;
  if (Array.isArray(v)) return v.map(trJson);
  if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) o[k] = ['@type', '@context', 'url', 'item', 'image', 'telephone', 'email', 'priceCurrency'].includes(k) ? x : trJson(x); return o; }
  return v;
}

const isInternal = (h) => h && h.startsWith('/') && !h.startsWith('//') && !/^\/(assets|api|_astro|en\/|en$|favicon|sitemap|robots|fonts)/.test(h) && !/\.(webp|jpg|jpeg|png|svg|mp4|pdf|xml|txt|ico|js|css|php)(\?|$)/.test(h);

function translatePage(file, rel) {
  page = '/' + rel.replace(/index\.html$/, '');
  const $ = cheerio.load(fs.readFileSync(file, 'utf8'), { decodeEntities: false });
  $('html').attr('lang', 'en');
  // Título y metadatos
  $('title').each((_, t) => { $(t).text(tr($(t).text())); });
  $('meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[name="twitter:title"], meta[name="twitter:description"]').each((_, m) => { const c = $(m).attr('content'); if (c) $(m).attr('content', tr(c)); });
  $('meta[property="og:locale"]').attr('content', 'en_US');
  // Datos estructurados
  $('script[type="application/ld+json"]').each((_, s) => { try { $(s).text(JSON.stringify(trJson(JSON.parse($(s).text())))); } catch { /* deja el original */ } });
  // Cadenas en scripts en línea (p. ej. el buscador del centro de ayuda)
  $('script:not([src]):not([type="application/ld+json"])').each((_, s) => {
    const js = $(s).html() || '';
    const out = js.replace(/"((?:[^"\\]|\\.){4,400})"/g, (m, inner) => {
      let val; try { val = JSON.parse(m); } catch { return m; }
      if (typeof val === 'string' && isInternal(val.split('#')[0].split('?')[0] || '/x')) { if (val.startsWith('/')) return JSON.stringify('/en' + (val === '/' ? '' : val)); }
      if (!/\s/.test(val) || !hasWords(val) || /^(https?:|\/|#|\.|\[)/.test(val) || /[{};=<>]/.test(val)) return m;
      const k = norm(val);
      if (Object.prototype.hasOwnProperty.call(DICT, k)) return JSON.stringify(DICT[k]);
      if (!missing.has(k)) missing.set(k, page);
      return m;
    });
    if (out !== js) $(s).html(out);
  });
  walk($, $('body'));
  // Enlaces internos → /en, mensajes de WhatsApp traducidos
  $('a[href]').each((_, a) => {
    if ($(a).is('[data-noi18n]') || $(a).closest('[data-noi18n]').length) return;
    const h = $(a).attr('href');
    if (isInternal(h)) $(a).attr('href', '/en' + (h === '/' ? '' : h));
    else if (h && h.startsWith('https://wa.me/')) {
      const u = new URL(h); const t = u.searchParams.get('text');
      if (t) { const k = norm(t); if (Object.prototype.hasOwnProperty.call(DICT, k)) u.searchParams.set('text', DICT[k]); else if (!missing.has(k)) missing.set(k, page); $(a).attr('href', u.toString()); }
    }
  });
  $('form[action^="/"]').each((_, f) => { const h = $(f).attr('action'); if (isInternal(h)) $(f).attr('action', '/en' + h); });
  // Canonical y selector de idioma
  $('link[rel="canonical"]').each((_, l) => { const u = new URL($(l).attr('href')); u.pathname = '/en' + (u.pathname === '/' ? '/' : u.pathname); $(l).attr('href', u.toString()); });
  $('[data-lang-switch] a').each((_, a) => { const on = $(a).attr('data-lang') === 'en'; $(a).attr('aria-current', on ? 'true' : null); $(a).toggleClass('is-on', on); });
  $('[data-lang-switch] a[data-lang="es"]').attr('aria-current', null);
  $('[data-en-only]').removeAttr('hidden');
  return $.html();
}

// El blog y sus artículos se publican solo en español (no se traducen ni se agregan al sitemap en inglés)
const NO_EN = /^\/(blog|guia-local\/[^/]+\/[^/]+)\//;
function walkDir(dir, base = '') {
  const out = [];
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f), r = path.join(base, f);
    if (fs.statSync(p).isDirectory()) { if (!['en', '_astro', 'assets', 'api', 'fonts'].includes(f)) out.push(...walkDir(p, r)); }
    else if (f === 'index.html' || (base === '' && f === '404.html')) { if (!NO_EN.test('/' + r.replace(/\\/g, '/'))) out.push(r); }
  }
  return out;
}

const pages = walkDir(DIST);
for (const rel of pages) {
  const html = translatePage(path.join(DIST, rel), rel);
  if (!EXTRACT) { const dest = path.join(DIST, 'en', rel); fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.writeFileSync(dest, html); }
}

if (!EXTRACT) {
  // Sitemap: agrega las URL en inglés
  for (const sm of fs.readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f))) {
    const p = path.join(DIST, sm); let x = fs.readFileSync(p, 'utf8');
    const urls = [...x.matchAll(/<url><loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const add = urls.filter((u) => !/\/en(\/|$)/.test(new URL(u).pathname) && !NO_EN.test(new URL(u).pathname.replace(/\/?$/, '/'))).map((u) => { const n = new URL(u); n.pathname = '/en' + n.pathname; return `<url><loc>${n}</loc></url>`; }).join('');
    x = x.replace('</urlset>', add + '</urlset>'); fs.writeFileSync(p, x);
  }
}

const miss = [...missing.entries()];
if (EXTRACT) {
  fs.writeFileSync(path.join(ROOT, 'src/i18n/missing.json'), JSON.stringify(Object.fromEntries(miss), null, 1));
  console.log(`[i18n] ${pages.length} páginas · ${miss.length} textos sin traducir → src/i18n/missing.json`);
} else {
  console.log(`[i18n] /en generado: ${pages.length} páginas · ${miss.length} textos sin traducir`);
  if (miss.length) console.log(miss.slice(0, 15).map(([k, p]) => `  · ${p} → ${k.slice(0, 90)}`).join('\n'));
  if (STRICT && miss.length) process.exit(1);
}
