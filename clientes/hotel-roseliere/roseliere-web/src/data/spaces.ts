// Espacios del hotel: la segunda "puerta" del sitio. Cada uno tiene su página con la plantilla SpacePage.
// ⚠️ Pendiente del hotel: horarios, piso y capacidad de salones y coworking.
import { waLink } from './site';

export interface Space {
  slug: string;
  href: string;
  name: string;
  floor: string; // '' si no está confirmado
  kicker: string;
  title: string;
  lead: string;
  card: string; // una línea para la grilla
  hero: string; // nombre de foto
  heroVideo?: string; // nombre de loop
  gallery: string[];
  facts: { label: string; value: string }[];
  blocks: { title: string; text: string }[];
  cta: { text: string; href: string; external?: boolean };
  cta2?: { text: string; href: string; external?: boolean };
  bridge: string; // frase del puente a la reserva
  faqs: { q: string; a: string }[];
  pageType: string;
}

export const SPACES: Space[] = [
  {
    slug: 'sky-bar', href: '/espacios/sky-bar', name: 'Vértigo Sky Bar', floor: '21', pageType: 'space_skybar',
    kicker: 'Piso 21 · al aire libre',
    title: 'Vértigo Sky Bar: el atardecer más alto de Floridablanca',
    lead: 'Una terraza abierta en el piso 21, con sofás capitoné, palmas y la ciudad a tus pies. Aquí el día termina con un cóctel en la mano.',
    card: 'Terraza al aire libre, atardeceres y coctelería',
    hero: 'skybar21-01', heroVideo: 'dron-skybar-atardecer',
    gallery: ['skybar21-noche', 'skybar21-01', 'skybar21-03', 'skybar21-06', 'skybar21-02', 'skybar21-04'],
    facts: [
      { label: 'Ubicación', value: 'Piso 21, terraza al aire libre' },
      { label: 'Acceso', value: 'Abierto al público · consumo aparte' },
      { label: 'Ideal para', value: 'Atardecer, cócteles, celebrar' },
    ],
    blocks: [
      { title: 'El atardecer', text: 'Desde el piso 21 el sol cae detrás de las montañas y la ciudad se enciende debajo. Es la hora que todos esperan.' },
      { title: 'La noche', text: 'Luces colgantes, velas en cada mesa y palmas iluminadas. La terraza cambia de piel cuando oscurece.' },
      { title: 'Un piso más arriba', text: 'El Restaurante Vértigo, en el piso 22, completa la noche con cocina de autor.' },
    ],
    cta: { text: 'Reservar mi estadía', href: '/reservar' },
    cta2: { text: 'Preguntar por WhatsApp', href: waLink('Hola, quiero información del Vértigo Sky Bar del piso 21.'), external: true },
    bridge: 'Quédate esta noche y sube al Vértigo Sky Bar sin salir del edificio.',
    faqs: [
      { q: '¿El Vértigo Sky Bar está incluido en la reserva?', a: 'El Vértigo Sky Bar (piso 21) y el Restaurante Vértigo (piso 22) están en el mismo edificio y abiertos al público, también para los huéspedes. No están incluidos en la tarifa: el consumo se paga aparte.' },
      { q: '¿Está al aire libre?', a: 'Sí, es una terraza abierta con vista a toda el área metropolitana de Bucaramanga.' },
    ],
  },
  {
    slug: 'vertigo', href: '/vertigo', name: 'Restaurante Vértigo', floor: '22', pageType: 'space_vertigo',
    kicker: 'Piso 22 · restaurante',
    title: 'Vértigo: la noche de Bucaramanga se ve desde aquí',
    lead: 'El restaurante en lo más alto de la torre, rodeado de vidrio. Cocina de autor, coctelería y la ciudad iluminada alrededor de tu mesa.',
    card: 'Cocina de autor rodeada de vidrio y ciudad',
    hero: 'rooftop-cristal-noche',
    gallery: ['rooftop-cristal-atardecer', 'vertigo-01', 'vertigo-02', 'boda-01', 'boda-04', 'skybar-03'],
    facts: [
      { label: 'Ubicación', value: 'Piso 22, rodeado de vidrio' },
      { label: 'Acceso', value: 'Abierto a huéspedes y visitantes' },
      { label: 'Reservas de mesa', value: 'vertigorooftop.co' },
    ],
    blocks: [
      { title: 'Cocina de autor', text: 'Platos pensados para compartir mientras cae la noche sobre la meseta.' },
      { title: 'Celebraciones', text: 'Bodas, aniversarios y eventos privados en el piso más alto del hotel.' },
      { title: 'Marca propia', text: 'Vértigo tiene su propio sitio para reservas de mesa, menú y eventos.' },
    ],
    cta: { text: 'Reservar mesa', href: 'https://vertigorooftop.co', external: true },
    cta2: { text: 'Cotizar un evento', href: '/eventos' },
    bridge: 'Cena en Vértigo y baja a dormir: quédate en Roseliere.',
    faqs: [
      { q: '¿Vértigo está en el mismo hotel?', a: 'Sí. El Restaurante Vértigo ocupa el piso 22 de la torre de Hotel Roseliere y el Vértigo Sky Bar, al aire libre, el piso 21.' },
      { q: '¿Cómo reservo una mesa?', a: 'Las mesas se reservan en vertigorooftop.co o por WhatsApp. Los huéspedes pueden pedir ayuda en recepción.' },
    ],
  },
  {
    slug: 'spa', href: '/spa', name: 'Express Spa', floor: '6', pageType: 'space_spa',
    kicker: 'Piso 6 · bienestar',
    title: 'Un ritual para volver a ti',
    lead: 'Aceites esenciales, protocolos para pareja y un circuito hídrico de tres zonas junto a la piscina con vista.',
    card: 'Rituales en pareja, masajes y faciales desde $75.000',
    hero: 'spa-04',
    gallery: ['spa-03', 'spa-04', 'piscina-03', 'piscina-01'],
    facts: [
      { label: 'Ubicación', value: 'Piso 6, junto a la piscina' },
      { label: 'Rituales', value: 'Para pareja e individuales' },
      { label: 'Reservas', value: 'WhatsApp del spa · +57 320 817 1932' },
    ],
    blocks: [
      { title: 'Rituales para pareja', text: 'Protocolos para compartir, con tiempo de piscina y circuito hídrico de tres zonas. Consulta rituales y horarios con el equipo del spa.' },
      { title: 'Circuito hídrico', text: 'Tres zonas de agua para soltar el cuerpo antes o después del masaje.' },
      { title: 'Con tu estadía', text: 'Combínalo con una noche en la Suite Presidencial o con el Plan Romántico.' },
    ],
    cta: { text: 'Reservar por WhatsApp del spa', href: waLink('Hola, quiero reservar un ritual en el Express Spa Roseliere.', 'spa'), external: true },
    cta2: { text: 'Ver Spa + noche', href: '/planes/spa-y-noche' },
    bridge: 'Termina el ritual y sube a tu habitación: quédate esta noche.',
    faqs: [
      { q: '¿Necesito estar hospedado para usar el spa?', a: 'No. Los rituales están abiertos a visitantes con reserva previa.' },
      { q: '¿Cómo reservo un ritual?', a: 'El Express Spa tiene su propia línea de WhatsApp: +57 320 817 1932. Allí te informan rituales, valores y horarios.' },
    ],
  },
  {
    slug: 'piscina', href: '/espacios/piscina', name: 'Piscina y terraza', floor: '6', pageType: 'space_pool',
    kicker: 'Piso 6 · piscina',
    title: 'Una piscina con la ciudad de fondo',
    lead: 'Agua, palmas y atardecer en el piso 6. Incluida en tu estadía, y abierta de lunes a miércoles con el pasadía.',
    card: 'Piscina con vista y pasadía entre semana',
    hero: 'piscina-03',
    gallery: ['piscina-01', 'piscina-04', 'piscina-02', 'piscina-03'],
    facts: [
      { label: 'Ubicación', value: 'Piso 6, terraza' },
      { label: 'Huéspedes', value: 'Incluida en tu estadía' },
      { label: 'Pasadía', value: '$180.000 para dos · lun a mié' },
    ],
    blocks: [
      { title: 'Para huéspedes', text: 'La piscina y la terraza están incluidas en cada reserva, junto con el desayuno y el coworking.' },
      { title: 'Pasadía entre semana', text: 'De lunes a miércoles, de 10 a. m. a 6 p. m., piscina y terraza para dos por $180.000.' },
      { title: 'El spa al lado', text: 'El Express Spa está en el mismo piso: suma un ritual a tu día de sol.' },
    ],
    cta: { text: 'Ver disponibilidad', href: '/reservar' },
    cta2: { text: 'Reservar pasadía', href: '/planes/pasadia' },
    bridge: 'Quédate la noche y amanece con la piscina a un piso de distancia.',
    faqs: [
      { q: '¿La piscina está incluida en la reserva?', a: 'Sí, todos los huéspedes tienen acceso a la piscina y la terraza del piso 6.' },
      { q: '¿Puedo ir sin hospedarme?', a: 'Sí, con el pasadía de lunes a miércoles de 10 a. m. a 6 p. m. ($180.000 para dos).' },
    ],
  },
  {
    slug: 'salones', href: '/salones', name: 'Salones Marsella y Versalles', floor: '', pageType: 'space_events',
    kicker: 'Eventos · salones',
    title: 'Salones para reunir a tu gente',
    lead: 'Marsella y Versalles: dos salones con luz natural para reuniones, capacitaciones, cenas y celebraciones, con atención del equipo de eventos.',
    card: 'Reuniones, capacitaciones y celebraciones',
    hero: 'salones-04',
    gallery: ['salones-02', 'salones-01', 'salones-03', 'boda-02'],
    facts: [
      { label: 'Salones', value: 'Marsella y Versalles' },
      { label: 'Montajes', value: 'Reunión, capacitación y banquete' },
      { label: 'Cotización', value: 'WhatsApp de eventos' },
    ],
    blocks: [
      { title: 'Marsella', text: 'Salón versátil para reuniones de trabajo, capacitaciones y comités.' },
      { title: 'Versalles', text: 'Ambiente elegante para cenas, celebraciones y eventos sociales.' },
      { title: 'Todo en un lugar', text: 'Hospeda a tus invitados y cierra el día en el Vértigo Sky Bar o en el Restaurante Vértigo.' },
    ],
    cta: { text: 'Cotizar mi evento', href: '/eventos#cotizar' },
    cta2: { text: 'WhatsApp de eventos', href: waLink('Hola, quiero cotizar un salón para un evento.', 'eventos'), external: true },
    bridge: '¿Invitados de fuera de la ciudad? Hospédalos en Roseliere.',
    faqs: [
      { q: '¿Qué capacidad tienen los salones?', a: 'Depende del montaje. Escríbenos al WhatsApp de eventos con la fecha y el número de personas y te enviamos la propuesta.' },
    ],
  },
  {
    slug: 'coworking', href: '/espacios/coworking', name: 'Coworking', floor: '', pageType: 'space_cowork',
    kicker: 'Trabajo · coworking',
    title: 'Trabaja con vista, 2 horas incluidas',
    lead: 'Cada reserva incluye 2 horas de coworking: un espacio luminoso con buena conexión para no perder el ritmo del viaje.',
    card: '2 horas incluidas en cada reserva',
    hero: '/assets/media/hero/coworking-d.webp', // fotograma real del coworking (clips crudos oct-2026)
    gallery: ['/assets/media/hero/coworking-d.webp', '/assets/media/hero/coworking2-d.webp'],
    facts: [
      { label: 'Incluido', value: '2 horas por reserva' },
      { label: 'Conexión', value: 'Wifi' },
      { label: 'Ideal para', value: 'Viajes de trabajo' },
    ],
    blocks: [
      { title: 'Incluido en tu estadía', text: 'Dos horas de coworking gratis con cada reserva, además del desayuno.' },
      { title: 'Para empresas', text: 'Tarifa corporativa y factura electrónica para equipos que viajan con frecuencia.' },
    ],
    cta: { text: 'Ver disponibilidad', href: '/reservar' },
    cta2: { text: 'Tarifa para empresas', href: '/corporativo' },
    bridge: 'Reserva y trabaja dos horas gratis en el coworking.',
    faqs: [
      { q: '¿Cuántas horas de coworking incluye la reserva?', a: 'Cada reserva incluye 2 horas de coworking gratis.' },
    ],
  },
];

export const spaceBySlug = (s: string) => SPACES.find((x) => x.slug === s);
