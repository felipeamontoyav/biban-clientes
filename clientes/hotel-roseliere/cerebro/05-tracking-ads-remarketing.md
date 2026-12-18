# 05 · Medición, señales para Ads y remarketing

> Objetivo: que **cada reserva, cada WhatsApp y cada llamada** quede atribuida a su campaña real y vuelva como señal a Google Ads y a Meta.
> Sin señales limpias, los algoritmos de puja optimizan a ciegas y la tasa de cierre no sube, por bueno que sea el sitio.

## 0. IDs y cuentas
| Plataforma | ID | Estado |
|---|---|---|
| Google Tag Manager | `GTM-58786PTM` | Activo (se reutiliza el mismo contenedor) |
| GA4 | Propiedad `434471822` · Measurement ID `G-WZMTZFB1X0` | Activo; recibe los eventos del motor SiteMinder |
| Google Ads | `558-614-7291` (MCC `6287287923`) | PMax activa |
| Search Console | `https://hotelroseliere.com/` (propiedad de prefijo de URL) | Activo; falta la propiedad de dominio |
| Meta Pixel / CAPI | Conjunto "Pixel Checkout" `690939433535824` (sitio nuevo vía GTM v14 + motor SiteMinder + API de conversiones diaria). "Pixel Roselier" `474490488848572` está inactivo: no usar | Activo desde 13 dic 2026 (ver §14) |
| Microsoft Clarity | ⚠️ No existe | **Crear** (gratis) |
| Kommo | CRM de WhatsApp | Activo; sin retorno de conversiones a Ads |

## 1. Diagnóstico (13 dic 2026, datos reales)
| # | Hallazgo | Evidencia | Impacto |
|---|---|---|---|
| D1 | **Atribución de reservas rota** | De 42 compras en 90 días, **37 (≈ 91 % de los ingresos: $30,7 M de $33,5 M COP)** aparecen como `hotelroseliere.com / referral` | GA4 no sabe qué campaña trajo la reserva: la sesión se corta al pasar al motor (dominio cruzado mal configurado) |
| D2 | **La conversión de reserva en Google Ads dejó de registrar el 12 nov 2026** | "Reserva confirmada SiteMinder" (`AW-11041549252/zJwDCPS6_L4cEMTXgpEp`) sí funcionó: jun 4 · jul 7 · ago 8 · sep 11 · oct 11,7 · nov 4,3 (la última el 12 nov). Desde el 13 nov: **0**, mientras GA4 sigue registrando reservas (6, 4, 1 y 2 por semana) | PMax (tROAS 1,9) quedó sin señal: Google la marca como **"mal configurada"** y su gasto cayó de $4,7 M (oct) a $0,56 M (1–12 dic) |
| D3 | **Key events inflados en GA4** | `first_visit` (15.002) y `add_to_cart` (1.017) están marcados como key events | Reportes de "conversiones" que no son reservas; confunde las decisiones |
| D4 | **Tráfico de Display sin valor** | Display: 15.105 sesiones, 34 % de engagement, **$0** en ingresos atribuidos | Presupuesto en inventario de baja calidad (en parte es efecto de D1 y D2) |
| D5 | **WhatsApp y teléfono sin valor real** | Se miden (103 WhatsApp y 68 llamadas en 30 días en Ads) con valor 1 | El algoritmo no distingue un WhatsApp de un clic cualquiera |
| D6 | **Sin Meta Pixel ni CAPI** | El contenedor solo tiene GA4 | Meta no puede optimizar ni hacer remarketing con datos del sitio |
| D7 | **Las reservas por WhatsApp no regresan a Ads** | Kommo cierra ventas, pero ninguna vuelve a Google ni a Meta | La mayor parte del cierre real es invisible para las campañas |
| D8 | Embudo del motor | view_item_list 5.746 → add_to_cart 1.017 → purchase 42 (**4,1 %** de add_to_cart a compra) | Hay fuga grande dentro del motor: precio, pago o confianza (medir y probar) |

## 2. Arreglos urgentes en el sitio ACTUAL (no esperan al sitio nuevo)
Cada día sin estos arreglos, la pauta aprende mal. Tiempo estimado: 1 tarde.

1. **Dominio cruzado GA4** (corrige D1):
   GA4 → Administrar → Flujos de datos → Web → Configurar etiqueta → **Configurar dominios** → agregar `hotelroseliere.com` y `direct-book.com` (condición "contiene").
   Luego **Referencias no deseadas**: `direct-book.com`, `hotelroseliere.com`, `siteminder.com`.
   En SiteMinder: confirmar que el plug-in GA4 usa **`G-WZMTZFB1X0`**.
   **Prueba:** clic en "Reservar" → la URL del motor debe traer `_gl=` → reserva de prueba → en GA4 DebugView la compra debe aparecer con la fuente original (por ejemplo `google / cpc`).
2. **Key events** (corrige D3): desmarcar `first_visit` y `add_to_cart`. Dejar: `purchase`, `GA - WhatsApp`, `GA - Telefono` (luego `generate_lead`).
3. **Reactivar la conversión de reserva** (corrige D2), **lo más urgente**:
   - En SiteMinder → integración de Google Ads: confirmar que sigue configurado el ID `AW-11041549252` con la etiqueta `zJwDCPS6_L4cEMTXgpEp` y que no se desconectó cerca del 12–13 nov (cambio de plantilla del motor, banner de cookies o actualización de SiteMinder).
   - Hacer una reserva de prueba (cancelable) con `?gclid=TEST` y revisar en Google Ads → Conversiones → Diagnóstico.
   - Mantener **una sola compra primaria** (esta). La importación de GA4 `purchase` queda oculta/secundaria para no duplicar.
   - Las acciones de "campaña inteligente" se dejan como están mientras existan esas campañas (§7 y archivo 13: reemplazarlas por Search).
4. **Valor a los contactos** (corrige D5). ✅ **Aplicado el 13 dic 2026:** "Hotel Roseliere (web) GA - WhatsApp" pasó a **primaria** con valor fijo de **$50.000 COP**
   (≈ reserva promedio de $700.000 × un cierre conservador del 7 % por WhatsApp ⚠️ ajustar con el dato real de Kommo), y la meta CONTACT/WEBSITE quedó **ofertable en PMax**.
   Motivo: PMax no tenía ninguna señal desde el 13 nov. **Revertir** (volver a secundaria) cuando la conversión de reserva vuelva a registrar y supere 30 reservas/mes.
   "GA - Telefono" se deja secundaria: cuenta clics en el enlace `tel:` muchas veces por clic (716 en sep) y no es una señal confiable.
5. **Display/PMax** (D4): revisar las ubicaciones y los activos; excluir apps y juegos; dar señales de audiencia de calidad (§6). Volver a evaluar 14 días después de los arreglos 1–3.

## 3. Arquitectura de medición (sitio nuevo)
```
Sitio (Astro) ── dataLayer ──► GTM-58786PTM ──► GA4 (G-WZMTZFB1X0)
     │                               ├──► Google Ads (conversion linker, remarketing, conversiones)
     │                               ├──► Meta Pixel  ──┐
     │                               └──► Clarity        │ deduplicación por event_id
     │                                                   ▼
     ├── /api/capi.php (servidor) ─────────────────► Meta Conversions API
     │
     └── Deep link al motor (_gl + UTM + gclid/fbclid)
                 │
                 ▼
     SiteMinder (direct-book.com): plug-in GA4 → purchase · integración Google Ads → conversión
                 │
WhatsApp ─► Kommo (código de referencia con gclid/fbclid) ─► reserva cerrada
                 └──► Conversiones offline: Google Ads (import de clics) + Meta CAPI
```

## 4. Plan de eventos (dataLayer → GTM)
| Momento | `event` | Parámetros | GA4 | Meta | Google Ads |
|---|---|---|---|---|---|
| Ve una página de habitación o plan | `view_item` | ecommerce.items | view_item | ViewContent | Remarketing |
| Busca fechas | `search` | stay.* | search | Search | Remarketing |
| Ve habitaciones con precio | `view_item_list` | ecommerce.items | view_item_list | – | – |
| Clic en "Reservar" (sale al motor) | `begin_checkout` | ecommerce, stay, event_id | begin_checkout | **InitiateCheckout** | Secundaria |
| Reserva confirmada | (motor) `purchase` | transaction_id, value | purchase | **Purchase** (CAPI/offline) | **Primaria** |
| Clic en WhatsApp | `contact` | method=whatsapp, page_type, event_id | contact | Contact | Primaria temporal con valor (§2.4) |
| Clic en teléfono | `contact` | method=phone | contact | Contact | Secundaria |
| Formulario de eventos | `generate_lead` | form=eventos, personas, event_id | generate_lead | Lead | Secundaria |
| Scroll 75 % en el blog | `content_engaged` | slug, cluster | content_engaged | – | Audiencia |

### Contrato del dataLayer (el sitio lo envía así; GTM lo consume)
```js
// src/lib/track.js
export function track(event, data = {}) {
  window.dataLayer = window.dataLayer || [];
  if (data.ecommerce) window.dataLayer.push({ ecommerce: null });   // limpia el ecommerce anterior
  const event_id = crypto.randomUUID();
  window.dataLayer.push({ event, event_id, page_type: document.body.dataset.pageType, ...data });
  return event_id;  // se reutiliza para la llamada a /api/capi.php (deduplicación)
}

// Ejemplo: clic en Reservar
track('begin_checkout', {
  ecommerce: { currency: 'COP', value: 783000,
    items: [{ item_id: 'suite-presidencial', item_name: 'Suite Presidencial', item_category: 'habitacion',
              item_variant: 'Plan Romántico', price: 391500, quantity: 2 }] },
  stay: { check_in: '2027-01-10', check_out: '2027-01-12', nights: 2, adults: 2, children: 0, lead_time_days: 28 }
});
```

## 5. Contenedor GTM: `gtm-contenedor-roseliere-v1.json`
Archivo listo para importar (GTM → Administrar → **Importar contenedor** → espacio de trabajo **nuevo** → **Combinar** → "Cambiar el nombre de los conflictos").
Contiene:
| Tipo | Elementos |
|---|---|
| Consentimiento | Consent Mode v2 por defecto (denegado hasta que el banner acepte) + actualización desde el banner (`consent_update`) |
| Google | Etiqueta de Google GA4 · conversion linker con dominio cruzado `direct-book.com` · remarketing de Google Ads · eventos GA4: search, view_item, view_item_list, begin_checkout, contact, generate_lead, content_engaged |
| Google Ads | Conversiones: begin_checkout, WhatsApp, lead (**en pausa** hasta pegar el ID y las etiquetas reales en las variables constantes) |
| Meta | Pixel base + ViewContent, Search, InitiateCheckout, Contact, Lead con `eventID` para deduplicar con CAPI (**en pausa** hasta pegar el Pixel ID) |
| Clarity | Etiqueta de Microsoft Clarity (**en pausa** hasta pegar el Project ID) |
| Variables | Constantes de IDs, variables de la capa de datos (event_id, ecommerce, stay, method, page_type) |

**Para activar:** el ID de Google Ads ya viene cargado (`11041549252`). Crea en Google Ads las acciones "begin_checkout web", "WhatsApp web" y "Lead eventos" (tipo Sitio web → manual), pega sus etiquetas, el Pixel ID y el ID de Clarity en las variables `CONST - …`, quita la pausa de las etiquetas, revisa todo en **Vista previa** y publica.
El contenedor está pensado para el **sitio nuevo** (escucha los eventos del dataLayer del §4). En el sitio actual solo se aplican los arreglos del §2.

> Al lanzar el sitio nuevo se **pausan** las etiquetas viejas "GA - WhatsApp" y "GA - Telefono" (basadas en clics de enlaces) para no duplicar con `contact`.
> Las conversiones de Google Ads que se importan desde GA4 se dejan como **secundarias**, para no contar doble con las etiquetas de GTM.

## 6. Meta: Pixel + Conversions API
1. Business Manager del hotel → Administrador de eventos → crear el dataset/Pixel "Hotel Roseliere" → copiar el ID → variable `CONST - Meta Pixel ID`.
2. Verificar el dominio `hotelroseliere.com` en Business Manager (registro TXT en Hostinger).
3. **CAPI en el servidor** (`public/api/capi.php`): recibe `{event_name, event_id, value, fbp, fbc, url}` desde el navegador y lo reenvía a `graph.facebook.com/v21.0/<PIXEL_ID>/events` con el token guardado en `/home/u165461641/domains/hotelroseliere.com/config/roseliere.php`. El mismo `event_id` que el Pixel → Meta deduplica.
4. **Purchase**: ⚠️ verificar si el motor SiteMinder admite el Meta Pixel. Si no, el Purchase llega por **conversiones offline** (§8).
5. Optimización: InitiateCheckout al inicio → Purchase cuando haya ≥ 50 por semana.

## 7. Google Ads: configuración final
| Acción de conversión | Origen | Primaria | Valor | Conteo |
|---|---|---|---|---|
| Reserva confirmada | SiteMinder (o importación de GA4 `purchase`) | **Sí** | Dinámico | Cada una |
| Reserva por WhatsApp (offline) | Kommo → importación de clics | **Sí** | Valor real de la reserva | Cada una |
| WhatsApp clic | GTM | Temporal (§2.4) | Estimado | Una |
| Inicio de reserva (begin_checkout) | GTM | No | Total cotizado | Una |
| Lead de eventos | GTM | No | Estimado ⚠️ | Una |
| Llamadas | Extensión de llamada ≥ 60 s | No (sí cuando se valide) | Estimado | Una |

Además: **conversiones avanzadas** (enhanced conversions) en la integración del motor si existen; **Customer Match** con huéspedes anteriores (excluir de prospección, usar en PMax); vincular **GA4 ↔ Ads** (ya hay importaciones) y **Perfil de Empresa ↔ Ads** (activos de ubicación); revisar **Google Hotel Ads / enlaces de reserva gratuitos** (ya entran reservas desde `GoogleHotelAds`).

## 8. Conversiones offline desde WhatsApp y Kommo (la palanca escondida)
La mayoría de las reservas que se cierran por WhatsApp hoy no le enseñan nada a la pauta.
1. **Captura**: al aterrizar, el sitio guarda `gclid`/`gbraid`/`wbraid`/`fbclid` + UTM (90 días, cookie propia).
2. **Código de referencia en el mensaje**: el botón de WhatsApp agrega al texto prellenado un código corto, por ejemplo `Ref: R7K2`. `/api/ref.php` guarda en la base MySQL de Hostinger (conexión a `127.0.0.1`, credenciales en `/home/u165461641/domains/hotelroseliere.com/config/roseliere.php`, nunca en el repo) el par `R7K2 → {gclid, fbclid, utm, landing, fecha}`.
3. **Kommo**: un campo "Ref web" en el lead (el bot lo extrae del primer mensaje con una regla). Al pasar el lead a **"Reserva confirmada"** se registran el valor y la fecha.
4. **Retorno** (semanal al inicio; automático después con Make o n8n):
   - Google Ads → *Conversiones → Subidas* → CSV `Google Click ID, Conversion Name, Conversion Time, Conversion Value, Currency`.
   - Meta → CAPI con `action_source: "business_messaging"` o "system_generated" + email/teléfono con hash.
5. Resultado: Google y Meta aprenden qué anuncios generan reservas reales, también las que se cierran por WhatsApp.

## 9. Herramientas de Google y complementos
| Herramienta | Acción |
|---|---|
| **Search Console** | Crear la **propiedad de dominio** (TXT en Hostinger); enviar `sitemap-index.xml`; vincular con GA4; revisar Core Web Vitals e indexación del blog |
| **Bing Webmaster Tools** | Importar desde Search Console (alimenta a Copilot y ChatGPT Search) |
| **Perfil de Empresa de Google** | Enlace del sitio con UTM: `?utm_source=google&utm_medium=organic&utm_campaign=gbp`; enlace de reserva del hotel con UTM `gbp_booking` |
| **Google Hotel Center** | Confirmar que SiteMinder envía precio y disponibilidad (enlaces gratuitos + Hotel Ads) |
| **Microsoft Clarity** | Mapas de calor y grabaciones de sesión en el sitio (ver dónde dudan antes de "Reservar"); integrar con GA4 |
| **Looker Studio** | Tablero único: sesiones → búsquedas → begin_checkout → reservas (web + WhatsApp) por canal |

## 10. Audiencias de remarketing
| Audiencia | Regla | Ventana | Mensaje |
|---|---|---|---|
| **Buscó fechas y no reservó** | `search`/`begin_checkout` sin `purchase` | 14 días | "Tus fechas siguen disponibles" + beneficio directo |
| Check-in cercano | `begin_checkout` con `lead_time_days` ≤ 10 | 10 días | "Tu escapada es en X días" (urgencia real) |
| Vio Vértigo | `/vertigo` | 30 días | Atardecer + noche en la Presidencial |
| Vio spa o romántico | `/spa`, `/planes/romantico` | 30 días | Ritual + noche (Placer) |
| Lectores del blog | `content_engaged` | 60 días | Plan relacionado con lo que leyó |
| Corporativo | `/corporativo` | 60 días | Tarifa empresas |
| Huéspedes anteriores | Customer Match / Meta (Kommo + SiteMinder) | 540 días | Regreso; excluir de prospección |
| Compradores | `purchase` | 30 días | **Excluir** de los anuncios de reserva |

## 11. Palancas de cierre más allá de la medición
| Palanca | Por qué sube el cierre | Cómo |
|---|---|---|
| **Velocidad de respuesta en WhatsApp** | Responder en < 5 min multiplica el cierre frente a responder en 1 h | Bot de Kommo 24/7 con disponibilidad y deep link; alerta a recepción; medir el tiempo de primera respuesta |
| **Rescate del motor (D8)** | El 96 % de quien elige habitación no paga | Clarity + reservas de prueba para encontrar la fricción (pago, tarifas confusas, impuestos sorpresa); revisar la configuración del motor con SiteMinder |
| **Precio transparente desde el inicio** | Los impuestos sorpresa matan la compra | Mostrar en el sitio el total con impuestos (de `/api/quote`) |
| **Paridad de tarifas** | Si una OTA está más barata, se pierde la reserva directa | Revisión semanal de paridad (Booking/Expedia vs motor) |
| **Pruebas A/B** | Mejora continua medible | 1 prueba cada 2 semanas (titular del hero, beneficio directo, orden de las tarjetas) |
| **Reseñas recientes** | Confianza en el momento de decidir | Pedido automático por WhatsApp post-estancia (archivo 11 §6) |

## 12. QA antes de publicar (checklist)
- [ ] GTM Preview: cada evento del §4 dispara su etiqueta GA4, de Ads y de Meta **una sola vez**
- [ ] GA4 DebugView: `begin_checkout` con value e items; `purchase` del motor con la **fuente original** (no `referral`)
- [ ] La URL del motor incluye `_gl`, UTM y gclid/fbclid
- [ ] Meta Events Manager: eventos del navegador y del servidor deduplicados (columna "Deduplicado")
- [ ] Google Ads: diagnóstico de etiquetas en verde; conversión de prueba registrada en < 24 h
- [ ] Consent Mode: sin consentimiento solo hay pings sin cookies; con consentimiento, todo se activa
- [ ] El código de referencia de WhatsApp llega a Kommo y queda en el lead

## 13. UTM y consentimiento
- UTM: `utm_source={google|meta|ig|email|whatsapp|gbp}&utm_medium={cpc|paid_social|organic|crm}&utm_campaign={objetivo}_{segmento}_{mes}`.
- Consentimiento (Ley 1581): banner con "solo esenciales" y "aceptar todo"; empuja `consent_update` al dataLayer; la política de datos se enlaza en todos los formularios.

## 14. Estado real al 13 dic 2026 (lo que quedó en producción)

**GTM versión 14 — "Embudo, llamadas y pixel Meta (dic 2026)"** (publicada con aprobación de Felipe; fuente: `medicion/build_gtm_v2.py` → `medicion/gtm-roseliere-v2-embudo-meta.json`, importada en modo *Combinar*, solo agrega):
- `GA4 v2 - Embudo del sitio nuevo`: search, view_item_list, view_item, select_item, add_to_cart, generate_lead → G-WZMTZFB1X0.
- Píxel Meta `690939433535824`: PageView (al cargar y en `consent_update`), Search, ViewContent, AddToCart con valor, Lead, Contact WhatsApp/Teléfono con valor 50.000 COP. Requieren consentimiento `ad_storage`.
- `Atribución v2`: guarda gclid/gbraid/wbraid/fbclid/UTM 90 días y los agrega a los enlaces de direct-book.com.
- Verificado en staging (`?gtm=1`): Meta recibe PageView; GA4 recibe page_view y view_item_list.

**Limitación del WordPress actual:** allí GTM-58786PTM no está instalado con su snippet; se carga como *destino* de otra etiqueta de Google (Tag Assistant: "se ha cargado mediante un evento enviado a un destino") y en ese modo no ejecuta las etiquetas de carga de página. Por eso las etiquetas nuevas **solo funcionan en el sitio nuevo**. Se decidió no tocar el WordPress (sale esta semana). Si el lanzamiento se demora, instalar el snippet estándar de GTM en WP y revisar que no duplique GA4.

**Meta — lo que manda SiteMinder:** el plug-in de Meta del motor solo envía `Purchase` en la confirmación, con value y currency, sin datos del cliente y solo si el huésped acepta cookies (7 compras en 4 semanas). No se puede poner código propio en el motor.

**API de conversiones (reservas directas con datos del huésped):** tarea programada diaria "Roseliere · reservas directas a Meta (API de conversiones)" (8:11 a. m. Bogotá, usa Claude in Chrome en el computador de Felipe):
1. SiteMinder › Reservas, filtro *Fecha de realización* = ayer, solo canal Direct Booking (referencias BBE…).
2. En cada detalle se revelan correo y teléfono (botón junto a "Contactos").
3. Se normaliza y cifra con SHA-256 (em, ph, fn, ln, ct, country) y se envía `Purchase` con `event_id` = `order_id` = número de reserva, valor real en COP, `action_source: website`.
4. Envío: Ryze `meta_ads.runGraphWrite` a `690939433535824/events` (usa la conexión de Meta de Ryze; no hizo falta token nuevo). Prueba con `test_event_code` aceptada el 13 dic.
- Se envían **todas** las reservas directas: Meta decide cuáles vienen de sus anuncios.
- Pendiente revisar en Meta (Pixel Checkout › Comprar › Deduplicación) si el plug-in de SiteMinder manda event_id; si hay duplicados, decidir con Felipe.
- Ley 1581: la política de privacidad y las condiciones de reserva deben mencionar que se comparten datos cifrados con plataformas de publicidad para medir. **Pendiente** confirmar con el hotel y agregar el texto en el sitio nuevo.

**Google Ads (hecho el 13 dic por API):** activadas como **secundarias** las importaciones de GA4 "Paso 1 · Vio precios (GA4 view_item_list)" (7943710509), "Paso 2 · Eligió habitación (GA4 add_to_cart)" (7075418795, categoría Agregar al carrito), "Paso 3 · Datos de reserva (GA4 begin_checkout)" (7075713277, Inicio de compra), "Paso 4 · Datos de pago (GA4 add_shipping_info)" (7633709731, Inicio de compra) y "Reserva confirmada GA4 (respaldo)" (6672150375). Primarias: "Reserva confirmada SiteMinder", WhatsApp y Teléfono (50.000 COP). El recuento de "GA - Telefono" no se puede cambiar en importaciones de GA4 (ni por API ni en la interfaz): queda en "Todas"; en el sitio nuevo el clic de teléfono llega como `contact`.

## 15. Píxel en el WordPress actual y audiencias de remarketing (16 dic 2026)
- **El píxel `690939433535824` ya funciona en el WordPress** (hotelroseliere.com): el WordPress carga GTM-58786PTM v14 y Meta registra
  PageView y Contact (WhatsApp/teléfono) desde ese dominio desde el 14 dic 2026 en la noche (Graph API, `stats?aggregation=host|event`).
  No hizo falta instalar nada nuevo; instalar otro píxel duplicaría eventos. (Esto corrige la "limitación del WordPress" del §14.)
- Audiencias creadas en la cuenta publicitaria **Hotel Roseliere** (`act_1146621849637944`), con datos desde hoy hacia atrás (prefill),
  excluyendo el staging `nuevo.`:

| Audiencia | ID | Uso |
|---|---|---|
| Roseliere \| Visitantes del sitio sin reserva \| 30 días | 120255610306340198 | Remarketing principal |
| Roseliere \| Visitantes del sitio \| 180 días | 120255610307280198 | Remarketing amplio y semilla de similares |
| Roseliere \| Contactó por WhatsApp o teléfono sin reserva \| 30 días | 120255610307560198 | Remarketing de intención alta |
| Roseliere \| Reservaron (Purchase) \| 180 días | 120255610307670198 | Excluir de prospección; semilla de similares |
| Roseliere \| Visitantes motor de reservas \| 30 días (ya existía) | 120255564037640198 | Abandono del motor |

- Las audiencias viejas ("web 180 día", "Visitantes web 03042025", "Vis. Checkout", etc.) están desactualizadas o usan el píxel inactivo
  `474490488848572`: no usarlas. Meta necesita ~1.000 personas para entregar bien; hoy el tráfico es bajo, así que el remarketing crecerá con la pauta.

## 16. Reestructuración de pauta para reservas (16 dic 2026, aprobada por Felipe: "soluciona todo")
**Diagnóstico.** Google Ads gastó ≈ $3,2 M COP en 30 días con 0 reservas registradas: la conversión "Reserva confirmada SiteMinder" no
registra desde el 12 nov; "GA - WhatsApp" estaba como **secundaria** (no como dice el §2.4) y "suscripciones de YouTube" contaba como objetivo
ofertable. Las 2 campañas inteligentes ($1,09 M, 4.062 clics baratos, 10 llamadas) traían tráfico de baja intención. GA4 sí ve 7 compras
($11,1 M) en 30 días, pero sin atribución a Ads (D1). En Meta, el remarketing (tráfico, público del motor ≈ 20 personas) llevaba 3 días sin
imprimir; la campaña "Prueba de entrega" es de **conversaciones** (WhatsApp/IG Direct): 81 conversaciones a ≈ $2.450 en 4 días.

**Google Ads (cuenta 558-614-7291):**
- "Hotel Roseliere (web) GA - WhatsApp" → **principal** (valor 50.000). Objetivo ENGAGEMENT/YouTube → no ofertable.
- Nueva campaña **Search | Hotel Floridablanca y Bucaramanga** (24636851693), activa: $40.000/día, Maximizar clics con tope de CPC $2.500,
  solo Búsqueda de Google, Colombia, español, `utm_campaign=search_hotel_floridablanca`. Grupos: *Hotel en Floridablanca y Cañaveral*,
  *Hoteles en Bucaramanga*, *Marca Roseliere* (frase), con anuncios RSA solo con datos verificados y 10 negativas (motel, por horas, empleo, baratos…).
- **Pausadas** las campañas inteligentes "Parejas Luna de Miel y Aniversarios (local)" y "Ubicación del hotel (Nacional e Internacional)".
- PMax: presupuesto de $210.000 → **$80.000/día** (gastaba ≈ $70.000; con la nueva señal de WhatsApp podía dispararse).
- **A los 14 días** (30 dic): si la Search tiene ≥ 15 conversiones, pasar a Maximizar conversiones; revisar términos de búsqueda y negativas.

**Meta (act_1146621849637944):**
- Remarketing: ad set renombrado "Remarketing cálido (web, motor, WhatsApp, IG y FB)", optimiza **vistas de página de destino**,
  públicos: motor 30 d + web sin reserva 30 d + contactó 30 d + **Instagram 180 d** (120255610421170198) + **Facebook 180 d** (120255610421400198);
  excluye "Reservaron 180 d". $20.000/día.
- "Alojamiento local - Prueba de entrega" → renombrada **"Roseliere | Conversaciones WhatsApp e IG | Prospección"** y se mantiene ($60.000/día).

**Pendiente (Felipe):** (1) pedir a SiteMinder que revise la integración de Google Ads del motor (sin conversiones desde el 12 nov);
(2) marcar en Kommo qué conversaciones terminan en reserva para subirlas como conversiones offline a Google y Meta: es la única forma de que
los algoritmos optimicen por reservas reales y no por clics a WhatsApp.

**Revertido el mismo 16 dic 2026 por decisión de Felipe:** las campañas inteligentes son las que históricamente le traen reservas, WhatsApp y
llamadas → **reactivadas** ("Parejas Luna de Miel y Aniversarios (local)" y "Ubicación del hotel (Nacional e Internacional)"). La campaña
Search | Hotel Floridablanca y Bucaramanga queda **pausada** (construida, lista si se decide probarla con presupuesto adicional). Se mantienen:
YouTube fuera de los objetivos, PMax en $80.000/día y los cambios de Meta.

**Decisión de Felipe (16 dic 2026): la única conversión principal de Google Ads es "Reserva confirmada SiteMinder".** "GA - WhatsApp"
volvió a **secundaria** (no se vuelve a subir a principal). Como esa conversión no registra desde el 12 nov, arreglarla con SiteMinder es la prioridad.

## 17. Consent Mode por región (18 dic 2026, aprobado por Felipe)
**Problema:** con el sitio nuevo (17 dic) el consentimiento arrancaba en *denied* para todos: GA4 pasó de 381 sesiones (17 dic) a ~1 (18 dic, mañana) mientras Google Ads llevaba ~145 clics; sin `ad_storage` el gclid no viaja al motor y la conversión de reserva no se atribuye.
**Cambio:** `default` *denied* solo para UE/EEE, Reino Unido y Suiza (parámetro `region`); resto del mundo (Colombia incluida) *granted* con aviso y opción "Solo esenciales" (que hace `update` a *denied*). Política de cookies actualizada en ES/EN. También se redirige `/contectenos/` → `/contacto/` (sitelink de Ads con error de escritura).

## 18. Dominio cruzado sitio → motor (18 dic 2026)
**Hallazgo (revisión de Felipe + verificación):** al pulsar «Reservar esta habitación» el enlace a `direct-book.com` llegaba **sin `_gl`**. GA4 atribuyó las 5 compras del 18 nov–17 dic al propio sitio (referral) y Google Ads no registró ninguna.
Causas: (1) la etiqueta de Google G-WZMTZFB1X0 tiene en «Configurar sus dominios» solo `hotelroseliere.com` (falta `direct-book.com`), por eso en el sitio no existe `google_tag_data.glBridge`; (2) el sitio navega al motor con `location.href`, que la etiqueta nunca decora.
**Corrección en código:** `decorateCrossDomain()` en `src/lib/booking.ts` crea un enlace temporal, le dispara mousedown/keyup para que la etiqueta lo decore y, si no queda decorado, genera `_gl` con `glBridge.generate` a partir de las cookies `_ga`/`_gcl`. Se usa en `goToEngine` (`src/lib/ui.ts`). `gclid` y UTM ya viajaban en la URL.
**Vinculador:** la etiqueta de Google G-WZMTZFB1X0 está en un contenedor donde la cuenta de Biban solo tiene lectura («Configurar sus dominios» no editable) y el espacio de trabajo 14 de GTM-58786PTM tiene 34 cambios viejos sin publicar (20 agregados de Meta CAPI y 14 eliminaciones): publicar desde ahí borraría elementos en vivo. Por eso el vinculador se activa en el sitio: `gtag('set','linker',{domains:['direct-book.com','hotelroseliere.com'], decorate_forms:true, accept_incoming:true})` en `Base.astro`, antes de GTM. `decorateCrossDomain()` genera `_gl` con glBridge incluyendo `_ga`, `_ga_<ID>` y `_gcl_*`. GTM v14 no tiene etiqueta de vinculador de conversiones ni etiquetas de Google Ads.
**Pendiente:** revisar con Felipe el espacio de trabajo 14 de GTM (¿publicar o descartar los cambios de Meta CAPI?) y pedir permiso de edición sobre la etiqueta G-WZMTZFB1X0 para agregar direct-book.com también allí; reserva de prueba cancelable con `?gclid=TEST` para comprobar `_gl`, origen en GA4 y conversión en Ads sin duplicar.
**Verificado en producción (18 dic, 12:20):** el enlace al motor sale con `_gl` que incluye `_gcl_au`, `_ga`, `_ga_WZMTZFB1X0` y `_ga_RX734JQJN8` (`_gcl_aw` aparece cuando la visita trae gclid). Falta la reserva de prueba cancelable con `?gclid=TEST`.
**GTM v15 (18 dic 2026, 12:26, publicada con aprobación de Felipe):** "Ads - Vinculador de conversiones (dominio cruzado direct-book.com)" (tipo gclidw, All Pages, acepta entrantes, decora formularios). Se importó `medicion/gtm-roseliere-v3-vinculador.json` en un **espacio de trabajo nuevo** ("Vinculador direct-book (dic 2026)", id 16) con *Combinar*: 1 agregada, 0 modificadas, 0 eliminadas. El espacio 14 sigue con sus 34 cambios viejos sin publicar (Meta CAPI + 14 variables integradas desactivadas): **no publicar desde el 14**.
**Etiqueta de Google G-WZMTZFB1X0 (cuenta de etiqueta "Reservas" 6224281974):** solo lectura para felipemontoya@biban.co aunque es administrador de GA4: la etiqueta también envía a G-RX734JQJN8 ("Roseliere G4"), y con destinos combinados el permiso es el menor. Para editar «Configurar sus dominios» se necesita ser editor en la propiedad de G-RX734JQJN8 o separar ese destino. No es bloqueante: el sitio y GTM ya vinculan con direct-book.com.
