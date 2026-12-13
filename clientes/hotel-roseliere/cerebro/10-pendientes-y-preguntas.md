# 10 · Pendientes, accesos y preguntas abiertas

> Antes de programar la integración, resolver los bloqueantes (🔴). Actualizar este archivo a medida que se cierran.

## Bloqueantes técnicos
| # | Tarea | Responsable | Estado |
|---|---|---|---|
| ✅ T-01 | Formato del deep link verificado (04 §5) | Felipe | Hecho 13 dic |
| ✅ T-02 | El hotel está en la **SiteMinder Platform** → la API está disponible | Felipe | Confirmado 13 dic |
| 🔴 T-03 | Generar la **API key de propiedad** (Platform → Direct Booking → Configuration → API Integration). **No pegarla en el chat**: va al `.env` local (fuera de Git) y a `/home/u165461641/domains/hotelroseliere.com/config/roseliere.php` | Felipe | En curso |
| 🔴 T-04 | Obtener el **propertyUuid** y los `roomTypeUuid` / `roomRateUuid` (Claude lo lee con un endpoint temporal `api/catalogo.php` en staging, que se borra después) | Claude | Depende de T-03 |
| 🟠 T-05 | Revisar en SiteMinder → Integrations: plug-in GA4, integración con Google Ads, **¿soporta Meta Pixel / GTM?**, metabuscadores (Google free booking links) | Felipe | Pendiente |
| 🟠 T-06 | Crear o confirmar el **Meta Pixel** y el acceso al Business Manager del hotel | Felipe | Pendiente |
| ✅ T-07 | Hosting definido: **Hostinger Cloud** + GitHub Actions (ver archivo 08) | Felipe | Decidido 13 dic |
| 🔴 T-10 | Crear en GitHub el repo privado vacío **`biban-clientes`** (agrupa a todos los clientes) y darle acceso a la app de Claude (08 §9 pasos 1–2) | Felipe | Pendiente |
| 🔴 T-11 | Conectar GitHub en hPanel (Avanzado → Git) | Felipe | Pendiente |
| 🟠 T-12 | ✅ Subdominio `nuevo.hotelroseliere.com` creado el 13 dic (carpeta `public_html/nuevo`, SSL instalándose). Falta: auto-deploy de `deploy-staging` (requiere T-10 y T-11) | Claude | En curso |
| 🔴 T-13 | Crear `/home/u165461641/domains/hotelroseliere.com/config/roseliere.php` (API key de SiteMinder + Property UUID si el panel lo muestra junto a la key) y `.htpasswd-nuevo` en el Administrador de archivos | Felipe | Pendiente |
| 🟠 T-14 | Permitir la extensión de Claude en Chrome para `analytics.google.com` y `tagmanager.google.com` (para que Claude arregle GA4 y GTM con tu sesión) | Felipe | Pendiente |
| 🟢 T-08 | Descargar e inventariar las imágenes de hotelroseliere.com (archivo 06 §1) | Claude | Listo para empezar |
| 🟢 T-09 | Elegir el hero de MotionSites y 2 fondos de acento (shortlist en el archivo 06 §3) | Felipe | Listo para empezar |

## Pendientes de medición (urgentes: afectan la pauta HOY)
| # | Tarea | Responsable | Estado |
|---|---|---|---|
| 🔴 M-01 | Configurar el dominio cruzado en GA4 (`hotelroseliere.com` + `direct-book.com`) y las referencias no deseadas; probar con una reserva (05 §2.1) | Felipe | Pendiente |
| 🔴 M-02 | Desmarcar `first_visit` y `add_to_cart` como key events en GA4 | Felipe | Pendiente |
| 🔴 M-03 | **Reactivar "Reserva confirmada SiteMinder"**: dejó de registrar el 12 nov. Revisar en SiteMinder la integración de Google Ads (`AW-11041549252` / `zJwDCPS6_L4cEMTXgpEp`) + reserva de prueba (05 §2.3) | Felipe + SiteMinder | Diagnosticado 13 dic |
| ✅ M-04 | WhatsApp como primaria con valor de $50.000 y meta CONTACT/WEBSITE ofertable en PMax | Claude | Aplicado 13 dic · **revertir** cuando M-03 esté resuelto y haya ≥ 30 reservas/mes |
| 🟠 M-04b | Confirmar con Kommo la tasa real de cierre por WhatsApp y el valor promedio → ajustar los $50.000 | Felipe + Luisa | Pendiente |
| 🟠 M-10 | Revisar PMax 14 días después de los cambios (estado "mal configurada", gasto, valor de conversión) | Claude / Felipe | 27 dic 2026 |
| 🟠 M-05 | Crear el Meta Pixel, verificar el dominio y generar el token de CAPI | Felipe | Pendiente |
| 🟠 M-06 | Crear un proyecto en Microsoft Clarity | Felipe | Pendiente |
| 🟠 M-07 | Campo "Ref web" en Kommo + etapa "Reserva confirmada" con valor (05 §8) | Felipe + Luisa | Pendiente |
| 🟠 M-08 | Propiedad de dominio en Search Console + Bing Webmaster Tools | Felipe | Pendiente |
| 🟢 M-09 | Importar `gtm-contenedor-roseliere-v1.json` en un espacio de trabajo nuevo de GTM (sin publicar hasta el sitio nuevo) | Felipe | Listo |

## Pendientes SEO
| # | Tarea | Responsable | Estado |
|---|---|---|---|
| 🔴 S-01 | Medir en Google Maps el trayecto Hotel → Cabecera y Hotel → centro de Bucaramanga (horario normal y hora pico) para sostener el claim "a 15 minutos" | Felipe | Pendiente |
| 🔴 S-02 | Acceso de administrador al **Perfil de Empresa de Google** del hotel (y crear uno para Vértigo si no existe) | Hotel / Felipe | Pendiente |
| 🟠 S-03 | Activar los **enlaces de reserva gratuitos de Google Hotels** vía SiteMinder (ataca el CTR de marca del 3,5 %) | Felipe + SiteMinder | Pendiente |
| 🟠 S-04 | Decidir qué keywords de Vértigo ataca vertigorooftop.co y cuáles el sitio del hotel (11 §3.3) | Felipe | Pendiente |
| 🟠 S-05 | Elegir 1–2 autores reales del equipo para firmar el blog (foto + bio) | Hotel | Pendiente |
| 🟠 S-06 | Exportar las URLs indexadas actuales (Search Console → Páginas) para el mapa de redirecciones 301 | Claude | Listo para empezar |
| 🟢 S-07 | Unificar el nombre "Hotel Roseliere" en las OTAs (hoy aparece "Hotel Roseliere Bucaramanga") | Hotel | Pendiente |

## Preguntas para el hotel (enviar a Raúl / Jazmín / Luisa)
1. ¿Cuál es la **política de cancelación** real configurada en el motor? (¿se puede comunicar "gratis hasta 24 h"?)
2. ¿Qué **beneficio exclusivo** podemos dar por reservar directo? (detalle de bienvenida, late checkout sujeto a disponibilidad, bebida en Vértigo…)
3. ¿Los nombres de las habitaciones en SiteMinder coinciden con los del sitio? ¿Corregimos "Delux" → "Deluxe"?
4. ¿Qué **planes** (romántico, spa + noche) existen como rate plan en el motor y cuáles se venden solo por WhatsApp?
5. ¿Hay tarifa corporativa publicable o siempre es por solicitud?
6. ¿Los precios publicados incluyen IVA? ¿Cómo se maneja el IVA para huéspedes extranjeros?
7. ¿Pueden hacer una **sesión de foto y video de medio día** (lista de tomas en el archivo 06 §4)?
8. ¿Puntaje y número de reseñas actuales en Google y Booking que podamos citar?
9. Número de RNT para el footer.
10. ¿Exportan las reservas desde SiteMinder (email/teléfono) para subirlas como audiencias y conversiones offline? (con la autorización de datos vigente)

## Decisiones tomadas (registro)
- 13 dic 2026: Se usa **Direct Booking API** (solo lectura) + **deep link** al motor de SiteMinder. El motor embebido se evalúa en la fase 6.
- 13 dic 2026: Stack definitivo: **Astro estático + Tailwind + proxy PHP en Hostinger Cloud**. Código en GitHub (`roseliere-web`) con deploy por GitHub Actions + SSH.
- 13 dic 2026: **Repo principal `felipeamontoyav/biban-clientes`** con una carpeta por cliente (`clientes/hotel-roseliere/`); se podrá migrar a una organización después.
- 13 dic 2026: **Modo conversacional**: todo se trabaja desde el chat de Claude; deploy GitHub Actions → rama `deploy-staging` → auto-deploy de Git de Hostinger (sin SSH ni terminal).
- 13 dic 2026: Staging en el **subdominio** `nuevo.hotelroseliere.com` (no en una carpeta), protegido con contraseña y noindex. Producción solo en el lanzamiento.
- 13 dic 2026: Blog en `/blog/` con 7 clusters y 3 pilares; 2 artículos por semana. Posicionamiento: "hotel moderno en Floridablanca a ~15 min de Bucaramanga" + experto local.
- 13 dic 2026: MotionSites aporta estructura y movimiento; los protagonistas visuales son fotos y videos reales del hotel.
