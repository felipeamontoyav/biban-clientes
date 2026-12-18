# Cerebro · Google Ads para hoteles (estándar Biban)

> Playbook para cualquier hotel cliente de Biban. Se lee **antes** de auditar, crear o cambiar campañas de Google Ads de un hotel.
> Versión 1.0 · 18 dic 2026 · Nació de la auditoría de Hotel Roseliere (`clientes/hotel-roseliere/cerebro/17-google-ads-auditoria-y-plan.md`).

## 0. Principio rector
Un hotel vende **noches a viajeros**. El viajero decide **antes de llegar** y casi siempre **desde otra ciudad**. La pauta se diseña
alrededor de tres preguntas: **¿dónde está físicamente quien busca?**, **¿qué intención revela su búsqueda?** y **¿qué conversión
le enseñamos a Google a perseguir?** Si una de las tres está mal, Google trae clics baratos de gente que no reserva.

## 1. Ubicación: presencia vs. interés (lo primero que se audita)
Google Ads tiene dos opciones de segmentación geográfica (API: `campaign.geo_target_type_setting.positive_geo_target_type`):

| Opción | Quién ve el anuncio | Para un hotel sirve para… |
|---|---|---|
| **Presencia** (`PRESENCE`) | Personas que **están o suelen estar** en la zona | Solo campañas **locales**: restaurante, spa, eventos, pasadías, staycation |
| **Presencia o interés** (`PRESENCE_OR_INTEREST`) | Además, personas **en cualquier lugar** que muestran interés en la zona (p. ej. buscan "hotel en Bucaramanga" desde Bogotá) | Campañas de **alojamiento** cuando se segmenta el destino |

Reglas:
1. **Alojamiento nunca se segmenta solo por presencia en la ciudad del hotel.** Eso le muestra el anuncio a los locales, que buscan
   "cerca de mí", moteles, piscinas, restaurantes o el teléfono de otro hotel → llamadas y WhatsApp que no reservan.
2. Dos formas correctas para alojamiento:
   - **A (recomendada en Búsqueda):** segmentar los **mercados de origen** (país entero o ciudades emisoras) por *presencia* y
     **excluir por presencia** el área metropolitana del hotel. La intención de destino la ponen las palabras clave ("hotel en X").
   - **B:** segmentar el destino con *presencia o interés*. Funciona, pero deja entrar también a los locales: se compensa con
     exclusiones de palabras y de ubicación por presencia del área metro si el informe muestra tráfico local sin reservas.
3. **Las campañas inteligentes (Smart) solo permiten presencia** y casi no dejan controlar términos: **no se usan para alojamiento.**
4. Validar con datos, no con el nombre de la campaña: informe `geographic_view` (campo `location_type`: `LOCATION_OF_PRESENCE` vs
   `AREA_OF_INTEREST`) y `user_location_view` (`targeting_location` = si el usuario estaba físicamente en la zona segmentada).
   Mirar clics, costo y **conversiones de reserva** por cada tipo.
5. Excluir países sin mercado real (bots y clics de baja calidad), pero **no** los emisores turísticos del hotel (EE. UU., España, etc.).

## 2. Estructura de cuenta recomendada
| # | Campaña | Tipo | Ubicación | Objetivo |
|---|---|---|---|---|
| 1 | **Marca** ("nombre del hotel" y variantes) | Búsqueda, concordancia exacta y de frase | País + emisores internacionales | Proteger la marca frente a OTAs con CPC bajo; tROAS o Maximizar conversiones |
| 2 | **Destino · viajeros** ("hotel en {ciudad}", "{barrio}", "cerca a {clínica/universidad/centro de eventos}") | Búsqueda | Mercados de origen, **excluye presencia local** | Reservas directas |
| 3 | **Motivos de viaje** (salud, negocios, bodas/eventos, vacaciones) | Grupos dentro de #2 o campañas propias si el presupuesto lo justifica | Igual que #2 | Mensaje y página por motivo |
| 4 | **Metabuscador** (Google Hotel Ads / enlaces de reserva gratuitos) | Vía channel manager (p. ej. SiteMinder Demand Plus) o Hotel Center | Global | La intención más alta del embudo; vigilar paridad de precio |
| 5 | **PMax · reservas** | Performance Max con **exclusión de marca** | Mercados de origen | Solo cuando la conversión de reserva lleva ≥ 30 registros/mes y con señales de audiencia (huéspedes, visitantes del motor) |
| 6 | **Local** (opcional: restaurante, spa, eventos) | Búsqueda o PMax local | Presencia en el área metro | Separada, con su propio presupuesto y conversión (reservas de mesa, leads de eventos) |

PMax sin exclusión de marca se come las búsquedas de marca (las más baratas y que igual iban a llegar) y las cobra a precio de
genérica. Revisar `campaign_search_term_insight`: si > 30 % de clics/conversiones son marca, activar exclusión de marca.

## 3. Palabras negativas base (lista compartida "Hotel · negativas base")
- **Moteles y estancias cortas:** motel, moteles, por horas, por rato, rato, amoblado, residencias, "hotel para parejas por horas", "adultos".
- **Empleo:** empleo, trabajo, vacantes, hoja de vida, se necesita.
- **Otros servicios no vendidos:** pasadía/piscina (salvo que se venda), lavandería, alquiler de salón (salvo eventos), arriendo, apartamento.
- **Información de terceros:** "número de hoteles", "teléfono de" + competidor, nombres de competidores (salvo estrategia deliberada de conquista).
- **Precio irreal:** gratis, barato/baratos/económicos (evaluar según posicionamiento del hotel).
- **Navegación genérica sin destino:** "cerca de mí" solo se permite si la campaña excluye presencia local.
Revisar términos de búsqueda **cada semana** el primer mes y luego cada 15 días.

## 4. Conversiones: qué le enseñamos a Google
| Acción | Tipo | Primaria | Nota |
|---|---|---|---|
| Reserva confirmada en el motor (con **valor**) | Etiqueta del motor / GA4 purchase | **Sí** | Con conversiones avanzadas y dominio cruzado (conversion linker) hacia el motor |
| Llamada desde anuncio ≥ **90 s** | Llamadas de anuncios | Sí (valor bajo) o secundaria | < 90 s casi nunca es cotización |
| Clic a WhatsApp / teléfono en el sitio | GA4 / GTM | **Secundaria** | Si es primaria, Google optimiza a curiosos |
| Reservas cerradas por WhatsApp/teléfono | Importación offline (gclid desde CRM) | Sí, cuando exista | Única forma de que el algoritmo aprenda qué conversación sí reserva |
| Suscripciones de YouTube, visitas, scroll | — | **Nunca** | |

Sin una conversión de reserva que registre, **no** se usan estrategias automáticas de conversión (PMax, Maximizar conversiones): se usa
Maximizar clics con tope de CPC en Búsqueda hasta recuperar la señal.

**Consentimiento:** el banner de cookies no puede dejar todo en *denied* por defecto en Colombia: GA4 y Ads quedan ciegos
(ver Roseliere, 18 dic 2026). Usar Consent Mode v2 con *denied* solo para UE/EEE/RU/Suiza y opción de personalizar.

## 5. Recursos (assets) y filtros de calidad
- **Llamada:** programada en el horario real de recepción; si la recepción no contesta de noche, no mostrar el botón de noche.
- **Precio** (`PRICE`): "Desde $X la noche · desayuno incluido". Filtra a quien busca algo barato o por horas.
- **Texto de anuncio:** noches completas, motivo de viaje, ubicación ("a 15 min de…"). Nada de "jacuzzi" + "romántico" sin
  "noche/fin de semana" en ciudades con oferta de moteles.
- **Enlaces de sitio:** solo URLs vivas del sitio actual. Auditar después de cada migración (los enlaces del sitio viejo dan 404/410).
- **WhatsApp:** enlace con mensaje precargado de cotización ("del __ al __, __ personas") y menú de entrada en el CRM
  (Reservar / Eventos / Spa / Otro).
- **Página de destino:** buscador con fechas y precio real del motor arriba; nada de páginas genéricas o anclas que ya no existen.

## 6. Presupuesto y estacionalidad
- Ventana de reserva: medir en el motor (días entre reserva y llegada). Subir presupuesto **antes** de la temporada, no durante.
- Temporadas Colombia: diciembre–enero, Semana Santa, junio–julio, puentes festivos; eventos locales (ferias, congresos).
- Reparto inicial sugerido: Marca 10–15 % · Destino/viajeros 50–60 % · Metabuscador según comisión · PMax 20–30 % (solo con señal).

## 7. KPIs
Costo por reserva (CPA) · ROAS (ingreso de reservas / inversión) · % de inversión en marca vs. genérica · tasa de conversión del
motor · llamadas ≥ 90 s · % de tráfico local (presencia) en campañas de alojamiento (meta: < 10 %) · cuota de impresiones en marca (> 90 %).

## 8. Checklist de auditoría (mensual)
1. Ubicación: tipo (presencia / presencia o interés) y `geographic_view` por tipo de ubicación vs. conversiones.
2. Términos de búsqueda (Búsqueda) y categorías de búsqueda (PMax): marca, motel, local, competidores.
3. Conversiones: ¿la reserva registra? ¿qué es primaria? ¿hay conversiones basura (YouTube, visitas)?
4. Red: en PMax, gasto por red (Búsqueda, Maps, Display, YouTube, Gmail, Discover) vs. conversiones.
5. Llamadas (`call_view`): perdidas, duración, horario.
6. Enlaces de sitio y URLs finales vivos.
7. Consentimiento y etiquetas: GA4 en tiempo real ≈ clics de Ads.
8. Paridad de precios web vs. OTAs y metabuscador.
