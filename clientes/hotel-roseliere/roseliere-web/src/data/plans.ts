import { img } from './media';

// Planes vigentes en el sitio actual (dic 2026). Precios en COP; confirmar con el hotel antes de publicar cambios.
export const PLANS = [
  {
    slug: 'romantico', name: 'Plan Romántico Deluxe', price: 600000, unit: 'por noche',
    text: 'Spa, jacuzzi y la ciudad iluminada solo para ustedes.', image: img('2024/02/jacuzzi@2x.png'),
    wa: 'Hola, quiero información del Plan Romántico Deluxe.',
  },
  {
    slug: 'noche-romantica-presidencial', name: 'Noche Romántica Presidencial', price: 800000, unit: 'por noche',
    text: 'La suite más amplia del hotel, decorada para celebrar.', image: img('2023/03/presidencial-1-scaled.jpg'),
    wa: 'Hola, quiero información de la Noche Romántica en la Suite Presidencial.',
  },
  {
    slug: 'pasadia', name: 'Pasadía', price: 180000, unit: 'para dos · lun a mié',
    text: 'Piscina y terraza de 10 a. m. a 6 p. m. Un día de sol sin salir de la ciudad.', image: img('2024/05/Piscina_HR.webp'),
    wa: 'Hola, quiero reservar un Pasadía para dos.',
  },
  {
    slug: 'spa-pareja', name: 'Ritual Pareja Primavera Relax', price: 350000, unit: 'para dos',
    text: '2 horas de protocolo y 2 de piscina, con circuito hídrico de tres zonas.', image: img('2024/05/SPA_HR.webp'),
    wa: 'Hola, quiero reservar el ritual Pareja Primavera Relax.',
  },
];

export const NEARBY = [
  { name: 'Cerro del Santísimo', text: 'Mirador con teleférico y el mejor atardecer del área.', image: img('2024/04/tour-cerro-del-santisimo-y-city-tour-en-bucaramanga.webp') },
  { name: 'Parapente en Floridablanca', text: 'Vuelos sobre la meseta con vista a toda la ciudad.', image: img('2024/04/Parapente.webp') },
  { name: 'Jardín Botánico Eloy Valenzuela', text: 'Senderos, especies nativas y calma a pocos minutos.', image: img('2024/04/jardin_botanico_eloy_valenzulea.webp') },
  { name: 'Barichara', text: 'El pueblo más bonito de Colombia, en un día de paseo.', image: img('2024/04/Pueblo-Barichara-Santander.webp') },
];
