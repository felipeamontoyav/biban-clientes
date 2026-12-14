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
    lead: 'Dos opciones para celebrar: habitación Deluxe o habitación presidencial, con desayuno y SPA. Termina la noche con un cóctel en el Vértigo Sky Bar del piso 21.',
    hero: 'romance-01', price: 'Desde $600.000', priceNote: 'Romántico Deluxe $600.000 · Romántico Presidencial $800.000 · por noche',
    includes: ['Plan Romántico Deluxe: habitación Deluxe, desayuno, piscina y SPA', 'Plan Romántico Presidencial: habitación presidencial, desayuno, ambientación Gold, jacuzzi y SPA', 'SPA: masaje craneofacial, hidratación facial, descontracturante de medio cuerpo, aromaterapia, musicoterapia e hidroterapia en el jacuzzi'],
    extras: [
      { name: 'Plan Romántico Deluxe', price: '$600.000' },
      { name: 'Plan Romántico Presidencial', price: '$800.000' },
      { name: 'Ambientación Gold · botella de vino, tabla de quesos, chocolates y decoración', price: '$100.000' },
      { name: 'Ambientación Diamante · champaña, fresas, chocolates y decoración', price: '$150.000' },
    ],
    gallery: ['romance-01', 'romantico-deluxe', 'romantico-presidencial', 'deco-gold', 'deco-diamante'],
    cta: { text: 'Reservar el plan por WhatsApp', href: waLink('Hola, quiero reservar el Plan Romántico.'), external: true },
    wa: 'Hola, quiero reservar el Plan Romántico.',
    faqs: [
      { q: '¿Qué opciones tiene el Plan Romántico?', a: 'Dos: el Plan Romántico Deluxe ($600.000), con habitación Deluxe, desayuno, piscina y SPA, y el Plan Romántico Presidencial ($800.000), con habitación presidencial, desayuno, ambientación Gold, jacuzzi y SPA. El SPA incluye masaje craneofacial, hidratación facial, descontracturante de medio cuerpo, aromaterapia, musicoterapia e hidroterapia en el jacuzzi.' },
      { q: '¿Puedo decorar la habitación?', a: 'Sí. Hay ambientaciones Gold ($100.000: botella de vino, tabla de quesos, chocolates y decoración) y Diamante ($150.000: champaña, fresas, chocolates y decoración), con impuestos incluidos, para habitaciones Deluxe, presidencial o ejecutiva.' },
      { q: '¿Recién se casan?', a: 'Tenemos un plan de Noche de bodas en la Suite Presidencial, con jacuzzi, desayuno y decoración.' },
    ],
  },
  {
    slug: 'noche-de-bodas', name: 'Noche de bodas', segment: 'Recién casados',
    title: 'Su primera noche, en lo más alto',
    lead: 'La Suite Presidencial con jacuzzi, decorada para ustedes, la ciudad iluminada detrás del ventanal y el desayuno a la mañana siguiente.',
    hero: 'bodas-01', price: 'Se consulta', priceNote: 'El valor depende de la fecha y de los servicios que elijan; consúltalo por WhatsApp',
    includes: ['Alojamiento en la habitación presidencial', 'Jacuzzi en la habitación', 'Desayuno', 'Decoración'],
    extras: [
      { name: 'SPA', price: 'Según el plan que elijan' },
      { name: 'Alimentación', price: 'Según el plan que elijan' },
      { name: 'Otros servicios', price: 'Consúltalos por WhatsApp' },
    ],
    gallery: ['bodas-01', 'suite-03', 'hab-03', 'suite-02', 'skybar21-noche'],
    cta: { text: 'Reservar la Noche de bodas por WhatsApp', href: waLink('Hola, quiero reservar el plan Noche de bodas en la Suite Presidencial. Nuestra fecha es: '), external: true },
    wa: 'Hola, quiero reservar el plan Noche de bodas en la Suite Presidencial.',
    faqs: [
      { q: '¿Qué incluye la Noche de bodas?', a: 'Alojamiento en nuestra habitación presidencial con jacuzzi, desayuno y decoración. Según su elección, hay planes con servicios como SPA y alimentación, entre otros. El valor se consulta por WhatsApp.' },
      { q: '¿Podemos sumar spa o alimentación?', a: 'Sí. Según su elección hay planes con servicios como SPA y alimentación, entre otros. Escríbenos por WhatsApp y les armamos el plan con el valor para su fecha.' },
      { q: '¿Con cuánta anticipación debo reservar?', a: 'Lo antes posible, sobre todo si la boda es en fin de semana o en temporada alta. Escríbenos con tu fecha y coordinamos la decoración antes de su llegada.' },
      { q: '¿A qué hora es el check-in y el check-out?', a: 'El check-in es desde las 3:00 p. m. y el check-out hasta la 1:00 p. m. Si la celebración termina tarde, avísanos tu hora estimada de llegada; la recepción funciona 24 horas.' },
      { q: '¿Y si la boda es en el hotel?', a: 'Celebramos bodas en el Restaurante Vértigo del piso 22 y en los salones Marsella y Versalles. Tus invitados pueden hospedarse en el mismo edificio.' },
    ],
  },
  {
    slug: 'spa-y-noche', name: 'Spa + noche', segment: 'Bienestar',
    title: 'Un ritual y tu noche en lo alto',
    lead: 'Empieza con un ritual en el Express Spa y sube a dormir con la ciudad a tus pies.',
    hero: 'spa-04', price: 'A tu medida', priceNote: 'El ritual se cotiza con el spa y la noche según tus fechas',
    includes: ['Ritual en el Express Spa', 'Piscina y circuito hídrico', 'Noche en la habitación que elijas', 'Desayuno y coworking'],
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
