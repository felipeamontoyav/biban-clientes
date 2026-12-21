// Centro de ayuda: preguntas reales de huéspedes, respondidas con datos confirmados del hotel (sitio actual,
// motor SiteMinder, políticas vigentes). Cada categoría es una página con schema FAQPage + BreadcrumbList.
// Regla SEO: la primera frase de cada respuesta responde de forma directa (lo que citan Google y los buscadores con IA).
// ⚠️ VALIDAR CON EL HOTEL antes del lanzamiento: parqueadero, traslado al aeropuerto, mascotas y horario de piscina
// (las fuentes externas no coinciden; aquí se responde remitiendo a confirmar por WhatsApp).
import { SITE } from './site';

export interface HelpItem { q: string; a: string; link?: { text: string; href: string } }
export interface HelpCat { slug: string; name: string; icon: string; intro: string; seoTitle: string; seoDesc: string; items: HelpItem[] }

const R = SITE.phones.reservas.display, E = SITE.phones.eventos.display, S = SITE.phones.spa.display;

export const HELP: HelpCat[] = [
  {
    slug: 'reservas-y-pagos', name: 'Reservas y pagos', icon: 'calendar',
    intro: 'Cómo reservar en el sitio oficial, cómo se garantiza tu reserva y qué medios de pago aceptamos.',
    seoTitle: 'Reservas y pagos · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Cómo reservar en Hotel Roseliere, garantía con tarjeta, pago en el hotel, tarjetas aceptadas y factura electrónica.',
    items: [
      { q: '¿Cómo reservo en Hotel Roseliere?', a: 'Elige tus fechas y huéspedes en este sitio, compara las habitaciones con su precio real y pulsa «Reservar esta habitación». Pasas a la página oficial de reservas con tu habitación ya elegida y solo confirmas tus datos.', link: { text: 'Ver habitaciones y precios', href: '/reservar' } },
      { q: '¿Tengo que pagar al reservar?', a: 'No. Al reservar en la página oficial de reservas te pedimos una tarjeta de crédito solo para garantizar la reserva: no hacemos ningún cargo al reservar y pagas en el hotel.' },
      { q: '¿Qué tarjetas aceptan?', a: 'Para garantizar tu reserva aceptamos Visa, Mastercard y American Express. En el hotel también puedes pagar en efectivo.' },
      { q: '¿Por qué reservar en el sitio oficial y no en una agencia en línea?', a: 'Reservando directo tienes el mejor precio disponible del hotel, los descuentos vigentes de la página oficial de reservas y atención personal por WhatsApp antes y durante tu estadía.' },
      { q: '¿Cómo sé si una tarifa tiene descuento?', a: 'Cuando el hotel tiene activo el descuento de reserva directa verás la tarifa estándar tachada, el precio final y el porcentaje de ahorro en cada habitación. El descuento depende de la ocupación y el hotel puede ajustarlo en cualquier momento; el precio que confirmes en tu reserva se respeta.' },
      { q: '¿Los precios incluyen impuestos?', a: 'El precio grande de cada habitación es la tarifa por noche antes de impuestos. Justo debajo ves el valor por noche con impuestos y el total de tu estadía, que es el mismo que te muestra la página oficial de reservas antes de confirmar. Si eres extranjero no residente, no pagas IVA: en el hotel validamos tu documento de identidad y demás requisitos para aplicar el beneficio.' },
      { q: '¿Puedo reservar por WhatsApp?', a: `Sí. Escríbenos al WhatsApp de reservas ${R} y te ayudamos con fechas, habitaciones y planes.` },
      { q: '¿Emiten factura electrónica?', a: 'Sí, emitimos factura electrónica. Si la necesitas a nombre de una empresa o con retenciones, avísanos antes del pago: una vez emitida, la factura no se puede anular ni modificar.' },
      { q: '¿Puedo reservar varias habitaciones?', a: `Sí. En la página de reservas puedes agregar más habitaciones a la misma reserva. Para grupos, escríbenos al ${R} y armamos la propuesta.` },
    ],
  },
  {
    slug: 'cancelacion-y-cambios', name: 'Cancelación y cambios', icon: 'shield',
    intro: 'Plazos para cancelar sin costo, cambios de fecha, salidas anticipadas y saldos a favor.',
    seoTitle: 'Cancelación y cambios · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Política de cancelación de Hotel Roseliere: cancela sin costo hasta 72 horas antes, cambios de fecha, no show y saldos a favor.',
    items: [
      { q: '¿Puedo cancelar sin costo?', a: 'Sí, con más de 72 horas de anticipación a tu llegada cancelas sin penalidad. Con menos de 72 horas se cobra la primera noche y si no te presentas se cobra la estadía completa.', link: { text: 'Leer la política completa', href: '/legal/cancelacion-y-reservas' } },
      { q: '¿La tarifa con descuento se puede cancelar?', a: 'Sí. La tarifa con descuento de reserva directa se cancela sin costo hasta 72 horas antes de tu llegada, igual que la tarifa estándar. Antes de confirmar verás en la página oficial de reservas las condiciones de la tarifa que elegiste.' },
      { q: '¿Puedo cambiar las fechas de mi reserva?', a: `Sí, según disponibilidad y con la tarifa vigente al momento del cambio. Escríbenos al ${R} con tu número de reserva.` },
      { q: '¿Qué pasa si salgo antes de lo previsto?', a: 'Si te vas antes de la fecha reservada, el hotel cobra las noches restantes de la reserva confirmada.' },
      { q: '¿Devuelven el dinero si ya pagué un anticipo?', a: 'Los pagos anticipados no se reembolsan en efectivo: quedan como saldo a favor para una nueva reserva o para consumos en el hotel (excepto el spa), transferible con autorización del titular y vigente por 3 meses.' },
      { q: '¿Qué pasa en caso de fuerza mayor?', a: 'Ante cierres por normas del gobierno, emergencias sanitarias o desastres naturales, el hotel puede ofrecer reprogramar tu reserva o un bono de alojamiento según disponibilidad.' },
    ],
  },
  {
    slug: 'llegada-y-estadia', name: 'Llegada y estadía', icon: 'user',
    intro: 'Horarios de check-in y check-out, documentos, visitantes y normas de la casa.',
    seoTitle: 'Check-in, check-out y normas · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Horario de check-in (3:00 p. m.) y check-out (1:00 p. m.) en Hotel Roseliere, documentos, edad mínima, visitantes y espacio libre de humo.',
    items: [
      { q: '¿El hotel tiene parqueadero?', a: 'Sí, y es gratis para huéspedes. En fechas de alta ocupación se asigna según disponibilidad, así que si llegas en carro avísanos al reservar en el campo «petición especial» o por WhatsApp.' },
  { q: '¿A qué hora es el check-in y el check-out?', a: 'El check-in es desde las 3:00 p. m. y el check-out hasta la 1:00 p. m. La llegada anticipada y la salida tardía dependen de la disponibilidad y tienen costo adicional.' },
      { q: '¿Puedo llegar tarde en la noche?', a: `Sí, el ingreso es entre las 3:00 p. m. y la medianoche. Si llegas después, escríbenos al ${R} para dejar tu llegada coordinada.` },
      { q: '¿Qué documentos necesito para el check-in?', a: 'Un documento de identidad válido: cédula para colombianos y pasaporte para extranjeros. Los menores también presentan su documento.' },
      { q: '¿Cuál es la edad mínima para registrarse?', a: 'Quien hace el check-in debe tener al menos 18 años.' },
      { q: '¿Puedo recibir visitas en la habitación?', a: 'Toda visita debe registrarse en recepción. Por seguridad, solo los huéspedes registrados pueden permanecer en las habitaciones.' },
      { q: '¿Se puede fumar en el hotel?', a: 'No. Todo el hotel es libre de humo. Fumar en la habitación genera un cargo de USD 100 por limpieza más el valor de dos noches; en otras áreas, un cargo de USD 100.' },
      { q: '¿Dónde dejo objetos de valor?', a: 'Cada habitación tiene caja de seguridad. También puedes dejar dinero y objetos de valor en custodia del hotel contra recibo firmado.' },
      { q: '¿Se admiten mascotas?', a: `Escríbenos antes de reservar al ${R} para confirmar las condiciones y los cargos para tu mascota.` },
    ],
  },
  {
    slug: 'habitaciones-y-huespedes', name: 'Habitaciones y huéspedes', icon: 'rooftop',
    intro: 'Ocupación, camas, niños, huésped adicional y lo que encuentras en cada habitación.',
    seoTitle: 'Habitaciones, camas y ocupación · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Cuántas personas caben por habitación en Hotel Roseliere, tipos y medidas de camas, niños, huésped adicional y dotación de las habitaciones.',
    items: [
      { q: '¿Cuántas personas caben en una habitación?', a: 'Todas las tarifas incluyen 2 huéspedes. Todas las habitaciones admiten hasta 3: 2 adultos y 1 niño, o 1 adulto y 2 niños. El tercer huésped, cuando es un niño (por ejemplo 2 adultos y 1 niño, o 1 adulto y 2 niños), tiene un valor por noche según la tarifa vigente y lo verás sumado al elegir tus fechas. Además, cada habitación admite hasta 2 bebés menores de 2 años sin costo.', link: { text: 'Comparar habitaciones', href: '/habitaciones' } },
      { q: '¿Desde qué edad un niño cuenta como adulto?', a: 'Desde los 13 años cuentan como adultos. Niños son los de 2 a 12 años: el niño que va como tercer huésped tiene un valor por noche, que verás sumado al elegir tus fechas. Bebés son los menores de 2 años: no tienen costo, no cuentan para el máximo de huéspedes y podemos dejarles una cuna si la pides. Al reservar, indica cada persona en la categoría que le corresponde.' },
      { q: '¿Tienen cunas o camas adicionales?', a: 'Sí, tenemos cunas para bebés. Pídela al reservar en el campo «petición especial» de la página de reservas o escríbenos por WhatsApp y la dejamos lista en tu habitación. El hotel no ofrece camas supletorias, así que te recomendamos elegir la habitación según el número de personas.' },
      { q: '¿Qué tipos de habitación tiene el hotel?', a: 'Cinco: Suite Presidencial (43 m², jacuzzi y zona de estar), Ejecutiva, Deluxe, Twin Doble y Twin Sencilla (26 m²).' },
      { q: '¿Qué cama tiene cada habitación?', a: 'Suite Presidencial: 1 cama King (200 × 200 cm). Ejecutiva: 1 cama doble (180 × 190 cm). Deluxe: 1 cama Queen (160 × 190 cm). Twin Doble: 2 camas semidobles (120 × 190 cm). Twin Sencilla: 2 camas sencillas (120 × 190 cm).' },
      { q: '¿Qué tienen todas las habitaciones?', a: 'Baño privado, escritorio, aire acondicionado, Smart TV, wifi, cortinas de piso a techo, clóset, caja de seguridad y acceso con tarjeta inteligente. La Suite Presidencial suma jacuzzi y zona de estar.' },
      { q: '¿Cuál es la mejor habitación para una ocasión especial?', a: 'La Suite Presidencial: es la más amplia, con jacuzzi y vista a la ciudad. Puedes sumar una ambientación Gold o Diamante.', link: { text: 'Ver la Suite Presidencial', href: '/habitaciones/suite-presidencial' } },
      { q: '¿Qué habitación me conviene si viajo por trabajo?', a: 'La Ejecutiva o la Deluxe: escritorio, wifi y 2 horas de coworking incluidas en tu reserva.' },
    ],
  },
  {
    slug: 'que-incluye-tu-reserva', name: 'Qué incluye tu reserva', icon: 'breakfast',
    intro: 'Desayuno, coworking, piscina, wifi y parqueadero: lo que viene con tu habitación, y lo que tienes a un ascensor de distancia.',
    seoTitle: 'Qué incluye la reserva · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Toda reserva en Hotel Roseliere incluye desayuno, 2 horas de coworking, piscina y acceso al Vértigo Sky Bar (piso 21) y al Restaurante Vértigo (piso 22).',
    items: [
      { q: '¿El desayuno está incluido?', a: 'Sí. Todas las reservas incluyen desayuno, que se sirve desde las 6:00 a. m.' },
      { q: '¿Qué incluye mi reserva además de la habitación?', a: 'Desayuno, 2 horas de coworking, acceso a la piscina y la terraza del piso 6, wifi y parqueadero gratis (en fechas de alta ocupación, según disponibilidad). Los rooftops Vértigo, en los pisos 21 y 22, están en el mismo edificio y abiertos al público: no están incluidos y el consumo se paga aparte.' },
      { q: '¿El coworking tiene costo?', a: 'Cada reserva incluye 2 horas de coworking gratis, con wifi y sala de reuniones.', link: { text: 'Conocer el coworking', href: '/espacios/coworking' } },
      { q: '¿Puedo subir a los rooftops si me hospedo?', a: 'Sí. El Vértigo Sky Bar y el Restaurante Vértigo están abiertos al público, así que puedes subir cuando estén abiertos; no están incluidos en la tarifa y el consumo se paga aparte.' },
      { q: '¿La piscina está incluida?', a: 'Sí, todos los huéspedes tienen acceso a la piscina y la terraza del piso 6.' },
      { q: '¿Hay wifi en el hotel?', a: 'Sí, todas las habitaciones y el coworking tienen wifi.' },
    ],
  },
  {
    slug: 'spa-y-piscina', name: 'Spa y piscina', icon: 'spa',
    intro: 'El Express Spa, la piscina del piso 6 y el pasadía para visitantes.',
    seoTitle: 'Spa y piscina en Floridablanca · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Cómo reservar en el Express Spa de Hotel Roseliere, acceso a la piscina del piso 6 y pasadía de lunes a miércoles para visitantes.',
    items: [
      { q: '¿Cómo reservo en el Express Spa?', a: `El Express Spa tiene su propia línea de WhatsApp: ${S}. Allí te confirman el horario. La carta completa, con valores desde $75.000, está en la página del spa.`, link: { text: 'Ver la carta del spa', href: '/spa' } },
      { q: '¿Necesito estar hospedado para usar el spa?', a: 'No. Los rituales del Express Spa están abiertos a visitantes con reserva previa.' },
      { q: '¿Hay rituales para parejas?', a: `Sí, cuatro: Desfatigante Relax ($175.000), Romance Relax ($220.000), Escape Relax ($280.000) y Primavera Relax ($350.000), con jacuzzi, turco o piscina según el protocolo. Se reservan con el spa al ${S}.`, link: { text: 'Ver los rituales en pareja', href: '/spa#carta' } },
      { q: '¿Puedo ir a la piscina sin hospedarme?', a: 'Sí, con el pasadía: piscina y terraza para dos personas de lunes a miércoles, de 10:00 a. m. a 6:00 p. m.', link: { text: 'Ver el pasadía', href: '/planes/pasadia' } },
      { q: '¿Cuál es el horario de la piscina para huéspedes?', a: 'Consulta el horario vigente en recepción o al WhatsApp de reservas: puede variar por mantenimiento o eventos.' },
      { q: '¿Puedo combinar spa y noche de hotel?', a: 'Sí. Reservas tu habitación en este sitio con tus fechas y agendas el ritual con la línea del spa. El Plan Romántico ya incluye SPA para dos.', link: { text: 'Ver la carta del spa', href: '/spa#carta' } },
    ],
  },
  {
    slug: 'vertigo-rooftop', name: 'Vértigo Sky Bar y Restaurante', icon: 'view',
    intro: 'Los dos rooftops de la torre: el Vértigo Sky Bar al aire libre (piso 21) y el Restaurante Vértigo (piso 22).',
    seoTitle: 'Rooftop en Bucaramanga: Vértigo · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Vértigo Sky Bar (piso 21, al aire libre) y Restaurante Vértigo (piso 22) en la torre de Hotel Roseliere: acceso, reservas de mesa y eventos privados.',
    items: [
      { q: '¿Qué es Vértigo?', a: 'Son los dos rooftops de la torre de Hotel Roseliere: el Vértigo Sky Bar, una terraza al aire libre en el piso 21, y el Restaurante Vértigo, rodeado de vidrio en el piso 22.', link: { text: 'Conocer Vértigo', href: '/vertigo' } },
      { q: '¿Cuál es la diferencia entre el Sky Bar y el Restaurante Vértigo?', a: 'El Vértigo Sky Bar (piso 21) es una terraza abierta para tomar algo con vista; el Restaurante Vértigo (piso 22) es el espacio de cristal para comer o celebrar.' },
      { q: '¿Cómo reservo una mesa en Vértigo?', a: 'Las mesas se reservan en vertigorooftop.co o por WhatsApp. Si estás hospedado, recepción te ayuda.' },
      { q: '¿Puedo ir a Vértigo sin hospedarme?', a: 'Sí, Vértigo recibe visitantes; te recomendamos reservar mesa con anticipación.' },
      { q: '¿Se pueden hacer eventos privados en Vértigo?', a: `Sí, el Restaurante Vértigo del piso 22 recibe eventos privados. Cotiza al WhatsApp de eventos ${E}.`, link: { text: 'Ver eventos', href: '/eventos' } },
    ],
  },
  {
    slug: 'eventos-y-empresas', name: 'Eventos y empresas', icon: 'cowork',
    intro: 'Salones Marsella y Versalles, bodas, celebraciones, tarifa corporativa y viajes de trabajo.',
    seoTitle: 'Eventos, salones y tarifa corporativa · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Salones Marsella y Versalles, eventos privados en el Restaurante Vértigo, bloques de habitaciones para invitados y tarifa corporativa en Hotel Roseliere.',
    items: [
      { q: '¿Qué salones tiene el hotel?', a: 'Los salones Marsella y Versalles, además de eventos privados en el Restaurante Vértigo del piso 22.', link: { text: 'Ver salones', href: '/salones' } },
      { q: '¿Cómo cotizo un evento?', a: `Escribe al WhatsApp de eventos ${E} o llena el formulario con la fecha, el tipo de evento y el número de personas.` },
      { q: '¿Qué capacidad tienen los salones?', a: `Depende del montaje (auditorio, banquete o cóctel). Con la fecha y el número de personas te enviamos la propuesta por el ${E}.` },
      { q: '¿Pueden hospedarse los invitados de mi evento?', a: 'Sí. Coordinamos bloques de habitaciones para invitados de fuera de la ciudad.' },
      { q: '¿Tienen tarifa corporativa?', a: 'Sí, por solicitud. Déjanos los datos de tu empresa y te enviamos la propuesta.', link: { text: 'Hoteles para empresas', href: '/corporativo' } },
      { q: '¿Tienen espacio para trabajar o reunirse?', a: 'Sí, el coworking con sala de reuniones; cada reserva incluye 2 horas gratis.' },
    ],
  },
  {
    slug: 'ubicacion-y-como-llegar', name: 'Ubicación y cómo llegar', icon: 'pin',
    intro: 'Dónde queda el hotel, qué hay cerca y cómo llegar desde el aeropuerto o Bucaramanga.',
    seoTitle: 'Ubicación en Cañaveral, Floridablanca · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Hotel Roseliere está en Cl. 30 #24-38, Cañaveral, Floridablanca, a 15 minutos de Bucaramanga: centros comerciales, FOSCAL y cómo llegar.',
    items: [
      { q: '¿Dónde queda Hotel Roseliere?', a: `En ${SITE.address.full}, frente al Parque La Pera, en el área metropolitana de Bucaramanga, a unos 15 minutos del centro de Bucaramanga.`, link: { text: 'Ver mapa y rutas', href: '/ubicacion' } },
      { q: '¿Qué hay cerca del hotel?', a: 'En el primer piso de la torre hay restaurantes, minimercado, droguería y oficinas. A pie tienes tres centros comerciales y la zona de restaurantes de Cañaveral.' },
      { q: '¿El hotel queda cerca de FOSCAL?', a: 'Sí, el hotel está en Cañaveral, cerca del clúster de salud FOSCAL. Es una opción cómoda para pacientes y acompañantes.', link: { text: 'Estancias de salud', href: '/estancias-salud' } },
      { q: '¿Es segura la zona?', a: 'Cañaveral es uno de los sectores con menores índices de hurto y violencia del área metropolitana de Bucaramanga, con centros comerciales y servicios a pocos pasos.' },
      { q: '¿Cómo llego desde el aeropuerto Palonegro?', a: `Puedes llegar en taxi o vehículo particular. Escríbenos al ${R} antes de tu viaje y te indicamos la mejor ruta y las opciones de traslado.` },
      { q: '¿El hotel tiene parqueadero?', a: `Sí, es gratis para huéspedes. En fechas de alta ocupación se asigna según disponibilidad: escríbenos al ${R} antes de tu llegada y lo tenemos en cuenta.` },
    ],
  },
  {
    slug: 'seguridad-y-fraude', name: 'Seguridad y fraude', icon: 'shield',
    intro: 'Cómo reconocer los canales oficiales del hotel y confirmar cualquier solicitud antes de pagar.',
    seoTitle: 'Protección contra el fraude · Centro de ayuda Hotel Roseliere',
    seoDesc: 'Canales oficiales de Hotel Roseliere, distribuidores autorizados y cómo confirmar reservas, anticipos o cobros antes de pagar.',
    items: [
      { q: '¿Cuáles son los canales oficiales del hotel?', a: `El sitio hotelroseliere.com, la página oficial de reservas, el WhatsApp de reservas ${R}, el de eventos ${E}, el del Express Spa ${S}, el correo ${SITE.dataEmail} y nuestras redes @hotel.roseliere.`, link: { text: 'Protección contra el fraude', href: '/legal/proteccion-contra-el-fraude' } },
      { q: '¿Cómo confirmo que una solicitud de pago es del hotel?', a: 'Ante cualquier abuso, duda o solicitud que no haya emitido el hotel —reservas, anticipos, depósitos o cambios de cuenta— escríbenos por una línea oficial y te confirmamos si es legítima.' },
      { q: '¿Trabajan con agencias o distribuidores?', a: 'Sí, el hotel tiene alianzas con distribuidores autorizados. Si te ofrecen una reserva por un tercero y tienes dudas, escríbenos antes de pagar.' },
      { q: '¿El hotel me pedirá los datos de mi tarjeta por chat?', a: 'No los compartas por chat, llamada o correo. Tu tarjeta se registra solo en la página oficial de reservas, y al reservar no hacemos cargos: pagas en el hotel.' },
    ],
  },
];

export const helpCount = HELP.reduce((n, c) => n + c.items.length, 0);
export const slugQ = (q: string) => q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!,.:;«»()]/g, '').trim().replace(/\s+/g, '-').slice(0, 70);
