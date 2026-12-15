// Carta del Express Spa Roseliere (piso 6). Fuente: flyers oficiales del spa entregados por Felipe (15 dic 2026).
// El spa es un servicio del Express Spa Roseliere, con su propia línea de reservas: no son servicios del hotel.
// Precios y contenidos literales de los flyers; no agregar nada que no esté en ellos.
export type SpaCat = 'pareja' | 'rituales' | 'facial' | 'celebra';
export interface SpaItem {
  slug: string;
  cat: SpaCat;
  name: string;
  dur: string;
  price: string;
  priceNote?: string;
  lead?: string;
  items: string[];
  gift?: string;
  img: string;
  alt: string;
}

export const SPA_CATS: { slug: SpaCat; name: string; lead: string }[] = [
  { slug: 'pareja', name: 'En pareja', lead: 'Para compartir el masaje, el jacuzzi y una copa al final.' },
  { slug: 'rituales', name: 'Para ti', lead: 'Para soltar el cansancio de la semana, a tu ritmo.' },
  { slug: 'facial', name: 'Para tu piel', lead: 'Limpiezas y tratamientos por sesiones para que tu piel se sienta nueva.' },
  { slug: 'celebra', name: 'Momentos especiales', lead: 'Cumpleaños, futuras mamás y también los más pequeños.' },
];

const img = (s: string) => `/assets/media/spa/${s}.webp`;

export const SPA: SpaItem[] = [
  // En pareja
  { slug: 'pareja-desfatigante-relax', cat: 'pareja', name: 'Pareja Desfatigante Relax', dur: '1 hora + turco', price: '$175.000', img: img('pareja-desfatigante'), alt: 'Pareja en batas del spa caminando por el pasillo del piso 6',
    lead: 'Una hora para desconectarse juntos: masaje con piedras tibias, exfoliación de pies y un rato en el turco para cerrar.',
    items: ['Masaje cráneo facial con piedras semipreciosas tibias', 'Limpiadora facial en gel de manzanilla', 'Técnica respiratoria con aceites esenciales', 'Terapia relajante y descontracturante en puntos claves de tensión', 'Exfoliación podal con sales marinas', 'Baño a vapor en turco', 'Copa de champaña'] },
  { slug: 'pareja-romance-relax', cat: 'pareja', name: 'Pareja Romance Relax', dur: '1 hora y 30 min', price: '$220.000', img: img('pareja-romance'), alt: 'Pareja recibiendo masaje en camillas dobles del Express Spa',
    lead: 'Masaje en camillas lado a lado, mascarilla de frutos rojos y jacuzzi para dos, con una copa de champaña.',
    items: ['Masaje cráneo facial con piedras semipreciosas tibias', 'Terapia relajante en puntos claves de tensión', 'Hidratación facial con mascarilla de frutos rojos', 'Exfoliación podal con sales marinas', 'Aromaterapia y musicoterapia', 'Hidroterapia en el jacuzzi', 'Copa de champaña'] },
  { slug: 'pareja-escape-relax', cat: 'pareja', name: 'Pareja Escape Relax', dur: '2 horas', price: '$280.000', img: img('pareja-escape'), alt: 'Pareja en el jacuzzi con cascada del Express Spa',
    lead: 'Dos horas de pies a cabeza: piedras volcánicas, hidratación con café y jacuzzi, con una mimosa al final.',
    items: ['Drenaje facial con piedras tibias', 'Masaje sensitivo craneal', 'Hidratación facial', 'Velo facial de colágeno', 'Terapia descontracturante en puntos claves de tensión', 'Masaje relajante de pies a cabeza', 'Piedras volcánicas', 'Hidratación corporal de café', 'Aromaterapia y musicoterapia', 'Hidroterapia en el jacuzzi', 'Copa de mimosa'] },
  { slug: 'pareja-primavera-relax', cat: 'pareja', name: 'Pareja Primavera Relax', dur: '2 horas + 2 horas de piscina', price: '$350.000', img: img('pareja-primavera'), alt: 'Pareja brindando en el borde de la piscina con vista a la ciudad',
    lead: 'Nuestro ritual más largo para dos: aceites esenciales, música y circuito hídrico de jacuzzi y turco, y después dos horas de piscina con vista.',
    items: ['Masaje sensitivo cráneo facial con piedras semipreciosas', 'Técnica respiratoria con aceites esenciales', 'Mascarilla repolarizante capilar', 'Hidratación facial iluminadora en tres pasos', 'Terapia relajante y descontracturante de pies a cabeza', 'Hidratación corporal de frutos rojos', 'Exfoliación podal con gránulos de albaricoque', 'Piedras volcánicas en puntos claves de tensión', 'Técnica manual relajante con bambú en piernas', 'Hidroterapia en jacuzzi con agua tibia y espuma', 'Copa de champaña más porción de torta de chocolate', 'Baño a vapor en turco', 'Piscina con vista panorámica'] },
  // Masajes y rituales
  { slug: 'terapia-antiestres', cat: 'rituales', name: 'Terapia Antiestrés', dur: '45 minutos', price: '$75.000', img: img('antiestres'), alt: 'Masaje facial con piedras tibias en el Express Spa',
    lead: '45 minutos enfocados en cuello y espalda, justo donde se acumula la tensión del día.',
    items: ['Masaje craneal sensitivo', 'Masaje facial con piedras tibias', 'Terapia descontracturante en espalda, cuello, hombros y brazos', 'Técnica respiratoria con aceites esenciales de Biocorp', 'Ambiente relajante'] },
  { slug: 'terapia-renovadora', cat: 'rituales', name: 'Terapia Renovadora', dur: '45 minutos', price: '$110.000', img: img('renovadora'), alt: 'Masaje de espalda en camilla del Express Spa',
    lead: 'Un masaje de pies a cabeza con piedras volcánicas, para salir con energía y una sensación de bienestar que dura.',
    items: ['Masaje capilar', 'Masaje sensitivo facial con piedras tibias', 'Terapia renovadora en todo el cuerpo', 'Ambiente relajante', 'Técnica respiratoria con aceites esenciales', 'Piedras volcánicas en puntos clave de tensión', 'Hidratación facial en tres pasos'] },
  { slug: 'relajacion-express-spa', cat: 'rituales', name: 'Relajación Express Spa', dur: '1 hora y 30 min', price: '$149.000', img: img('relajacion-express'), alt: 'Masaje de espalda en la terraza del piso 6 con vista a la ciudad',
    lead: 'Hora y media de masaje, cuidado facial y jacuzzi con espuma, con una copa de champaña al final.',
    items: ['Masaje craneal sensitivo', 'Exfoliación podal con gránulos de albaricoque', 'Masaje facial con piedras semipreciosas', 'Masaje puntual antiestrés con énfasis en cuello y espalda', 'Hidratación facial en tres pasos', 'Aromaterapia y musicoterapia', 'Hidroterapia en jacuzzi con agua tibia y espuma', 'Copa de champaña'] },
  { slug: 'relax-spa-chocolate', cat: 'rituales', name: 'Relax Spa Chocolate', dur: '2 horas', price: '$190.000', img: img('chocolate'), alt: 'Huésped en el jacuzzi con espuma del Express Spa',
    lead: 'Dos horas entre chocolate derretido, piedras volcánicas, jacuzzi y turco. Un mimo completo para la piel.',
    items: ['Ritual facial de hidratación en tres pasos', 'Técnica respiratoria con aceites esenciales', 'Masaje facial sensitivo con piedra jade', 'Terapia relajante y descontracturante de pies a cabeza', 'Exfoliación podal con gránulos de albaricoque', 'Chocolaterapia corporal', 'Piedras volcánicas en puntos claves de tensión', 'Hidroterapia en jacuzzi espumoso', 'Copa de champaña', 'Baño a vapor en turco'] },
  // Faciales y tratamientos
  { slug: 'limpieza-facial', cat: 'facial', name: 'Limpieza facial para pieles sin acné', dur: '1 hora', price: '$100.000', priceNote: 'por persona', img: img('limpieza-facial'), alt: 'Masaje facial en el Express Spa',
    lead: 'Una limpieza a fondo para pieles sin acné: extracción de puntos negros, mascarillas y protección solar al final.',
    items: ['Masaje cráneo facial', 'Limpieza y exfoliación facial', 'Mascarilla de papaína', 'Vaporozono', 'Extracción de puntos negros', 'Alta frecuencia', 'Mascarilla desinflamatoria de azuleno', 'Mascarilla hidratante', 'Aplicación de pantalla solar'] },
  { slug: 'limpieza-facial-profunda', cat: 'facial', name: 'Limpieza facial profunda', dur: '1 hora y 40 min', price: '$149.000', priceNote: 'por persona', gift: 'Máscara LED', img: img('limpieza-profunda'), alt: 'Tratamiento facial con equipo de radiofrecuencia',
    lead: 'La limpieza más completa, con peeling ultrasónico y radiofrecuencia.',
    items: ['Masaje cráneo facial', 'Limpieza y exfoliación facial', 'Mascarilla de papaína', 'Vaporozono', 'Extracción de puntos negros y comedones', 'Peeling ultrasónico', 'Alta frecuencia', 'Mascarilla desinflamatoria de azuleno', 'Mascarilla hidratante con velo', 'Radiofrecuencia', 'Aplicación de pantalla solar'] },
  { slug: 'piel-de-porcelana', cat: 'facial', name: 'Tratamiento Piel de porcelana', dur: '3 visitas', price: '$280.000', gift: 'Máscara LED', img: img('piel-porcelana'), alt: 'Tratamiento facial con máscara LED',
    lead: 'Tres visitas para renovar la piel: limpieza profunda, facial reactivador de colágeno y microdermoabrasión.',
    items: ['Limpieza facial profunda (1 hora)', '1 sesión de facial reactivador de colágeno y elastina', '1 microdermoabrasión con punta de diamante'] },
  { slug: 'plan-dermoreparador', cat: 'facial', name: 'Plan Dermoreparador', dur: '4 visitas', price: '$550.000', gift: 'Máscara LED con velo de colágeno', img: img('dermoreparador'), alt: 'Ampolla de tratamiento facial',
    lead: 'Cuatro visitas para recuperar la piel: limpieza profunda, tres faciales intensivos y microdermoabrasión.',
    items: ['Limpieza facial profunda (1 hora y 45 min)', '3 sesiones de facial dermoreparador intensivo', 'Microdermoabrasión con punta de diamante'] },
  // Para celebrar
  { slug: 'spa-cumpleanos', cat: 'celebra', name: 'Spa Cumpleaños', dur: '2 horas', price: 'Desde $200.000', priceNote: 'bono regalo · 1 persona $200.000 · 2 personas $300.000', gift: 'Decoración', img: img('cumpleanos'), alt: 'Cumpleañera y amiga en el jacuzzi con globos',
    lead: 'Dos horas de masaje, jacuzzi con espuma, mimosa y torta de chocolate. Se regala como bono, para una o dos personas.',
    items: ['Masaje craneofacial con piedras tibias', 'Hidratación capilar con células madre', 'Hidratación facial con velo ultra hidratante de colágeno', 'Terapia descontracturante en puntos claves de tensión', 'Masaje relajante y energizante de cuerpo completo', 'Remoción de células muertas corporales con gránulos frutales', 'Hidroterapia en jacuzzi con agua tibia y espuma', 'Técnica respiratoria con aceites esenciales', 'Musicoterapia', 'Copa de mimosa', 'Porción de torta de chocolate'] },
  { slug: 'spa-prenatal', cat: 'celebra', name: 'Spa Prenatal', dur: '2 horas', price: '$190.000', img: img('prenatal'), alt: 'Masaje prenatal',
    lead: 'Un masaje pensado para la mamá y su bebé, con música, aromas y jacuzzi con espuma.',
    items: ['Terapia facial con piedras tibias semipreciosas', 'Técnica respiratoria con aceites esenciales', 'Hidratación facial con mascarilla de oro iluminadora', 'Masaje relajante prenatal', 'Exfoliación podal con gránulos de albaricoque', 'Musicoterapia', 'Hidroterapia en jacuzzi espumoso', 'Jugo de naranja o picado de frutas'] },
  { slug: 'spa-chocolate-ninos', cat: 'celebra', name: 'Relax Spa Chocolate para niños', dur: '1 hora y 45 min', price: '$120.000', priceNote: 'por niño', gift: 'Decoración de cumpleaños a partir del 5.º niño', img: img('chocolate-ninos'), alt: 'Niños jugando con espuma en el jacuzzi del spa',
    lead: 'Su propio spa: chocomasaje, jacuzzi con espuma y pelotas de colores, y una copa de helado al final.',
    items: ['Mascarilla facial hidratante frutal', 'Criopepinos con chocolate facial', 'ChocoMasaje de pies a cabeza', 'Aromaterapia y musicoterapia', 'Hidroterapia en jacuzzi con agua tibia, espuma y pelotas de colores', 'Copa de helado'] },
];

// Reseñas de 5 estrellas del Express Spa en Google (ficha "Spa Roseliere"), tomadas el 15 dic 2026. Texto literal.
export const SPA_GOOGLE_URL = 'https://www.google.com/maps/place/Spa+Roseliere/@7.0694605,-73.1071335,17z/data=!4m8!3m7!1s0x8e683f8a2c63b0d1:0xd460eaf8b123a06f!8m2!3d7.0694605!4d-73.1071335!9m1!1b1';
export const SPA_REVIEWS: { name: string; when: string; text: string }[] = [
  { name: 'Angie P.', when: 'nov. 2026', text: 'Exelente servicio me encantó todo muy amables. El masaje espectacular un espacio demaciado lindo y relajante volveré a ir con mi pareja total mente recomendados' },
  { name: 'Andrea A.', when: 'may. 2026', text: 'Hola, tuve una experiencia espectacular, me encanto la vista ,el ambiente muy agradable y todo impecable y las esteticistas con una energía increíble definitivamente me encanto todo desde recepción en adelante volvería sin duda muchas gracias' },
  { name: 'Isabel Q.', when: '2025', text: 'Excelente atención, sitio agradable, hermoso, masajes sanadores, aromaterapia, relajación total con profesionales eficientes, delicioso, súper recomendado.' },
  { name: 'Sandra P.', when: '2025', text: 'La terapia super renovadora las niñas muy profesionales, llegue con una dolencia y la verdad me fue súper... Los espacios son muy acogedores y las instalaciones muy lindas la verdad espectacular servicio super recomendados' },
  { name: 'Luis G.', when: '2023', text: 'Excelente, deberían darse la oportunidad de venir al Spa, es delicioso el Masaje, el Jacuzzi los recomiendo en la tarde, el atardecer se ve espectacular' },
  { name: 'Alberto T.', when: '2023', text: 'Un trato excelente. El masaje muy bueno y a tu gusto en dureza, se interesan mucho por ti. El jacuzzi muy bueno.' },
];
