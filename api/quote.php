<?php
/**
 * Proxy de cotizaciones: SiteMinder Direct Booking API → JSON limpio para el sitio.
 * La API key NO vive aquí: se lee de /home/u165461641/domains/hotelroseliere.com/config/roseliere.php (fuera de la web y del repo).
 * Doc: cerebro/04-siteminder-integracion.md
 */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

function out(int $code, array $data): void { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }

$cfgFile = getenv('ROSELIERE_CONFIG') ?: '/home/u165461641/domains/hotelroseliere.com/config/roseliere.php';
if (!is_file($cfgFile)) out(503, ['fallback' => true, 'reason' => 'config']);
$cfg = require $cfgFile;
$key = $cfg['sm_api_key'] ?? '';
$uuid = $cfg['sm_property_uuid'] ?? '';
if ($key === '' || $uuid === '') out(503, ['fallback' => true, 'reason' => 'config']);

// ---------- Validación de entrada ----------
$in = $_GET['in'] ?? '';
$outD = $_GET['out'] ?? '';
$ad = max(1, min(6, (int)($_GET['ad'] ?? 2)));
$ch = max(0, min(4, (int)($_GET['ch'] ?? 0)));
$promo = preg_replace('/[^A-Za-z0-9_-]/', '', (string)($_GET['promo'] ?? ''));
$re = '/^\d{4}-\d{2}-\d{2}$/';
if (!preg_match($re, $in) || !preg_match($re, $outD)) out(400, ['error' => 'fechas']);
$tz = new DateTimeZone('America/Bogota');
$dIn = DateTime::createFromFormat('!Y-m-d', $in, $tz);
$dOut = DateTime::createFromFormat('!Y-m-d', $outD, $tz);
$today = new DateTime('today', $tz);
if (!$dIn || !$dOut) out(400, ['error' => 'fechas']);
$nights = (int)$dIn->diff($dOut)->format('%r%a');
if ($nights < 1 || $nights > 31 || $dIn < $today) out(400, ['error' => 'rango']);

// ---------- Utilidades ----------
$base = 'https://directbooking.siteminder.com/public-api/api/properties/' . rawurlencode($uuid);
$cacheDir = sys_get_temp_dir() . '/roseliere_sm';
if (!is_dir($cacheDir)) @mkdir($cacheDir, 0700, true);

function sm_get(string $url, string $key): ?array {
  $c = curl_init($url);
  curl_setopt_array($c, [
    CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8, CURLOPT_HEADER => true,
    CURLOPT_HTTPHEADER => ['x-sm-api-key: ' . $key, 'Accept: application/json'],
  ]);
  $resp = curl_exec($c);
  $code = (int)curl_getinfo($c, CURLINFO_HTTP_CODE);
  $hs = (int)curl_getinfo($c, CURLINFO_HEADER_SIZE);
  curl_close($c);
  if ($resp === false || $code !== 200) {
    preg_match('/x-sm-trace-token:\s*(\S+)/i', substr((string)$resp, 0, $hs), $m);
    error_log("[roseliere] SiteMinder $code trace=" . ($m[1] ?? '-') . " url=" . preg_replace('/\?.*/', '', $url));
    return null;
  }
  $j = json_decode(substr($resp, $hs), true);
  return is_array($j) ? $j : null;
}

function cached(string $file, int $ttl, callable $fn): ?array {
  if (is_file($file) && (time() - filemtime($file)) < $ttl) {
    $j = json_decode((string)file_get_contents($file), true);
    if (is_array($j)) return $j;
  }
  $data = $fn();
  if ($data !== null) @file_put_contents($file, json_encode($data), LOCK_EX);
  return $data;
}

// ---------- Catálogo de habitaciones (24 h) para poner nombre a cada roomTypeUuid ----------
$roomNames = cached("$cacheDir/room-types.json", 86400, function () use ($base, $key) {
  $names = []; $page = 1;
  do {
    $j = sm_get("$base/room-types?perPage=50&page=$page", $key);
    if ($j === null) return null;
    foreach (($j['results'] ?? []) as $r) $names[$r['uuid']] = $r['name'];
    $total = (int)($j['totalPages'] ?? 1); $page++;
  } while ($page <= $total && $page < 10);
  return $names;
}) ?? [];

// ---------- Camas por tipo de habitación (24 h): /room-types/{uuid}/bedrooms ----------
$bedsMap = cached("$cacheDir/beds.json", 86400, function () use ($base, $key, $roomNames) {
  $out = [];
  foreach (array_keys($roomNames) as $uuid) {
    $j = sm_get("$base/room-types/" . rawurlencode($uuid) . "/bedrooms", $key);
    if ($j === null) continue;
    $parts = [];
    foreach ($j as $bedroom) foreach (($bedroom['beds'] ?? []) as $bd) {
      if (!empty($bd['bedType'])) $parts[] = ((int)($bd['quantity'] ?? 1)) . ' ' . trim((string)$bd['bedType']);
    }
    $out[$uuid] = implode(' + ', $parts);
  }
  return $out;
}) ?? [];

// ---------- Cotización (120 s) ----------
$q = http_build_query(array_filter([
  'checkIn' => $in, 'checkOut' => $outD, 'adults' => $ad, 'children' => $ch, 'promocode' => $promo ?: null,
  'withBreakdown' => 'true',
], fn($v) => $v !== null));
$quotes = cached("$cacheDir/q_" . md5($q) . '.json', 120, fn() => sm_get("$base/quotes?$q", $key));
if ($quotes === null) out(502, ['fallback' => true]);

// ---------- Huésped adicional (SiteMinder «Planes tarifarios», verificado 13 dic 2026) ----------
// Huéspedes incluidos: 2; los cargos por adulto y niño adicional los define SiteMinder (no se fijan en el sitio).
// En la tarifa con descuento, el descuento también se aplica al adicional.
// Se calcula el valor real: precio con esta ocupación − precio de la MISMA tarifa para 2 adultos (sin impuestos, por noche).
$baseByRate = [];
if ($ad + $ch > 2) {
  $qBase = http_build_query(['checkIn' => $in, 'checkOut' => $outD, 'adults' => 2, 'children' => 0]);
  foreach ((cached("$cacheDir/q_" . md5($qBase) . '.json', 120, fn() => sm_get("$base/quotes?$qBase", $key)) ?? []) as $x) {
    $r = $x['roomRateUuid'] ?? ''; $n = (float)($x['price']['net'] ?? 0);
    if ($r !== '' && $n > 0) $baseByRate[$r] = $n;
  }
}

// ---------- Ocupación que acepta el motor (verificado en direct-book.com, 13 dic 2026) ----------
// La API cotiza cualquier ocupación, pero el motor bloquea algunas tarifas. Con 3 huéspedes (2 adultos + 1 niño):
//  · Deluxe: capacidad 2 → no se ofrece.
//  · Twin Sencilla, Ejecutiva y Suite: solo la «Tarifa Estandar» (la tarifa con descuento admite máx. 2 huéspedes).
//  · Twin Doble: ambas tarifas.
// Más de 2 adultos, más de 1 niño o más de 3 huéspedes: ninguna habitación en línea → el sitio deriva a WhatsApp.
// ⚠️ Si el hotel cambia la ocupación de habitaciones o tarifas en SiteMinder, actualizar estas listas.
$occ = $ad + $ch;
$RT_DELUXE = '67b950f2-2e46-49b4-8227-914ca9800800';
$RATE_MAX2 = [ // tarifas con descuento que solo admiten 2 huéspedes
  'cbb3b861-837b-49ef-9299-9533ab82a273', // Deluxe
  '90764cff-70b6-4b18-9559-0b2ddcae54ae', // Ejecutiva
  '864c84af-5223-49a1-b078-e2ae7a7f25bd', // Suite Presidencial
  '34d00676-1f4c-4c72-877d-8135e915df30', // Twin Sencilla
];
$occupancyOnline = !($ad > 2 || $ch > 1 || $occ > 3);
$allowedFor = function (array $qt, int $o) use ($RT_DELUXE, $RATE_MAX2): bool {
  if ($o <= 2) return true;
  if (($qt['roomTypeUuid'] ?? '') === $RT_DELUXE) return false;
  return !in_array($qt['roomRateUuid'] ?? '', $RATE_MAX2, true);
};
$allowed = fn(array $qt): bool => $occupancyOnline && $allowedFor($qt, $occ);

// ---------- Precio con 1 niño (en vivo, sin valores fijos) ----------
// Para 2 huéspedes se informa cuánto cuesta cada habitación con 1 niño (2 adultos + 1 niño), con la tarifa que el
// motor acepta para 3 huéspedes. Así el valor sigue siempre lo que esté parametrizado en SiteMinder.
$withChild = []; // roomTypeUuid → precio por noche (sin impuestos) con 2 adultos + 1 niño
if ($occ <= 2) {
  $qKid = http_build_query(['checkIn' => $in, 'checkOut' => $outD, 'adults' => 2, 'children' => 1]);
  foreach ((cached("$cacheDir/q_" . md5($qKid) . '.json', 120, fn() => sm_get("$base/quotes?$qKid", $key)) ?? []) as $x) {
    if ((int)($x['availability'] ?? 0) < 1 || !$allowedFor($x, 3)) continue;
    $t = $x['roomTypeUuid'] ?? ''; $n = (float)($x['price']['net'] ?? 0) / max(1, $nights);
    if ($t !== '' && $n > 0 && (!isset($withChild[$t]) || $n < $withChild[$t])) $withChild[$t] = round($n, 2);
  }
}

// Una fila por tipo de habitación con la tarifa más baja que el motor acepta para esta ocupación
$rooms = [];
foreach ($quotes as $qt) {
  $avail = (int)($qt['availability'] ?? 0);
  if ($avail < 1) continue;
  if (!$allowed($qt)) continue;
  $t = $qt['roomTypeUuid'] ?? '';
  $gross = (float)($qt['price']['gross'] ?? 0);
  if ($t === '' || $gross <= 0) continue;
  // Descuentos reales del motor (breakdown diario): deals del hotel y código promocional
  $disc = 0.0; $promoDisc = 0.0; $dType = null; $dGrossBefore = 0.0;
  foreach (($qt['breakdown'] ?? []) as $day) {
    if (!empty($day['discount']['amount'])) { $disc += (float)$day['discount']['amount']; $dType = $day['discount']['type'] ?? $dType; }
    if (!empty($day['promoDiscount']['amount'])) { $promoDisc += (float)$day['promoDiscount']['amount']; }
  }
  if (!isset($rooms[$t]) || $gross < $rooms[$t]['total']) {
    $rooms[$t] = [
      'roomTypeUuid' => $t,
      'roomRateUuid' => $qt['roomRateUuid'] ?? '',
      'name' => trim((string)($roomNames[$t] ?? '')),
      'total' => round($gross, 2),                         // con impuestos y cargos (lo que paga el huésped)
      'net' => round((float)($qt['price']['net'] ?? $gross), 2), // sin impuestos (lo que muestra el motor por noche)
      'perNight' => round(((float)($qt['price']['net'] ?? $gross)) / max(1, (int)($qt['lengthOfStay'] ?? $nights)), 2),
      'available' => $avail,
      'discount' => round($disc, 2),          // monto total del deal en la estadía (según breakdown)
      'discountType' => $dType,            // package-deal | stay-pay-deal | long-stay-deal
      'promoDiscount' => round($promoDisc, 2),
      'promoCode' => $promo ?: null,
      // Precio antes del descuento = neto + descuentos (los montos del breakdown vienen sin impuestos)
      'netBefore' => round(((float)($qt['price']['net'] ?? $gross)) + $disc + $promoDisc, 2),
      'beds' => $bedsMap[$t] ?? '',
      // Valor real del huésped adicional por noche (sin impuestos), con el descuento de la tarifa si aplica
      'extraGuest' => (isset($baseByRate[$qt['roomRateUuid'] ?? '']) && (float)($qt['price']['net'] ?? 0) > $baseByRate[$qt['roomRateUuid']]) ? round(((float)$qt['price']['net'] - $baseByRate[$qt['roomRateUuid']]) / max(1, $nights), 2) : 0,
      'withChild' => $withChild[$t] ?? null, // precio por noche con 2 adultos + 1 niño (null: no admite 3 huéspedes)
      'depositType' => $qt['depositType'] ?? null,     // null = sin depósito (paga en el hotel)
      'depositAmount' => $qt['depositAmount'] ?? null,
      'pct' => ($disc + $promoDisc) > 0 ? (int)round(100 * ($disc + $promoDisc) / (((float)($qt['price']['net'] ?? $gross)) + $disc + $promoDisc)) : 0,
      'currency' => $qt['price']['currency'] ?? 'COP',
    ];
  }
}
// Tarjetas aceptadas por el motor (iguales en todas las cotizaciones)
$cards = [];
foreach ((($quotes[0] ?? [])['creditCardSurcharges'] ?? []) as $cc) { if (!empty($cc['cardType'])) $cards[] = ['type' => $cc['cardType'], 'surcharge' => $cc['surchargePercentage'] ?? 0]; }
out(200, ['nights' => $nights, 'occupancy' => $occupancyOnline ? 'ok' : 'contact', 'rooms' => array_values($rooms), 'cards' => $cards]);
