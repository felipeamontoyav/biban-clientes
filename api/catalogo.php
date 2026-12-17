<?php
/**
 * TEMPORAL (tarea T-04): devuelve el catálogo de SiteMinder (propiedad, habitaciones y tarifas) para mapear los UUID en src/data/rooms.ts.
 * Protegido con un token que vive en el archivo de configuración. BORRAR este archivo cuando los UUID estén cargados.
 */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
$cfgFile = getenv('ROSELIERE_CONFIG') ?: '/home/u165461641/domains/hotelroseliere.com/config/roseliere.php';
if (!is_file($cfgFile)) { http_response_code(503); exit('{"error":"config"}'); }
$cfg = require $cfgFile;
$token = (string)($cfg['catalog_token'] ?? '');
if ($token === '' || !hash_equals($token, (string)($_GET['t'] ?? ''))) { http_response_code(403); exit('{"error":"forbidden"}'); }

$base = 'https://directbooking.siteminder.com/public-api/api/properties/' . rawurlencode($cfg['sm_property_uuid']);
function get(string $url, string $key) {
  $c = curl_init($url);
  curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10, CURLOPT_HTTPHEADER => ['x-sm-api-key: ' . $key, 'Accept: application/json']]);
  $r = curl_exec($c); $code = curl_getinfo($c, CURLINFO_HTTP_CODE); curl_close($c);
  return ['status' => $code, 'body' => json_decode((string)$r, true)];
}
$k = $cfg['sm_api_key'];
echo json_encode([
  'property' => get($base, $k),
  'roomTypes' => get("$base/room-types?perPage=50", $k),
  'roomRates' => get("$base/room-rates?perPage=50", $k),
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
