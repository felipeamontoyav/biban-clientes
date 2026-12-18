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
 * Plazo: 15 días hábiles (Decreto 1074 de 2015, reclamación directa en servicios turísticos).
 */
declare(strict_types=1);
@set_time_limit(120);
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

function out(int $code, array $data): void { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, ['ok' => false, 'error' => 'Método no permitido']);

// Si el envío supera post_max_size, PHP deja $_POST vacío.
if (empty($_POST) && (int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
  out(413, ['ok' => false, 'error' => 'Los archivos adjuntos pesan demasiado. Envía máximo 5 archivos de hasta 8 MB cada uno.']);
}

$base = '/home/u165461641/domains/hotelroseliere.com/config';
$cfgFile = getenv('ROSELIERE_PQR_CONFIG') ?: "$base/pqr.php";
$cfg = is_file($cfgFile) ? (require $cfgFile) : [];
$to       = $cfg['to']        ?? 'contacto@hotelroseliere.com';
$from     = $cfg['from']      ?? 'contacto@hotelroseliere.com';
$fromName = $cfg['from_name'] ?? 'Hotel Roseliere';
$logFile  = $cfg['log']       ?? "$base/pqr-log.csv";
$filesDir = $cfg['adjuntos']  ?? "$base/pqr-adjuntos";
$plazo    = (int)($cfg['plazo_dias_habiles'] ?? 15);
$wa       = '+57 300 474 7694';

// ---------- Anti-spam ----------
if (trim((string)($_POST['website'] ?? '')) !== '') out(200, ['ok' => true, 'radicado' => 'PQR-' . date('Ymd') . '-0000']); // honeypot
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

// ---------- Radicado y fecha límite (días hábiles, festivos de Colombia) ----------
$tz = new DateTimeZone('America/Bogota');
$now = new DateTime('now', $tz);
$radicado = 'PQR-' . $now->format('Ymd') . '-' . strtoupper(bin2hex(random_bytes(2)));

function festivos_co(): array {
  return [
    // 2026
    '2026-01-01','2026-01-12','2026-03-23','2026-04-02','2026-04-03','2026-05-01','2026-05-18','2026-06-08',
    '2026-06-15','2026-06-29','2026-07-20','2026-08-07','2026-08-17','2026-10-12','2026-11-02','2026-11-16',
    '2026-12-08','2026-12-25',
    // 2027
    '2027-01-01','2027-01-11','2027-03-22','2027-03-25','2027-03-26','2027-05-01','2027-05-10','2027-05-31',
    '2027-06-07','2027-07-05','2027-07-20','2027-08-07','2027-08-16','2027-10-18','2027-11-01','2027-11-15',
    '2027-12-08','2027-12-25',
  ];
}
function dias_habiles(DateTime $desde, int $dias): DateTime {
  $d = clone $desde; $f = festivos_co(); $c = 0;
  while ($c < $dias) {
    $d->modify('+1 day');
    if ((int)$d->format('N') >= 6 || in_array($d->format('Y-m-d'), $f, true)) continue;
    $c++;
  }
  return $d;
}
$limite = dias_habiles($now, $plazo);
$meses = ['', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
$limiteTxt = (int)$limite->format('j') . ' de ' . $meses[(int)$limite->format('n')] . ' de ' . $limite->format('Y');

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

// ---------- Correo ----------
function enc(string $s): string { return '=?UTF-8?B?' . base64_encode($s) . '?='; }
/** Devuelve [encabezados de contenido, cuerpo]: texto + HTML (multipart/alternative) y, si hay, adjuntos (multipart/mixed). */
function build_body(string $text, array $files, string $html = ''): array {
  $part = function (string $type, string $data): string { return "Content-Type: $type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($data)); };
  if ($html !== '') {
    $ba = 'rsa_' . bin2hex(random_bytes(12));
    $altType = "multipart/alternative; boundary=\"$ba\"";
    $alt = "--$ba\r\n" . $part('text/plain', $text) . "--$ba\r\n" . $part('text/html', $html) . "--$ba--\r\n";
  } else {
    $altType = null; $alt = null;
  }
  if (!$files) {
    if ($alt !== null) return ["Content-Type: $altType", $alt];
    return ["Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64", chunk_split(base64_encode($text))];
  }
  $b = 'rsl_' . bin2hex(random_bytes(12));
  $body = "--$b\r\n" . ($alt !== null ? "Content-Type: $altType\r\n\r\n" . $alt : $part('text/plain', $text));
  foreach ($files as $f) {
    $data = @file_get_contents($f['path']);
    if ($data === false) continue;
    $body .= "--$b\r\nContent-Type: {$f['mime']}; name=\"{$f['name']}\"\r\nContent-Transfer-Encoding: base64\r\n"
          . "Content-Disposition: attachment; filename=\"{$f['name']}\"\r\n\r\n" . chunk_split(base64_encode($data));
  }
  $body .= "--$b--\r\n";
  return ["Content-Type: multipart/mixed; boundary=\"$b\"", $body];
}
function smtp_send(array $cfg, string $from, string $fromName, string $to, string $subject, string $text, ?string $replyTo, array $files, string $html = ''): bool {
  $host = $cfg['smtp_host'] ?? 'smtp.hostinger.com';
  $port = (int)($cfg['smtp_port'] ?? 465);
  $user = $cfg['smtp_user'] ?? $from;
  $pass = (string)($cfg['smtp_pass'] ?? '');
  $s = @stream_socket_client("ssl://$host:$port", $errno, $errstr, 20);
  if (!$s) { error_log("[roseliere-pqr] SMTP connect $errno $errstr"); return false; }
  stream_set_timeout($s, 60);
  $read = function () use ($s): string { $r = ''; while (($l = fgets($s, 515)) !== false) { $r .= $l; if (isset($l[3]) && $l[3] === ' ') break; } return $r; };
  $cmd = function (string $c, array $ok) use ($s, $read): bool { if ($c !== '') fwrite($s, $c . "\r\n"); $r = $read(); $code = (int)substr($r, 0, 3); if (!in_array($code, $ok, true)) { error_log('[roseliere-pqr] SMTP ' . (strlen($c) > 80 ? substr($c, 0, 20) . '…' : preg_replace('/AUTH.*/', 'AUTH ***', $c)) . ' -> ' . trim($r)); return false; } return true; };
  $ok = $cmd('', [220]) && $cmd('EHLO hotelroseliere.com', [250]) && $cmd('AUTH LOGIN', [334])
     && $cmd(base64_encode($user), [334]) && $cmd(base64_encode($pass), [235])
     && $cmd("MAIL FROM:<$from>", [250]) && $cmd("RCPT TO:<$to>", [250, 251]) && $cmd('DATA', [354]);
  if ($ok) {
    [$ctype, $body] = build_body($text, $files, $html);
    $msg = build_headers($from, $fromName, $to, $subject, $replyTo) . $ctype . "\r\n\r\n" . $body;
    $msg = preg_replace('/^\./m', '..', $msg);
    $ok = $cmd($msg . "\r\n.", [250]);
  }
  @fwrite($s, "QUIT\r\n"); fclose($s);
  return $ok;
}
function build_headers(string $from, string $fromName, string $to, string $subject, ?string $replyTo): string {
  $h = [
    'Date: ' . date('r'),
    'From: ' . enc($fromName) . " <$from>",
    "To: <$to>",
    'Subject: ' . enc($subject),
    'Message-ID: <' . bin2hex(random_bytes(8)) . '@hotelroseliere.com>',
    'MIME-Version: 1.0',
  ];
  if ($replyTo) $h[] = "Reply-To: <$replyTo>";
  return implode("\r\n", $h) . "\r\n";
}
function send_mail(array $cfg, string $from, string $fromName, string $to, string $subject, string $text, ?string $replyTo = null, array $files = [], string $html = ''): bool {
  if (!empty($cfg['smtp_pass'])) return smtp_send($cfg, $from, $fromName, $to, $subject, $text, $replyTo, $files, $html);
  [$ctype, $body] = build_body($text, $files, $html);
  $headers = 'From: ' . enc($fromName) . " <$from>\r\nMIME-Version: 1.0\r\n" . $ctype;
  if ($replyTo) $headers .= "\r\nReply-To: <$replyTo>";
  return @mail($to, enc($subject), $body, $headers, '-f' . $from);
}

// ---------- Plantilla HTML con la identidad del hotel (tablas y estilos en línea para clientes de correo) ----------
function e(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
function e_nl(string $s): string { return nl2br(e($s), false); }
const RH_AMATISTA = '#441d70';
const RH_CREMA = '#efe1c3';
const RH_TINTA = '#1e1529';
const RH_AZUL = '#3b5c75';
const RH_SERIF = "'Playfair Display',Georgia,'Times New Roman',serif";
const RH_SANS = "Montserrat,Arial,Helvetica,sans-serif";
function mail_rows(array $rows): string {
  $h = '';
  foreach ($rows as $label => $value) {
    if ($value === null) continue;
    $h .= '<tr><td style="padding:9px 0;border-bottom:1px solid #efe6d4;width:38%;vertical-align:top;font-family:' . RH_SANS . ';font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:' . RH_AZUL . '">' . e($label) . '</td>'
       . '<td style="padding:9px 0 9px 12px;border-bottom:1px solid #efe6d4;vertical-align:top;font-family:' . RH_SANS . ';font-size:14px;line-height:1.5;color:' . RH_TINTA . '">' . $value . '</td></tr>';
  }
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 8px">' . $h . '</table>';
}
function mail_block(string $title, string $bodyHtml): string {
  return '<p style="margin:22px 0 8px;font-family:' . RH_SANS . ';font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:' . RH_AZUL . '">' . e($title) . '</p>'
       . '<div style="padding:14px 16px;background:#f7f3ec;border-left:3px solid ' . RH_AMATISTA . ';font-family:' . RH_SANS . ';font-size:14px;line-height:1.6;color:' . RH_TINTA . '">' . $bodyHtml . '</div>';
}
function mail_button(string $href, string $label): string {
  return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 0"><tr><td style="background:' . RH_AMATISTA . '">'
       . '<a href="' . e($href) . '" style="display:inline-block;padding:13px 26px;font-family:' . RH_SANS . ';font-size:14px;font-weight:600;letter-spacing:.04em;color:#ffffff;text-decoration:none">' . e($label) . '</a></td></tr></table>';
}
function mail_layout(string $preheader, string $kicker, string $title, string $intro, string $boxLabel, string $boxValue, string $boxSub, string $content): string {
  $logo = 'https://hotelroseliere.com/assets/marca/email/logo-email.png'; // mismo trazo del logo del sitio (src/data/logo.ts), 600×158 sobre amatista
  return '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>' . e($title) . '</title></head>'
   . '<body style="margin:0;padding:0;background:#f6f1e8">'
   . '<div style="display:none;max-height:0;overflow:hidden;opacity:0">' . e($preheader) . '</div>'
   . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f6f1e8"><tr><td align="center" style="padding:24px 12px">'
   . '<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e3d6bb">'
   // Encabezado amatista con logo
   . '<tr><td style="background:' . RH_AMATISTA . ';padding:26px 32px"><a href="https://hotelroseliere.com" style="text-decoration:none"><img src="' . $logo . '" width="200" height="53" alt="Hotel Roseliere" style="display:block;border:0;width:200px;max-width:100%;height:auto;color:#ffffff;font-family:' . RH_SERIF . ';font-size:22px"></a></td></tr>'
   . '<tr><td style="height:4px;background:' . RH_CREMA . ';font-size:0;line-height:0">&nbsp;</td></tr>'
   // Cuerpo
   . '<tr><td style="padding:32px 32px 8px">'
   . '<p style="margin:0 0 10px;font-family:' . RH_SANS . ';font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#6b3fa0">' . e($kicker) . '</p>'
   . '<h1 style="margin:0 0 14px;font-family:' . RH_SERIF . ';font-size:28px;line-height:1.2;font-weight:400;color:' . RH_AMATISTA . '">' . e($title) . '</h1>'
   . '<p style="margin:0 0 22px;font-family:' . RH_SANS . ';font-size:15px;line-height:1.6;color:' . RH_TINTA . '">' . $intro . '</p>'
   // Recuadro del radicado
   . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:' . RH_CREMA . '"><tr><td style="padding:18px 20px">'
   . '<p style="margin:0;font-family:' . RH_SANS . ';font-size:10.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:' . RH_AZUL . '">' . e($boxLabel) . '</p>'
   . '<p style="margin:4px 0 6px;font-family:' . RH_SERIF . ';font-size:26px;line-height:1.2;color:' . RH_AMATISTA . '">' . e($boxValue) . '</p>'
   . '<p style="margin:0;font-family:' . RH_SANS . ';font-size:13.5px;line-height:1.5;color:' . RH_TINTA . '">' . $boxSub . '</p>'
   . '</td></tr></table>'
   . '<div style="height:18px;line-height:18px;font-size:0">&nbsp;</div>'
   . $content
   . '</td></tr>'
   // Pie
   . '<tr><td style="padding:28px 32px 0"><div style="border-top:1px solid #efe6d4;font-size:0;line-height:0">&nbsp;</div></td></tr>'
   . '<tr><td style="background:' . RH_TINTA . ';padding:24px 32px">'
   . '<p style="margin:0 0 6px;font-family:' . RH_SERIF . ';font-size:17px;color:' . RH_CREMA . '">Hotel Roseliere</p>'
   . '<p style="margin:0;font-family:' . RH_SANS . ';font-size:12.5px;line-height:1.7;color:#d8d2df">Cl. 30 #24-38, Cañaveral, Floridablanca, Santander<br>'
   . 'WhatsApp <a href="https://wa.me/573004747694" style="color:#ffffff;text-decoration:underline">+57 300 474 7694</a> · '
   . '<a href="https://hotelroseliere.com" style="color:#ffffff;text-decoration:underline">hotelroseliere.com</a> · '
   . '<a href="https://www.instagram.com/hotel.roseliere/" style="color:#ffffff;text-decoration:underline">Instagram</a></p>'
   . '</td></tr>'
   . '</table>'
   . '<p style="margin:14px 0 0;font-family:' . RH_SANS . ';font-size:11px;line-height:1.5;color:#8a8494">Tratamos tus datos según nuestra <a href="https://hotelroseliere.com/legal/politica-de-privacidad/" style="color:#8a8494">política de privacidad</a> (Ley 1581 de 2012).</p>'
   . '</td></tr></table></body></html>';
}

$doc = $docTipo !== '' || $docNum !== '' ? trim("$docTipo $docNum") : '—';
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

if (!$okHotel) {
  error_log("[roseliere-pqr] no se pudo enviar $radicado al hotel");
  // Quedó guardada en el registro; igual se confirma al cliente para no perder el caso.
}
out(200, ['ok' => true, 'radicado' => $radicado, 'tipo' => $tipo, 'vence' => $limiteTxt, 'canal' => $canal]);

