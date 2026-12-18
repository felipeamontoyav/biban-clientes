# 17 · Google Ads: auditoría desde cero y plan (18 dic 2026)

> Aplica el estándar `_estandares/google-ads-hoteles.md`. Cuenta 558-614-7291 (MCC 6287287923). Periodo auditado: 19 sep – 18 dic 2026.
> Motivo: recepción reporta llamadas y WhatsApp que no son para reservar.

## 1. Ubicación: validada con datos (presencia vs. interés)
| Campaña | Configuración | Clics de personas **en** el área metro (presencia) | Clics de personas **fuera** (interés) | Conversiones (primarias) |
|---|---|---|---|---|
| Parejas Luna de Miel y Aniversarios (local) · Smart | **Presencia** · Bucaramanga, Floridablanca | **20.809 (100 %)** | 0 | 6 (locales) |
| Ubicación del hotel (Nacional e Internacional) · Smart | **Presencia** · Bucaramanga, Floridablanca, Girón, Piedecuesta | **16.214 (100 %)** — el nombre no corresponde a la configuración | 0 | 11 (locales) |
| PMAX - Hotel Roseliere | **Presencia o interés** · Bucaramanga, Floridablanca (excluye 17 países) | 3.996 (39 %) · $1,17 M | 6.165 en Colombia + ~115 del exterior (61 %) · $8,8 M | **1 local vs. 22 de fuera** |

Fuente: `geographic_view.location_type` y `user_location_view.targeting_location`.
**Conclusión:** las campañas inteligentes solo le hablan a gente que ya está en el área metropolitana (es lo único que permiten). En PMax,
casi todas las reservas vienen de personas **fuera** del área; el tráfico local de PMax costó $1,17 M para 1 conversión.

## 2. Intención de búsqueda
- Smart (muestra de 1.634 clics): **52 % "cerca de mí"** (hotels/hotel/hoteles cerca de mí), 5 % motel/jacuzzi/adultos, 4 % otros hoteles
  (San Juan de Girón, Holiday Inn, Sonesta, Chicamocha, "números de hoteles"), piscina/spa/restaurante sueltos. Temas configurados con
  "habitación con jacuzzi" y "noche romántica" refuerzan la lectura de motel para un público local.
- PMax (categorías de búsqueda): marca "hotel roseliere" + "hotel roseliere bucaramanga" = 1.848 clics y **16 de 21** conversiones de
  Búsqueda; genéricas (hoteles, hotel BRC, hoteles cerca de mí, spa, piscina) casi sin conversiones.
- PMax por red: Búsqueda $8,3 M (21 conv.), **Maps $1,19 M (2)**, Display $0,55 M (0), Gmail/Discover/YouTube $0,09 M (0).

## 3. Llamadas (`call_view`, 90 días)
≈ 123 llamadas: ≈ 42 perdidas (varias entre 10 p. m. y 3 a. m.), la mayoría de las contestadas < 30 s, solo **10 > 90 s**.

## 4. Otros hallazgos
- Conversión principal "Reserva confirmada SiteMinder" sin registros desde el 12 nov (pendiente con SiteMinder, caso abierto).
- Consent Mode bloqueaba GA4/Ads por defecto hasta el 18 dic (corregido, ver 05 §17).
- Enlaces de sitio activos con URLs del WordPress: `/e-floating-buttons/whatsapp/` (410), `/sobre-nosotros/`, `/politica-de-reservas/`,
  `/contectenos/` (ya redirige), anclas `#habitaciones`, `#ofertas`, `#eventos` del sitio viejo.
- Inversión 90 días: PMax $10,15 M (75 %), Smart $3,48 M, Search de prueba $0,03 M.

## 5. Plan (aprobado por Felipe el 18 dic 2026: "si por favor")
1. **Búsqueda · Marca** ("roseliere" y variantes, exacta y frase) · Colombia + emisores · $15.000/día · llamada solo en horario de recepción.
2. **Búsqueda · Viajeros**: segmentar Colombia (presencia) + EE. UU., España, Canadá, Alemania; **excluir por presencia** Bucaramanga,
   Floridablanca, Girón y Piedecuesta. Grupos: hotel en Bucaramanga/Floridablanca/Cañaveral · cerca a clínicas (FOSCAL, FOSUNAB) ·
   viaje de trabajo · hotel con piscina/spa · eventos y bodas. Lista "Hotel · negativas base" + competidores. $70.000/día.
   Maximizar clics con tope de CPC hasta que la reserva vuelva a registrar; luego Maximizar conversiones.
3. **PMax**: misma ubicación que #2 (excluir presencia local) + **exclusión de marca** + señales de audiencia (motor 30 d, huéspedes).
   Pausada o en $40.000/día hasta que la conversión de reserva registre.
4. **Smart**: bajar a $10.000/día 2 semanas (prueba controlada; Felipe reporta que históricamente traen reservas) y luego decidir con
   reservas reales por origen (Kommo + SiteMinder). Quitar temas "habitación con jacuzzi" y "noche romántica".
5. **Recursos**: precio "Desde $319.000 la noche", llamada programada, enlaces de sitio nuevos, WhatsApp con mensaje de cotización.
6. **Conversiones**: llamada ≥ 90 s; WhatsApp secundaria; importación offline desde Kommo.

## 6. Ejecutado el 18 dic 2026 (API)
- Lista compartida **"Hotel · negativas base"** (sharedSet 12398793650, 43 términos: motel, por horas, residencias, empleo, baratos, cerca de mí, competidores…) en Viajeros y PMax.
- **Search | Viajeros · Hotel Floridablanca y Bucaramanga** (24636851693, antes la Search de prueba): Colombia por **presencia**, excluye por presencia Bucaramanga, Floridablanca, Girón y Piedecuesta (7 constantes), solo Búsqueda de Google (Display apagado), $70.000/día, Maximizar clics tope $3.500, `utm_campaign=search_viajeros`. Grupos: Floridablanca y Cañaveral, Bucaramanga (+ boutique, hospedaje, spa), **Salud · Cerca a FOSCAL** → /estancias-salud/, **Negocios · Viaje de trabajo** → /corporativo/. Grupo Marca pausado; "hotel con jacuzzi bucaramanga" pausada. Se dejó solo Colombia (PMax ya excluía EE. UU.); el exterior se evalúa después.
- **Search | Marca Roseliere** (24651524371): roseliere / hotel roseliere / variantes, Colombia, $15.000/día, tope CPC $1.500, negativas spa, restaurante, empleo.
- **PMax**: ubicación Colombia por presencia, excluye presencia del área metro, negativas de marca (roseliere, roselier, rosellier) + lista base, $40.000/día.
- **Smart**: $10.000/día cada una (prueba de 2 semanas, revisar el 4 ene 2027); quitados los temas "noche romántica Bucaramanga" y "habitación con jacuzzi" (×2).
- **Enlaces de sitio**: 7 nuevos a nivel de cuenta (Habitaciones, Ver precios y reservar, Cerca de la FOSCAL, Viajes de negocios, Eventos y bodas, Vértigo Sky Bar, Cómo llegar); pausados los 5 viejos de cuenta y 6 de PMax. Los de las campañas inteligentes no se pueden editar por API: `/e-floating-buttons/whatsapp/` se redirige a WhatsApp con mensaje de cotización.
- **Llamadas**: los 3 recursos de llamada se muestran de 6:00 a 23:00. La conversión de llamada de las campañas inteligentes (30 s) no se puede cambiar por API.
- **Puja (decisión de Felipe, 18 dic 11:30):** Viajeros y Marca pasan a **Maximizar conversiones** (sin CPA objetivo) con objetivo de campaña personalizado **"Reserva e intención de reserva (Search)"** (customConversionGoal 6460613978): Reserva confirmada SiteMinder, Reserva confirmada GA4 (respaldo), Paso 2 add_to_cart, Paso 3 begin_checkout, Paso 4 add_shipping_info. No cambia las conversiones principales de la cuenta. Riesgo: en los 30 días previos esas acciones registraron 0 reservas y 2 pasos (consentimiento y conversión de SiteMinder rotos); revisar gasto y CPC a los 3–5 días.
- **Ubicación (corregida por Felipe en la interfaz, 18 dic 11:34):** Viajeros, Marca y PMax segmentan **Bucaramanga (1003666) y Floridablanca (1029315) con presencia o interés**, en lugar de Colombia. Viajeros y Marca sin exclusiones de ubicación (los locales se filtran con la lista de negativas). PMax conserva exclusiones por presencia de Girón, Piedecuesta y de las constantes 9199134 (Bucaramanga) y 9198139 (Floridablanca), pendiente de confirmar si se quedan.
- **18 dic 11:40:** Felipe quitó de PMax las exclusiones del área metro (eran incorrectas) y dejó 10 países excluidos: Australia, Bangladesh, Myanmar, India, Indonesia, Pakistán, Puerto Rico, Sudáfrica, Suecia y Uruguay. Las mismas 10 exclusiones se copiaron a Search · Viajeros y Search · Marca.
