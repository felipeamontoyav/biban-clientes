# 04 · Integración con SiteMinder

> Fuente: documentación oficial developer.siteminder.com (consultada el 13 dic 2026). Lo marcado ⚠️ debe verificarse.

## 1. Qué API usar y qué permite
SiteMinder tiene varias APIs (pmsXchange, SiteConnect, Channels Plus, SMX y Direct Booking). Para un hotel que quiere
su propio flujo de reservas en su sitio web, la que aplica es la **Direct Booking API**. Las demás son para PMS, OTAs,
canales o aplicaciones que requieren alianza con SiteMinder.

**Lo que hace la Direct Booking API:**
- Lee datos de la propiedad, tipos de habitación, tarifas (rate plans) y **cotizaciones con precio y disponibilidad en tiempo real**.
- Es de **solo lectura hasta la etapa de cotización**. **No crea reservas.**
- La reserva y el pago **se completan siempre en el motor de SiteMinder** (direct-book.com), al que llevamos al huésped con todo pre-cargado.

**Por qué esto es bueno:** el pago, el PCI, las confirmaciones y la sincronización con las OTAs siguen a cargo de SiteMinder.
Nosotros controlamos el 90 % de la experiencia (búsqueda, comparación, persuasión) y el motor solo cierra la venta.

## 2. Requisitos para que funcione (validar con el hotel)
- ✅ El hotel debe tener una suscripción activa a **Direct Booking** (el motor ya opera en `direct-book.com/properties/hotelroseliere`).
- ✅ El hotel está en la **SiteMinder Platform** (confirmado por Felipe el 13 dic 2026): la API está disponible. El Plan B (§8) queda solo como respaldo si la API falla.
- ⚠️ **API key de propiedad**: se genera en *Platform → Direct Booking → Configuration → API Integration* (usuario administrador).
- ⚠️ **propertyUuid**: se obtiene con `GET /properties/{uuid}` o desde el panel. Guardarlo en variables de entorno.

## 3. Datos técnicos
- **Base URL:** `https://directbooking.siteminder.com/public-api/api`
- **Autenticación:** header `x-sm-api-key: <API_KEY>`
- **Uso:** solo de servidor a servidor. **Nunca** desde el navegador (expondría la key).
- **Límite:** 100 llamadas por minuto por key. Ante un error 429, reintentar con *backoff* exponencial.
- **Paginación:** parámetros `page` y `perPage` (por defecto 10, máximo 50). Recorrer hasta que `page` = `totalPages`.
- **Estancia máxima por cotización:** 31 noches.
- **Caché:** evitar cachés largos para no mostrar disponibilidad vieja. **Nuestra regla: 120 s para quotes y 24 h para room-types/rates.**
- **Errores:** 400, 401 (key inválida), 403 (sin suscripción a Direct Booking), 404, 429, 500. Cada respuesta trae el header `X-SM-TRACE-TOKEN` (registrarlo en los logs).
  Nunca mostrarle errores crudos al huésped.

### Endpoints
| Método | Ruta | Uso en el sitio |
|---|---|---|
| GET | `/properties/{propertyUuid}` | Datos generales; incluye `bookingEngineUrl`, moneda, zona horaria, términos |
| GET | `/properties/{propertyUuid}/room-types` | Catálogo de habitaciones (nombre, m², ocupación máxima). **No trae imágenes ni amenidades** |
| GET | `/properties/{propertyUuid}/room-types/{roomTypeUuid}` | Detalle de una habitación ⚠️ (confirmar la ruta exacta en la referencia) |
| GET | `/properties/{propertyUuid}/room-rates` | Tarifas/planes (romántico, con desayuno, etc.) ⚠️ (confirmar la ruta) |
| GET | `/properties/{propertyUuid}/quotes` | **Precio + disponibilidad para fechas y huéspedes** |

### `GET /quotes`: parámetros
| Parámetro | Tipo | Notas |
|---|---|---|
| `checkIn` | string `YYYY-MM-DD` | requerido |
| `checkOut` | string `YYYY-MM-DD` | requerido; máximo 31 noches después del check-in |
| `adults` | int | por defecto 1 |
| `children` | int | por defecto 0 |
| `infants` | int | por defecto 0 |
| `withBreakdown` | bool | desglose por noche |
| `promocode` | string | precios con la promoción aplicada |

**Respuesta:** arreglo de `Quote` con: `roomTypeUuid`, `roomRateUuid`, `checkInDate`, `checkOutDate`, `lengthOfStay`,
`availability`, `occupancy{adults,children,infants}`, `price{gross, net, tax, serviceCharge, currency, taxes[], mandatoryExtras[]}`,
`depositType`, `depositAmount`, `creditCardSurcharges[]`, `nonGuaranteeCutoffTime`, `breakdown[]{date, gross, discount, promoDiscount}`.

> Mostrar `price.gross` como precio total (con impuestos). Verificar con el hotel si el IVA aplica a extranjeros y cómo comunicarlo.

## 4. Arquitectura propuesta
```
Navegador ── GET /api/quote?in=2027-01-10&out=2027-01-12&ad=2&ch=0&promo=
   │
   ▼
public/api/quote.php en Hostinger   ← API key en /home/u165461641/domains/hotelroseliere.com/config/roseliere.php (fuera del repo); código en 08 §7
   │  · valida parámetros (fechas futuras, ≤31 noches, ocupación ≤ máximo)
   │  · caché de 120 s por combinación (fechas+huéspedes+promo)
   │  · llama a SiteMinder con x-sm-api-key
   │  · une la respuesta con el contenido local (fotos, textos, slug) por roomTypeUuid
   ▼
Respuesta JSON limpia para el frontend:
[{ slug, nombre, roomTypeUuid, ratePlans:[{roomRateUuid, nombrePlan, total, porNoche, moneda}],
   disponibles, escasez:boolean, deepLink }]
```

### Contenido local unido por UUID (`/src/data/rooms.json`)
```json
[
  {
    "roomTypeUuid": "⚠️-pendiente",
    "slug": "suite-presidencial",
    "nombre": "Suite Presidencial",
    "m2": 43,
    "fotos": ["/img/rooms/suite-presidencial-01.avif"],
    "video": "/video/suite-presidencial.mp4",
    "highlights": ["Vista 360°", "Jacuzzi", "43 m²"],
    "precioReferencia": 391500
  }
]
```

## 5. Paso al motor: deep link
Base: `https://direct-book.com/properties/hotelroseliere`

**Parámetros documentados por fuentes de integración:**
- `promotion_code=CODIGO`: aplica un código promocional.
- `room_type=...`: abre directamente una habitación.
- `ratePlanId=...`: abre directamente una tarifa (si el ID es incorrecto, se muestran todas).

**Parámetros de fechas y huéspedes: ✅ VERIFICADOS el 13 dic 2026** con una búsqueda real en el motor del hotel:
```
https://direct-book.com/properties/hotelroseliere?locale=es&items[0][adults]=2&items[0][children]=1&items[0][infants]=0&currency=COP&checkInDate=2026-12-17&checkOutDate=2026-12-18&trackPage=yes
```
| Parámetro | Formato | Nota |
|---|---|---|
| `locale` | `es` / `en` | Idioma del motor |
| `items[0][adults]` · `[children]` · `[infants]` | entero | Habitación 1; para 2 habitaciones se agrega `items[1][…]` |
| `currency` | `COP` | |
| `checkInDate` · `checkOutDate` | `YYYY-MM-DD` | Mismo formato que la API (`checkIn`/`checkOut`) |
| `trackPage` | `yes` | Lo agrega el propio motor; se conserva |
| `promotion_code`, `room_type`, `ratePlanId` | – | Documentados por terceros; ⚠️ probar `room_type` con un `roomTypeUuid` real |

> Al codificar la URL, los corchetes se escapan (`items%5B0%5D%5Badults%5D`); el motor los acepta así. `URLSearchParams` lo hace solo.

**Además siempre se agregan:** los parámetros UTM recibidos (`utm_source`, `utm_medium`, `utm_campaign`, `gclid`, `fbclid`)
y el *linker* de GA4 (`_gl`), que se agrega solo si el dominio cruzado está configurado (archivo 05).

### Función de referencia
```js
export function buildBookingUrl({ checkIn, checkOut, adults = 2, children = 0, roomType, ratePlanId, promo }) {
  const u = new URL('https://direct-book.com/properties/hotelroseliere');
  u.searchParams.set('locale', 'es');
  u.searchParams.set('currency', 'COP');
  u.searchParams.set('items[0][adults]', adults);             // ✅ verificado
  u.searchParams.set('items[0][children]', children);         // ✅
  u.searchParams.set('items[0][infants]', 0);                 // ✅
  if (checkIn)  u.searchParams.set('checkInDate', checkIn);   // ✅ YYYY-MM-DD
  if (checkOut) u.searchParams.set('checkOutDate', checkOut); // ✅
  u.searchParams.set('trackPage', 'yes');                     // ✅
  if (roomType)   u.searchParams.set('room_type', roomType);
  if (ratePlanId) u.searchParams.set('ratePlanId', ratePlanId);
  if (promo)      u.searchParams.set('promotion_code', promo);
  // Conserva los UTM y click IDs de la sesión
  const keep = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid'];
  const saved = JSON.parse(sessionStorage.getItem('attrib') || '{}');
  keep.forEach(k => saved[k] && u.searchParams.set(k, saved[k]));
  return u.toString();
}
```

## 6. ¿Motor embebido o en pestaña aparte?
| Opción | Ventaja | Desventaja | Recomendación |
|---|---|---|---|
| Motor embebido en nuestro dominio (iframe/widget) | El usuario no "sale" del sitio | SiteMinder debe **aprobar el dominio**; rastreo dentro del iframe más difícil; en móvil se siente pesado | Fase 2, si los datos lo justifican |
| **Deep link a direct-book.com (misma pestaña)** | Rápido, robusto, medible con dominio cruzado de GA4 | El usuario cambia de dominio | ✅ **Fase 1** |

## 7. Medición de la reserva (purchase)
- En SiteMinder: activar el **plug-in de Google Analytics 4** con el mismo Measurement ID del sitio y configurar el **dominio cruzado**.
- Activar la **integración nativa de Google Ads** en SiteMinder (panel de etiquetas de conversión; ya existe en la cuenta).
- ⚠️ Verificar en *Platform → Integrations* si el motor admite **Meta Pixel** o GTM. Si no los admite, el `Purchase` de Meta se
  alimenta por **Conversions API** desde los datos de reservas (ver archivo 05 §4).

## 8. Plan B (si el hotel está en el Channel Manager clásico o no hay API key)
- Mantener el mismo diseño y flujo, pero **sin precio en vivo**: las tarjetas muestran "desde $X" de referencia (editable en `rooms.json`).
- El `BookingBar` arma el deep link con fechas y huéspedes → el motor muestra el precio real.
- Todo el tracking (archivo 05) funciona igual. Cuando llegue la API, solo se activa `/api/quote` (está detrás de un *feature flag*).

## 9. Pruebas antes de publicar
- [ ] `GET /properties/{uuid}` responde 200 con la key (401 = key mala; 403 = sin suscripción a Direct Booking)
- [ ] Cada `roomTypeUuid` del motor está mapeado en `rooms.json`
- [ ] El precio del sitio = el precio del motor para 5 combinaciones de fechas (fin de semana, temporada alta, 1 y 3 noches, con promo)
- [ ] El deep link abre el motor con fechas, huéspedes y habitación correctos en iOS Safari, Android Chrome y escritorio
- [ ] Si la API cae, el sitio sigue permitiendo reservar
- [ ] La key no aparece en el bundle del navegador (buscar "x-sm-api-key" en el build)

## IDs del motor (leídos en direct-book.com el 13 dic 2026)
| Habitación | room_type | Tarifas (ratePlanId) |
|---|---|---|
| Twin Sencilla | 442993 | 883817 · 1071964 |
| Deluxe | 442999 | 883812 · 1071958 |
| Twin Doble | 442994 | 883816 · 1071961 |
| Ejecutiva | 442995 | 883813 · 1071959 |
| Suite Presidencial ("SUIT PRESIDENCIAL" en el motor: corregir) | 442996 | por leer |

Probado: `&room_type=442996` abre el motor solo con la Suite. El sitio envía `room_type` sin `ratePlanId` para que el huésped vea todas las tarifas de esa habitación.
