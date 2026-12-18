// Textos legales basados en los vigentes en hotelroseliere.com (contrato de alojamiento, tratamiento de datos, cookies),
// reorganizados y actualizados por Biban (13 dic 2026). ⚠️ Validar con el área legal del hotel antes del lanzamiento:
// la política anterior exigía anticipo para confirmar; hoy la reserva web se garantiza con tarjeta y se paga en el hotel.
export interface LegalDoc { slug: string; title: string; updated: string; html: string }

const EMPRESA = 'CAÑAVERAL INVERSIONES S.A.S.', NIT = '900.364.266-9', RNT = '53963', MAIL = 'contacto@hotelroseliere.com';
const DIR = 'Calle 30 #24-38, Cañaveral, Floridablanca, Santander, Colombia';

export const LEGAL: LegalDoc[] = [
  {
    slug: 'terminos-y-condiciones', title: 'Términos y condiciones · Contrato de alojamiento', updated: 'Actualizado en diciembre de 2026',
    html: `<p>Hotel Roseliere es operado por <b>${EMPRESA}</b>, NIT ${NIT}, Registro Nacional de Turismo ${RNT}, con domicilio en ${DIR} (en adelante, el HOTEL). Estos términos regulan el uso de este sitio y el contrato de alojamiento con el HUÉSPED.</p>
<h2>1. Objeto</h2><p>El HOTEL presta alojamiento al HUÉSPED en la habitación y sus instalaciones, por el número de noches indicado en la Tarjeta de Registro, a cambio del precio acordado. La habitación es la que figura en la Tarjeta de Registro; el HOTEL podrá cambiarla por una de iguales o mejores condiciones si el huésped lo acepta, o por caso fortuito o fuerza mayor.</p>
<h2>2. Horarios</h2><ul><li>Ingreso (check-in): desde las 3:00 p. m. del día de llegada.</li><li>Salida (check-out): hasta la 1:00 p. m. del día de salida.</li><li>El ingreso anticipado o la salida tardía están sujetos a disponibilidad y tienen costo adicional.</li><li>El uso parcial de la noche causa el pago de la tarifa completa.</li></ul>
<h2>3. Precio</h2><p>El precio corresponde a la tarifa por noche de la reserva, que se detalla en la Tarjeta de Registro y en la factura. Las tarifas incluyen 2 huéspedes; el huésped adicional tiene costo. El HUÉSPED paga además los consumos que cargue a su cuenta (alimentos, bebidas, lavandería y otros servicios). Si la reserva se hizo y pagó a través de una agencia, rige la tarifa acordada con ella. El incumplimiento en el pago genera intereses de mora a la tasa máxima legal.</p>
<h2>4. Custodia de dinero y objetos de valor</h2><p>De acuerdo con los artículos 1195 y 1196 del Código de Comercio, el HUÉSPED puede dejar dinero y objetos de valor en custodia del HOTEL contra recibo firmado y relación de los bienes. Los objetos dejados en la habitación (incluida la caja de seguridad) o en áreas no destinadas para su custodia son responsabilidad exclusiva del HUÉSPED.</p>
<h2>5. Obligaciones del huésped</h2><ul><li>Presentar documento de identidad válido (cédula para colombianos, pasaporte para extranjeros; documento válido para menores).</li><li>Pagar el alojamiento, los impuestos y los cargos de su cuenta.</li><li>Registrar a todo visitante en recepción y respetar la ocupación máxima de la habitación (3 huéspedes: 2 adultos y 1 niño, o 1 adulto y 2 niños, más hasta 2 bebés). Se consideran adultos las personas de 13 años o más, niños las de 2 a 12 años y bebés los menores de 2 años.</li><li>Responder por los daños o pérdidas que cause a los bienes del HOTEL.</li><li>Permitir el aseo y las revisiones del personal del HOTEL.</li><li>Mantener un comportamiento respetuoso con otros huéspedes.</li></ul>
<h2>6. Espacio libre de humo</h2><p>Todas las áreas del HOTEL son libres de humo. Fumar dentro de la habitación genera un cargo de USD 100 por limpieza y desodorización, más el valor de dos noches; fumar en otras áreas genera un cargo de USD 100.</p>
<h2>7. Terminación</h2><p>El contrato termina al vencer el plazo acordado o por incumplimiento del HUÉSPED (por ejemplo, falta de pago). El HOTEL puede darlo por terminado cuando la conducta del HUÉSPED afecte a otros huéspedes o ponga en riesgo la salud o la seguridad. La terminación no extingue las sumas pendientes; en ese caso el HOTEL podrá inventariar y guardar los bienes del huésped y proceder según el artículo 1199 del Código de Comercio.</p>
<h2>8. Naturaleza del contrato</h2><p>Contrato de hospedaje de carácter comercial y de adhesión (artículo 79 de la Ley 300 de 1996). La Tarjeta de Registro firmada prueba el contrato y la factura presta mérito ejecutivo.</p>
<h2>9. Prevención de la explotación sexual de menores</h2><p>El HOTEL rechaza la explotación sexual de niños, niñas y adolescentes. Ver <a href="/legal/escnna">Prevención ESCNNA</a>.</p>
<h2>10. Uso del sitio</h2><p>Los textos, fotografías, videos y la marca Hotel Roseliere son propiedad del HOTEL. Las reservas en línea se completan en la página oficial de reservas del HOTEL. Este contrato se rige por la ley colombiana.</p>`,
  },
  {
    slug: 'cancelacion-y-reservas', title: 'Reservas, garantía y cancelación', updated: 'Actualizado en diciembre de 2026',
    html: `<h2>Cómo se garantiza tu reserva</h2><p>Al reservar en la página oficial de reservas te pedimos una tarjeta de crédito solo para garantizar la reserva. <b>No hacemos ningún cargo al reservar: pagas en el hotel.</b> Aceptamos Visa, Mastercard y American Express; en el hotel también puedes pagar en efectivo. Las condiciones de cada tarifa se muestran antes de confirmar.</p>
<h2>Cancelaciones y cambios</h2><ul><li><b>Con más de 72 horas</b> de anticipación a la llegada: sin penalidad.</li><li><b>Con menos de 72 horas</b>: se cobra la primera noche completa.</li><li><b>No presentarse (no show)</b>: se cobra el valor de la estadía.</li><li>Las tarifas promocionales o especiales que así lo indiquen no son reembolsables ni modificables.</li><li>Los cambios de fecha están sujetos a disponibilidad y a la tarifa vigente.</li><li>La salida anticipada implica el pago de las noches reservadas.</li></ul>
<h2>Saldos a favor</h2><p>Cuando haya pagos anticipados (por ejemplo, en planes o eventos), los saldos a favor no se reembolsan en efectivo: quedan como crédito para futuras reservas o servicios del hotel (excepto el spa), transferible con autorización del titular y vigente por 3 meses desde la fecha de la reserva original.</p>
<h2>Facturación</h2><p>Los cambios en el nombre de la factura deben solicitarse antes del pago. Las facturas emitidas no se pueden anular ni modificar.</p>
<h2>Fuerza mayor</h2><p>En casos de fuerza mayor el hotel podrá ofrecer reprogramación o bonos de alojamiento.</p>
<h2>Cambios o cancelaciones</h2><p>Escríbenos al WhatsApp de reservas +57 300 474 7694 con tu número de confirmación.</p>`,
  },
  {
    slug: 'politica-de-privacidad', title: 'Política de tratamiento de datos personales', updated: 'Vigente desde el 1 de octubre de 2023 · actualizada en diciembre de 2026',
    html: `<p><b>${EMPRESA}</b>, NIT ${NIT}, con domicilio en ${DIR}, es responsable y encargado del tratamiento de los datos personales que recoge en el hotel, en este sitio, en su página de reservas y en sus canales de WhatsApp, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.</p>
<h2>Datos que tratamos</h2><p>Nombre, documento de identidad, nacionalidad, fecha de nacimiento, dirección, correo, teléfono, ocupación y preferencias de estadía, entre otros que nos entregues al reservar o registrarte.</p>
<h2>Finalidades</h2><ul><li>Gestionar reservas, estadías, compras de servicios y eventos.</li><li>Enviar encuestas de satisfacción y evaluar la calidad del servicio.</li><li>Enviar ofertas, promociones e información del hotel, si lo autorizas.</li><li>Realizar estudios internos sobre hábitos de viaje.</li><li>Responder tus solicitudes por los canales de atención.</li><li>Compartir con proveedores turísticos los datos necesarios para tu reserva.</li><li>Usar cookies y datos de navegación para mejorar el sitio y medir campañas (ver <a href="/legal/cookies">Política de cookies</a>).</li></ul>
<h2>Tus derechos</h2><ul><li>Conocer, actualizar y rectificar tus datos.</li><li>Solicitar prueba de la autorización.</li><li>Ser informado sobre el uso de tus datos.</li><li>Revocar la autorización o pedir la supresión de tus datos.</li><li>Acceder gratis a tus datos al menos una vez al mes.</li><li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li></ul>
<h2>Consultas y reclamos</h2><p>Escribe a <a href="mailto:${MAIL}">${MAIL}</a>. El área legal del hotel atiende las solicitudes.</p><ul><li>Consultas: respuesta en máximo 10 días hábiles (prorrogable hasta 5 días hábiles más, con aviso).</li><li>Reclamos: respuesta en máximo 15 días hábiles (prorrogable hasta 8 días hábiles más, con aviso). Si el reclamo está incompleto, te pediremos completarlo en 5 días hábiles; si pasan 2 meses sin respuesta, se entiende desistido.</li></ul>`,
  },
  {
    slug: 'cookies', title: 'Política de cookies', updated: 'Actualizado en diciembre de 2026',
    html: `<p>Este sitio usa cookies propias y de terceros. Las esenciales permiten que funcione, por ejemplo para recordar las fechas que buscaste. Las de medición y publicidad se usan para saber cómo se usa el sitio y medir nuestras campañas: puedes activarlas o desactivarlas por separado en «Personalizar», dentro del aviso de cookies, o en cualquier momento desde «Preferencias de cookies» al pie de la página. Si nos visitas desde la Unión Europea, el Reino Unido o Suiza, solo se activan si las aceptas.</p>
<h2>Cookies de terceros</h2><ul><li>Google Tag Manager y Google Analytics 4: medición del uso del sitio.</li><li>Google Ads y Meta (Facebook e Instagram): medición de campañas y audiencias publicitarias.</li><li>Microsoft Clarity: mapas de calor y grabaciones anónimas de navegación.</li></ul>
<h2>Cómo cambiar tu elección</h2><p>Usa el enlace «Preferencias de cookies» al pie de cualquier página para activar o desactivar la analítica y la publicidad. También puedes bloquear o borrar las cookies desde la configuración de tu navegador.</p>
<h2>Contacto</h2><p><a href="mailto:${MAIL}">${MAIL}</a></p>`,
  },
  {
    // ⚠️ Validar con el hotel: lista de distribuidores/aliados autorizados (se puede publicar aquí si el hotel lo desea).
    slug: 'proteccion-contra-el-fraude', title: 'Protección contra el fraude', updated: 'Actualizado en diciembre de 2026',
    html: `<p>En Hotel Roseliere cuidamos que tu reserva llegue a buen puerto. Existen personas que se hacen pasar por hoteles para cobrar reservas, anticipos o depósitos que nunca llegan al hotel. Esta página te explica cómo reconocer nuestros canales oficiales y cómo confirmar cualquier solicitud antes de pagar.</p>
<h2>Nuestros canales oficiales</h2><ul>
<li><b>Sitio web:</b> hotelroseliere.com y nuestra página oficial de reservas en direct-book.com/properties/hotelroseliere.</li>
<li><b>WhatsApp Reservas:</b> ${'+57 300 474 7694'}.</li>
<li><b>WhatsApp Eventos:</b> ${'+57 304 267 1223'}.</li>
<li><b>WhatsApp Express Spa:</b> ${'+57 320 817 1932'}.</li>
<li><b>Correo:</b> ${MAIL}.</li>
<li><b>Redes sociales:</b> Instagram y TikTok @hotel.roseliere, Facebook /hotelroseliere.</li></ul>
<h2>Distribuidores autorizados</h2><p>Hotel Roseliere tiene alianzas específicas con distribuidores y agencias autorizados. Si reservaste o te ofrecieron una reserva a través de un tercero y tienes dudas sobre si está autorizado, escríbenos antes de pagar y te lo confirmamos.</p>
<h2>Confirma antes de pagar</h2><p>Ante cualquier abuso, duda o solicitud que no haya sido emitida por el hotel —reservas, anticipos, depósitos, cambios de cuenta para pagar u otros cobros— comunícate con nuestras líneas de atención oficiales y solicita la confirmación. Te respondemos si la solicitud es legítima.</p>
<h2>Señales de alerta</h2><ul>
<li>Te contactan desde un número, correo o perfil que no aparece en esta página.</li>
<li>Te piden pagar a nombre de una persona natural o a una cuenta que no puedes verificar con el hotel.</li>
<li>Te ofrecen precios muy por debajo de los publicados, con urgencia para pagar de inmediato.</li>
<li>Te piden datos completos de tu tarjeta, códigos o claves por chat, llamada o correo.</li></ul>
<h2>Recuerda</h2><p>Al reservar en nuestro motor oficial la tarjeta solo garantiza la reserva: <b>no hacemos cargos al reservar y pagas en el hotel</b>. Si ya hiciste un pago y crees que fue un fraude, contáctanos de inmediato y comunícate con tu banco.</p>`,
  },
  {
    slug: 'escnna', title: 'Prevención de la explotación sexual de niños, niñas y adolescentes (ESCNNA)', updated: 'Actualizado en diciembre de 2026',
    html: `<p>Hotel Roseliere (${EMPRESA}, RNT ${RNT}) rechaza toda forma de explotación sexual comercial de niños, niñas y adolescentes y cumple la Ley 679 de 2001 y la Ley 1336 de 2009.</p>
<p><b>Advertencia:</b> la explotación y el abuso sexual de menores de edad en Colombia son sancionados penal y administrativamente. Ingresar a una habitación con una persona menor de 18 años con fines de turismo sexual se castiga con prisión de 5 a 10 años y multa de 50 a 100 salarios mínimos mensuales; la pena aumenta hasta en la mitad si la víctima es menor de 12 años.</p>
<h2>Nuestro compromiso</h2><ul><li>Verificamos la identidad de los menores que se hospedan y su relación con el adulto responsable.</li><li>Capacitamos a nuestro equipo para prevenir y reportar casos.</li><li>Reportamos cualquier sospecha a las autoridades.</li></ul>
<p>Denuncia: Línea 141 del ICBF · Línea 123 de la Policía Nacional.</p>`,
  },
];
