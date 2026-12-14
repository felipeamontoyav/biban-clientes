// Calificaciones y reseñas reales, tomadas de cada plataforma pública el 13 dic 2026. Texto literal (extractos).
// Actualizar a mano cada trimestre. Nunca inventar ni editar el texto de una reseña.
export const GOOGLE = { rating: '4,6', count: 574, five: 457, asOf: 'diciembre de 2026', url: 'https://www.google.com/maps/place/Hotel+Roseliere/@7.0694605,-73.1071335,17z/data=!4m8!3m7!1s0x8e683f726e6fcb59:0xda563e2fa792429e!8m2!3d7.0694605!4d-73.1071335!9m1!1b1' };
export const BOOKING = { rating: '8,4', label: 'Muy bien', count: 300, url: 'https://www.booking.com/hotel/co/-bucaramanga.es.html#tab-reviews' };
export const EXPEDIA = { rating: '8,8', label: 'Excelente', count: 83, url: 'https://www.expedia.com/es/Bucaramanga-Hoteles-Hotel-Roseliere-Bucaramanga.h32999077.Informacion-Hotel' };
export const PLATFORMS = [
  { name: 'Google', rating: GOOGLE.rating, scale: '5', label: `${GOOGLE.five} de 5 estrellas`, count: GOOGLE.count, url: GOOGLE.url },
  { name: 'Booking.com', rating: BOOKING.rating, scale: '10', label: BOOKING.label, count: BOOKING.count, url: BOOKING.url },
  { name: 'Expedia', rating: EXPEDIA.rating, scale: '10', label: EXPEDIA.label, count: EXPEDIA.count, url: EXPEDIA.url },
];
export type Review = { name: string; when: string; text: string; topic: string; source: 'Google' | 'Booking.com' | 'Expedia'; score?: string };
export const REVIEWS: Review[] = [
  { source: 'Google', score: '5/5', name: 'Jorge S.', when: 'hace 3 meses', text: 'Las habitaciones espectaculares, amplias y comodas. Servicio excelente.', topic: 'Habitaciones' },
  { source: 'Booking.com', name: 'Shirley', when: 'Colombia', text: 'Excelente vista, ubicación, las instalaciones son super cómodas.', topic: 'Vista' },
  { source: 'Expedia', score: '10/10', name: 'Edgar', when: 'nov. 2026', text: 'Excelente ubicación, habitación limpia con buena vista. Delicioso Desayuno.', topic: 'Ubicación' },
  { source: 'Google', score: '5/5', name: 'Horacio M.', when: 'hace un mes', text: 'Lo mas a resaltar es la excelente atencion y bien servicio del personal. La comida y bebidas muy deliciosas.', topic: 'Servicio' },
  { source: 'Booking.com', name: 'Oskar', when: 'Colombia', text: 'Excelente ubicación, queda al lado de muchos restaurantes y un centro comercial. Su piscina hermosa y en general el hotel es muy bonito.', topic: 'Piscina' },
  { source: 'Expedia', score: '10/10', name: 'Leonardo', when: 'sept. 2026', text: 'Personal atento y disponible', topic: 'Servicio' },
  { source: 'Google', score: '5/5', name: 'Nefer B.', when: 'hace un año', text: 'Quedamos encantados de comer con esas vistas, donde se puede apreciar toda la ciudad.', topic: 'Vértigo' },
  { source: 'Booking.com', name: 'Virginia', when: 'Colombia', text: 'La ubicación y el personal siempre atento en todo momento.', topic: 'Servicio' },
  { source: 'Google', score: '5/5', name: 'Silvia T.', when: 'hace 4 meses', text: 'Un excelente hotel en Cañaveral, las habitaciones son muy bonitas y acogedoras.', topic: 'Habitaciones' },
];
