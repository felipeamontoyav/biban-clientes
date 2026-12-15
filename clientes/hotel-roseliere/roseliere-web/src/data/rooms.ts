// Habitaciones. Fuente de verdad de precios y disponibilidad: SiteMinder (/api/quote.php).
// roomType: ID del motor (direct-book.com) leído el 13 dic 2026; abre solo esa habitación. ratePlanId vacío = muestra todas sus tarifas.
// ⚠️ En el motor la suite figura como "SUIT PRESIDENCIAL": corregir el nombre en SiteMinder.
// refPrice: muestra del motor (15-ene-2027, promo -12 %); se reemplaza en vivo cuando hay fechas.
// Tarifa = 2 huéspedes incluidos; el huésped adicional tiene costo (lo calcula el motor; configurar el cargo en SiteMinder para todas las habitaciones).
// ⚠️ Confirmar con el hotel: tipo de cama, vista y dotación de cada habitación, y que cada foto corresponda a su tipo.
export interface Room {
  slug: string;
  name: string;
  smName: string; // nombre en SiteMinder, para cruzar precios mientras no hay UUID
  roomTypeUuid: string;
  roomType: string;
  ratePlanId: string;
  m2: number;
  guests: string;
  refPrice: number;
  cover: string;
  gallery: string[];
  lead: string;
  tags: string[];
  features: string[];
  bedsEn?: string;
  // Cama con formato único «N cama(s) tipo (ancho × largo)». Confirmado por el hotel: Ejecutiva 180 × 190 y Twin Doble 120 de ancho.
  // ⚠️ Medidas estándar pendientes de confirmar: Suite, Deluxe, Twin Sencilla y el largo de la Twin Doble.
  beds?: string; // tiene prioridad sobre el dato de SiteMinder
  // Etiqueta comercial. Debe poder sostenerse con datos (Ley 1480, art. 29): ver cerebro/10-pendientes-y-preguntas.md
  label?: string;
}

// Dotación confirmada por Felipe (13 dic 2026) para todas las habitaciones
// Icono de cada característica (components/Icon.astro)
export const FEATURE_ICON: Record<string, string> = {
  'Jacuzzi': 'jacuzzi', 'Zona de estar': 'sofa', 'Baño privado': 'bath', 'Escritorio': 'desk', 'Aire acondicionado': 'ac', 'Smart TV': 'tv',
  'Wifi': 'wifi', 'Cortinas de piso a techo': 'curtain', 'Clóset': 'closet', 'Caja de seguridad': 'safe', 'Acceso con tarjeta inteligente': 'card', 'Desayuno incluido': 'breakfast',
};
const BASE_FEATURES = ['Baño privado', 'Escritorio', 'Aire acondicionado', 'Smart TV', 'Wifi', 'Cortinas de piso a techo', 'Clóset', 'Caja de seguridad', 'Acceso con tarjeta inteligente', 'Desayuno incluido'];

const ROOMS_RAW: Room[] = [
  {
    slug: 'suite-presidencial', name: 'Suite Presidencial', smName: 'presidencial', roomTypeUuid: '', roomType: '442996', ratePlanId: '',
    beds: '1 cama King (200 × 200 cm)', bedsEn: '1 King bed (200 × 200 cm)',
    m2: 43, guests: '2 huéspedes incluidos · máx. 3 huéspedes (2 adultos + 1 niño o 1 adulto + 2 niños)', refPrice: 484000, label: 'La única con jacuzzi',
    cover: 'hab-03', gallery: ['hab-03', 'suite-03', 'drv-suite-sillon', 'hab-02', 'drv-suite-cama', 'suite-02', 'hab-detalle-02'],
    lead: 'La más amplia del hotel: 43 m², jacuzzi, zona de estar y la ciudad entera detrás de los ventanales. Para celebrar sin prisa.',
    tags: ['43 m²', 'Jacuzzi', 'Zona de estar'],
    features: ['Jacuzzi', 'Zona de estar', ...BASE_FEATURES],
  },
  {
    slug: 'ejecutiva', name: 'Habitación Ejecutiva', smName: 'ejecutiva', roomTypeUuid: '', roomType: '442995', ratePlanId: '',
    beds: '1 cama doble (180 × 190 cm)', bedsEn: '1 double bed (180 × 190 cm)',
    m2: 26, guests: '2 huéspedes incluidos · máx. 3 huéspedes (2 adultos + 1 niño o 1 adulto + 2 niños)', refPrice: 347600, label: 'Ideal para viajes de trabajo',
    cover: 'suite-01', gallery: ['suite-01', 'drv-ejecutiva-ventana', 'drv-ejecutiva-cabecero', 'drv-ejecutiva-bano', 'hab-detalle-03'],
    lead: 'Cabecero capitoné, escritorio y luz cálida. El refugio perfecto después de un día de trabajo, con el Vértigo Sky Bar a unos pisos.',
    tags: ['26 m²', 'Escritorio', 'Smart TV'],
    features: BASE_FEATURES,
  },
  {
    slug: 'deluxe', name: 'Habitación Deluxe', smName: 'delux', roomTypeUuid: '', roomType: '442999', ratePlanId: '',
    beds: '1 cama Queen (160 × 190 cm)', bedsEn: '1 Queen bed (160 × 190 cm)',
    m2: 26, guests: '2 huéspedes incluidos · máx. 3 huéspedes (2 adultos + 1 niño o 1 adulto + 2 niños)', refPrice: 330000, label: 'La más reservada',
    cover: 'hab-01', gallery: ['hab-01', 'hab-04', 'drv-deluxe-escritorio', 'drv-deluxe-bano', 'hab-detalle-01'],
    lead: 'Cama amplia, grandes ventanales y la calma de un piso alto. La puerta de entrada a Roseliere.',
    tags: ['26 m²', 'Escritorio', 'Smart TV'],
    features: BASE_FEATURES,
  },
  {
    slug: 'twin-doble', name: 'Habitación Twin Doble', smName: 'twin doble', roomTypeUuid: '', roomType: '442994', ratePlanId: '',
    beds: '2 camas semidobles (120 × 190 cm)', bedsEn: '2 full beds (120 × 190 cm)',
    m2: 26, guests: '2 huéspedes incluidos · máx. 3 huéspedes (2 adultos + 1 niño o 1 adulto + 2 niños)', refPrice: 347600, label: 'Ideal para familias',
    cover: 'hab-06', gallery: ['hab-06', 'drv-twin-doble-camas', 'hab-05', 'drv-twin-ventana', 'drv-twin-bano'],
    lead: 'Dos camas para compartir el viaje sin renunciar al espacio propio. Ideal para familia o amigos.',
    tags: ['26 m²', 'Dos camas', 'Smart TV'],
    features: BASE_FEATURES,
  },
  {
    slug: 'twin-sencilla', name: 'Habitación Twin Sencilla', smName: 'twin sencilla', roomTypeUuid: '', roomType: '442993', ratePlanId: '',
    beds: '2 camas sencillas (120 × 190 cm)', bedsEn: '2 single beds (120 × 190 cm)',
    m2: 26, guests: '2 huéspedes incluidos · máx. 3 huéspedes (2 adultos + 1 niño o 1 adulto + 2 niños)', refPrice: 330000, label: 'Ideal para amigos o colegas',
    cover: 'hab-twin-01', gallery: ['hab-twin-01', 'drv-twin-sencilla-camas', 'drv-twin-ventana', 'drv-twin-bano'],
    lead: 'Dos camas sencillas y todo lo necesario para un viaje de trabajo o de amigos.',
    tags: ['26 m²', 'Dos camas', 'Smart TV'],
    features: BASE_FEATURES,
  },
];

// Orden de menor a mayor precio (decisión de Felipe, 13 dic 2026); en /reservar se reordena con el precio en vivo
const PRICE_ORDER = ['deluxe', 'twin-sencilla', 'twin-doble', 'ejecutiva', 'suite-presidencial'];
// Orden «Destacadas» en /reservar: la más reservada, la de mayor valor y la ejecutiva primero (decisión de conversión, 13 dic 2026)
export const FEATURED_ORDER = ['deluxe', 'suite-presidencial', 'ejecutiva', 'twin-doble', 'twin-sencilla'];
export const ROOMS: Room[] = [...ROOMS_RAW].sort((a, b) => PRICE_ORDER.indexOf(a.slug) - PRICE_ORDER.indexOf(b.slug));

export const roomBySlug = (s: string) => ROOMS.find((r) => r.slug === s);

export const formatCOP = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
