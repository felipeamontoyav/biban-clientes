// Guía local (blog SEO): 10 temas. Artículos en src/content/blog/<tema>/<slug>.md. Plan editorial: cerebro/12-seo-plan-editorial.md
import { foto, NEARBY_IMG } from './media';

export interface Topic { slug: string; name: string; title: string; lead: string; img: string; money: { text: string; href: string }; upcoming: string[] }

export const TOPICS: Topic[] = [
  { slug: 'que-hacer', name: 'Qué hacer', title: 'Qué hacer en Bucaramanga y Floridablanca', lead: 'Miradores, parques, cultura y planes de un día, contados por un hotel local.', img: NEARBY_IMG.santisimo, money: { text: 'Subir al Vértigo Sky Bar del piso 21', href: '/espacios/sky-bar' },
    upcoming: ['Cerro del Santísimo: cómo subir, horarios y el mejor atardecer', 'Jardín Botánico Eloy Valenzuela: guía para visitarlo', 'Parapente en Bucaramanga: precios, mejores horas y qué llevar', 'Miradores de Bucaramanga: los 7 mejores para ver la ciudad'] },
  { slug: 'escapadas', name: 'Escapadas', title: 'Escapadas desde Bucaramanga', lead: 'Barichara, el Cañón del Chicamocha, la Mesa de los Santos y más, con tiempos y rutas desde Floridablanca.', img: NEARBY_IMG.barichara, money: { text: 'Dormir antes y después en Roseliere', href: '/reservar' },
    upcoming: ['Barichara desde Bucaramanga: cómo ir y volver en un día', 'Cañón del Chicamocha desde Floridablanca: teleférico y tiempos', 'Mesa de los Santos: qué hacer en un fin de semana', 'Girón y Piedecuesta en un día desde Floridablanca'] },
  { slug: 'gastronomia', name: 'Gastronomía', title: 'Dónde comer en Cañaveral y Floridablanca', lead: 'Comida santandereana, restaurantes con vista y lo que no te puedes ir sin probar.', img: foto('desayuno-01', 960), money: { text: 'Cenar en Vértigo, piso 22', href: '/vertigo' },
    upcoming: ['Hormigas culonas: qué son, temporada y dónde probarlas', 'Restaurantes con vista en Bucaramanga', 'Mercado campesino y sabores santandereanos'] },
  { slug: 'viajero', name: 'Viajero', title: 'Guía práctica para llegar y moverse', lead: 'Del aeropuerto Palonegro a Floridablanca, el clima mes a mes y lo que necesitas saber antes de viajar.', img: foto('torre-01', 960), money: { text: 'Ver la ubicación del hotel', href: '/ubicacion' },
    upcoming: ['Del aeropuerto Palonegro a Floridablanca: taxi, tiempos y tarifas', 'Clima en Bucaramanga mes a mes', 'Centro Comercial Cañaveral y alrededores'] },
  { slug: 'salud', name: 'Salud', title: 'Hospedaje para pacientes y acompañantes', lead: 'Todo lo práctico para quienes vienen a una cita o tratamiento en el clúster de salud.', img: foto('hab-04', 960), money: { text: 'Estancias de salud en Roseliere', href: '/estancias-salud' },
    upcoming: ['Hospedaje cerca de FOSCAL: guía para pacientes y acompañantes'] },
  { slug: 'negocios', name: 'Negocios', title: 'Viajes de trabajo y ferias', lead: 'CENFER, Neomundo y lo que necesitas para un viaje de negocios en el área metropolitana.', img: foto('salones-01', 960), money: { text: 'Tarifa para empresas', href: '/corporativo' },
    upcoming: ['Cómo llegar a CENFER desde Cañaveral', 'Neomundo: cómo llegar y hoteles cerca para expositores', 'Salones de eventos en Bucaramanga: checklist'] },
  { slug: 'bienestar', name: 'Bienestar', title: 'Spa, piscinas y planes para desconectarse', lead: 'Rituales, masajes y pasadías con vista sin salir de la ciudad.', img: foto('spa-04', 960), money: { text: 'Conocer el Express Spa', href: '/spa' },
    upcoming: ['Spa en Bucaramanga: cómo elegir un ritual', 'Piscinas en Bucaramanga: pasadías con vista', 'Masajes en Bucaramanga: tipos y beneficios', 'Planes románticos en Bucaramanga'] },
  { slug: 'parejas', name: 'Parejas', title: 'Planes en pareja en Bucaramanga', lead: 'Aniversarios, propuestas y escapadas de dos: ideas con vista para celebrar sin salir del área metropolitana.', img: foto('romance-01', 960), money: { text: 'Ver el Plan Romántico', href: '/planes/romantico' },
    upcoming: ['Dónde celebrar un aniversario en Bucaramanga', 'Atardeceres para ver en pareja en Floridablanca'] },
  { slug: 'familias', name: 'Familias', title: 'Bucaramanga con niños', lead: 'Parques, planes de agua y rutas pensadas para viajar en familia, con tiempos reales y tips de logística.', img: foto('piscina-01', 960), money: { text: 'Habitaciones para 3 huéspedes', href: '/habitaciones' },
    upcoming: ['Planes de agua con niños en Santander', 'Bucaramanga en familia: itinerario de 3 días'] },
  { slug: 'noticias', name: 'Noticias', title: 'Novedades del turismo en Santander', lead: 'Eventos, ferias, temporadas y cambios que conviene saber antes de viajar al área metropolitana de Bucaramanga.', img: foto('torre-02', 960), money: { text: 'Reservar con cancelación gratis', href: '/reservar' },
    upcoming: ['Agenda de eventos y ferias en Bucaramanga'] },
];
