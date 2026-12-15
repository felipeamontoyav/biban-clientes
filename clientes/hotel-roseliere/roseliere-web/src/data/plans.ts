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
  includes?: string[];
  options?: { name: string; price?: string; items: string[] }[];
  lists?: { title: string; items: string[] }[];
  conditions?: string[];
  steps?: { t: string; d: string }[];
  bookBox?: { kicker: string; title: string; text: string; buttons: { text: string; wa: string }[] };
  highlights?: { icon: string; t: string; d: string }[];
  proof?: string[];
  temas?: string[];
  help?: string[];
  extras?: { name: string; price: string; text?: string; img?: string }[];
  extrasTitle?: string;
  gallery: string[];
  cta: { text: string; href: string; external?: boolean; book?: boolean };
  wa: string;
  faqs: { q: string; a: string }[];
}

export const PLANS: Plan[] = [
  {
    slug: 'romantico', name: 'Plan Romántico', segment: 'Parejas',
    title: 'Una noche para celebrarse',
    lead: 'Dos opciones para celebrar en pareja, en habitación Deluxe o en la Suite Presidencial: decoración, desayuno buffet y SPA para dos, con impuestos incluidos.',
    hero: 'romance-01', price: 'Desde $600.000', priceNote: 'Para dos personas · impuestos incluidos',
    bookBox: { kicker: 'Reserva tu noche', title: 'Elige tu opción y escríbenos', text: 'Te confirmamos disponibilidad para tu fecha y lo que incluye antes de pagar.', buttons: [
      { text: 'Reservar Noche Romántica Deluxe', wa: 'Hola, quiero reservar la Noche Romántica Deluxe. Mi fecha es: ' },
      { text: 'Reservar Noche Romántica Suite Presidencial', wa: 'Hola, quiero reservar la Noche Romántica Suite Presidencial. Mi fecha es: ' },
    ] },
    highlights: [
      { icon: 'spa', t: 'SPA para dos en el piso 6', d: 'El ritual lo hace el Express Spa Roseliere, dentro del hotel, junto a la piscina.' },
      { icon: 'jacuzzi', t: 'Jacuzzi en la Suite Presidencial', d: 'La única habitación del hotel con jacuzzi propio, 43 m² y vista a la ciudad.' },
      { icon: 'breakfast', t: 'Desayuno buffet en el piso 22', d: 'En el Restaurante Vértigo, rodeado de ventanales.' },
      { icon: 'view', t: 'Atardecer en el piso 21', d: 'El Vértigo Sky Bar queda en el mismo edificio, con consumo aparte.' },
    ],
    options: [
      { name: 'Noche Romántica Deluxe', price: '$600.000', items: ['Habitación Deluxe para dos', 'Decoración romántica', '2 copas de vino (tinto o blanco) y copa de maní', 'Desayuno tipo buffet', 'SPA para dos', 'Piscina, aire acondicionado y wifi'] },
      { name: 'Noche Romántica Suite Presidencial', price: '$800.000', items: ['Suite Presidencial con jacuzzi para dos', 'Decoración romántica', 'Champaña JP de 200 ml y entrada de fresas', 'Desayuno tipo buffet', 'SPA para dos', 'Piscina, aire acondicionado y wifi'] },
    ],
    lists: [
      { title: 'El SPA incluye', items: ['Masaje craneofacial con piedras tibias', 'Hidratación facial', 'Masaje descontracturante de medio cuerpo', 'Aromaterapia y musicoterapia', 'Hidroterapia en el jacuzzi', 'Copas de champaña'] },
    ],
    extras: [
      { name: 'Ambientación Gold', price: '', text: 'Botella de vino, tabla de quesos, chocolates y decoración', img: 'deco-gold' },
      { name: 'Ambientación Diamante', price: '', text: 'Champaña, fresas, chocolates y decoración', img: 'deco-diamante' },
    ],
    extrasTitle: 'Suma una ambientación',
    conditions: [
      'La reserva se garantiza con el pago del 100 % del plan.',
      'Puedes cancelar hasta 48 horas antes de tu llegada.',
      'No hay devoluciones de dinero: el valor queda como saldo a favor por 3 meses para otra reserva, para consumir en el hotel o para cederlo a otra persona con tu autorización.',
      'Si no te presentas, se cobra la estadía completa.',
      'Si necesitas factura a nombre de una empresa o aplicar una retención, avísanos antes de pagar.',
    ],
    gallery: ['romance-01', 'romantico-deluxe', 'romantico-presidencial', 'deco-gold', 'deco-diamante'],
    cta: { text: 'Reservar el plan por WhatsApp', href: waLink('Hola, quiero reservar el Plan Romántico.'), external: true },
    wa: 'Hola, quiero reservar el Plan Romántico.',
    steps: [{ t: 'Escríbenos tu fecha', d: 'Por WhatsApp, con la opción que te interesa. Te responde el equipo de reservas del hotel.' }, { t: 'Te confirmamos disponibilidad y valor', d: 'Antes de pagar sabes exactamente qué incluye tu plan y cuánto cuesta.' }, { t: 'Garantizas con el pago', d: 'La reserva queda confirmada cuando el pago se ve reflejado en la cuenta del hotel.' }, { t: 'Llegas y todo está listo', d: 'Preparamos la habitación antes de tu llegada para que solo te ocupes de celebrar.' }],
    proof: ['pareja', 'suite', 'vista', 'habitaciones'], temas: ['parejas', 'bienestar'], help: ['que-incluye-tu-reserva', 'cancelacion-y-cambios', 'spa-y-piscina'],
    faqs: [
      { q: '¿Qué opciones tiene el Plan Romántico?', a: 'Dos, para dos personas y con impuestos incluidos. Deluxe ($600.000): habitación Deluxe, decoración, 2 copas de vino y copa de maní, desayuno buffet y SPA. Suite Presidencial ($800.000): suite con jacuzzi, decoración, champaña JP de 200 ml y entrada de fresas, desayuno buffet y SPA.' },
      { q: '¿Qué incluye el SPA?', a: 'Masaje craneofacial con piedras tibias, hidratación facial, masaje descontracturante de medio cuerpo, aromaterapia y musicoterapia, hidroterapia en el jacuzzi y copas de champaña.' },
      { q: '¿Puedo sumar otra ambientación?', a: 'Sí. Puedes sumar la ambientación Gold (botella de vino, tabla de quesos, chocolates y decoración) o la Diamante (champaña, fresas, chocolates y decoración). Pídela por WhatsApp al reservar.' },
      { q: '¿Cómo se reserva y qué pasa si cancelo?', a: 'La reserva se garantiza con el pago del 100 %. Puedes cancelar hasta 48 horas antes; no hay devoluciones de dinero, pero el valor queda como saldo a favor por 3 meses. Si no te presentas, se cobra la estadía completa.' },
      { q: '¿Dónde se hace el SPA?', a: 'En el Express Spa Roseliere, en el piso 6 del hotel, junto a la piscina. Coordinamos la hora del ritual cuando confirmas tu reserva.' },
      { q: '¿Puedo preparar una sorpresa?', a: 'Sí. Avísanos al reservar que es una sorpresa y a qué hora llegan; dejamos la habitación decorada antes de su llegada.' },
      { q: '¿A qué hora es el check-in y el check-out?', a: 'El check-in es desde las 3:00 p. m. y el check-out hasta la 1:00 p. m. La recepción funciona 24 horas.' },
      { q: '¿Recién se casan?', a: 'Tenemos un plan de Noche de bodas en la Suite Presidencial, con jacuzzi, desayuno y decoración. Escríbannos su fecha y les enviamos el precio por WhatsApp.' },
    ],
  },
  {
    slug: 'noche-de-bodas', name: 'Noche de bodas', segment: 'Recién casados',
    title: 'Su primera noche, en lo más alto',
    lead: 'Dos opciones en la Suite Presidencial: decoración, espuma relajante para el jacuzzi, desayuno buffet y, en la opción 2, vino blanco y fresas.',
    hero: 'bodas-01', price: 'Según su fecha', priceNote: 'El valor cambia según el día y la opción que elijan. Escríbannos su fecha y les enviamos el precio exacto por WhatsApp, sin compromiso.',
    bookBox: { kicker: 'Pidan su precio', title: 'Escríbannos su fecha', text: 'El valor cambia según el día y la opción. Les enviamos el precio exacto por WhatsApp, sin compromiso.', buttons: [
      { text: 'Pedir precio de la opción 1', wa: 'Hola, quiero el precio de la Noche de bodas, opción 1. Nuestra fecha es: ' },
      { text: 'Pedir precio de la opción 2', wa: 'Hola, quiero el precio de la Noche de bodas, opción 2. Nuestra fecha es: ' },
    ] },
    highlights: [
      { icon: 'jacuzzi', t: 'Suite Presidencial con jacuzzi', d: 'La habitación más amplia del hotel, 43 m², con espuma relajante para el jacuzzi.' },
      { icon: 'breakfast', t: 'Desayuno buffet, también en la habitación', d: 'Para empezar su primer día sin afán.' },
      { icon: 'spa', t: '20 % en el Express Spa', d: 'El spa del piso 6, junto a la piscina.' },
      { icon: 'view', t: 'A un ascensor de su celebración', d: 'Si la boda es en Vértigo o en los salones, no tienen que salir del edificio.' },
    ],
    options: [
      { name: 'Opción 1', items: ['Alojamiento para dos en la Suite Presidencial', 'Decoración sencilla: lencería elegante y velas artificiales', 'Espuma relajante para el jacuzzi de hidromasaje', 'Desayuno tipo buffet, también en la habitación', 'Piscina exterior y wifi', 'Parqueadero para 1 automóvil', '20 % de descuento en el Express Spa'] },
      { name: 'Opción 2', items: ['Todo lo de la opción 1', 'Botella de vino blanco de 750 ml con dos copas en la habitación', 'Copa de fresas'] },
    ],
    extras: [
      { name: 'SPA', price: '20 % de descuento' },
      { name: 'Alimentación', price: 'Según el plan que elijan' },
      { name: 'Otros servicios', price: 'Consúltalos por WhatsApp' },
    ],
    conditions: [
      'El plan se garantiza con el pago total.',
      'Puedes cancelar hasta 72 horas antes de tu llegada. Las tarifas promocionales y los descuentos no son reembolsables.',
      'No hay devoluciones de dinero: el valor queda como saldo a favor por 6 meses para alojamiento o restaurante, o para cederlo a otra persona con tu autorización.',
      'Si no se presentan, se cobra el alojamiento completo.',
      'Check-in desde las 9:00 a. m., sujeto a disponibilidad. Check-out hasta la 1:00 p. m.',
      'La habitación se decora hasta las 5:00 p. m.',
      'En la suite pueden estar hasta 7 personas, anunciadas en recepción con documento de identidad. Cada persona adicional paga $60.000.',
      'El parqueadero incluido es para 1 vehículo, registrado en el check-in.',
      'El personal externo (decoradores, fotógrafos) ingresa con ARL y EPS.',
      'Todos los huéspedes presentan documento de identidad. El hotel es un espacio libre de humo.',
    ],
    gallery: ['bodas-01', 'suite-03', 'hab-03', 'suite-02', 'skybar21-noche'],
    cta: { text: 'Pedir el precio por WhatsApp', href: waLink('Hola, quiero el precio del plan Noche de bodas. Nuestra fecha es: '), external: true },
    wa: 'Hola, quiero el precio del plan Noche de bodas. Nuestra fecha es: ',
    steps: [{ t: 'Escríbenos tu fecha', d: 'Por WhatsApp, con la opción que te interesa. Te responde el equipo de reservas del hotel.' }, { t: 'Te confirmamos disponibilidad y valor', d: 'Antes de pagar sabes exactamente qué incluye tu plan y cuánto cuesta.' }, { t: 'Garantizas con el pago', d: 'La reserva queda confirmada cuando el pago se ve reflejado en la cuenta del hotel.' }, { t: 'Llegas y todo está listo', d: 'Preparamos la habitación antes de tu llegada para que solo te ocupes de celebrar.' }],
    proof: ['pareja', 'suite', 'servicio', 'vista'], temas: ['parejas'], help: ['eventos-y-empresas', 'cancelacion-y-cambios', 'llegada-y-estadia'],
    faqs: [
      { q: '¿Qué incluye la Noche de bodas?', a: 'Alojamiento para dos en la Suite Presidencial, decoración sencilla (lencería elegante y velas artificiales), espuma relajante para el jacuzzi, desayuno buffet, piscina, wifi, parqueadero para un automóvil y 20 % de descuento en el Express Spa. La opción 2 suma una botella de vino blanco de 750 ml con dos copas y una copa de fresas. Escríbannos su fecha y les enviamos el precio exacto por WhatsApp.' },
      { q: '¿A qué hora podemos llegar?', a: 'El check-in de este plan es desde las 9:00 a. m., sujeto a disponibilidad, y el check-out hasta la 1:00 p. m. Si la celebración termina tarde, avísanos tu hora estimada de llegada; la recepción funciona 24 horas.' },
      { q: '¿Pueden entrar familiares o amigos a la suite?', a: 'Sí, hasta 7 personas en la habitación, anunciadas en recepción con documento de identidad. Cada persona adicional paga $60.000.' },
      { q: '¿Podemos traer decorador o fotógrafo?', a: 'Sí. El personal externo ingresa con ARL y EPS, y la habitación se decora hasta las 5:00 p. m.' },
      { q: '¿Cómo se reserva y qué pasa si cancelamos?', a: 'El plan se garantiza con el pago total. Pueden cancelar hasta 72 horas antes; no hay devoluciones de dinero, pero el valor queda como saldo a favor por 6 meses. Si no se presentan, se cobra el alojamiento completo.' },
      { q: '¿Y si la boda es en el hotel?', a: 'Celebramos bodas en el Restaurante Vértigo del piso 22 y en los salones Marsella y Versalles. Sus invitados pueden hospedarse en el mismo edificio.' },
    ],
  },
  {
    slug: 'spa-y-noche', name: 'Spa + noche', segment: 'Bienestar',
    title: 'Un ritual y tu noche en lo alto',
    lead: 'Empieza con un ritual en el Express Spa y sube a dormir con la ciudad a tus pies.',
    hero: 'spa-04', price: 'Desde $75.000', priceNote: 'Rituales del Express Spa desde $75.000, más tu habitación con precio real para tus fechas',
    includes: ['Ritual en el Express Spa', 'Piscina y circuito hídrico', 'Noche en la habitación que elijas', 'Desayuno y coworking'],
    gallery: ['spa-04', 'spa-03', 'piscina-03', 'hab-01'],
    cta: { text: 'Reservar el ritual por WhatsApp', href: waLink('Hola, quiero reservar un ritual con noche de hotel (plan Spa + noche).', 'spa'), external: true },
    wa: 'Hola, quiero el plan Spa + noche.',
    steps: [{ t: 'Elige tu ritual', d: 'En la carta del Express Spa, y resérvalo con su línea de WhatsApp.' }, { t: 'Reserva tu habitación', d: 'Aquí, con precio real para tus fechas y el descuento de reserva directa.' }, { t: 'Llega y desconéctate', d: 'Spa y piscina en el piso 6; tu habitación, unos pisos más arriba.' }],
    proof: ['descanso', 'piscina', 'servicio'], temas: ['bienestar'], help: ['spa-y-piscina', 'que-incluye-tu-reserva'],
    faqs: [
      { q: '¿Cómo reservo el ritual y la noche?', a: 'Elige tu ritual en la carta del Express Spa, resérvalo con la línea del spa (+57 320 817 1932) y reserva tu habitación aquí con tus fechas.' },
      { q: '¿Qué rituales puedo elegir?', a: 'Masajes desde $75.000 (Terapia Antiestrés, 45 minutos), rituales en pareja desde $175.000 y faciales desde $100.000. Mira la carta completa en la página del spa.' },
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
    steps: [{ t: 'Escríbenos el día', d: 'Por WhatsApp; el pasadía aplica de lunes a miércoles.' }, { t: 'Te confirmamos el cupo', d: 'Para el día que elegiste, por el mismo chat.' }, { t: 'Disfruta de 10 a. m. a 6 p. m.', d: 'Piscina y terraza del piso 6 para dos.' }],
    proof: ['piscina', 'vista', 'familias'], temas: ['bienestar', 'familias'], help: ['spa-y-piscina', 'ubicacion-y-como-llegar'],
    faqs: [
      { q: '¿Qué días aplica el pasadía?', a: 'De lunes a miércoles, de 10 a. m. a 6 p. m.' },
      { q: '¿Puedo quedarme la noche?', a: 'Sí. Si reservas una habitación, la piscina ya está incluida en tu estadía.' },
    ],
  },
];
