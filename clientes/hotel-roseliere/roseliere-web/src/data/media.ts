// Imágenes del hotel. En v1 se sirven desde las originales de WordPress (mismo dominio).
// El workflow "Importar imágenes" las copia a /public/assets/img/ conservando la ruta;
// después basta con cambiar MEDIA_MODE a 'local'. Lista completa en scripts/imagenes.txt.
const MEDIA_MODE: 'remote' | 'local' = 'remote';
const REMOTE = 'https://hotelroseliere.com/wp-content/uploads/';
const LOCAL = '/assets/img/';

export const img = (path: string) => (MEDIA_MODE === 'remote' ? REMOTE : LOCAL) + path;

export const MEDIA = {
  hero: img('2023/03/Fachada-recortada-scaled.jpg'),
  heroAlt: 'Fachada de Hotel Roseliere en Cañaveral, Floridablanca',
  atardecer: img('2024/04/atardecer.webp'),
  lobby: img('2024/02/Lobby-Roseliere-@2x.jpg'),
  recepcion: img('2024/05/Recepcion_HR.webp'),
  entrada: img('2024/05/Entrada_HR.webp'),
  piscina: img('2024/05/Piscina_HR.webp'),
  room: img('2019/09/sp1.jpg'),
  heroVideo: 'https://media.motionsitescdn.com/68704f5f-1a71-4539-ae86-9b5997bae56b/88511da8-ea64-4d19-aa3b-01bb88a46e5e.mp4', // MotionSites (de la fachada real); importar a /assets antes del lanzamiento
  // Sky Bar piso 21 = terraza al aire libre (sofás turquesa y palmas) de las tomas reales de dron
  skybar21: '/assets/media/fotos/skybar21-01-2560.webp',
  skybar21Noche: '/assets/media/fotos/skybar21-noche-2560.webp',
  skybarVideo: '/assets/media/video/dron-skybar-atardecer-1080.mp4', // loop real del dron, sin audio
  skybarVideoMovil: '/assets/media/video/dron-skybar-atardecer-540.mp4',
  // Rooftop de cristal (Higgsfield, pendiente confirmar si es Vértigo piso 22): no usar como piso 21
  rooftopCristalVideo: 'https://d8j0ntlcm91z4.cloudfront.net/user_3FB4EHE5oJxTlnQSPTMDySfC4H5/hf_20261213_153743_748e6788-6198-4353-8150-609c22a6d849.mp4',
  vertigoVideo: '', // MotionSites (rooftop real piso 22)
  piscina2: img('2024/08/Piscina.png'),
  spa: img('2024/05/SPA_HR.webp'),
  jacuzzi: img('2024/02/jacuzzi@2x.png'),
  vertigo: img('2025/04/vertigo_rooftop-1.png'),
  vertigo2: img('2025/04/rooftop.png'),
  vertigoRestaurante: img('2025/04/restaurante_vertigo.png'),
  versalles: img('2024/04/versalles.webp'),
  marsella: img('2024/04/marsella.webp'),
  boda: img('2024/03/Boda.png'),
  parapente: img('2024/04/Parapente.webp'),
  barichara: img('2024/04/Pueblo-Barichara-Santander.webp'),
  botanico: img('2024/04/jardin_botanico_eloy_valenzulea.webp'),
  santisimo: img('2024/04/tour-cerro-del-santisimo-y-city-tour-en-bucaramanga.webp'),
  caracoli: img('2024/04/Parque-Caracoli-Floridablanca.webp'),
  logoBlanco: img('2023/03/Hotel-logo-horizontal-blanco-2022-03.png'),
};
