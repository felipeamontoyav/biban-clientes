<?php
/**
 * /pqr-admin/ — Panel privado de PQR de Hotel Roseliere.
 * Acceso sin contraseña: el correo autorizado (config/pqr-db.php, 'admins') recibe un enlace de un solo uso.
 * Datos: MySQL (config/pqr-db.php). Las PQR que solo estén en el CSV de respaldo se importan al abrir el panel.
 */
declare(strict_types=1);
require __DIR__ . '/../api/pqr-lib.php';

header('Content-Type: text/html; charset=utf-8');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('X-Frame-Options: DENY');
header("Content-Security-Policy: frame-ancestors 'none'");

$https = ($_SERVER['HTTPS'] ?? '') !== '' && ($_SERVER['HTTPS'] ?? '') !== 'off';
session_name('rh_pqr');
session_set_cookie_params(['lifetime' => 0, 'path' => '/pqr-admin/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Lax']);
session_start();
if (!empty($_SESSION['admin']) && (time() - (int)($_SESSION['visto'] ?? 0)) > 8 * 3600) { $_SESSION = []; session_regenerate_id(true); }
$_SESSION['visto'] = time();
$_SESSION['csrf'] ??= bin2hex(random_bytes(16));

const BASE_URL = 'https://hotelroseliere.com/pqr-admin/';
$a = (string)($_POST['a'] ?? $_GET['a'] ?? '');
$post = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';
$ip = substr((string)($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45);
$admin = (string)($_SESSION['admin'] ?? '');
$flash = $_SESSION['flash'] ?? null; unset($_SESSION['flash']);

function go(string $q = '', ?string $flash = null): void {
  if ($flash) $_SESSION['flash'] = $flash;
  header('Location: /pqr-admin/' . ($q !== '' ? '?' . $q : ''), true, 303);
  exit;
}
function csrf_ok(): bool { return hash_equals((string)($_SESSION['csrf'] ?? ''), (string)($_POST['csrf'] ?? '')); }
function csrf(): string { return '<input type="hidden" name="csrf" value="' . e($_SESSION['csrf']) . '">'; }
function admins(): array { return array_map('strtolower', (array)(pqr_dbcfg()['admins'] ?? [pqr_cfg()['to']])); }

// ---------------- Plantilla ----------------
function page(string $title, string $body, bool $nav): void {
  global $admin;
  echo '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">'
    . '<title>' . e($title) . '</title><link rel="icon" href="/favicon.svg">'
    . '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
    . '<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Playfair+Display:wght@400;500&display=swap" rel="stylesheet">'
    . '<style>' . CSS . '</style></head><body>'
    . '<header class="top"><a href="/pqr-admin/" class="logo">Hotel Roseliere <span>· PQR</span></a>'
    . ($nav ? '<form method="post" action="/pqr-admin/"><input type="hidden" name="a" value="salir">' . csrf() . '<span class="who">' . e($admin) . '</span><button class="lnk">Salir</button></form>' : '')
    . '</header><main class="wrap">' . $body . '</main></body></html>';
}
const CSS = <<<'CSS'
:root{--am:#441d70;--am2:#5e1c5e;--az:#3b5c75;--ce:#b5d6e5;--cr:#efe1c3;--tinta:#1e1529;--fondo:#f6f1e8;--linea:#e3d6bb}
*{box-sizing:border-box;border-radius:0}
body{margin:0;background:var(--fondo);color:var(--tinta);font:15px/1.55 Montserrat,Arial,sans-serif}
a{color:var(--am)}
h1,h2{font-family:'Playfair Display',Georgia,serif;font-weight:400;color:var(--am);margin:0}
h1{font-size:34px;line-height:1.15}h2{font-size:20px;margin-bottom:12px}h2.mt{margin-top:22px}
.top{background:var(--am);color:#fff;padding:14px 24px;display:flex;justify-content:space-between;align-items:center;gap:16px;border-bottom:4px solid var(--cr)}
.top .logo{color:#fff;text-decoration:none;font-family:'Playfair Display',Georgia,serif;font-size:20px}.top .logo span{color:var(--cr);font-family:Montserrat,sans-serif;font-size:13px;letter-spacing:.12em;text-transform:uppercase}
.top form{display:flex;gap:12px;align-items:center;margin:0}.who{font-size:13px;color:#e6dcf0}
.lnk{background:none;border:0;color:#fff;text-decoration:underline;cursor:pointer;font:inherit;font-size:13px}
.wrap{max-width:1180px;margin:0 auto;padding:28px 20px 60px}
.k{margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--az)}
.head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:20px;flex-wrap:wrap}
.box{background:#fff;border:1px solid var(--linea);padding:22px;margin-bottom:18px}.box.narrow{max-width:460px;margin:60px auto}
.btn{display:inline-block;background:var(--am);color:#fff;border:1px solid var(--am);padding:11px 20px;font:600 14px Montserrat,sans-serif;letter-spacing:.03em;cursor:pointer;text-decoration:none}
.btn:hover{background:var(--am2)}.btn-o{background:#fff;color:var(--am)}.btn-o:hover{background:var(--cr)}
.f{display:block;margin:0 0 14px}.f span{display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--az);margin-bottom:5px}
input,select,textarea{width:100%;padding:10px 12px;border:1px solid #cdbfa3;background:#fff;font:15px Montserrat,sans-serif;color:var(--tinta)}
input:focus,select:focus,textarea:focus{outline:2px solid var(--am);outline-offset:-1px}
.chk{display:flex;gap:8px;align-items:flex-start;font-size:13.5px;margin:14px 0 10px}.chk input{width:auto;margin-top:3px}
.send{border-top:1px solid var(--linea);margin-top:18px;padding-top:4px}
.flash{background:var(--cr);border-left:3px solid var(--am);padding:10px 14px}
.kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:18px}
.kpis div{background:#fff;border:1px solid var(--linea);padding:14px 16px}.kpis b{display:block;font:400 30px 'Playfair Display',serif;color:var(--am)}.kpis span{font-size:12px;color:var(--az)}
.kpis .warn{border-color:#c99a2e;background:#fbf3df}.kpis .late{border-color:#a33;background:#f8e8e8}.kpis .late b{color:#a33}
.bar{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}
.tabs{display:flex;flex-wrap:wrap;gap:4px}.tab{padding:8px 12px;border:1px solid var(--linea);background:#fff;text-decoration:none;font-size:13.5px}.tab.on{background:var(--am);color:#fff;border-color:var(--am)}
.search{display:flex;gap:6px;min-width:min(420px,100%)}.search input{flex:1}
.tw{overflow-x:auto;background:#fff;border:1px solid var(--linea)}
.t{width:100%;border-collapse:collapse}.t th{text-align:left;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--az);padding:12px 14px;border-bottom:2px solid var(--cr)}
.t td{padding:12px 14px;border-bottom:1px solid #f0e8d8;vertical-align:top}.t tbody tr{cursor:pointer}.t tbody tr:hover{background:#faf6ee}.t a{text-decoration:none}
.mut{color:#6f6a78}.small{font-size:12.5px}.err{color:#a33}
.b{display:inline-block;margin-top:3px;padding:2px 8px;font-size:12px;font-weight:600}.b-n{background:#eef3f6;color:var(--az)}.b-warn{background:#f6e7bf;color:#7a5a10}.b-late{background:#f3d6d6;color:#8a2222}.b-ok{background:#e3efe3;color:#2f6b35}
.cols{display:grid;grid-template-columns:1.25fr 1fr;gap:18px}
.dl{display:grid;grid-template-columns:150px 1fr;gap:8px 14px;margin:0}.dl dt{font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--az);padding-top:3px}.dl dd{margin:0}
.txt{background:#f7f3ec;border-left:3px solid var(--am);padding:12px 14px;white-space:normal}
.adj{margin:0;padding-left:18px}.his{list-style:none;margin:0;padding:0}.his li{border-left:2px solid var(--cr);padding:0 0 14px 12px}.his b{display:block;color:var(--am)}.his span{font-size:12px}
@media (max-width:640px){.who{display:none}.top .logo span{display:none}.t thead{display:none}.t tr{display:block;padding:10px 0;border-bottom:1px solid #f0e8d8}.t td{display:block;border:0;padding:3px 14px}.t td:first-child b{font-size:16px}.search{min-width:100%}}
@media (max-width:860px){.cols{grid-template-columns:1fr}.kpis{grid-template-columns:repeat(2,1fr)}.dl{grid-template-columns:1fr}.dl dt{padding-top:6px}h1{font-size:28px}}
CSS;


try { $pdo = db(); } catch (Throwable $ex) {
  error_log('[roseliere-pqr-admin] ' . $ex->getMessage());
  page('Panel de PQR', '<div class="box"><h1>No se pudo abrir la base de datos</h1><p>Las PQR siguen llegando al correo y quedan guardadas en el respaldo del servidor. Avísale a Biban para revisarlo.</p></div>', false);
  exit;
}

// ---------------- Acceso por enlace al correo ----------------
if ($a === 'enlace' && $post) {
  $em = strtolower(trim((string)($_POST['email'] ?? '')));
  $st = $pdo->prepare('SELECT COUNT(*) FROM pqr_acceso WHERE (ip = ? OR email = ?) AND creado > NOW() - INTERVAL 1 HOUR');
  $st->execute([$ip, $em]);
  if (csrf_ok() && (int)$st->fetchColumn() < 5 && in_array($em, admins(), true)) {
    $tok = bin2hex(random_bytes(32));
    $pdo->prepare('INSERT INTO pqr_acceso (token_hash, email, expira, ip, creado) VALUES (?, ?, NOW() + INTERVAL 20 MINUTE, ?, NOW())')
        ->execute([hash('sha256', $tok), $em, $ip]);
    $url = BASE_URL . '?a=entrar&t=' . $tok;
    $cfg = pqr_cfg();
    $html = mail_layout('Tu enlace para entrar al panel de PQR. Vence en 20 minutos.', 'Panel de PQR', 'Entra al panel',
      'Pediste entrar al panel de PQR de Hotel Roseliere. El enlace sirve una sola vez y vence en 20 minutos.',
      'Solicitado desde', e($ip), 'Si no fuiste tú, ignora este correo: nadie puede entrar sin abrir este enlace.',
      mail_button($url, 'Entrar al panel de PQR'));
    send_mail($cfg, $cfg['from'], $cfg['from_name'] . ' · PQR', $em, 'Tu enlace para entrar al panel de PQR',
      "Entra al panel de PQR de Hotel Roseliere con este enlace (sirve una vez y vence en 20 minutos):\n\n$url\n\nSi no fuiste tú, ignora este correo.\n", null, [], $html);
  } else {
    $pdo->prepare('INSERT INTO pqr_acceso (token_hash, email, expira, usado, ip, creado) VALUES (?, ?, NOW(), 1, ?, NOW())')
        ->execute([hash('sha256', random_bytes(16)), substr($em, 0, 160), $ip]);
  }
  go('a=enviado');
}
if ($a === 'entrar' && $post) {
  $h = hash('sha256', (string)($_POST['t'] ?? ''));
  $st = $pdo->prepare('SELECT email FROM pqr_acceso WHERE token_hash = ? AND usado = 0 AND expira > NOW()');
  $st->execute([$h]);
  $em = $st->fetchColumn();
  if ($em && in_array(strtolower((string)$em), admins(), true)) {
    $pdo->prepare('UPDATE pqr_acceso SET usado = 1 WHERE token_hash = ?')->execute([$h]);
    session_regenerate_id(true);
    $_SESSION['admin'] = (string)$em;
    $_SESSION['csrf'] = bin2hex(random_bytes(16));
    go();
  }
  go('', 'El enlace ya se usó o venció. Pide uno nuevo.');
}
if ($a === 'salir' && $post && csrf_ok()) { $_SESSION = []; session_regenerate_id(true); go('', 'Sesión cerrada.'); }

if ($admin === '') {
  if ($a === 'entrar') {
    page('Entrar · PQR', '<div class="box narrow"><h1>Entrar al panel</h1><p>Confirma para abrir el panel de PQR.</p>'
      . '<form method="post" action="/pqr-admin/"><input type="hidden" name="a" value="entrar"><input type="hidden" name="t" value="' . e((string)($_GET['t'] ?? '')) . '">'
      . '<button class="btn">Entrar</button></form></div>', false);
  } elseif ($a === 'enviado') {
    page('Revisa tu correo · PQR', '<div class="box narrow"><h1>Revisa tu correo</h1><p>Si el correo está autorizado, te llegó un enlace para entrar. Vence en 20 minutos y sirve una sola vez.</p><p><a href="/pqr-admin/">Volver</a></p></div>', false);
  } else {
    page('Panel de PQR', '<div class="box narrow"><p class="k">Hotel Roseliere</p><h1>Panel de PQR</h1>'
      . ($flash ? '<p class="flash">' . e($flash) . '</p>' : '')
      . '<p>Escribe tu correo autorizado y te enviamos un enlace para entrar. No hay contraseña.</p>'
      . '<form method="post" action="/pqr-admin/"><input type="hidden" name="a" value="enlace">' . csrf()
      . '<label class="f"><span>Correo</span><input type="email" name="email" required autocomplete="email"></label>'
      . '<button class="btn">Enviarme el enlace</button></form></div>', false);
  }
  exit;
}

// ---------------- Panel (sesión iniciada) ----------------
$hoy = new DateTime('now', tz());

if ($a === 'adjunto') {
  $st = $pdo->prepare('SELECT a.*, p.radicado FROM pqr_adjuntos a JOIN pqr p ON p.id = a.pqr_id WHERE a.id = ?');
  $st->execute([(int)($_GET['id'] ?? 0)]);
  $f = $st->fetch();
  $path = $f ? pqr_cfg()['adjuntos'] . '/' . basename($f['radicado']) . '/' . basename($f['archivo']) : '';
  if (!$f || !is_file($path)) { http_response_code(404); exit('No encontrado'); }
  $inline = in_array($f['mime'], ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'], true);
  header('Content-Type: ' . $f['mime']);
  header('X-Content-Type-Options: nosniff');
  header('Content-Disposition: ' . ($inline ? 'inline' : 'attachment') . '; filename="' . $f['radicado'] . '-' . preg_replace('/[^A-Za-z0-9._-]/', '_', $f['archivo']) . '"');
  header('Content-Length: ' . filesize($path));
  readfile($path);
  exit;
}

if ($a === 'guardar' && $post) {
  $id = (int)($_POST['id'] ?? 0);
  if (!csrf_ok()) go("id=$id", 'La sesión cambió. Vuelve a intentarlo.');
  $st = $pdo->prepare('SELECT * FROM pqr WHERE id = ?'); $st->execute([$id]); $p = $st->fetch();
  if (!$p) go('', 'No se encontró la PQR.');
  $estado = in_array($_POST['estado'] ?? '', PQR_ESTADOS, true) ? $_POST['estado'] : $p['estado'];
  $resp = mb_substr(trim((string)($_POST['responsable'] ?? '')), 0, 120);
  $respuesta = mb_substr(trim((string)($_POST['respuesta'] ?? '')), 0, 8000);
  $nota = mb_substr(trim((string)($_POST['nota'] ?? '')), 0, 4000);
  $cambios = [];
  if ($estado !== $p['estado']) $cambios[] = "Estado: {$p['estado']} → $estado";
  if ($resp !== $p['responsable']) $cambios[] = 'Responsable: ' . ($resp !== '' ? $resp : '(sin asignar)');
  if ($respuesta !== (string)$p['respuesta']) $cambios[] = 'Respuesta actualizada';
  $pdo->prepare('UPDATE pqr SET estado = ?, responsable = ?, respuesta = ?, actualizada = NOW(),
                 respondida = IF(? IN (\'Respondida\', \'Cerrada\') AND respondida IS NULL, NOW(), respondida),
                 cerrada = IF(? = \'Cerrada\', COALESCE(cerrada, NOW()), NULL) WHERE id = ?')
      ->execute([$estado, $resp, $respuesta !== '' ? $respuesta : null, $estado, $estado, $id]);
  if ($cambios) historial($pdo, $id, $admin, 'Actualización', implode("\n", $cambios));
  if ($nota !== '') historial($pdo, $id, $admin, 'Nota', $nota);
  go("id=$id", $cambios || $nota !== '' ? 'Cambios guardados.' : 'No había cambios.');
}

if ($a === 'enviar' && $post) {
  $id = (int)($_POST['id'] ?? 0);
  if (!csrf_ok()) go("id=$id", 'La sesión cambió. Vuelve a intentarlo.');
  $st = $pdo->prepare('SELECT * FROM pqr WHERE id = ?'); $st->execute([$id]); $p = $st->fetch();
  if (!$p) go('', 'No se encontró la PQR.');
  $respuesta = trim((string)$p['respuesta']);
  if ($respuesta === '' || empty($_POST['confirmo'])) go("id=$id", 'Guarda primero la respuesta y marca la casilla de confirmación.');
  $cfg = pqr_cfg();
  $corto = explode(' ', $p['nombre'])[0] ?: $p['nombre'];
  $creada = new DateTime($p['creada'], tz());
  $html = mail_layout("Respuesta a tu PQR {$p['radicado']}", 'Respuesta a tu PQR', "Hola, $corto",
    'Te respondemos la solicitud que radicaste el ' . e(fecha_larga($creada)) . ' en Hotel Roseliere.',
    'Número de radicado', $p['radicado'], e($p['tipo']) . ' · ' . e($p['area']),
    mail_block('Nuestra respuesta', e_nl($respuesta))
    . mail_block('Tu solicitud', e_nl($p['mensaje']))
    . mail_button('https://wa.me/573004747694?text=' . rawurlencode("Hola, tengo una consulta sobre la respuesta a mi PQR {$p['radicado']}."), 'Escríbenos por WhatsApp')
    . '<p style="margin:22px 0 0;font-family:' . RH_SANS . ';font-size:12.5px;line-height:1.6;color:' . RH_AZUL . '">Si no estás conforme con esta respuesta, puedes acudir a la <a href="https://www.sic.gov.co" style="color:' . RH_AZUL . '">Superintendencia de Industria y Comercio</a>.</p>');
  $text = "Hola, {$p['nombre']}:\n\nTe respondemos la PQR {$p['radicado']} que radicaste el " . fecha_larga($creada) . " en Hotel Roseliere.\n\n"
    . "Nuestra respuesta:\n$respuesta\n\nTu solicitud:\n{$p['mensaje']}\n\n"
    . "Si tienes dudas, escríbenos al WhatsApp +57 300 474 7694 indicando tu número de radicado.\n"
    . "Si no estás conforme con esta respuesta, puedes acudir a la Superintendencia de Industria y Comercio (www.sic.gov.co).\n\nEquipo Hotel Roseliere\nhttps://hotelroseliere.com\n";
  $ok = send_mail($cfg, $cfg['from'], $cfg['from_name'], $p['email'], "Respuesta a tu PQR · Radicado {$p['radicado']}", $text, $cfg['to'], [], $html);
  if ($ok) {
    // Copia al buzón del hotel para dejar constancia
    send_mail($cfg, $cfg['from'], $cfg['from_name'] . ' · PQR', $cfg['to'], "[{$p['radicado']}] Respuesta enviada a {$p['nombre']}", "Copia de la respuesta enviada por $admin a {$p['email']}:\n\n" . $text, $p['email'], [], $html);
    $pdo->prepare("UPDATE pqr SET estado = IF(estado = 'Cerrada', estado, 'Respondida'), respondida = COALESCE(respondida, NOW()), actualizada = NOW() WHERE id = ?")->execute([$id]);
    historial($pdo, $id, $admin, 'Respuesta enviada', "Enviada por correo a {$p['email']}:\n\n$respuesta");
    go("id=$id", 'Respuesta enviada al cliente. Quedó copia en ' . $cfg['to'] . '.');
  }
  historial($pdo, $id, $admin, 'Error de envío', 'No se pudo enviar la respuesta por correo.');
  go("id=$id", 'No se pudo enviar el correo. Inténtalo de nuevo o respóndele desde el buzón.');
}

$importadas = 0;
try { $importadas = sincronizar_csv($pdo); } catch (Throwable $ex) { error_log('[roseliere-pqr-admin] importar CSV: ' . $ex->getMessage()); }

function dias_badge(array $p, DateTime $hoy): string {
  if (in_array($p['estado'], ['Respondida', 'Cerrada'], true)) {
    $r = $p['respondida'] ? new DateTime($p['respondida'], tz()) : null;
    $tarde = $r && $r->format('Y-m-d') > $p['vence'];
    return '<span class="b ' . ($tarde ? 'b-late' : 'b-ok') . '">' . ($r ? ($tarde ? 'Respondida tarde' : 'Respondida a tiempo') : e($p['estado'])) . '</span>';
  }
  $d = habiles_restantes($hoy, new DateTime($p['vence'], tz()));
  if ($d < 0) return '<span class="b b-late">Vencida hace ' . -$d . ' día' . ($d === -1 ? '' : 's') . ' háb.</span>';
  if ($d === 0) return '<span class="b b-late">Vence hoy</span>';
  return '<span class="b ' . ($d <= 3 ? 'b-warn' : 'b-n') . '">' . $d . ' día' . ($d === 1 ? '' : 's') . ' háb.</span>';
}

// ---------------- Detalle ----------------
if (isset($_GET['id'])) {
  $id = (int)$_GET['id'];
  $st = $pdo->prepare('SELECT * FROM pqr WHERE id = ?'); $st->execute([$id]); $p = $st->fetch();
  if (!$p) go('', 'No se encontró la PQR.');
  $adj = $pdo->prepare('SELECT * FROM pqr_adjuntos WHERE pqr_id = ? ORDER BY id'); $adj->execute([$id]); $adj = $adj->fetchAll();
  $his = $pdo->prepare('SELECT * FROM pqr_historial WHERE pqr_id = ? ORDER BY fecha DESC, id DESC'); $his->execute([$id]); $his = $his->fetchAll();
  $creada = new DateTime($p['creada'], tz()); $vence = new DateTime($p['vence'], tz());
  $tel = preg_replace('/\D/', '', $p['telefono']) ?? '';
  if (strlen($tel) === 10 && $tel[0] === '3') $tel = '57' . $tel;
  $rows = [
    'Radicada' => e($creada->format('Y-m-d H:i')),
    'Vence' => e(fecha_larga($vence)) . ' ' . dias_badge($p, $hoy),
    'Tipo · área' => e($p['tipo']) . ' · ' . e($p['area']),
    'Nombre' => e($p['nombre']),
    'Documento' => $p['documento'] !== '' ? e($p['documento']) : '—',
    'Correo' => '<a href="mailto:' . e($p['email']) . '?subject=' . rawurlencode("Respuesta a tu PQR {$p['radicado']} · Hotel Roseliere") . '">' . e($p['email']) . '</a>',
    'Teléfono' => $p['telefono'] !== '' ? e($p['telefono']) . ($tel !== '' ? ' · <a target="_blank" rel="noopener" href="https://wa.me/' . e($tel) . '?text=' . rawurlencode("Hola, {$p['nombre']}. Te escribimos de Hotel Roseliere sobre tu PQR {$p['radicado']}.") . '">WhatsApp</a>' : '') : '—',
    'Responder por' => e($p['canal']),
    'Fecha de la visita' => $p['fecha_visita'] ? e(fecha_larga(new DateTime($p['fecha_visita'], tz()))) : '—',
    'Reserva' => $p['reserva'] !== '' ? e($p['reserva']) : '—',
    'Correos al radicar' => ($p['correo_hotel'] === null ? '—' : 'hotel ' . ($p['correo_hotel'] ? 'enviado' : '<b class="err">falló</b>') . ' · cliente ' . ($p['correo_cliente'] ? 'enviado' : '<b class="err">falló</b>')),
    'Origen' => $p['origen'] !== '' ? e($p['origen']) : 'directo',
  ];
  $dl = ''; foreach ($rows as $k => $v) $dl .= '<dt>' . e($k) . '</dt><dd>' . $v . '</dd>';
  $opts = ''; foreach (PQR_ESTADOS as $s) $opts .= '<option' . ($s === $p['estado'] ? ' selected' : '') . '>' . e($s) . '</option>';
  $adjH = $adj ? '<ul class="adj">' . implode('', array_map(fn($f) => '<li><a target="_blank" href="/pqr-admin/?a=adjunto&amp;id=' . (int)$f['id'] . '">' . e($f['nombre_original']) . '</a> <span class="mut">(' . max(1, (int)round($f['bytes'] / 1024)) . ' KB)</span></li>', $adj)) . '</ul>' : '<p class="mut">Sin adjuntos.</p>';
  $hisH = $his ? '<ol class="his">' . implode('', array_map(fn($h) => '<li><span class="mut">' . e(substr($h['fecha'], 0, 16)) . ' · ' . e($h['autor']) . '</span><b>' . e($h['accion']) . '</b>' . ($h['detalle'] ? '<div>' . e_nl($h['detalle']) . '</div>' : '') . '</li>', $his)) . '</ol>' : '<p class="mut">Sin movimientos.</p>';
  $body = '<p><a href="/pqr-admin/">← Todas las PQR</a></p>'
    . ($flash ? '<p class="flash">' . e($flash) . '</p>' : '')
    . '<div class="head"><div><p class="k">' . e($p['tipo']) . ' · ' . e($p['estado']) . '</p><h1>' . e($p['radicado']) . '</h1></div></div>'
    . '<div class="cols"><div>'
    . '<section class="box"><h2>Datos</h2><dl class="dl">' . $dl . '</dl></section>'
    . '<section class="box"><h2>Descripción del caso</h2><div class="txt">' . e_nl($p['mensaje']) . '</div>'
    . ($p['solucion'] ? '<h2 class="mt">Solución que espera</h2><div class="txt">' . e_nl($p['solucion']) . '</div>' : '')
    . '<h2 class="mt">Adjuntos</h2>' . $adjH . '</section>'
    . '</div><div>'
    . '<section class="box"><h2>Gestión</h2><form method="post" action="/pqr-admin/">' . csrf()
    . '<input type="hidden" name="a" value="guardar"><input type="hidden" name="id" value="' . $id . '">'
    . '<label class="f"><span>Estado</span><select name="estado">' . $opts . '</select></label>'
    . '<label class="f"><span>Responsable</span><input name="responsable" maxlength="120" value="' . e($p['responsable']) . '" placeholder="Quién atiende el caso"></label>'
    . '<label class="f"><span>Respuesta al cliente</span><textarea name="respuesta" rows="8" placeholder="Respuesta de fondo: qué pasó, qué se hizo y qué se ofrece.">' . e((string)$p['respuesta']) . '</textarea></label>'
    . '<label class="f"><span>Nota interna (no la ve el cliente)</span><textarea name="nota" rows="3"></textarea></label>'
    . '<button class="btn">Guardar</button></form>'
    . ($p['respuesta'] ? '<form method="post" action="/pqr-admin/" class="send">' . csrf() . '<input type="hidden" name="a" value="enviar"><input type="hidden" name="id" value="' . $id . '">'
      . '<label class="chk"><input type="checkbox" name="confirmo" value="1" required> Revisé la respuesta guardada y quiero enviarla a ' . e($p['email']) . '</label>'
      . '<button class="btn btn-o">Enviar respuesta por correo</button></form>'
      : '<p class="mut small">Cuando guardes una respuesta podrás enviársela al cliente por correo desde aquí.</p>')
    . '</section>'
    . '<section class="box"><h2>Historial</h2>' . $hisH . '</section>'
    . '</div></div>';
  page($p['radicado'] . ' · PQR', $body, true);
  exit;
}

// ---------------- Lista ----------------
$f = (string)($_GET['estado'] ?? 'abiertas');
$q = trim((string)($_GET['q'] ?? ''));
$where = []; $args = [];
if ($f === 'abiertas') $where[] = "estado IN ('Radicada', 'En trámite')";
elseif (in_array($f, PQR_ESTADOS, true)) { $where[] = 'estado = ?'; $args[] = $f; }
else $f = 'todas';
if ($q !== '') { $where[] = '(radicado LIKE ? OR nombre LIKE ? OR email LIKE ? OR mensaje LIKE ? OR reserva LIKE ?)'; $like = '%' . $q . '%'; array_push($args, $like, $like, $like, $like, $like); }
$sql = 'SELECT * FROM pqr' . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY ' . ($f === 'abiertas' ? 'vence ASC, creada ASC' : 'creada DESC') . ' LIMIT 500';
$st = $pdo->prepare($sql); $st->execute($args); $lista = $st->fetchAll();

if ($a === 'exportar') {
  header('Content-Type: text/csv; charset=utf-8');
  header('Content-Disposition: attachment; filename="pqr-roseliere-' . $hoy->format('Y-m-d') . '.csv"');
  $o = fopen('php://output', 'w');
  fwrite($o, "\xEF\xBB\xBF");
  fputcsv($o, ['Radicado', 'Radicada', 'Vence', 'Estado', 'Tipo', 'Área', 'Nombre', 'Documento', 'Correo', 'Teléfono', 'Canal', 'Fecha visita', 'Reserva', 'Responsable', 'Respondida', 'Cerrada', 'Descripción', 'Solución esperada', 'Respuesta'], ';', '"', '');
  foreach ($lista as $p) fputcsv($o, [$p['radicado'], $p['creada'], $p['vence'], $p['estado'], $p['tipo'], $p['area'], $p['nombre'], $p['documento'], $p['email'], $p['telefono'], $p['canal'], $p['fecha_visita'], $p['reserva'], $p['responsable'], $p['respondida'], $p['cerrada'], $p['mensaje'], $p['solucion'], $p['respuesta']], ';', '"', '');
  exit;
}

// Indicadores
$abiertas = $pdo->query("SELECT vence FROM pqr WHERE estado IN ('Radicada', 'En trámite')")->fetchAll(PDO::FETCH_COLUMN);
$nVencidas = 0; $nPronto = 0;
foreach ($abiertas as $v) { $d = habiles_restantes($hoy, new DateTime($v, tz())); if ($d <= 0) $nVencidas++; elseif ($d <= 3) $nPronto++; }
$nMes = (int)$pdo->query("SELECT COUNT(*) FROM pqr WHERE creada >= DATE_FORMAT(NOW(), '%Y-%m-01')")->fetchColumn();
$nTotal = (int)$pdo->query('SELECT COUNT(*) FROM pqr')->fetchColumn();

$tabs = '';
foreach (['abiertas' => 'Abiertas', 'Radicada' => 'Radicadas', 'En trámite' => 'En trámite', 'Respondida' => 'Respondidas', 'Cerrada' => 'Cerradas', 'todas' => 'Todas'] as $k => $lbl) {
  $tabs .= '<a class="tab' . ($f === $k ? ' on' : '') . '" href="/pqr-admin/?estado=' . rawurlencode($k) . ($q !== '' ? '&amp;q=' . rawurlencode($q) : '') . '">' . e($lbl) . '</a>';
}
$filas = '';
foreach ($lista as $p) {
  $filas .= '<tr onclick="location.href=\'/pqr-admin/?id=' . (int)$p['id'] . '\'">'
    . '<td><a href="/pqr-admin/?id=' . (int)$p['id'] . '"><b>' . e($p['radicado']) . '</b></a><div class="mut small">' . e(substr($p['creada'], 0, 16)) . '</div></td>'
    . '<td>' . e($p['tipo']) . '<div class="mut small">' . e($p['area']) . '</div></td>'
    . '<td>' . e($p['nombre']) . '<div class="mut small">' . e($p['email']) . '</div></td>'
    . '<td>' . e($p['estado']) . ($p['responsable'] !== '' ? '<div class="mut small">' . e($p['responsable']) . '</div>' : '') . '</td>'
    . '<td>' . e($p['vence']) . '<div>' . dias_badge($p, $hoy) . '</div></td></tr>';
}
$body = ($flash ? '<p class="flash">' . e($flash) . '</p>' : '')
  . ($importadas ? '<p class="flash">Se importaron ' . $importadas . ' PQR del respaldo.</p>' : '')
  . '<div class="head"><div><p class="k">Hotel Roseliere</p><h1>PQR</h1></div>'
  . '<a class="btn btn-o" href="/pqr-admin/?a=exportar&amp;estado=' . rawurlencode($f) . ($q !== '' ? '&amp;q=' . rawurlencode($q) : '') . '">Descargar Excel (CSV)</a></div>'
  . '<div class="kpis"><div><b>' . count($abiertas) . '</b><span>Abiertas</span></div><div class="' . ($nPronto ? 'warn' : '') . '"><b>' . $nPronto . '</b><span>Vencen en 3 días háb.</span></div>'
  . '<div class="' . ($nVencidas ? 'late' : '') . '"><b>' . $nVencidas . '</b><span>Vencidas o vencen hoy</span></div><div><b>' . $nMes . '</b><span>Radicadas este mes</span></div><div><b>' . $nTotal . '</b><span>Total</span></div></div>'
  . '<div class="bar"><nav class="tabs">' . $tabs . '</nav>'
  . '<form class="search" method="get" action="/pqr-admin/"><input type="hidden" name="estado" value="' . e($f) . '"><input name="q" value="' . e($q) . '" placeholder="Buscar radicado, nombre, correo, reserva…"><button class="btn">Buscar</button></form></div>'
  . ($filas ? '<div class="tw"><table class="t"><thead><tr><th>Radicado</th><th>Tipo</th><th>Cliente</th><th>Estado</th><th>Vence</th></tr></thead><tbody>' . $filas . '</tbody></table></div>'
           : '<div class="box"><p class="mut">No hay PQR en esta vista.</p></div>');
page('PQR · Hotel Roseliere', $body, true);
