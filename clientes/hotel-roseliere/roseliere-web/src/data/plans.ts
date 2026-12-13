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
    includes: ['Noche en habitación Deluxe', 'Spa y jacuzzi', 'Desayuno para dos'],
    extras: [
      { name: 'Noche Romántica en la Suite Presidencial', price: '$800.000' },
      { name: 'Ambientación Platino · 2 copas de vino, maní y decoración', price: '$50.000' },
      { name: 'Ambientación Gold · botella de vino, tabla de quesos, chocolates y decoración', price: '$100.000' },
      { name: 'Ambientación Diamante · champaña, fresas, chocolates y decoración', price: '$150.000' },
    ],
    gallery: ['suite-03', 'hab-03', 'romance-01', 'skybar21-noche'],
    cta: { text: 'Reservar el plan por WhatsApp', href: waLink('Hola, quiero reservar el Plan Romántico.'), external: true },
    wa: 'Hola, quiero reservar el Plan Romántico.',
    faqs: [
      { q: '¿Qué incluye el Plan Romántico Deluxe?', a: 'Una noche en habitación Deluxe con spa y jacuzzi, y el desayuno para dos. El Vértigo Sky Bar y el Restaurante Vértigo están en el mismo edificio, con consumo aparte. Confirma los detalles por WhatsApp.' },
      { q: '¿Puedo decorar la habitación?', a: 'Sí. Hay ambientaciones Platino ($50.000: 2 copas de vino, maní y decoración), Gold ($100.000: botella de vino, tabla de quesos, chocolates y decoración) y Diamante ($150.000: champaña, fresas, chocolates y decoración), con impuestos incluidos.' },
      { q: '¿Recién se casan?', a: 'Tenemos un plan de Noche de bodas en la Suite Presidencial, con jacuzzi, desayuno y decoración.' },
    ],
  },
  {
    slug: 'noche-de-bodas', name: 'Noche de bodas', segment: 'Recién casados',
    title: 'Su primera noche, en lo más alto',
    lead: 'La Suite Presidencial con jacuzzi, decorada para ustedes, la ciudad iluminada detrás del ventanal y el desayuno a la mañana siguiente.',
    hero: 'romance-01', price: '$150.000', priceNote: 'Noche de bodas · valor del plan publicado por el hotel; confirma el total para tu fecha por WhatsApp',
    includes: ['Noche en la Suite Presidencial (43 m²)', 'Jacuzzi en la habitación', 'Decoración de noche de bodas', 'Desayuno para dos'],
    extras: [
      { name: 'Ritual de pareja en el Express Spa', price: 'Se cotiza con el spa' },
      { name: 'Cena en el Restaurante Vértigo, piso 22', price: 'Consumo aparte' },
    ],
    gallery: ['romance-01', 'suite-03', 'hab-03', 'suite-02', 'skybar21-noche'],
    cta: { text: 'Reservar la Noche de bodas por WhatsApp', href: waLink('Hola, quiero reservar el plan Noche de bodas en la Suite Presidencial. Nuestra fecha es: '), external: true },
    wa: 'Hola, quiero reservar el plan Noche de bodas en la Suite Presidencial.',
    faqs: [
      { q: '¿Qué incluye la Noche de bodas?', a: 'Alojamiento en la Suite Presidencial con jacuzzi, desayuno y decoración de noche de bodas. Confirma por WhatsApp el valor total para tu fecha.' },
      { q: '¿Podemos sumar spa o una cena?', a: 'Sí. Puedes agregar un ritual de pareja en el Express Spa (se cotiza con su línea, +57 320 817 1932) o reservar cena en el Restaurante Vértigo del piso 22, con consumo aparte.' },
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
