# 08 · Stack, repositorio y despliegue (Hostinger + GitHub)

> Decisión del 13 dic 2026: el sitio se monta en **Hostinger** (plan Cloud, cuenta `u165461641`).
> Todo el código vive en **GitHub** (`felipeamontoyav/biban-clientes` (carpeta `clientes/hotel-roseliere/roseliere-web`)). Primero se construye y se prueba en el **subdominio de staging** y luego se publica en el dominio principal.
>
> **Modo de trabajo: conversacional (como los demás proyectos de Biban).** Felipe trabaja desde el chat de Claude: Claude escribe el código en su espacio
> de trabajo, hace commit y push a GitHub, y GitHub + Hostinger publican solos. **Felipe no necesita terminal, ni Git ni Node en su computador.**
> Su papel: decidir, aprobar, revisar en staging y pegar las credenciales en los paneles (nunca en el chat).

## 1. Tecnología definida
| Capa | Elección | Por qué |
|---|---|---|
| Framework | **Astro 5** (salida estática) | Genera HTML puro: carga instantánea en LiteSpeed, mejor Quality Score de Ads y más conversión. Sin servidor Node que mantener |
| Estilos | **Tailwind CSS 4** con los tokens de marca | Rápido de iterar; tokens amatista centralizados |
| Interactividad | Islas en **JavaScript puro** (buscador, precios, deep link) | Peso mínimo en móvil |
| Proxy de SiteMinder | **PHP 8** (`/api/quote.php`) | Hostinger ejecuta PHP nativamente; la API key queda en un archivo **fuera** del repositorio y fuera de la carpeta pública |
| Repositorio | **GitHub** privado | Historial, respaldo y despliegue automático |
| Build | **GitHub Actions** compila Astro y publica el resultado en las ramas `deploy/roseliere-staging` / `deploy/roseliere-production` | Nadie compila a mano; cada versión queda guardada y se puede revertir |
| Deploy | **Git de Hostinger** (auto-deploy) toma la rama de deploy y la publica en su carpeta | Sin llaves SSH ni FTP; Claude lo configura con el conector de Hostinger |
| Servidor | Hostinger Cloud (LiteSpeed + PHP) | Ya contratado; el dominio ya vive allí |

**Por qué no WordPress:** más lento, más plugins que mantener y menos control del embudo y del tracking.
**Por qué no la app Node.js de Hostinger:** también se puede desplegar desde GitHub, pero convierte el sitio en un proceso Node
que consume recursos del plan. El HTML estático + PHP es más rápido, más barato y más fácil de revertir.

## 2. Dónde vive cada cosa
| Qué | Dónde |
|---|---|
| Cerebro (estos .md) | Proyecto de Claude "Hotel Roseliere" (`cerebro-web/`) **y** la raíz del repo |
| Código | GitHub `felipeamontoyav/biban-clientes` (privado) → `clientes/hotel-roseliere/roseliere-web` |
| Material crudo (logos, fotos sin editar, contratos, respaldo de WordPress) | Google Drive de Biban → `Clientes/Hotel Roseliere/` (no va a GitHub) |
| Credenciales (API key de SiteMinder, token de Meta CAPI, MySQL) | `/home/u165461641/domains/hotelroseliere.com/config/roseliere.php` en Hostinger (fuera de la web y del repo) |
| Convención para todos los clientes de Biban | **Un repo principal** `biban-clientes` con una carpeta por cliente y una subcarpeta por proyecto `<cliente>-<tipo>`; un workflow por proyecto (ver `README.md` y `_estandares/` del repo) |

> Opcional: si algún día se quiere trabajar en local con Claude Code, la carpeta sugerida es `C:\Users\<usuario>\biban-clientes\<cliente>\<repo>`, fuera de OneDrive.

## 3. Estructura (dentro de `biban-clientes`)
```
biban-clientes/
├── .github/workflows/roseliere-web.yml        ← compila y publica las ramas de deploy
├── .github/workflows/roseliere-importar-imagenes.yml
└── clientes/hotel-roseliere/
    ├── CLAUDE.md                              ← entrada del cerebro
    ├── cerebro/                               ← 01–13 + medicion/
    └── roseliere-web/
    ├── astro.config.mjs
├── package.json
├── public/
│   ├── api/quote.php             ← proxy SiteMinder (se copia tal cual al build)
│   ├── .htaccess                 ← reglas de producción (caché, HTTPS, 301)
│   └── assets/                   ← imágenes y videos optimizados
├── src/
│   ├── pages/                    ← index.astro, habitaciones/[slug].astro, planes/[slug].astro…
│   ├── components/               ← BookingBar, RoomCard, RoomPrice, BookButton, MotionHero…
│   ├── layouts/Base.astro        ← GTM, fuentes, SEO, schema
│   ├── data/rooms.json · plans.json
│   ├── lib/booking.js            ← buildBookingUrl, atribución, dataLayer
│   └── styles/tokens.css         ← paleta y tipografía de marca
├── deploy/staging.htaccess       ← noindex + contraseña para el subdominio de staging
├── .gitignore                    ← node_modules, dist, .env
└── README.md
```

## 4. Ambientes y ramas
| Rama | Ambiente | URL | Carpeta en Hostinger | Publica |
|---|---|---|---|---|
| `develop` → `deploy/roseliere-staging` | **Staging** | `https://nuevo.hotelroseliere.com` | `public_html/nuevo` | Automático en cada push |
| `main` → `deploy/roseliere-production` | **Producción** | `https://hotelroseliere.com` | `public_html` | Solo en el lanzamiento (Claude conecta la rama al dominio tras el respaldo de WordPress) |

**Por qué un subdominio y no una carpeta (`/new/`):**
- El sitio se construye con rutas desde la raíz (`/habitaciones`); en una carpeta habría que reescribir todas las rutas al lanzar.
- Queda aislado de WordPress: los plugins y el `.htaccess` del sitio actual no lo afectan.
- Se puede proteger con contraseña y `noindex` sin tocar el sitio actual, y las cookies y el tracking de prueba no se mezclan.

> El subdominio se crea en `public_html/nuevo` (carpeta por defecto de Hostinger). Su `.htaccess` empieza con
> `RewriteEngine On`, lo que anula las reglas de reescritura de WordPress que vienen de la carpeta padre.

## 5. Flujo de trabajo (conversacional)
```
1. Felipe pide en el chat:  "Ajusta el hero de la Home con el video nuevo"
2. Claude edita el código en su espacio de trabajo, lo revisa (build + capturas) y hace commit y push a develop
3. GitHub Actions compila y actualiza la rama deploy/roseliere-staging (1–2 min)
4. Hostinger detecta el push y publica en nuevo.hotelroseliere.com
5. Felipe revisa en el celular o el computador y aprueba o pide cambios
6. Lanzamiento: develop → main → deploy-production → hotelroseliere.com
```
Cada cambio queda con un mensaje claro en español en el historial de GitHub; volver atrás es pedirlo en el chat.

## 6. GitHub Actions: `.github/workflows/roseliere-web.yml` (en la raíz de `biban-clientes`)
> El archivo real del repo es la fuente de verdad; este bloque es la versión inicial de referencia.
```yaml
name: Build y publicar rama de deploy

on:
  push:
    branches: [develop, main]
  workflow_dispatch:

permissions:
  contents: write

concurrency:
  group: build-${{ github.ref_name }}
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    env:
      SITE_ENV: ${{ github.ref_name == 'main' && 'production' || 'staging' }}
      SITE_URL: ${{ github.ref_name == 'main' && 'https://hotelroseliere.com' || 'https://nuevo.hotelroseliere.com' }}
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - run: npm ci
      - run: npm run build

      - name: Reglas de staging (noindex + contraseña)
        if: env.SITE_ENV == 'staging'
        run: |
          cp deploy/staging.htaccess dist/.htaccess
          printf "User-agent: *\nDisallow: /\n" > dist/robots.txt

      - name: Publicar en la rama de deploy
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
          publish_branch: ${{ env.SITE_ENV == 'production' && 'deploy/roseliere-production' || 'deploy/roseliere-staging' }}
          force_orphan: false          # conserva el historial para revertir
          enable_jekyll: true          # evita el archivo .nojekyll (no aplica en Hostinger)
          commit_message: "build: ${{ github.event.head_commit.message }}"
```
**En Hostinger** (lo configura Claude con el conector): auto-deploy de `felipeamontoyav/biban-clientes` (carpeta `clientes/hotel-roseliere/roseliere-web`), rama `deploy/roseliere-staging`, carpeta `nuevo`
(raíz del subdominio). Cada push a esa rama se publica solo. En el lanzamiento: rama `deploy/roseliere-production` → raíz de `hotelroseliere.com`.

> QA del primer deploy: confirmar que `.htaccess` (archivo oculto) llegó al servidor; si no, se agrega con el conector de archivos de Hostinger.

## 7. Proxy PHP de SiteMinder: `public/api/quote.php`
La key **no** está en el repo. Vive en `/home/u165461641/domains/hotelroseliere.com/config/roseliere.php` (fuera de `public_html`, inaccesible desde la web):
```php
<?php // /home/u165461641/domains/hotelroseliere.com/config/roseliere.php  (se crea a mano en el Administrador de archivos; NUNCA va a GitHub)
return [
  'sm_api_key'       => 'PEGAR_API_KEY',
  'sm_property_uuid' => 'PEGAR_UUID',
];
```

```php
<?php
// public/api/quote.php: proxy de cotizaciones SiteMinder Direct Booking
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

$cfgFile = '/home/u165461641/domains/hotelroseliere.com/config/roseliere.php';
if (!is_file($cfgFile)) { http_response_code(503); echo json_encode(['fallback' => true]); exit; }
$cfg = require $cfgFile;

$in  = $_GET['in']  ?? '';
$out = $_GET['out'] ?? '';
$ad  = max(1, min(6, (int)($_GET['ad'] ?? 2)));
$ch  = max(0, min(4, (int)($_GET['ch'] ?? 0)));
$promo = preg_replace('/[^A-Za-z0-9_-]/', '', $_GET['promo'] ?? '');

$re = '/^\d{4}-\d{2}-\d{2}$/';
if (!preg_match($re, $in) || !preg_match($re, $out)) { http_response_code(400); echo json_encode(['error' => 'fechas']); exit; }
$nights = (strtotime($out) - strtotime($in)) / 86400;
if ($nights < 1 || $nights > 31 || strtotime($in) < strtotime('today')) { http_response_code(400); echo json_encode(['error' => 'rango']); exit; }

// Caché de 120 s por combinación (la doc de SiteMinder pide no cachear por mucho tiempo)
$key = md5("$in|$out|$ad|$ch|$promo");
$cacheFile = sys_get_temp_dir() . "/sm_quote_$key.json";
if (is_file($cacheFile) && (time() - filemtime($cacheFile)) < 120) { readfile($cacheFile); exit; }

$query = http_build_query(array_filter([
  'checkIn' => $in, 'checkOut' => $out, 'adults' => $ad, 'children' => $ch, 'promocode' => $promo ?: null,
]));
$url = "https://directbooking.siteminder.com/public-api/api/properties/{$cfg['sm_property_uuid']}/quotes?$query";

$curl = curl_init($url);
curl_setopt_array($curl, [
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT        => 8,
  CURLOPT_HTTPHEADER     => ['x-sm-api-key: ' . $cfg['sm_api_key'], 'Accept: application/json'],
  CURLOPT_HEADER         => true,
]);
$resp = curl_exec($curl);
$code = curl_getinfo($curl, CURLINFO_HTTP_CODE);
$hsize = curl_getinfo($curl, CURLINFO_HEADER_SIZE);
curl_close($curl);

if ($resp === false || $code !== 200) {
  preg_match('/x-sm-trace-token:\s*(\S+)/i', substr((string)$resp, 0, $hsize), $m);
  error_log("SiteMinder $code trace=" . ($m[1] ?? '-'));
  http_response_code(502);
  echo json_encode(['fallback' => true]);   // el frontend muestra precios de referencia y deja reservar
  exit;
}

$body = substr($resp, $hsize);
file_put_contents($cacheFile, $body);
echo $body;
```

## 8. Staging protegido: `deploy/staging.htaccess`
```apache
RewriteEngine On
Header set X-Robots-Tag "noindex, nofollow"

AuthType Basic
AuthName "Roseliere staging"
AuthUserFile /home/u165461641/domains/hotelroseliere.com/config/.htpasswd-nuevo
Require valid-user

# La API debe responder aunque haya contraseña (el navegador ya va autenticado; esto evita bloqueos de herramientas de prueba)
<Files "quote.php">
  Require all granted
</Files>

ErrorDocument 404 /404.html
```
El archivo `.htpasswd-nuevo` se crea una vez (usuario `roseliere` + contraseña) con un generador htpasswd y se sube a `/home/u165461641/domains/hotelroseliere.com/config/`.

## 9. Configuración inicial (una sola vez, ≈ 15 min de Felipe; todo desde el navegador)
| # | Quién | Paso |
|---|---|---|
| 1 | Felipe | github.com → **New repository** → nombre `biban-clientes` → **Private** → sin README → Create |
| 2 | Felipe | Si la app de GitHub de Claude está instalada en "repositorios seleccionados": GitHub → Settings → Applications → Claude → agregar `biban-clientes` |
| 3 | Felipe | hPanel → sitio hotelroseliere.com → **Avanzado → Git / GitHub** → conectar la cuenta de GitHub (una vez por cuenta de Hostinger) |
| 4 | Claude | Conecta el repo en el chat, sube el proyecto Astro base con el cerebro y crea `develop` |
| 5 | Claude (con tu OK) | Crea el subdominio `nuevo.hotelroseliere.com` + SSL y conecta el auto-deploy de `deploy/roseliere-staging` → carpeta `nuevo` |
| 6 | Felipe | Administrador de archivos de Hostinger → crear `/home/u165461641/domains/hotelroseliere.com/config/roseliere.php` con la API key de SiteMinder (plantilla en §7) y `.htpasswd-nuevo` (usuario y contraseña de staging) |
| 7 | Claude | Primer deploy y verificación: sitio en staging, `.htaccess` activo, `/api/quote.php` respondiendo |

## 10. Lanzamiento a producción (hecho el 17 dic 2026)
**Estado:** el sitio nuevo está en vivo en la raíz de hotelroseliere.com desde el 17 dic 2026.
- **Cómo se publica:** todo cambio va a `develop` (staging) y luego `git push origin develop:main`. El CI genera `deploy/roseliere-production`
  y un cron del servidor (`*/5 * * * *` → `~/deploy-produccion.sh`) hace `git reset --hard` a esa rama en `public_html` en máximo 5 minutos.
  Registro en `~/deploy-produccion.log`. Hostinger git deploy NO sirve para la raíz (rechaza la carpeta porque contiene `nuevo/` y `sitio-anterior/`).
- **WordPress anterior:** movido a `public_html/sitio-anterior` (https://hotelroseliere.com/sitio-anterior, admin en /sitio-anterior/wp-admin).
  `home`/`siteurl` actualizados, URLs de imágenes reemplazadas (2.998), `blog_public = 0` y cabecera `X-Robots-Tag: noindex`.
- **No se tocan:** `nuevo/` (staging), `tour/`, `micrositios/`, `new/` (excluidos en `.git/info/exclude`).
- **Respaldos:** respaldo completo de Hostinger del 17 dic 2026 17:12 UTC (archive `ce41b5cf0a30404af804e01610274d2e`, archivos + 3 bases de datos)
  y `~/backups/wp-roseliere-files-20261217.tar.gz`. Conservar 90 días.
- **Verificado al lanzar:** raíz, páginas, `/api/quote.php` con precio real, robots.txt y sitemap en 200; 301 de las URLs viejas; 410 de basura de WordPress; www y http → https sin www; `/sitio-anterior/` y `/nuevo/` con `X-Robots-Tag: noindex`; GTM-58786PTM presente; canonical al dominio. Search Console: enviado `sitemap-index.xml` y retirado `page-sitemap.xml`. SSH apagado al terminar.
- **La tarea diaria "Roseliere Recomienda"** publica en staging y luego en producción (`git push origin develop:main` + cron).

### Checklist original
- [ ] Respaldo completo de WordPress (archivos + base de datos) desde hPanel → Respaldos, y descarga local en `material\respaldo-wordpress-AAAA-MM-DD`
- [x] 301 y 410 de las URLs viejas de WordPress en `public/.htaccess` (16 dic 2026, ver 16 §4; incluye limpieza de páginas spam en hebreo)
- [ ] Pasos de Search Console del día del lanzamiento (16 §4)
- [ ] QA completo en staging (archivo 04 §9 + tracking del archivo 05)
- [ ] Merge `develop` → `main` → Claude conecta `deploy/roseliere-production` a la raíz de hotelroseliere.com (con tu aprobación explícita: reemplaza WordPress)
- [ ] Verificar el sitio, el SSL, GA4 Realtime, la etiqueta de Google Ads y el Pixel
- [ ] Actualizar las URLs finales de las campañas activas
- [ ] Mantener el respaldo de WordPress al menos 90 días

## 11. Rendimiento y SEO técnico (sin cambios)
- LCP < 2,5 s (móvil 4G) · CLS < 0,1 · INP < 200 ms · JS total < 100 KB en la Home.
- Fuentes self-hosted con `font-display: swap`; video del hero después del póster; `saveData` → solo póster.
- Schema.org `Hotel`, `HotelRoom`, `Offer`, `Restaurant` (Vértigo), `FAQPage`; sitemap XML; Search Console.
- `public/.htaccess` de producción: forzar HTTPS, caché larga para `/assets/` (1 año, con hash en el nombre), compresión, 301.
