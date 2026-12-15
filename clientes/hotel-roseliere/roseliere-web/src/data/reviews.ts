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
export type Review = { name: string; when: string; text: string; topic: string; source: 'Google' | 'Booking.com' | 'Expedia'; score?: string; tags?: string[]; home?: boolean };
export const ALL_REVIEWS: Review[] = [
  { source: 'Google', score: '5/5', home: true, tags: ['habitaciones', 'descanso'], name: 'Jorge S.', when: 'hace 3 meses', text: 'Las habitaciones espectaculares, amplias y comodas. Servicio excelente.', topic: 'Habitaciones' },
  { source: 'Booking.com', home: true, tags: ['vista', 'ubicacion'], name: 'Shirley', when: 'Colombia', text: 'Excelente vista, ubicación, las instalaciones son super cómodas.', topic: 'Vista' },
  { source: 'Expedia', score: '10/10', home: true, tags: ['ubicacion', 'desayuno', 'vista'], name: 'Edgar', when: 'nov. 2026', text: 'Excelente ubicación, habitación limpia con buena vista. Delicioso Desayuno.', topic: 'Ubicación' },
  { source: 'Google', score: '5/5', home: true, tags: ['servicio', 'gastronomia', 'vertigo'], name: 'Horacio M.', when: 'hace un mes', text: 'Lo mas a resaltar es la excelente atencion y bien servicio del personal. La comida y bebidas muy deliciosas.', topic: 'Servicio' },
  { source: 'Booking.com', home: true, tags: ['piscina', 'ubicacion', 'familias'], name: 'Oskar', when: 'Colombia', text: 'Excelente ubicación, queda al lado de muchos restaurantes y un centro comercial. Su piscina hermosa y en general el hotel es muy bonito.', topic: 'Piscina' },
  { source: 'Expedia', score: '10/10', home: true, tags: ['servicio', 'negocios'], name: 'Leonardo', when: 'sept. 2026', text: 'Personal atento y disponible', topic: 'Servicio' },
  { source: 'Google', score: '5/5', home: true, tags: ['vertigo', 'vista', 'gastronomia', 'pareja'], name: 'Nefer B.', when: 'hace un año', text: 'Quedamos encantados de comer con esas vistas, donde se puede apreciar toda la ciudad.', topic: 'Vértigo' },
  { source: 'Booking.com', home: true, tags: ['servicio', 'ubicacion'], name: 'Virginia', when: 'Colombia', text: 'La ubicación y el personal siempre atento en todo momento.', topic: 'Servicio' },
  { source: 'Google', score: '5/5', home: true, tags: ['habitaciones', 'pareja'], name: 'Silvia T.', when: 'hace 4 meses', text: 'Un excelente hotel en Cañaveral, las habitaciones son muy bonitas y acogedoras.', topic: 'Habitaciones' },
  { source: 'Booking.com', tags: ['habitaciones', 'pareja', 'suite'], name: 'Huésped', when: 'Colombia', text: 'Al final pagamos un excedente por la habitación con jacuzzi. Era de un tamaño muy considerable. Espaciosa, fresca', topic: 'Suite con jacuzzi' },
  { source: 'Booking.com', tags: ['vista', 'desayuno', 'vertigo', 'gastronomia'], name: 'Huésped', when: 'Colombia', text: 'La vista en el restaurante, el desayuno delicioso y que en la habitación obsequian agua y cafe', topic: 'Desayuno' },
  { source: 'Booking.com', tags: ['servicio', 'gastronomia'], name: 'Rivera', when: 'Colombia', text: 'Muy cómodo , excelente la comida , atencion e instalaciones', topic: 'Servicio' },
  { source: 'Booking.com', tags: ['servicio', 'negocios'], name: 'Marlon', when: 'Colombia', text: 'Excelente, cómodo excelente atención, parqueadero.', topic: 'Servicio' },
  { source: 'Booking.com', tags: ['gastronomia', 'servicio', 'eventos'], name: 'Armando', when: 'Colombia', text: 'La comida y la atención de todo el personal en general', topic: 'Comida' },
  { source: 'Booking.com', tags: ['descanso', 'salud', 'ubicacion', 'negocios'], name: 'Roberto', when: 'Colombia', text: 'Excelente descanso instalaciones limpias tranquilas buena ubicación', topic: 'Descanso' },
  { source: 'Expedia', score: '8/10', tags: ['negocios'], name: 'Mario', when: 'ago. 2026', text: 'Todo bien ya son varias veces que me hospedo en el hotel', topic: 'Viaje de negocios' },
  { source: 'Expedia', score: '10/10', tags: ['negocios', 'descanso'], name: 'Adriana', when: 'oct. 2025', text: 'Semana de trabajo. Muy cómoda mi estancia', topic: 'Viaje de negocios' },
  { source: 'Expedia', score: '10/10', tags: ['habitaciones', 'salud'], name: 'Kenny', when: 'ago. 2026', text: 'Habitación limpia. Buenas condiciones', topic: 'Habitaciones' },
];
export const REVIEWS = ALL_REVIEWS.filter((r) => r.home);
/** Reseñas reales según el tema de la página: primero las que coinciden, luego las generales. Nunca inventa ni repite. */
export function reviewsFor(tags: string[], n = 3): Review[] {
  const score = (r: Review) => (r.tags || []).filter((t) => tags.includes(t)).length;
  return [...ALL_REVIEWS].map((r, i) => ({ r, i, s: score(r) })).sort((a, b) => b.s - a.s || a.i - b.i).slice(0, n).map((x) => x.r);
}
