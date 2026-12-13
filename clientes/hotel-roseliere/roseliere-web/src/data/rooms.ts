import { img } from './media';

// Contenido local de habitaciones. roomTypeUuid se completa con la API de SiteMinder (tarea T-04).
// ⚠️ Fotos limpias elegidas del WordPress (las de 2024 traían texto y marcos encima). Confirmar con el hotel que cada foto corresponde a su tipo de habitación.
// Los precios de referencia son los "desde" publicados (dic 2026); el precio real llega de /api/quote.php.
export interface Room {
  slug: string;
  name: string;
  roomTypeUuid: string;
  smName: string; // nombre esperado en SiteMinder, para cruzar si aún no hay UUID
  m2: number;
  guests: string;
  highlights: string[];
  refPrice: number;
  image: string;
  imageAlt: string;
}

export const ROOMS: Room[] = [
  {
    slug: 'suite-presidencial', name: 'Suite Presidencial', roomTypeUuid: '', smName: 'presidencial',
    m2: 43, guests: '2 adultos + 1 niño', highlights: ['Jacuzzi', 'Vista 360°', '43 m²'],
    refPrice: 391500, image: img('2023/03/presidencial-1-scaled.jpg'),
    imageAlt: 'Suite Presidencial de Hotel Roseliere con vista a la ciudad',
  },
  {
    slug: 'habitacion-ejecutiva', name: 'Habitación Ejecutiva', roomTypeUuid: '', smName: 'ejecutiva',
    m2: 26, guests: '2 adultos + 1 niño', highlights: ['Escritorio', 'Ideal negocios', 'Vista a la ciudad'],
    refPrice: 319500, image: img('2019/09/se3.jpg'),
    imageAlt: 'Habitación Ejecutiva con escritorio en Hotel Roseliere',
  },
  {
    slug: 'habitacion-deluxe', name: 'Habitación Deluxe', roomTypeUuid: '', smName: 'delux',
    m2: 26, guests: '2 adultos + 1 niño', highlights: ['Cama doble', 'Ambiente cálido', 'Vista a la ciudad'],
    refPrice: 289800, image: img('2019/09/se5.jpg'),
    imageAlt: 'Habitación Deluxe de Hotel Roseliere',
  },
  {
    slug: 'habitacion-twin-doble', name: 'Habitación Twin Doble', roomTypeUuid: '', smName: 'twin doble',
    m2: 26, guests: '2 adultos + 1 niño', highlights: ['Dos camas dobles', 'Familias y amigos', 'Vista a la ciudad'],
    refPrice: 319500, image: img('2019/09/hdp1.jpg'),
    imageAlt: 'Habitación Twin Doble con dos camas en Hotel Roseliere',
  },
  {
    slug: 'habitacion-twin-sencilla', name: 'Habitación Twin Sencilla', roomTypeUuid: '', smName: 'twin sencilla',
    m2: 26, guests: '2 adultos + 1 niño', highlights: ['Dos camas sencillas', 'Viaje de trabajo', 'Vista a la ciudad'],
    refPrice: 299700, image: img('2023/03/doble-plus-1-scaled.jpg'),
    imageAlt: 'Habitación Twin Sencilla con dos camas en Hotel Roseliere',
  },
];

export const formatCOP = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
