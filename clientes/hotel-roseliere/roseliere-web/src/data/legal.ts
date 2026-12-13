// Borradores legales (Biban). ⚠️ El hotel debe revisarlos con su abogado y completar los datos entre [corchetes] antes del lanzamiento.
export interface LegalDoc { slug: string; title: string; updated: string; html: string }

const H = '[RAZÓN SOCIAL DEL HOTEL]', NIT = '[NIT]', RNT = '[RNT]', MAIL = '[CORREO DE DATOS PERSONALES]';

export const LEGAL: LegalDoc[] = [
  {
    slug: 'terminos-y-condiciones', title: 'Términos y condiciones', updated: 'Borrador · diciembre de 2026',
    html: `<p>Estos términos regulan el uso del sitio hotelroseliere.com y las reservas de alojamiento en Hotel Roseliere, operado por ${H}, NIT ${NIT}, RNT ${RNT}, con domicilio en Cl. 30 #24-38, Cañaveral, Floridablanca, Santander, Colombia.</p>
<h2>1. Reservas</h2><p>Las reservas se realizan en el motor de reservas oficial del hotel. El precio, las condiciones de la tarifa y la política de cancelación se muestran antes del pago y forman parte del contrato de hospedaje.</p>
<h2>2. Precios e impuestos</h2><p>Los precios se expresan en pesos colombianos (COP). El motor indica si incluyen impuestos. Los huéspedes extranjeros no residentes pueden estar exentos de IVA según la ley vigente, presentando los documentos requeridos.</p>
<h2>3. Check-in y check-out</h2><p>Los horarios de ingreso y salida se informan en la confirmación de la reserva. El ingreso temprano y la salida tardía están sujetos a disponibilidad.</p>
<h2>4. Menores de edad</h2><p>Los menores de edad deben estar acompañados por sus padres o por un adulto autorizado, con los documentos que lo acrediten. Hotel Roseliere rechaza cualquier forma de explotación sexual de niños, niñas y adolescentes (ver Prevención ESCNNA).</p>
<h2>5. Uso del sitio</h2><p>El contenido, las fotografías y la marca Hotel Roseliere son propiedad del hotel. No se permite su uso sin autorización.</p>
<h2>6. Ley aplicable</h2><p>Estos términos se rigen por la ley colombiana.</p>`,
  },
  {
    slug: 'politica-de-privacidad', title: 'Política de privacidad y tratamiento de datos', updated: 'Borrador · diciembre de 2026',
    html: `<p>${H}, NIT ${NIT}, es responsable del tratamiento de los datos personales que recoge a través de este sitio, sus canales de WhatsApp y su motor de reservas, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.</p>
<h2>Finalidades</h2><ul><li>Gestionar reservas, estadías y solicitudes de eventos.</li><li>Responder consultas por WhatsApp, teléfono o correo.</li><li>Enviar información comercial, solo con tu autorización.</li><li>Medir el uso del sitio y mejorar nuestros servicios.</li></ul>
<h2>Tus derechos</h2><p>Puedes conocer, actualizar, rectificar y suprimir tus datos, revocar la autorización y presentar quejas ante la Superintendencia de Industria y Comercio.</p>
<h2>Canal de consultas y reclamos</h2><p>Escribe a ${MAIL}. Las consultas se responden en máximo 10 días hábiles y los reclamos en máximo 15 días hábiles.</p>`,
  },
  {
    slug: 'cookies', title: 'Política de cookies', updated: 'Borrador · diciembre de 2026',
    html: `<p>Este sitio usa cookies propias y de terceros. Las esenciales permiten que el sitio funcione (por ejemplo, recordar tus fechas de búsqueda). Las de medición y publicidad solo se activan si las aceptas en el aviso de cookies.</p>
<h2>Cookies de terceros</h2><ul><li>Google Analytics 4 y Google Tag Manager: medición del uso del sitio.</li><li>Google Ads y Meta: medición de campañas y audiencias de publicidad.</li><li>Microsoft Clarity: mapas de calor y grabaciones anónimas de sesiones.</li></ul>
<h2>Cómo cambiar tu elección</h2><p>Puedes borrar las cookies desde la configuración de tu navegador. Al volver al sitio verás de nuevo el aviso.</p>`,
  },
  {
    slug: 'cancelacion-y-reservas', title: 'Cancelación y reservas', updated: 'Borrador · pendiente de la política del motor',
    html: `<p>La política de cancelación de cada tarifa se muestra en el motor de reservas antes de pagar y en el correo de confirmación.</p>
<h2>Política vigente</h2><p>[PEGAR AQUÍ LA POLÍTICA DE CANCELACIÓN Y NO SHOW CONFIGURADA EN SITEMINDER]</p>
<h2>Cambios de fecha</h2><p>Para cambiar o cancelar una reserva escribe al WhatsApp de reservas +57 300 474 7694 con tu número de confirmación.</p>`,
  },
  {
    slug: 'escnna', title: 'Prevención de la explotación sexual de niños, niñas y adolescentes (ESCNNA)', updated: 'Borrador · diciembre de 2026',
    html: `<p>Hotel Roseliere rechaza toda forma de explotación sexual comercial de niños, niñas y adolescentes y cumple la Ley 679 de 2001 y la Ley 1336 de 2009.</p>
<p>Advertimos que la explotación y el abuso sexual de menores de edad en Colombia son sancionados penal y administrativamente.</p>
<h2>Nuestro compromiso</h2><ul><li>Verificamos la identidad y el parentesco de los menores que se hospedan.</li><li>Capacitamos a nuestro equipo para prevenir y reportar casos.</li><li>Reportamos cualquier sospecha a las autoridades competentes.</li></ul>
<p>Denuncia: Línea 141 del ICBF · Línea 123 de la Policía Nacional.</p>`,
  },
];
