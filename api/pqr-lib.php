<?php
/**
 * Funciones compartidas de las PQR de Hotel Roseliere (formulario /api/pqr.php y panel /pqr-admin/).
 * No se abre directamente desde el navegador.
 */
declare(strict_types=1);
if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === realpath(__FILE__)) { http_response_code(404); exit; }

const PQR_BASE = '/home/u165461641/domains/hotelroseliere.com/config';
const PQR_ESTADOS = ['Radicada', 'En trámite', 'Respondida', 'Cerrada'];
const PQR_MESES = ['', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function pqr_cfg(): array {
  static $cfg = null;
  if ($cfg !== null) return $cfg;
  $f = getenv('ROSELIERE_PQR_CONFIG') ?: PQR_BASE . '/pqr.php';
  $cfg = is_file($f) ? (require $f) : [];
  $cfg += [
    'to' => 'contacto@hotelroseliere.com', 'from' => 'contacto@hotelroseliere.com', 'from_name' => 'Hotel Roseliere',
    'log' => PQR_BASE . '/pqr-log.csv', 'adjuntos' => PQR_BASE . '/pqr-adjuntos', 'plazo_dias_habiles' => 15,
  ];
  return $cfg;
}
function pqr_dbcfg(): array {
  static $c = null;
  if ($c !== null) return $c;
  $f = getenv('ROSELIERE_PQR_DB') ?: PQR_BASE . '/pqr-db.php';
  $c = is_file($f) ? (require $f) : [];
  return $c;
}

function tz(): DateTimeZone { static $t = null; return $t ??= new DateTimeZone('America/Bogota'); }
function fecha_larga(DateTimeInterface $d): string { return (int)$d->format('j') . ' de ' . PQR_MESES[(int)$d->format('n')] . ' de ' . $d->format('Y'); }

// ---------- Base de datos (MySQL de Hostinger). Las tablas se crean solas la primera vez. ----------
function db(): PDO {
  static $pdo = null;
  if ($pdo) return $pdo;
  $c = pqr_dbcfg();
  if (empty($c['name'])) throw new RuntimeException('Sin configuración de base de datos');
  $dsn = !empty($c['dsn']) ? $c['dsn'] : 'mysql:host=' . ($c['host'] ?? 'localhost') . ';dbname=' . $c['name'] . ';charset=utf8mb4';
  $pdo = new PDO($dsn, $c['user'] ?? null, $c['pass'] ?? null, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false,
  ]);
  $pdo->exec("SET time_zone = '-05:00'");
  db_schema($pdo);
  return $pdo;
}
function db_schema(PDO $pdo): void {
  $pdo->exec("CREATE TABLE IF NOT EXISTS pqr (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    radicado VARCHAR(30) NOT NULL UNIQUE,
    anio SMALLINT UNSIGNED NULL,
    consecutivo INT UNSIGNED NULL,
    creada DATETIME NOT NULL,
    vence DATE NOT NULL,
    tipo VARCHAR(30) NOT NULL,
    area VARCHAR(60) NOT NULL,
    nombre VARCHAR(120) NOT NULL,
    documento VARCHAR(70) NOT NULL DEFAULT '',
    email VARCHAR(160) NOT NULL,
    telefono VARCHAR(30) NOT NULL DEFAULT '',
    canal VARCHAR(20) NOT NULL DEFAULT 'Correo',
    fecha_visita DATE NULL,
    reserva VARCHAR(60) NOT NULL DEFAULT '',
    origen VARCHAR(200) NOT NULL DEFAULT '',
    mensaje TEXT NOT NULL,
    solucion TEXT NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'Radicada',
    responsable VARCHAR(120) NOT NULL DEFAULT '',
    respuesta TEXT NULL,
    respondida DATETIME NULL,
    cerrada DATETIME NULL,
    correo_hotel TINYINT NULL,
    correo_cliente TINYINT NULL,
    actualizada DATETIME NULL,
    UNIQUE KEY anio_consecutivo (anio, consecutivo),
    KEY estado_vence (estado, vence)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
  $pdo->exec("CREATE TABLE IF NOT EXISTS pqr_adjuntos (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pqr_id INT UNSIGNED NOT NULL,
    archivo VARCHAR(255) NOT NULL,
    nombre_original VARCHAR(160) NOT NULL,
    mime VARCHAR(60) NOT NULL,
    bytes INT UNSIGNED NOT NULL,
    KEY pqr_id (pqr_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
  $pdo->exec("CREATE TABLE IF NOT EXISTS pqr_historial (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pqr_id INT UNSIGNED NOT NULL,
    fecha DATETIME NOT NULL,
    autor VARCHAR(160) NOT NULL,
    accion VARCHAR(40) NOT NULL,
    detalle TEXT NULL,
    KEY pqr_id (pqr_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
  $pdo->exec("CREATE TABLE IF NOT EXISTS pqr_contador (
    anio SMALLINT UNSIGNED PRIMARY KEY,
    ultimo INT UNSIGNED NOT NULL
  ) ENGINE=InnoDB");
  $pdo->exec("CREATE TABLE IF NOT EXISTS pqr_acceso (
    token_hash CHAR(64) PRIMARY KEY,
    email VARCHAR(160) NOT NULL,
    expira DATETIME NOT NULL,
    usado TINYINT NOT NULL DEFAULT 0,
    ip VARCHAR(45) NOT NULL DEFAULT '',
    creado DATETIME NOT NULL
  ) ENGINE=InnoDB");
}

/** Reserva el siguiente consecutivo del año (dentro de la transacción abierta) y devuelve [anio, n, radicado]. */
function siguiente_radicado(PDO $pdo, DateTimeInterface $now): array {
  $anio = (int)$now->format('Y');
  $pdo->prepare('INSERT IGNORE INTO pqr_contador (anio, ultimo) VALUES (?, 0)')->execute([$anio]);
  $st = $pdo->prepare('SELECT ultimo FROM pqr_contador WHERE anio = ? FOR UPDATE');
  $st->execute([$anio]);
  $n = (int)$st->fetchColumn() + 1;
  $pdo->prepare('UPDATE pqr_contador SET ultimo = ? WHERE anio = ?')->execute([$n, $anio]);
  return [$anio, $n, sprintf('HR-PQR-%d-%05d', $anio, $n)];
}

function historial(PDO $pdo, int $id, string $autor, string $accion, ?string $detalle = null): void {
  $pdo->prepare('INSERT INTO pqr_historial (pqr_id, fecha, autor, accion, detalle) VALUES (?, NOW(), ?, ?, ?)')
      ->execute([$id, $autor, $accion, $detalle]);
}

/** Pasa a la base las PQR que solo están en el registro CSV (las de antes de la base o las de una caída). */
function sincronizar_csv(PDO $pdo): int {
  $f = pqr_cfg()['log'];
  if (!is_file($f) || !($fh = @fopen($f, 'r'))) return 0;
  $head = fgetcsv($fh, 0, ',', '"', '');
  if (!$head) { fclose($fh); return 0; }
  $envios = [];
  $ef = dirname($f) . '/pqr-envios.csv';
  if (is_file($ef) && ($eh = @fopen($ef, 'r'))) {
    fgetcsv($eh, 0, ',', '"', '');
    while (($r = fgetcsv($eh, 0, ',', '"', '')) !== false) if (isset($r[3])) $envios[$r[1]] = [$r[2] === 'enviado' ? 1 : 0, $r[3] === 'enviado' ? 1 : 0];
    fclose($eh);
  }
  $existe = $pdo->prepare('SELECT 1 FROM pqr WHERE radicado = ?');
  $ins = $pdo->prepare('INSERT INTO pqr (radicado, creada, vence, tipo, area, nombre, documento, email, telefono, canal, fecha_visita, reserva, origen, mensaje, solucion, correo_hotel, correo_cliente, actualizada)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())');
  $n = 0;
  while (($r = fgetcsv($fh, 0, ',', '"', '')) !== false) {
    if (count($r) < count($head)) continue;
    $row = array_combine($head, array_slice($r, 0, count($head)));
    $rad = $row['radicado'] ?? '';
    if ($rad === '') continue;
    $existe->execute([$rad]);
    if ($existe->fetchColumn()) continue;
    $env = $envios[$rad] ?? [null, null];
    $ins->execute([
      $rad, $row['fecha_radicado'] . ':00', $row['vence'], $row['tipo'], $row['area'], $row['nombre'],
      ($row['documento'] ?? '') === '—' ? '' : (string)($row['documento'] ?? ''), $row['email'], $row['telefono'] ?? '', $row['canal_respuesta'] ?? 'Correo',
      preg_match('/^\d{4}-\d{2}-\d{2}$/', $row['fecha_visita'] ?? '') ? $row['fecha_visita'] : null,
      $row['reserva'] ?? '', $row['origen'] ?? '', $row['mensaje'] ?? '', $row['solucion_esperada'] ?? '', $env[0], $env[1],
    ]);
    $id = (int)$pdo->lastInsertId();
    // Adjuntos que estén en su carpeta
    $dir = pqr_cfg()['adjuntos'] . '/' . $rad;
    if (is_dir($dir)) {
      $finfo = new finfo(FILEINFO_MIME_TYPE);
      foreach (glob($dir . '/*') ?: [] as $p) {
        $pdo->prepare('INSERT INTO pqr_adjuntos (pqr_id, archivo, nombre_original, mime, bytes) VALUES (?, ?, ?, ?, ?)')
            ->execute([$id, basename($p), basename($p), (string)$finfo->file($p), (int)filesize($p)]);
      }
    }
    historial($pdo, $id, 'sistema', 'Importada', 'Registro tomado del respaldo CSV.');
    $n++;
  }
  fclose($fh);
  return $n;
}

// ---------- Días hábiles (festivos de Colombia) ----------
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
    // 2028
    '2028-01-01','2028-01-10','2028-03-20','2028-04-13','2028-04-14','2028-05-01','2028-05-29','2028-06-19',
    '2028-06-26','2028-07-03','2028-07-20','2028-08-07','2028-08-21','2028-10-16','2028-11-06','2028-11-13',
    '2028-12-08','2028-12-25',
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
}/** Días hábiles que faltan desde hoy hasta $vence (0 = vence hoy; negativo = vencida hace N días hábiles). */
function habiles_restantes(DateTimeInterface $hoy, DateTimeInterface $vence): int {
  $a = DateTime::createFromFormat('!Y-m-d', $hoy->format('Y-m-d'), tz());
  $b = DateTime::createFromFormat('!Y-m-d', $vence->format('Y-m-d'), tz());
  if ($a == $b) return 0;
  $f = festivos_co(); $sign = $a < $b ? 1 : -1; $n = 0;
  [$x, $y] = $sign > 0 ? [$a, $b] : [$b, $a];
  while ($x < $y) {
    $x->modify('+1 day');
    if ((int)$x->format('N') >= 6 || in_array($x->format('Y-m-d'), $f, true)) continue;
    $n++;
  }
  return $sign * $n;
}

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
