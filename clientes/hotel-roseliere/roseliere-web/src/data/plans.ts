// Planes (landings de Ads). Precios del sitio actual (dic 2026): confirmar con el hotel antes de pautar.
// Solo se publican planes que existen en el motor o que el hotel aprobó.
import { waLink } from './site';

export interface Plan {
  slug: string;
  name: string;
  segment: string;
  title: string;
  lead: string;
  hero: string;
  price: string;
  priceNote: string;
  includes: string[];
  extras?: { name: string; price: string }[];
  gallery: string[];
  cta: { text: string; href: string; external?: boolean; book?: boolean };
  wa: string;
  faqs: { q: string; a: string }[];
}

export const PLANS: Plan[] = [
  {
    slug: 'romantico', name: 'Plan Romántico', segment: 'Parejas',
    title: 'Una noche para celebrarse',
    lead: 'Spa, jacuzzi y la ciudad iluminada solo para ustedes. Termina la noche con un cóctel en el Vértigo Sky Bar del piso 21.',
    hero: 'suite-03', price: '$600.000', priceNote: 'Plan Romántico Deluxe · por noche',
    includes: ['Noche en habitación Deluxe', 'Spa y jacuzzi', 'Desayuno para dos', 'Acceso al Vértigo Sky Bar y al Restaurante Vértigo'],
    extras: [
      { name: 'Noche Romántica en la Suite Presidencial', price: '$800.000' },
      { name: 'Ambientación Platino', price: '$50.000' },
      { name: 'Ambientación Gold', price: '$100.000' },
      { name: 'Ambientación Diamante', price: '$150.000' },
      { name: 'Noche de bodas', price: '$150.000' },
    ],
    gallery: ['suite-03', 'hab-03', 'romance-01', 'skybar21-noche'],
    cta: { text: 'Reservar el plan por WhatsApp', href: waLink('Hola, quiero reservar el Plan Romántico.'), external: true },
    wa: 'Hola, quiero reservar el Plan Romántico.',
    faqs: [
      { q: '¿Qué incluye el Plan Romántico Deluxe?', a: 'Una noche en habitación Deluxe con spa y jacuzzi, además del desayuno y el acceso a los rooftops que incluye toda estadía. Confirma los detalles por WhatsApp.' },
      { q: '¿Puedo decorar la habitación?', a: 'Sí. Hay ambientaciones Platino ($50.000), Gold ($100.000) y Diamante ($150.000).' },
    ],
  },
  {
    slug: 'spa-y-noche', name: 'Spa + noche', segment: 'Bienestar',
    title: 'Un ritual y tu noche en lo alto',
    lead: 'Empieza con un ritual en el Express Spa y sube a dormir con la ciudad a tus pies.',
    hero: 'spa-04', price: 'A tu medida', priceNote: 'El ritual se cotiza con el spa y la noche según tus fechas',
    includes: ['Ritual en el Express Spa', 'Piscina y circuito hídrico', 'Noche en la habitación que elijas', 'Desayuno, coworking y rooftops'],
    gallery: ['spa-04', 'spa-03', 'piscina-03', 'hab-01'],
    cta: { text: 'Cotizar con el spa por WhatsApp', href: waLink('Hola, quiero cotizar un ritual con noche de hotel (plan Spa + noche).', 'spa'), external: true },
    wa: 'Hola, quiero el plan Spa + noche.',
    faqs: [
      { q: '¿Cómo reservo el ritual y la noche?', a: 'Cotiza el ritual con la línea del spa (+57 320 817 1932) y reserva tu habitación aquí con tus fechas.' },
    ],
  },
  {
    slug: 'pasadia', name: 'Pasadía', segment: 'Entre semana',
    title: 'Un día de sol sin salir de la ciudad',
    lead: 'Piscina y terraza del piso 6 para dos, de lunes a miércoles de 10 a. m. a 6 p. m.',
    hero: 'piscina-01', price: '$180.000', priceNote: 'Para dos personas · lunes a miércoles',
    includes: ['Piscina y terraza del piso 6', 'De 10 a. m. a 6 p. m.', 'Para dos personas'],
    gallery: ['piscina-01', 'piscina-03', 'piscina-04', 'piscina-dron-01'],
    cta: { text: 'Reservar pasadía por WhatsApp', href: waLink('Hola, quiero reservar un Pasadía para dos.'), external: true },
    wa: 'Hola, quiero reservar un Pasadía para dos.',
    faqs: [
      { q: '¿Qué días aplica el pasadía?', a: 'De lunes a miércoles, de 10 a. m. a 6 p. m.' },
      { q: '¿Puedo quedarme la noche?', a: 'Sí. Si reservas una habitación, la piscina ya está incluida en tu estadía.' },
    ],
  },
];
