# 13 · Palancas de crecimiento que faltaban + Roseliere como caso de éxito de Biban

> Resultado de la auditoría del 13 dic 2026. Este archivo reúne lo que no estaba en el plan y que mueve las reservas tanto como el sitio:
> pauta, distribución, ingresos, CRM y reputación. Además, convierte el proyecto en un **caso replicable** para vender a otros hoteles.

## 1. Lo que encontró la auditoría (y ya quedó corregido en el cerebro)
| Tema | Corrección |
|---|---|
| Conversión de reserva en Ads | No estaba "rota desde siempre": **dejó de registrar el 12 nov 2026**. Diagnóstico y pasos en 05 §1–2 |
| PMax sin señal | WhatsApp quedó como primaria temporal con valor (aplicado en la cuenta) · revisión el 27 dic |
| Metas irreales | ROAS 8× a 90 días era inalcanzable desde un ROAS actual de ~1,5×. Metas reescritas con la línea base real (09) |
| Regex de Search Console | El lookahead no funciona en Search Console (usa RE2) → corregido (11 §10) |
| Proxy en Vercel | Restos de la versión anterior → todo apunta a PHP en Hostinger (04) |
| H1 vs titular de marca | Se separan: H1 con keyword y ubicación + titular emocional (07) |
| Menú sin blog | "Guía local" entra al menú principal (03) |
| Contenedor GTM | ID real de Google Ads cargado (`11041549252`) |

## 2. Pauta: reestructurar Google Ads (lo que más rápido mueve reservas)
**Situación (oct 2026):** inversión de $5,9 M/mes = PMax $4,7 M + 2 campañas inteligentes $1,2 M. Las inteligentes generan casi solo clics de llamada,
sin valor medible, y no permiten control de keywords ni negativos.

| Campaña propuesta | Objetivo | Presupuesto orientativo ⚠️ | Por qué |
|---|---|---|---|
| **Search – Marca** ("hotel roseliere", "roseliere") | Proteger la marca (CTR orgánico 3,5 %: las OTAs se llevan el clic) | 10 % | Clic barato y de altísima intención; aparece arriba de las OTAs |
| **Search – Genéricas** (hotel floridablanca, hotel cañaveral, hotel cerca a FOSCAL, hotel con jacuzzi, spa) | Captar demanda activa | 30 % | Control de keywords, landing por intención (03) |
| **PMax – Reservas** (con señales de audiencia y activos reales) | Escalar con valor | 45 % | Funciona bien solo con la conversión de reserva activa (M-03) |
| **Google Hotel Ads / enlaces gratuitos** | Aparecer con precio en el panel del hotel en Google | 15 % (o pago por estancia) | Ya entran reservas desde `GoogleHotelAds`; es el clic de mayor intención |

- **Pausar las 2 campañas inteligentes** cuando Search Marca + Genéricas estén activas (recupera ~$1,2 M/mes).
- Meta: 1 campaña de prospección (Reels con video real + Advantage+) y 1 de remarketing (archivo 05 §10). En la fase 2, **anuncios dinámicos para hoteles** con catálogo, si SiteMinder entrega el feed.
- Regla de oro: **ninguna campaña escala sin la conversión de reserva activa y con atribución real** (M-01 + M-03).

## 3. Distribución y ventas
1. **Efecto vitrina de las OTAs**: muchos viajeros ven el hotel en Booking o Expedia y luego buscan la marca en Google. Hay que optimizar los perfiles
   de las OTAs (fotos nuevas, descripción con "Floridablanca · Cañaveral · rooftop · spa", respuesta a todas las reseñas) **y** ganar el clic de marca (Search Marca + Hotel Ads + Perfil de Empresa).
2. **Paridad de tarifas**: revisión semanal; sin paridad no hay "mejor precio garantizado" creíble.
3. **Tarifa exclusiva web** ⚠️ decisión del hotel: un beneficio real y simple solo en el canal directo (por ejemplo, desayuno incluido o late checkout sujeto a disponibilidad). No es un programa de lealtad: es una tarifa del motor.
4. **Ventas B2B**: base de 50 empresas de la zona (salud, energía, construcción, universidades) + convenios con FOSCAL y la Fundación Cardiovascular → tarifa corporativa con código promocional del motor (medible).
5. **Vértigo como motor de demanda**: quien cena en Vértigo es un huésped potencial → QR en la carta con "Quédate esta noche" (tarifa del día por deep link) y paquete "Cena + noche".

## 4. Ingresos (revenue management básico)
- Calendario de demanda: festivos colombianos, ferias en CENFER y Neomundo, eventos médicos, Feria Bonita, temporadas.
- Precio por demanda en el motor (no la misma tarifa todo el año) y estancia mínima en picos.
- Paquetes que suben el ticket: noche + spa, noche + cena en Vértigo, pasadía → upgrade a noche.
- Indicadores para el hotel: ocupación, ADR, RevPAR y % directo (pedir el reporte mensual de SiteMinder/PMS).

## 5. Ciclo de vida del huésped (Kommo + WhatsApp)
| Momento | Mensaje | Objetivo |
|---|---|---|
| Consulta sin reserva (+24 h) | Recordatorio con la tarifa vigente + deep link con sus fechas | Rescatar la venta |
| Reserva confirmada | Bienvenida + upsell (spa, cena en Vértigo, decoración romántica) | Subir el ticket |
| 2 días antes | Cómo llegar desde el aeropuerto (artículo del blog) + hora de check-in | Experiencia |
| Check-out +24 h | Pedido de reseña en Google (enlace directo) | Reputación + SEO local |
| +60 días | Oferta de regreso / aniversario (si dejó la fecha) | Repetición |
| Corporativos | Recordatorio mensual + tarifa empresas | Recurrencia |

Métrica clave: **tiempo de primera respuesta en WhatsApp < 5 min** y % de consultas que pasan a "Reserva confirmada".

## 6. Reputación
- Meta: +15 reseñas en Google por mes y respuesta al 100 % en < 48 h (Google, Booking, Tripadvisor).
- Puntaje visible en el sitio con su fuente y su fecha (02, principio 5).
- Hoy las OTAs muestran 3,5/5: subir el puntaje es una palanca directa de conversión → plan de operaciones con el hotel (quejas recurrentes → arreglo → respuesta pública).

## 7. Cumplimiento, accesibilidad y continuidad
- **RNT** visible en el sitio y en los anuncios (obligatorio para prestadores de servicios turísticos en Colombia).
- **Ley 1581**: política de datos, autorización en los formularios y banner de cookies (Consent Mode v2 ya está en el contenedor).
- **Accesibilidad WCAG 2.2 AA**: contraste (ojo con el texto crema sobre celeste), navegación con teclado, `alt` en las imágenes, subtítulos en los videos. Suma en SEO y amplía el público.
- Monitoreo de disponibilidad del sitio (UptimeRobot, gratis), respaldos semanales en Hostinger y renovación del SSL.

## 8. Roseliere como caso de éxito de Biban
**Objetivo de negocio de Biban:** que otros hoteles quieran el mismo resultado. Para eso el caso debe ser **medible, documentado y replicable**.

1. **"Antes" congelado**: la línea base del archivo 09 (13 dic 2026) no se modifica. Capturas de GA4, Google Ads y Search Console guardadas en `material\caso-exito\antes\`.
2. **Bitácora de cambios** (`aprendizajes.md` en el repo): fecha, cambio, hipótesis, resultado. Es la materia prima del caso.
3. **Reporte mensual** al hotel (Looker Studio) con 5 números: reservas directas, ingresos directos, ROAS, % directo vs OTA y posiciones SEO clave.
4. **Hitos del caso**: 90 días (medición limpia + sitio nuevo), 6 meses (SEO y reservas), 12 meses (el caso completo).
5. **Permisos**: acuerdo escrito con el hotel para publicar cifras (o rangos y porcentajes) y un testimonio en video de la gerencia (Raúl Castro).
6. **Formato del caso**: landing en biban.co + PDF de 2 páginas + carrusel o video corto. Estructura: problema → diagnóstico con datos → sistema implementado → resultados → testimonio.
7. **Producto replicable "Biban Hoteles"**: este cerebro se convierte en una plantilla (`biban-clientes\_plantillas\hotel-astro-siteminder\`) con:
   la estructura de archivos 01–13 en blanco, el repo Astro base, `quote.php`, el workflow de deploy, el contenedor GTM genérico, el checklist de medición y el plan editorial adaptable por ciudad.
   Con la plantilla, el segundo hotel debería arrancar en semanas, no en meses.
8. **Diagnóstico de entrada para nuevos hoteles** (gancho comercial): el mismo análisis de este proyecto (atribución, conversiones de Ads, CTR de marca, SEO local, embudo del motor) entregado en 1 página con 3 hallazgos y su costo estimado de oportunidad.

## 9. Riesgos y cómo cubrirlos
| Riesgo | Mitigación |
|---|---|
| SiteMinder en el Channel Manager clásico (sin API) | Plan B en 04 §8: el mismo sitio con deep link; la API se activa después |
| El hotel no entrega datos (tasa de cierre de WhatsApp, reseñas, fotos) | Lista única de pedidos (10) con responsables y fecha; revisión semanal |
| Cambios del motor que rompen la medición (como el del 12 nov) | Alerta automática: si "Reserva confirmada" está en 0 por 5 días con reservas en GA4 → aviso (regla en Google Ads + revisión semanal) |
| Canibalización hotel ↔ Vértigo | Reparto de keywords (11 §3.3) |
| Sitio nuevo que pierde la marca en Google | Redirecciones 301 completas y monitoreo de la marca 30 días después del lanzamiento |
