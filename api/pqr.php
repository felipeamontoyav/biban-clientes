<?php
/**
 * PQR de Hotel Roseliere: recibe el formulario de /pqr/ y lo envía por correo.
 * - Al hotel (config 'to'), con Reply-To del cliente y los adjuntos.
 * - Al cliente, acuse con su número de radicado, copia de lo enviado y fecha límite de respuesta.
 * Envío: SMTP de Hostinger si config 'smtp_pass' tiene valor; si no, mail() del servidor.
 * La configuración (y la contraseña SMTP) vive FUERA de la web:
 *   /home/u165461641/domains/hotelroseliere.com/config/pqr.php
 * Copia de cada PQR: /home/u165461641/domains/hotelroseliere.com/config/pqr-log.csv (estado de correos: pqr-envios.csv)
 * Adjuntos (fuera de la web): /home/u165461641/domains/hotelroseliere.com/config/pqr-adjuntos/<radicado>/
 * Base de datos (MySQL, credenciales en config/pqr-db.php): cada PQR con radicado consecutivo HR-PQR-AAAA-NNNNN; se gestiona en /pqr-admin/.
 * Plazo: 15 días hábiles (Decreto 1074 de 2015, reclamación directa en servicios turísticos).
 */
declare(strict_types=1);
@set_time_limit(120);
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

require __DIR__ . '/pqr-lib.php';

function out(int $code, array $data): void { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, ['ok' => false, 'error' => 'Método no permitido']);

// Si el envío supera post_max_size, PHP deja $_POST vacío.
if (empty($_POST) && (int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
  out(413, ['ok' => false, 'error' => 'Los archivos adjuntos pesan demasiado. Envía máximo 5 archivos de hasta 8 MB cada uno.']);
}

$cfg      = pqr_cfg();
$to       = $cfg['to'];
$from     = $cfg['from'];
$fromName = $cfg['from_name'];
$logFile  = $cfg['log'];
$filesDir = $cfg['adjuntos'];
$plazo    = (int)$cfg['plazo_dias_habiles'];
$wa       = '+57 300 474 7694';

// ---------- Anti-spam ----------
if (trim((string)($_POST['website'] ?? '')) !== '') out(200, ['ok' => true, 'radicado' => 'HR-PQR-' . date('Y') . '-00000']); // honeypot
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$rlDir = sys_get_temp_dir() . '/roseliere_pqr';
if (!is_dir($rlDir)) @mkdir($rlDir, 0700, true);
$rlFile = $rlDir . '/' . md5($ip);
$hits = array_filter(array_map('intval', @file($rlFile, FILE_IGNORE_NEW_LINES) ?: []), fn($t) => $t > time() - 3600);
if (count($hits) >= 5) out(429, ['ok' => false, 'error' => "Recibimos varias solicitudes desde tu conexión. Inténtalo más tarde o escríbenos al WhatsApp $wa."]);

// ---------- Validación ----------
function field(string $k, int $max): string {
  $v = trim((string)($_POST[$k] ?? ''));
  $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
  return mb_substr($v, 0, $max);
}
$nombre    = field('nombre', 120);
$email     = field('email', 160);
$tel       = field('telefono', 30);
$docTipo   = field('doc_tipo', 30);
$docNum    = preg_replace('/[^0-9A-Za-z.\-]/', '', field('doc_num', 30)) ?? '';
$tipo      = field('tipo', 30);
$area      = field('area', 60);
$fecha     = field('fecha', 10);
$reserva   = field('reserva', 60);
$mensaje   = field('mensaje', 4000);
$solucion  = field('solucion', 1500);
$canal     = field('canal', 20);
$origen    = field('origen', 200);
$acepto    = !empty($_POST['acepto']);

$tipos  = ['Petición', 'Queja', 'Reclamo', 'Sugerencia', 'Felicitación'];
$areas  = ['Hospedaje / habitación', 'Recepción y reservas', 'Restaurante Vértigo / Sky Bar', 'Spa / piscina', 'Eventos y salones', 'Otro'];
$docs   = ['Cédula de ciudadanía', 'Cédula de extranjería', 'Pasaporte', 'NIT', 'Otro'];
$canales = ['Correo', 'WhatsApp'];
if ($nombre === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !in_array($tipo, $tipos, true) || !in_array($area, $areas, true) || mb_strlen($mensaje) < 15) {
  out(422, ['ok' => false, 'error' => 'Revisa los campos obligatorios: nombre, correo válido, tipo, área y una descripción de al menos 15 caracteres.']);
}
if (!$acepto) out(422, ['ok' => false, 'error' => 'Debes autorizar el tratamiento de datos para radicar la PQR.']);
if ($docTipo !== '' && !in_array($docTipo, $docs, true)) $docTipo = '';
if (!in_array($canal, $canales, true)) $canal = 'Correo';
if ($canal === 'WhatsApp' && $tel === '') out(422, ['ok' => false, 'error' => 'Para responderte por WhatsApp necesitamos tu número de teléfono.']);
if ($fecha !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $fecha)) $fecha = '';
$nombre = str_replace(["\r", "\n"], ' ', $nombre);

// ---------- Adjuntos (opcionales): fotos y PDF ----------
const MAX_FILES = 5;
const MAX_FILE_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 20 * 1024 * 1024;
$allowed = [
  'image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp',
  'image/heic' => 'heic', 'image/heif' => 'heif', 'application/pdf' => 'pdf',
];
$uploads = [];
if (!empty($_FILES['adjuntos']) && is_array($_FILES['adjuntos']['name'])) {
  $n = count($_FILES['adjuntos']['name']);
  $total = 0;
  $finfo = new finfo(FILEINFO_MIME_TYPE);
  for ($i = 0; $i < $n; $i++) {
    $err = (int)$_FILES['adjuntos']['error'][$i];
    if ($err === UPLOAD_ERR_NO_FILE) continue;
    $orig = mb_substr(basename((string)$_FILES['adjuntos']['name'][$i]), 0, 120);
    if ($err === UPLOAD_ERR_INI_SIZE || $err === UPLOAD_ERR_FORM_SIZE) out(413, ['ok' => false, 'error' => "El archivo «{$orig}» pesa más de 8 MB."]);
    if ($err !== UPLOAD_ERR_OK) out(422, ['ok' => false, 'error' => "No pudimos recibir el archivo «{$orig}». Inténtalo de nuevo."]);
    if (count($uploads) >= MAX_FILES) out(422, ['ok' => false, 'error' => 'Puedes adjuntar máximo 5 archivos.']);
    $tmp = (string)$_FILES['adjuntos']['tmp_name'][$i];
    if (!is_uploaded_file($tmp)) continue;
    $size = (int)filesize($tmp);
    if ($size > MAX_FILE_BYTES) out(413, ['ok' => false, 'error' => "El archivo «{$orig}» pesa más de 8 MB."]);
    $total += $size;
    if ($total > MAX_TOTAL_BYTES) out(413, ['ok' => false, 'error' => 'Entre todos, los adjuntos no pueden pasar de 20 MB.']);
    $mime = (string)$finfo->file($tmp);
    // Algunos servidores reconocen HEIC como application/octet-stream: se acepta solo si la extensión lo dice.
    if ($mime === 'application/octet-stream' && preg_match('/\.(heic|heif)$/i', $orig)) $mime = 'image/heic';
    if (!isset($allowed[$mime])) out(422, ['ok' => false, 'error' => "«{$orig}» no es un formato permitido. Usa fotos (JPG, PNG, WEBP, HEIC) o PDF."]);
    $uploads[] = ['tmp' => $tmp, 'mime' => $mime, 'ext' => $allowed[$mime], 'orig' => $orig, 'size' => $size];
  }
}
$hits[] = time(); @file_put_contents($rlFile, implode("\n", $hits), LOCK_EX);

// ---------- Radicado consecutivo y fecha límite (días hábiles, festivos de Colombia) ----------
$tz = tz();
$now = new DateTime('now', $tz);
$limite = dias_habiles($now, $plazo);
$meses = PQR_MESES;
$limiteTxt = fecha_larga($limite);
$doc = $docTipo !== '' || $docNum !== '' ? trim("$docTipo $docNum") : '—';

// Se guarda en la base de datos; si la base falla, la PQR igual se recibe (queda en el CSV y el panel la importa después).
$pdo = null; $pqrId = null;
try {
  $pdo = db();
  $pdo->beginTransaction();
  [$anio, $consec, $radicado] = siguiente_radicado($pdo, $now);
  $pdo->prepare('INSERT INTO pqr (radicado, anio, consecutivo, creada, vence, tipo, area, nombre, documento, email, telefono, canal, fecha_visita, reserva, origen, mensaje, solucion, actualizada)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())')
      ->execute([$radicado, $anio, $consec, $now->format('Y-m-d H:i:s'), $limite->format('Y-m-d'), $tipo, $area, $nombre,
                 $doc === '—' ? '' : $doc, $email, $tel, $canal, $fecha !== '' ? $fecha : null, $reserva, $origen, $mensaje, $solucion]);
  $pqrId = (int)$pdo->lastInsertId();
  historial($pdo, $pqrId, $email, 'Radicada', 'Recibida desde hotelroseliere.com/pqr');
  $pdo->commit();
} catch (Throwable $ex) {
  if ($pdo && $pdo->inTransaction()) $pdo->rollBack();
  error_log('[roseliere-pqr] base de datos: ' . $ex->getMessage());
  $pdo = null; $pqrId = null;
  $radicado = sprintf('HR-PQR-%s-R%s', $now->format('Y'), strtoupper(bin2hex(random_bytes(2))));
}


// ---------- Guardar adjuntos fuera de la web ----------
$saved = [];
if ($uploads) {
  $dir = $filesDir . '/' . $radicado;
  if (!is_dir($dir)) @mkdir($dir, 0700, true);
  foreach ($uploads as $k => $u) {
    $name = sprintf('%02d.%s', $k + 1, $u['ext']);
    if (@move_uploaded_file($u['tmp'], "$dir/$name")) {
      @chmod("$dir/$name", 0600);
      $saved[] = ['path' => "$dir/$name", 'name' => $radicado . '-' . $name, 'mime' => $u['mime'], 'orig' => $u['orig'], 'size' => $u['size']];
    }
  }
}
$listaAdj = $saved ? implode("\n", array_map(fn($s) => '- ' . $s['orig'] . ' (' . max(1, (int)round($s['size'] / 1024)) . ' KB)', $saved)) : '—';
if ($pdo && $pqrId && $saved) {
  try {
    $ia = $pdo->prepare('INSERT INTO pqr_adjuntos (pqr_id, archivo, nombre_original, mime, bytes) VALUES (?, ?, ?, ?, ?)');
    foreach ($saved as $sv) $ia->execute([$pqrId, basename($sv['path']), $sv['orig'], $sv['mime'], $sv['size']]);
  } catch (Throwable $ex) { error_log('[roseliere-pqr] adjuntos en base: ' . $ex->getMessage()); }
}


$datos = "Tipo: $tipo\nÁrea: $area\n"
  . "Nombre: $nombre\nDocumento: $doc\nCorreo: $email\nTeléfono / WhatsApp: " . ($tel ?: '—') . "\n"
  . "Respuesta preferida por: $canal\n"
  . "Fecha de la visita: " . ($fecha ?: '—') . "\nNúmero de reserva: " . ($reserva ?: '—') . "\n\n"
  . "Descripción del caso:\n$mensaje\n\n"
  . "Solución que espera:\n" . ($solucion ?: '—') . "\n\n"
  . "Adjuntos:\n$listaAdj\n";

// ---------- Registro (respaldo y seguimiento de plazos): se guarda ANTES de enviar correos ----------
$isNew = !is_file($logFile);
if ($fh = @fopen($logFile, 'a')) {
  if (flock($fh, LOCK_EX)) {
    if ($isNew) fputcsv($fh, ['fecha_radicado', 'radicado', 'vence', 'tipo', 'area', 'nombre', 'documento', 'email', 'telefono', 'canal_respuesta', 'fecha_visita', 'reserva', 'origen', 'mensaje', 'solucion_esperada', 'adjuntos']);
    fputcsv($fh, [$now->format('Y-m-d H:i'), $radicado, $limite->format('Y-m-d'), $tipo, $area, $nombre, $doc, $email, $tel, $canal, $fecha, $reserva, $origen, $mensaje, $solucion, count($saved)]);
    flock($fh, LOCK_UN);
  }
  fclose($fh);
  @chmod($logFile, 0600);
}

$hotelBody = "Nueva PQR radicada desde hotelroseliere.com/pqr\n\n"
  . "Radicado: $radicado\nRecibida: " . $now->format('Y-m-d H:i') . " (hora Colombia)\n"
  . "RESPONDER A MÁS TARDAR: $limiteTxt ($plazo días hábiles)\n\n"
  . $datos
  . "\nOrigen: " . ($origen ?: 'directo') . "\n\n"
  . "— Responde este correo para contestarle directamente al cliente. La respuesta debe resolver el fondo del caso.\n"
  . "— Si el caso incluye datos de salud u otra información sensible, compártelo solo con quien lo gestiona.\n";
$fechaTxt = $fecha !== '' && ($fd = DateTime::createFromFormat('!Y-m-d', $fecha, $tz)) ? (int)$fd->format('j') . ' de ' . $meses[(int)$fd->format('n')] . ' de ' . $fd->format('Y') : null;
$telDigits = preg_replace('/\D/', '', $tel) ?? '';
if ($telDigits !== '' && strlen($telDigits) === 10 && $telDigits[0] === '3') $telDigits = '57' . $telDigits;
$adjHtml = $saved ? implode('<br>', array_map(fn($s) => '📎 ' . e($s['orig']) . ' <span style="color:' . RH_AZUL . '">(' . max(1, (int)round($s['size'] / 1024)) . ' KB)</span>', $saved)) : null;
$rowsCaso = [
  'Tipo' => e($tipo),
  'Área' => e($area),
  'Fecha de la visita' => $fechaTxt ? e($fechaTxt) : null,
  'Número de reserva' => $reserva !== '' ? e($reserva) : null,
];
$rowsPersona = [
  'Nombre' => e($nombre),
  'Documento' => $doc !== '—' ? e($doc) : null,
  'Correo' => '<a href="mailto:' . e($email) . '" style="color:' . RH_AMATISTA . '">' . e($email) . '</a>',
  'Teléfono / WhatsApp' => $tel !== '' ? e($tel) : null,
  'Responder por' => e($canal),
];
$casoBase = mail_block('Descripción del caso', e_nl($mensaje))
  . ($solucion !== '' ? mail_block('Solución que espera', e_nl($solucion)) : '');
$casoHotel = $casoBase . ($adjHtml ? mail_block('Adjuntos (vienen en este correo)', $adjHtml) : '');
$casoCliente = $casoBase . ($adjHtml ? mail_block('Archivos que adjuntaste', $adjHtml) : '');
$nombreCorto = explode(' ', $nombre)[0] ?: $nombre;

$hotelHtml = mail_layout(
  "$tipo de $nombre · responder a más tardar el $limiteTxt",
  "Nueva PQR · $tipo",
  "$nombre radicó una solicitud",
  'Llegó una nueva solicitud desde <a href="https://hotelroseliere.com/pqr/" style="color:' . RH_AMATISTA . '">hotelroseliere.com/pqr</a>. Responde este correo para contestarle directamente al cliente.',
  'Número de radicado',
  $radicado,
  '<b>Responder a más tardar el ' . e($limiteTxt) . '</b> (' . $plazo . ' días hábiles) · recibida el ' . e($now->format('Y-m-d H:i')) . ' (hora Colombia)',
  mail_rows($rowsCaso + $rowsPersona + ['Origen' => e($origen ?: 'directo')])
  . $casoHotel
  . ($canal === 'WhatsApp' && $telDigits !== ''
      ? mail_button('https://wa.me/' . $telDigits . '?text=' . rawurlencode("Hola, $nombre. Te escribimos de Hotel Roseliere sobre tu PQR $radicado."), 'Responder por WhatsApp')
      : mail_button('mailto:' . $email . '?subject=' . rawurlencode("Respuesta a tu PQR $radicado · Hotel Roseliere"), 'Responder por correo'))
  . ($pqrId ? '<p style="margin:14px 0 0;font-family:' . RH_SANS . ';font-size:13.5px;line-height:1.6;color:' . RH_TINTA . '">Registra el trámite y la respuesta en el <a href="https://hotelroseliere.com/pqr-admin/?id=' . $pqrId . '" style="color:' . RH_AMATISTA . ';font-weight:600">panel de PQR</a>.</p>' : '')
  . '<p style="margin:22px 0 0;font-family:' . RH_SANS . ';font-size:12.5px;line-height:1.6;color:' . RH_AZUL . '">La respuesta debe resolver el fondo del caso. Si incluye datos de salud u otra información sensible, compártelo solo con quien lo gestiona.</p>'
);

$clientHtml = mail_layout(
  "Tu número de radicado es $radicado. Te respondemos a más tardar el $limiteTxt.",
  'PQR recibida',
  "Hola, $nombreCorto",
  'Recibimos tu solicitud en Hotel Roseliere. Gracias por tomarte el tiempo de escribirnos: tu mensaje nos ayuda a mejorar.',
  'Tu número de radicado',
  $radicado,
  'Te responderemos a más tardar el <b>' . e($limiteTxt) . '</b> (' . $plazo . ' días hábiles) por ' . ($canal === 'WhatsApp' ? 'WhatsApp al ' . e($tel) : 'este correo') . '.',
  '<p style="margin:0 0 6px;font-family:' . RH_SANS . ';font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:' . RH_AZUL . '">Copia de lo que nos enviaste</p>'
  . mail_rows($rowsCaso + $rowsPersona)
  . $casoCliente
  . mail_button('https://wa.me/573004747694?text=' . rawurlencode("Hola, tengo una consulta sobre mi PQR $radicado."), '¿Algo urgente? Escríbenos por WhatsApp')
  . '<p style="margin:22px 0 0;font-family:' . RH_SANS . ';font-size:12.5px;line-height:1.6;color:' . RH_AZUL . '">Si al recibir nuestra respuesta no estás conforme, puedes acudir a la <a href="https://www.sic.gov.co" style="color:' . RH_AZUL . '">Superintendencia de Industria y Comercio</a>.</p>'
);

$okHotel = send_mail($cfg, $from, $fromName . ' · PQR', $to, "[$radicado] $tipo · $area · $nombre · vence $limiteTxt", $hotelBody, $email, $saved, $hotelHtml);

$clientBody = "Hola, $nombre:\n\n"
  . "Recibimos tu solicitud en Hotel Roseliere.\n\n"
  . "Número de radicado: $radicado\n"
  . "Fecha de recibido: " . $now->format('Y-m-d H:i') . " (hora Colombia)\n"
  . "Te responderemos a más tardar el $limiteTxt ($plazo días hábiles), por $canal" . ($canal === 'WhatsApp' ? " al $tel" : " a este correo") . ".\n\n"
  . "Copia de lo que nos enviaste:\n\n$datos\n"
  . "Si necesitas algo urgente, escríbenos al WhatsApp $wa e indica tu número de radicado.\n"
  . "Si al recibir nuestra respuesta no estás conforme, puedes acudir a la Superintendencia de Industria y Comercio (www.sic.gov.co).\n\n"
  . "Gracias por ayudarnos a mejorar,\nEquipo Hotel Roseliere\nCl. 30 #24-38, Cañaveral, Floridablanca\nhttps://hotelroseliere.com\n";
$okClient = send_mail($cfg, $from, $fromName, $email, "Recibimos tu PQR · Radicado $radicado", $clientBody, $to, [], $clientHtml);

// Estado de los correos de cada radicado (pqr-envios.csv, junto al registro)
$envFile = dirname($logFile) . '/pqr-envios.csv';
$newEnv = !is_file($envFile);
if ($fh = @fopen($envFile, 'a')) {
  if (flock($fh, LOCK_EX)) {
    if ($newEnv) fputcsv($fh, ['fecha', 'radicado', 'correo_hotel', 'correo_cliente']);
    fputcsv($fh, [$now->format('Y-m-d H:i'), $radicado, $okHotel ? 'enviado' : 'FALLÓ', $okClient ? 'enviado' : 'FALLÓ']);
    flock($fh, LOCK_UN);
  }
  fclose($fh);
  @chmod($envFile, 0600);
}

if ($pdo && $pqrId) {
  try { $pdo->prepare('UPDATE pqr SET correo_hotel = ?, correo_cliente = ? WHERE id = ?')->execute([$okHotel ? 1 : 0, $okClient ? 1 : 0, $pqrId]); }
  catch (Throwable $ex) { error_log('[roseliere-pqr] estado de correos en base: ' . $ex->getMessage()); }
}

if (!$okHotel) {
  error_log("[roseliere-pqr] no se pudo enviar $radicado al hotel");
  // Quedó guardada en el registro; igual se confirma al cliente para no perder el caso.
}
out(200, ['ok' => true, 'radicado' => $radicado, 'tipo' => $tipo, 'vence' => $limiteTxt, 'canal' => $canal]);

