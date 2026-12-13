import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
// Versión por contenido: si un archivo cambia conserva su nombre pero cambia ?v=, así el navegador no muestra la copia vieja.
const _v = new Map<string, string>();
export function v(url: string) {
  if (!url.startsWith('/')) return url;
  if (!_v.has(url)) {
    try { _v.set(url, createHash('md5').update(readFileSync(new URL('../../public' + url, import.meta.url))).digest('hex').slice(0, 8)); }
    catch { _v.set(url, ''); }
  }
  const h = _v.get(url);
  return h ? `${url}?v=${h}` : url;
}
// Medios propios del sitio (4K, generados por el workflow "Roseliere · importar medios").
// Banco de medios clasificado: cerebro/14-banco-de-medios.md
// ⛔ Nunca usar el restaurante viejo del piso 6 (sillas turquesa, baldosa azul, ventana redonda).

export type Ancho = 960 | 1600 | 2560;
export const foto = (n: string, w: Ancho = 1600) => `/assets/media/fotos/${n}-${w}.webp`;
export const srcset = (n: string) => `${foto(n, 960)} 960w, ${foto(n, 1600)} 1600w, ${foto(n, 2560)} 2560w`;
export const video = (n: string, q: 1080 | 540 = 1080) => v(`/assets/media/video/${n}-${q}.mp4`);
export const poster = (n: string) => v(`/assets/media/video/${n}-poster.webp`);

// Imágenes remotas del WordPress actual (solo la Guía local, mientras llegan fotos propias)
const REMOTE = 'https://hotelroseliere.com/wp-content/uploads/';
export const img = (path: string) => REMOTE + path;

export const MEDIA = {
  // Portada: Vértigo Sky Bar piso 21 desde el dron (terraza al aire libre, sofás turquesa)
  hero: foto('skybar21-01', 1600),
  heroFoto: 'skybar21-01',
  heroVideo: 'dron-skybar-atardecer',
  heroAlt: 'Vértigo Sky Bar al aire libre en el piso 21 de Hotel Roseliere, visto desde el dron al atardecer',
  skybarNoche: 'skybar21-noche',
  // Restaurante Vértigo piso 22 = rooftop de cristal con barandas y tensores (confirmado por Felipe, 13 dic 2026)
  vertigoNoche: 'rooftop-cristal-noche',
  vertigoDia: 'rooftop-cristal-atardecer',
  piscina: foto('piscina-03', 1600),
  vertigo: foto('rooftop-cristal-noche', 1600),
};

// Fotos de la Guía local (copiadas del WordPress por el workflow de medios)
export const NEARBY_IMG = {
  santisimo: foto('guia-santisimo', 960),
  parapente: foto('guia-parapente', 960),
  botanico: foto('guia-botanico', 960),
  barichara: foto('guia-barichara', 960),
};
