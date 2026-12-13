// Datos de negocio de Hotel Roseliere — fuente: cerebro 01-negocio-y-marca.md
export const SITE = {
  name: 'Hotel Roseliere',
  tagline: 'Hotel boutique en Floridablanca, a 15 minutos de Bucaramanga', // ⚠️ validar el tiempo (tarea S-01)
  description:
    'Hotel boutique en Cañaveral, Floridablanca: habitaciones con vista 360°, desayuno incluido, coworking, piscina, spa y dos rooftops en el edificio. Reserva directo y obtén el mejor precio que ofrece el hotel.',
  address: {
    street: 'Cl. 30 #24-38, Cañaveral',
    city: 'Floridablanca',
    region: 'Santander',
    country: 'CO',
    full: 'Cl. 30 #24-38, Cañaveral, Floridablanca, Santander, Colombia',
    landmark: 'Frente al Parque La Pera, en Floridablanca', // referencia confirmada por Felipe (13 dic 2026)
  },
  phones: {
    reservas: { display: '+57 300 474 7694', e164: '573004747694' },
    eventos: { display: '+57 304 267 1223', e164: '573042671223' },
    spa: { display: '+57 320 817 1932', e164: '573208171932' }, // línea propia del Express Spa (perfil de Google)
  },
  rnt: '53963',
  legalName: 'Cañaveral Inversiones S.A.S.',
  nit: '900.364.266-9',
  dataEmail: 'contacto@hotelroseliere.com',
  checkIn: '3:00 p. m.',
  checkOut: '1:00 p. m.',
  social: {
    // Perfiles oficiales verificados (13 dic 2026): IG y FB enlazados en hotelroseliere.com; TikTok con bio que enlaza al sitio
    instagram: 'https://www.instagram.com/hotel.roseliere/',
    facebook: 'https://www.facebook.com/hotelroseliere',
    tiktok: 'https://www.tiktok.com/@hotel.roseliere',
    vertigo: 'https://vertigorooftop.co',
  },
  bookingBase: 'https://direct-book.com/properties/hotelroseliere',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Roseliere+Floridablanca',
};

// Incluido en cada reserva (confirmado por Felipe 13 dic 2026)
export const INCLUDED = [
  { icon: 'breakfast', title: 'Desayuno incluido', text: 'Empieza el día con calma, sin costo adicional.' },
  { icon: 'cowork', title: '2 h de coworking gratis', text: 'Un espacio para trabajar con buena conexión.' },
  { icon: 'pool', title: 'Piscina con vista', text: 'En el piso 6, con la ciudad de fondo.' },
  { icon: 'wifi', title: 'Wifi', text: 'Conexión en todo el edificio, también en el coworking.' },
  { icon: 'pin', title: 'Parqueadero', text: 'Incluido en tu reserva, sujeto a disponibilidad.' },
];

export const DIRECT_PERKS = ['El mejor precio que ofrece el hotel, al reservar directo', 'Atención personal por WhatsApp', 'Pago seguro'];

export function waLink(message: string, line: 'reservas' | 'eventos' | 'spa' = 'reservas') {
  return `https://wa.me/${SITE.phones[line].e164}?text=${encodeURIComponent(message)}`;
}
