# 16 · Quién gana "hoteles en Bucaramanga / Floridablanca" y cómo superarlos · Indexación al lanzar

> Datos: SERP de Google móvil, Colombia, español, vía DataForSEO (16 dic 2026). Volúmenes en `blog-cola.md` ("Palabras de dinero").
> Search Console de hotelroseliere.com (sep 2025 – dic 2026) vía Ryze. Decisión de Felipe (16 dic 2026): apuntar a primera página y,
> idealmente, primera posición en estas búsquedas, y dejar todo listo para que se indexe apenas el sitio pase a la raíz del dominio.

## 1. Qué muestra Google hoy

### "hoteles en Bucaramanga" (5.400/mes)
| Posición | Qué es | Quién |
|---|---|---|
| 1 | **Paquete de hoteles de Google** (precio, estrellas, n.º de reseñas) con filtros: mejor valorados, económicos, de lujo, cancelación gratuita, para esta noche | Hoteles con Perfil de Empresa + precios en Google Hotels |
| 2 | **Otras preguntas de los usuarios**: ¿mejor zona para hospedarse en Bucaramanga? · ¿cuánto cuesta una noche de hotel? · ¿hoteles bonitos? · ¿todo incluido más barato? | Respuestas con IA |
| 3 | Lista "Hoteles en Bucaramanga: 47 opciones" (puntuación de Booking, n.º de reseñas, servicios: spa, desayuno, parqueadero) | hotelescheveres.com |
| 4 | "Hoteles en Bucaramanga: **precios, zonas y alternativas**" (fecha visible: sep 2026) | tophoteles.co |
| 5 y 8 | Más paquetes de hoteles | Google |
| 6–14 | "LOS 5 MEJORES hoteles baratos", "Todos los hoteles al mejor precio", "LOS 10 MEJORES…", directorio | Tripadvisor, Cozycozy, momondo, Kayak, Destinia |
| Página 2 | Expedia, Booking, Despegar, Planet of Hotels | OTAs |

**Ningún hotel aparece con su propio sitio en los 10 primeros orgánicos.** El único hotel que gana espacio lo hace en el paquete de Google.

### "hoteles en Floridablanca" (1.000–1.300/mes)
Paquete de hoteles + Tripadvisor, Expedia, **Booking en sueco, checo y alemán**, hoteles-santander.com, hotala.ec y "Otras preguntas".
Que Google muestre páginas en otros idiomas significa que **no hay contenido local fuerte en español**: es la búsqueda más ganable.

## 2. Por qué están arriba
1. **La intención es comparar** ("hoteleS"): Google premia listas y guías con varias opciones, no la página de un solo hotel.
2. **El paquete de hoteles no depende del sitio web**: depende del Perfil de Empresa, de los precios conectados a Google Hotels
   (enlaces de reserva gratuitos vía SiteMinder), de la calificación, del volumen de reseñas y de la cercanía.
3. **Títulos con número, año o precio**: "47 opciones", "LOS 10 MEJORES", "2026", "desde $27". Suben el clic.
4. **Datos concretos por opción**: zona, calificación, n.º de reseñas, servicios, precio desde.
5. **Responden la duda de las zonas** (tophoteles.co está en el top 4 con "precios, zonas y alternativas").
6. **Frescura**: fecha de actualización visible.
7. **Autoridad de dominio** enorme (Tripadvisor, Booking): no se le gana con un artículo; se le gana con mejor respuesta local + paquete de hoteles.

## 3. Cómo los superamos (plan)
| Frente | Qué hacemos | Estado |
|---|---|---|
| Paquete de hoteles (lo que más pesa) | Perfil de Empresa completo, **enlaces de reserva gratuitos de Google Hotel Center conectados a SiteMinder** y reseñas reales constantes (ver 11 §6) | Pendiente (Felipe/SiteMinder) |
| Home `/` | Título con la keyword al frente: "Hotel en Floridablanca, a 15 min de Bucaramanga \| Roseliere" (59 caracteres) | ✅ 16 dic 2026 |
| `/ubicacion` | Título "Hotel en Cañaveral, Floridablanca \| Roseliere Bucaramanga" (57). Falta: sección que responda "¿mejor zona para hospedarse en Bucaramanga?" con tiempos medidos | Título ✅ · sección pendiente |
| Schema `Hotel` | checkinTime 15:00, checkoutTime 13:00, sameAs (Instagram, Facebook, TikTok). Sin reseñas propias marcadas (Google no las acepta para el propio negocio) | ✅ |
| Guía pilar | **"Dónde hospedarse en Bucaramanga y Floridablanca: zonas, precios y cómo elegir hotel (2027)"**: compite por el plural como tophoteles.co, por zonas (Cabecera, Centro, Cacique, Cañaveral/Floridablanca, cerca del aeropuerto), con tabla de tiempos, para quién conviene cada zona y FAQ con las 4 preguntas exactas de Google. **No nombra ni califica hoteles de la competencia y no inventa precios** | En la cola (primer lugar) |
| Todos los artículos | Ver reglas en `blog-cola.md` §"Lo que aprendimos de la SERP" | ✅ reglas |

**Meta realista (12 meses):** top 3 del paquete de hoteles para "hoteles en Floridablanca" y "hotel Cañaveral"; la guía pilar en
primera página para "hoteles en Bucaramanga"; la Home #1 para "hotel en Floridablanca" y "hotel Cañaveral". El primer lugar orgánico de
"hoteles en Bucaramanga" lo disputan sitios de comparación con años de autoridad: se persigue, pero no se promete.

## 4. Indexación al pasar a la raíz del dominio (sin sorpresas)
Todo depende de dos variables del workflow (`SITE_ENV`, `SITE_URL`): la rama `main` construye con `production` y `https://hotelroseliere.com`.
Probado con un build de producción local (16 dic 2026): **0 páginas con noindex, 0 referencias a nuevo.hotelroseliere.com**, canonicals,
hreflang, Open Graph, schema y sitemap con el dominio principal.

| Elemento | Staging (`nuevo.`) | Producción (raíz) |
|---|---|---|
| `<meta robots>` | noindex, nofollow | No existe (indexable) |
| Cabecera X-Robots-Tag | noindex (staging.htaccess) | No existe |
| robots.txt | `Disallow: /` | `Allow: /`, `Disallow: /api/` y `Sitemap: https://hotelroseliere.com/sitemap-index.xml` (`src/pages/robots.txt.ts`) |
| Canonical / og:url / schema | nuevo.hotelroseliere.com | hotelroseliere.com |
| Sitemap | 125 URL (es + en), artículos con `lastmod` | Igual, con el dominio principal; sin /api ni 404 |
| Enlaces internos e imágenes | Relativos | Funcionan igual |

**Redirecciones del WordPress actual** (`public/.htaccess`, solo producción), sacadas de las URL con impresiones en Search Console:
- 301: `/contactenos/` → `/contacto/` · `/micrositios/welcome/` → `/` · `/micrositios/blog/` → `/guia-local/articulos/` ·
  `/politica-de-tratamiento-de-datos/` → `/legal/politica-de-privacidad/` · `/politica-de-reservas/` → `/legal/cancelacion-y-reservas/` ·
  `/politica-de-cookies/` → `/legal/cookies/` · sitemaps de Yoast/WordPress → `/sitemap-index.xml`. `/` y `/sobre-nosotros/` conservan la URL.
- **410 (Gone)**: `/category/`, `/tag/`, `/author/`, `/e-floating-buttons/`, `/wp-content/`, `/wp-admin`, `wp-login.php`, `?p=`/`?page_id=` y
  **cualquier URL con caracteres no ASCII**: Search Console muestra **páginas spam en hebreo indexadas** en el dominio
  (ej. una página de "habitaciones por horas en Beerseba" con 287 impresiones). Indica que el WordPress actual fue inyectado con spam: el
  lanzamiento lo limpia, y el 410 le dice a Google que esas páginas no vuelven.

**El día del lanzamiento (además del checklist de 08 §10):**
1. En Search Console: enviar `https://hotelroseliere.com/sitemap-index.xml` y retirar `page-sitemap.xml` (Ryze tiene submitSitemap/deleteSitemap).
2. Inspeccionar y pedir indexación de `/`, `/ubicacion`, `/habitaciones`, `/guia-local/articulos` y la guía pilar.
3. Probar con curl 5 URL viejas (301) y 2 de spam (410), y que `robots.txt` y `sitemap-index.xml` respondan 200.
4. Dejar `nuevo.hotelroseliere.com` con contraseña (bloque comentado en `deploy/staging.htaccess`) para que nunca compita con el dominio.
5. Revisar en Search Console, a los 7 y 30 días, cobertura, páginas 404 y la consulta "hotel roseliere" (CTR).

## 5. Limpieza del WordPress actual (16 dic 2026, aprobada por Felipe)
- Escáner Monarx de Hostinger: sin malware en archivos. Revisión manual: `.htaccess`, `index.php`, mu-plugins, temas y `uploads` limpios.
- El spam estaba en la base de datos: 2 entradas en hebreo (prostitución y masajes; 28 dic 2025 y 6 ene 2026, ya en la papelera) creadas por
  un usuario que ya no existe (ID 275), 2 etiquetas spam y 2 comentarios spam. **Borrados definitivamente.** Copia exacta de lo borrado en
  `~/respaldo-spam-2026-12-16.json` (fuera de public_html) y respaldo automático de la base de datos del 16 dic 2026, 09:42 UTC.
- `.htaccess` del WordPress: bloque "Limpieza spam" que responde **410** a URLs con caracteres no latinos y a `/tag/` y `/author/`.
  Verificado: `/`, `/contactenos/`, `/sobre-nosotros/` → 200; spam y etiquetas → 410.
- SSH se encendió solo para la limpieza y se apagó al terminar.
- **Pendiente (Felipe):** confirmar que los 3 administradores son legítimos (fmontoya, alemonve@gmail.com, fmontoya@globalassistgroup.com),
  cambiar sus contraseñas y activar 2FA de Wordfence; hay plugins sin uso que conviene desactivar hasta el lanzamiento.

## 6. Revisión del top 10 (28 dic 2026, pedida por Felipe)
Datos: SERP móvil DataForSEO (Colombia, español), Search Console y Perfil de Empresa vía Ryze.

**Qué cambió desde el 16 dic:** ya hay sitios de hoteles en el top 10 orgánico: Sonesta (home propia, #11 "hoteles en Bucaramanga" y #10 "hoteles en Floridablanca"), Ayenda (#6, página-lista de su cadena), IHG y GHL. La Alcaldía de Floridablanca (#9) tiene una lista de hoteles donde Roseliere sale **primero pero como "Hotel Roselier"** y enlazado a `/contactenos/`.

**Paquete de hoteles (arriba de todo):** "hoteles en Bucaramanga": Houston Bga (4,5; 42 reseñas), Guadalupe (4,4; 112), Riviera Plaza (4,2; 227), Vista Azul (4,4; 88). "hoteles en Floridablanca": Avenida el Bosque (4,1; 318), Carro Amarillo (4,2; 93), Oxford House (4,9; 66), Primavera (4,1; 319). **Todos muestran precio.** Roseliere tiene 579 reseñas y 4,6 en Google (más que todos) y no aparece: la diferencia es que no tiene precios conectados en Google Hotels (enlaces de reserva gratuitos vía SiteMinder). Es la palanca número uno.

**Search Console (17–27 dic):** "hotel floridablanca" puesto 8,8 · "hoteles en floridablanca" 15 · "hoteles floridablanca" 12 · "hotel en floridablanca santander" 5,7 · "hoteles en bucaramanga": sin impresiones. La guía pilar "Dónde hospedarse" está indexada (23 dic), aún sin impresiones para el plural.

**Por qué ganan:** (1) intención de comparar: listas con precio "desde" y n.º de hoteles (OTAs, Ayenda); (2) el paquete depende de precio + Perfil de Empresa; (3) autoridad: Ayenda 598 dominios de referencia, Sonesta 65, Roseliere 41 (con spam score 32 heredado del WordPress); (4) Sonesta usa "hotel en Bucaramanga" aunque está en Floridablanca y aparece en las dos búsquedas; (5) la Alcaldía, con autoridad .gov.co, enlaza hoteles locales.

**Aplicado el 28 dic (staging):** schema `Hotel` con `alternateName`, `postalCode` 681004, `hasMap` a la ficha de Google, `areaServed` (Floridablanca, Bucaramanga, Girón, Piedecuesta) y `containedInPlace`; FAQ de la Home con las preguntas reales de Google (mejor zona, hoteles cerca del C.C. Cañaveral, noche en pareja); H1 de `/ubicacion` con "Hotel en Cañaveral, Floridablanca" y 2 FAQ nuevas (¿Floridablanca es parte de Bucaramanga?, hoteles cerca del C.C. Cañaveral).

**Pendiente (Felipe):** activar enlaces de reserva gratuitos de Google Hotel Center con SiteMinder · pedir a la Secretaría de Turismo de Floridablanca corregir "Roselier" → "Hotel Roseliere" y enlazar a https://hotelroseliere.com/ · completar la descripción del Perfil de Empresa (vacía en la API) · seguir pidiendo reseñas · enlaces desde medios locales (Vanguardia, Cámara de Comercio, gremios) para subir autoridad.
