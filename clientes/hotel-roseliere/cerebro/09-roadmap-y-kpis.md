# 09 · Roadmap y KPIs

## Fases
| Fase | Duración estimada | Entregables | Listo cuando… |
|---|---|---|---|
| **0 · Accesos y verificación** | 1 semana | Pendientes del archivo 10 resueltos: plataforma SiteMinder, API key, UUID, formato de deep link, Meta Pixel | `GET /properties` responde 200 y el deep link está verificado |
| **0b · Repo y deploy** | 1–2 días | Repo `roseliere-web` en GitHub, subdominio `nuevo.hotelroseliere.com`, workflow de GitHub Actions, auto-deploy de Git de Hostinger | Un push a `develop` publica solo en staging |
| **1 · Base y Home** | 2 semanas | Proyecto Astro, tokens de marca, Home completa con MotionHero + BookingBar + RoomCards (precio de referencia) + deep link | Home en staging con Lighthouse móvil ≥ 90 |
| **2 · Precio en vivo** | 1 semana | `/api/quote`, precio real, escasez real, estados de error | Precios = motor en las 5 pruebas |
| **3 · Páginas y landings** | 2 semanas | Habitaciones, Vértigo, Spa, Planes (landings de Ads), Eventos, Corporativo, Ubicación, políticas | Cada campaña activa tiene su landing |
| **4 · Medición** | 1 semana (en paralelo con la 3) | GTM, eventos, dominio cruzado, Pixel + CAPI, conversiones de Google Ads, audiencias | Embudo completo visible en GA4 (exploración de embudo) |
| **5 · Lanzamiento** | 3 días | Redirecciones 301, DNS, QA, campañas actualizadas a las nuevas URLs | Sitio en producción y conversiones registrándose |
| **SEO-0 · Arranque SEO** (en paralelo desde ya) | 2 semanas | Perfil de Empresa de Google optimizado, enlaces de reserva gratuitos, NAP unificado, pedido de reseñas en Kommo, 3 pilares redactados | CTR de marca en aumento en Search Console |
| **SEO-1 · Blog** | Continuo desde el lanzamiento | 2 artículos/semana según el archivo 12; los pilares salen con el sitio | 24 artículos en los primeros 3 meses |
| **6 · Optimización** | Continua | Pruebas A/B (titular del hero, orden de secciones, CTA), versión en inglés, motor embebido (evaluar) | – |

## Línea base (medida el 13 dic 2026, antes de cualquier cambio) — **no modificar: es el "antes" del caso de éxito**
| Métrica | Valor | Fuente |
|---|---|---|
| Reservas web (motor) | 42 en 90 días ≈ **14/mes** | GA4 (13 sep–11 dic 2026) |
| Ingresos web | $33,5 M en 90 días ≈ **$11,2 M/mes** · reserva promedio ≈ **$800.000** | GA4 |
| Sesiones | ≈ 26.000 en 90 días (58 % Display/PMax) | GA4 |
| Embudo del motor | view_item_list 5.746 → add_to_cart 1.017 → purchase 42 (4,1 %) | GA4 |
| Inversión Google Ads | oct $5,9 M · nov $4,1 M (PMax + 2 campañas inteligentes) | Google Ads |
| Valor de reservas atribuidas en Ads | oct $8,6 M (ROAS ≈ 1,5× total; PMax ≈ 1,8×) | Google Ads |
| WhatsApp desde Ads | ≈ 150–250 clics/mes | Google Ads (importado de GA4) |
| Orgánico sin marca | ≈ 20 clics/mes; "hotel en floridablanca santander" en posición 14 | Search Console |
| CTR de marca | 3,5 % en posición 1,4 | Search Console |
| Atribución | 91 % de los ingresos sin origen (`hotelroseliere.com / referral`) | GA4 |

## KPIs y metas
| KPI | Fórmula | Meta a 90 días | Meta a 12 meses |
|---|---|---|---|
| Reservas directas totales (web + WhatsApp) | motor + Kommo "Reserva confirmada" | **2×** la línea base | **4×** |
| CVR de reserva web | compras ÷ sesiones | +50 % | +150 % |
| Tasa de búsqueda | sesiones con `search` ÷ sesiones | ≥ 35 % | ≥ 40 % |
| Paso al motor | `begin_checkout` ÷ `search` | ≥ 40 % | ≥ 50 % |
| Cierre en el motor | `purchase` ÷ `begin_checkout` | ≥ 10 % | ≥ 15 % |
| ROAS de Google Ads (con WhatsApp offline) | ingresos atribuidos ÷ inversión | ≥ 4× | ≥ 7× |
| Atribución | % de ingresos con fuente real | ≥ 90 % | ≥ 95 % |
| % de reservas directas vs OTA | directas ÷ total (SiteMinder) | +5 puntos | +15 puntos |
| Clics orgánicos sin marca | Search Console | 300/mes | 3.000/mes |
| LCP móvil | Core Web Vitals | < 2,5 s | < 2,0 s |

> Las metas se revisan al cierre de cada mes con la línea base de arriba. Todo resultado se reporta **contra el mismo período del año anterior**
> cuando haya estacionalidad (dic–ene, Semana Santa, mitad de año).

## Rutina semanal (una vez publicado)
1. Revisar el embudo en GA4: ¿dónde se cae la gente?
2. Revisar los términos de búsqueda y las audiencias de Google Ads; actualizar los negativos.
3. Subir las conversiones offline a Meta si no hay Pixel en el motor.
4. Proponer 1 prueba A/B y registrar el resultado en `aprendizajes.md` (raíz del repo).
