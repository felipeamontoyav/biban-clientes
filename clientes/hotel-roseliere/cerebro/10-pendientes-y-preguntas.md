# 10 · Pendientes, accesos y preguntas abiertas

> Antes de programar la integración, resolver los bloqueantes (🔴). Actualizar este archivo a medida que se cierran.

## Bloqueantes técnicos
| # | Tarea | Responsable | Estado |
|---|---|---|---|
| ✅ T-01 | Formato del deep link verificado (04 §5) | Felipe | Hecho 13 dic |
| ✅ T-02 | El hotel está en la **SiteMinder Platform** → la API está disponible | Felipe | Confirmado 13 dic |
| ✅ T-03 | API key de SiteMinder creada y guardada por Felipe en `config/roseliere.php` (fuera de public_html). `/api/quote.php` responde precios y disponibilidad en vivo | Felipe | Hecho 13 dic |
| ✅ T-04 | `room_type` del motor por habitación (04 §IDs); la API se cruza por nombre de habitación | Claude | Hecho 13 dic |
| 🟠 T-05 | Revisar en SiteMinder → Integrations: plug-in GA4, integración con Google Ads, **¿soporta Meta Pixel / GTM?**, metabuscadores (Google free booking links) | Felipe | Pendiente |
| 🟠 T-06 | Crear o confirmar el **Meta Pixel** y el acceso al Business Manager del hotel | Felipe | Pendiente |
| ✅ T-07 | Hosting definido: **Hostinger Cloud** + GitHub Actions (ver archivo 08) | Felipe | Decidido 13 dic |
| 🔴 T-10 | Crear en GitHub el repo privado vacío **`biban-clientes`** (agrupa a todos los clientes) y darle acceso a la app de Claude (08 §9 pasos 1–2) | Felipe | Pendiente |
| 🔴 T-11 | Conectar GitHub en hPanel (Avanzado → Git) | Felipe | Pendiente |
| 🟠 T-12 | ✅ Subdominio `nuevo.hotelroseliere.com` creado el 13 dic (carpeta `public_html/nuevo`, SSL instalándose). Falta: auto-deploy de `deploy-staging` (requiere T-10 y T-11) | Claude | En curso |
| ✅ T-13 | Archivo de configuración creado por Felipe (13 dic). Falta solo `.htpasswd-nuevo` si se quiere contraseña en staging | Felipe | Hecho 13 dic |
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
- 13 dic 2026 · **Cambios en SiteMinder (aprobados por Felipe, hechos por Claude)**: Tipos de habitación Twin Doble, Twin Sencilla, Ejecutiva y Suite Presidencial → máx. niños 1 → 2 (ocupación máx. 3, adultos 2, sin cambios). «Oferta por tiempo limitado» → ocupación máxima 3 en Ejecutiva, Suite y Twin Sencilla (antes 2) y en Twin Doble (antes 4, para no abrir 4 huéspedes). Deluxe sin cambios (máx. 2). Resultado verificado en el motor: 2A+1N y 1A+2N reservables con 12 % de descuento; 2A+2N y 3A bloqueados. El sitio quedó igual: buscador hasta 2 niños, máximo 3 huéspedes (4 → WhatsApp).
- 13 dic 2026 · **Huésped adicional (SiteMinder › Habitaciones y tarifas › Planes tarifarios, verificado)**: huéspedes incluidos 2; adulto adicional $80.000 y niño adicional $40.000 por noche en «Oferta por tiempo limitado» y «Tarifa Estandar». Ocupación máxima: Oferta 2 (Twin Doble 4); Tarifa Estandar 3 (Deluxe 2). En la tarifa con descuento el 12 % también rebaja el adicional (niño 35.200). El sitio muestra el valor real del adicional por habitación (precio con la ocupación − misma tarifa para 2 adultos). Reemplaza la decisión anterior de no mostrar el valor.
- 13 dic 2026 · **Ocupación según el motor** (`public/api/quote.php`): con 3 huéspedes (2 adultos + 1 niño) no se ofrece la Deluxe (capacidad 2) y en Twin Sencilla, Ejecutiva y Suite solo la «Tarifa Estandar» (rateId 1071964, 1071959, 1071960); Twin Doble acepta ambas. Más de 2 adultos, más de 1 niño o más de 3 huéspedes: ninguna en línea → WhatsApp. En /reservar se ocultan las habitaciones que no aceptan la ocupación. Si el hotel cambia la ocupación en SiteMinder, actualizar las listas de quote.php y `ENGINE_RATE`.
- 13 dic 2026 · **Calendario propio** (`src/lib/datepicker.ts`) con la identidad del hotel en lugar del selector nativo. **Camas** con formato único «N cama(s) tipo (ancho × largo)»; pendientes de confirmar con el hotel: medidas de Suite, Deluxe, Twin Sencilla y el largo de la Twin Doble.
- 13 dic 2026 · **Paso directo a «Sus datos»**: el sitio abre `direct-book.com/properties/hotelroseliere/book` con `items[0][rateId]` + `roomTypeId` + `selected=0` + `step=step1`. Tabla `ENGINE_RATE` en `src/lib/booking.ts` (roomRateUuid de la API → rateId del motor): Deluxe 883812, Ejecutiva 883813, Suite 883814, Twin Doble 883816, Twin Sencilla 883817 (tarifas con descuento). Si cambian las tarifas en SiteMinder hay que actualizar la tabla; si no hay coincidencia, el huésped va a la selección del motor. **Con niños** el motor no ofrece la tarifa con descuento (solo la estándar, p. ej. Suite 1071960), por eso con niños se usa la selección.
- 13 dic 2026 · **Versión en inglés**: se genera en `/en` después del build (`scripts/i18n.mjs` + diccionario `src/i18n/en.json`, español → inglés). Selector ES | EN en el header y el menú móvil, hreflang, sitemap y motor con `locale=en`. Las URL en inglés conservan los slugs en español (fase 2: slugs en inglés). Todo texto nuevo debe agregarse al diccionario: el build avisa cuántos textos quedan sin traducir.
- 13 dic 2026 · **No se muestra el valor del huésped adicional**: el dato de la API (35.200 en la Twin Doble) es un cargo de niño configurado solo en esa habitación, no la tarifa de huésped adicional del hotel. Se comunica "huésped adicional con costo" hasta que el hotel configure los cargos reales en SiteMinder.
- 13 dic 2026 · **Tarjetas**: solo Visa, Mastercard y American Express (las que publica el motor).
- 13 dic 2026 · **Centro de ayuda** `/centro-de-ayuda`: 10 temas, 64 respuestas con FAQPage. Pendiente validar con el hotel: parqueadero, traslado al aeropuerto, mascotas y horario de piscina.
- 13 dic 2026: Todas las tarifas incluyen **2 huéspedes**; el adicional tiene costo (máx. 2 adultos + 1 niño). El sitio lo comunica en tarjetas, buscador y FAQ y muestra el precio que calcula el motor. ⚠️ En SiteMinder el cargo adicional solo está configurado para niño en Twin Doble (+$35.200 neto/noche); con 3 adultos ninguna habitación cobra extra. **Configurar cargo por huésped adicional y ocupación máxima en todas las habitaciones.**
- 13 dic 2026: Hero en video por espacios (Sky Bar 21, Vértigo 22, Habitaciones, Piscina 6, Spa 6, Salones), cada toma con su texto; se elimina el recorrido "piso por piso" con scroll fijo. Clips en `public/assets/media/hero/` (workflow roseliere-hero).
- 13 dic 2026: Pago en el hotel; tarjeta solo como garantía (API: depositType null). Tarjetas aceptadas leídas de la API: Mastercard, Visa, American Express, Diners Club, Discover, JCB, UnionPay.
- 13 dic 2026: Ocupación máxima por habitación 2 adultos + 1 niño en el buscador; grupos mayores → WhatsApp.
- 13 dic 2026: Reseñas reales de Google (5★, extractos) + puntaje 4,6 · 574 reseñas. Actualizar cada trimestre.
- 13 dic 2026: Existe **tarifa para miembros** en el motor (Google Hotels muestra "Tarifa para miembros. Ahorra un 3%"). Pendiente definir cómo comunicarla.
- ⚠️ Camas según SiteMinder: Deluxe 1 Queen · Ejecutiva 1 doble · Suite 1 King · Twin Doble 2 sencillas · Twin Sencilla 2 sencillas. Confirmar Twin Doble con el hotel.
- 13 dic 2026: Se muestra el **precio normal tachado, el % y el ahorro** solo con el descuento real que devuelve el motor (`breakdown` de la API: deal del hotel o código promocional). Hoy: deal de 12 % en todas las habitaciones desde 1 noche. Sigue prohibido tachar precios de OTAs.
- 13 dic 2026: Las tarjetas muestran el **precio por noche sin impuestos** (`price.net`, igual al motor) y el **total de la estadía con impuestos** (`price.gross`).
- 13 dic 2026: Se usa **Direct Booking API** (solo lectura) + **deep link** al motor de SiteMinder. El motor embebido se evalúa en la fase 6.
- 13 dic 2026: Stack definitivo: **Astro estático + Tailwind + proxy PHP en Hostinger Cloud**. Código en GitHub (`roseliere-web`) con deploy por GitHub Actions + SSH.
- 13 dic 2026: **Repo principal `felipeamontoyav/biban-clientes`** con una carpeta por cliente (`clientes/hotel-roseliere/`); se podrá migrar a una organización después.
- 13 dic 2026: **Modo conversacional**: todo se trabaja desde el chat de Claude; deploy GitHub Actions → rama `deploy-staging` → auto-deploy de Git de Hostinger (sin SSH ni terminal).
- 13 dic 2026: Staging en el **subdominio** `nuevo.hotelroseliere.com` (no en una carpeta), protegido con contraseña y noindex. Producción solo en el lanzamiento.
- 13 dic 2026: Blog en `/blog/` con 7 clusters y 3 pilares; 2 artículos por semana. Posicionamiento: "hotel moderno en Floridablanca a ~15 min de Bucaramanga" + experto local.
- 13 dic 2026: MotionSites aporta estructura y movimiento; los protagonistas visuales son fotos y videos reales del hotel.

### 13 dic 2026 — Reserva de varias habitaciones con niños y bebés
- El buscador ahora tiene un selector de «Habitaciones y huéspedes»: hasta 4 habitaciones; cada una con 1–2 adultos, 0–2 niños (máx. 3 huéspedes) y 0–1 bebé. Son las mismas reglas que tiene configuradas SiteMinder.
- Los bebés no cuentan para el máximo de huéspedes ni tienen cargo en el motor (verificado). Se envían en `items[i][infants]`.
- Precios: una consulta a la API por cada ocupación distinta; se suman por tipo de habitación. El impuesto se aplica sobre la suma, igual que el motor (2 Twin Doble 2A + 1A2N + bebé = $913.983,59, idéntico al checkout).
- El enlace al motor lleva `items[0..n]`, cada uno con su `rateId`. Abre directo en «Sus datos» con todas las habitaciones.
- En la URL del sitio la ocupación va en `r=2-0-0,1-2-1` (adultos-niños-bebés por habitación). Si se piden 2 o más habitaciones, solo aparecen los tipos de habitación que admiten todas las ocupaciones y tienen cupo para todas.
- Limitación: todas las habitaciones de una reserva deben ser del mismo tipo. Para combinar tipos distintos, el huésped lo hace en el motor o por WhatsApp.
- Edades (iguales a SiteMinder, decisión de Felipe 13 dic): adultos 13+, niños 2–12, bebés < 2. Antes el centro de ayuda decía 11 años; se corrigió en el selector, el centro de ayuda y los términos.
- El hotel sí tiene cunas: el selector invita a pedirla (WhatsApp o «petición especial»). Pendiente: cantidad de cunas y si tienen costo.
- Selector propio del motor (direct-book.com): con un bebé, a veces bloquea agregar adultos o niños, porque calcula el límite de 3 contando al bebé y no siempre lo recalcula. El motor sí reserva 2A+1N+1 bebé cuando llega desde nuestro enlace. Nuestro formulario no tiene ese problema.
- 13 dic (verificado en el checkout): la Deluxe ya admite 3 huéspedes (2A+1N y 1A+2N) y todas las habitaciones admiten hasta 2 bebés. Se quitó el bloqueo fijo de la Deluxe en quote.php y el selector permite 2 bebés.
- Niño adicional: Felipe lo cambió a 50.000 en las tarifas de «Oferta por tiempo limitado». En el momento de la verificación, el motor seguía cobrando 35.200 (40.000 − 12 %). Las tarifas de «Tarifa Estandar» siguen en 40.000 y conviene alinearlas. El sitio toma el valor del motor, sin cambios de código.

### 13 dic 2026 — Decisiones del hotel y ajustes de conversión
- Cancelación: la tarifa con 12 % se cancela sin costo hasta 72 h antes. Se muestra junto a cada botón de reserva y está en el centro de ayuda.
- Oferta: no tiene fecha de cierre; el hotel la ajusta según ocupación. Se quitó «oferta por tiempo limitado». El ahorro se presenta «frente a la tarifa estándar», con la aclaración de que el descuento puede cambiar y que el precio confirmado se respeta.
- «Mejor precio garantizado» se cambió por «El mejor precio que ofrece el hotel» en todo el sitio, a pedido de Felipe.
- Precio: Felipe decidió (13 dic) mostrar en grande la tarifa sin impuestos y debajo el valor con impuestos y el total. Se le advirtió del riesgo frente a la Ley 1480, art. 26. La proporción impuestos/neto sale de la API para cada habitación. Extranjeros no residentes: el IVA se descuenta en el hotel tras validar el documento.
- En móvil, en /reservar, el buscador se pliega cuando ya hay fechas. Las tarjetas son más cortas (sin la lista de dotación; enlace «Ver fotos y detalles»). La barra fija dice «Cambiar». El aviso de cookies es más compacto. Se quitó el párrafo de ocupación del buscador; esa información está en el selector.
- /reservar muestra la calificación real de Google (4,6 · 574 reseñas) y el resumen «N habitaciones desde $X por noche, impuestos incluidos».
- Etiquetas comerciales (13 dic). Base: SiteMinder › Insights › Rendimiento de las reservas, reservas creadas entre el 13 dic 2025 y el 13 dic 2026, sin canceladas.
  - Deluxe 559 de 1.075 reservas (52 %) → «La más reservada».
  - Suite 112, segunda en reservas. «Preferida por los viajeros» no se sostiene con estos datos, así que se usó «La más amplia del hotel» (43 m²).
  - Ejecutiva, 93 reservas → «Recomendada por el hotel», que es una opinión atribuida y no una afirmación verificable.
  - Revisar cada trimestre que la Deluxe siga siendo la más reservada.
- Orden: de menor a mayor precio (Deluxe, Twin Sencilla, Twin Doble, Ejecutiva, Suite). En /reservar se reordena con el precio en vivo.
- Lenguaje: en los textos visibles se reemplazó «motor (de reservas)» por «página oficial de reservas», a pedido de Felipe.
- Etiquetas definitivas (13 dic, Felipe delegó la decisión): Deluxe «La más reservada» (52 % de las reservas en 12 meses), Suite «La única con jacuzzi» (dotación confirmada) y Ejecutiva «Ideal para viajes de trabajo» (escritorio y cama de 180 cm). Se descartaron «Suite la más reservada» y «Ejecutiva la más vendida» porque contradicen los datos de SiteMinder.
- Ideas tomadas de la pantalla de Booking (13 dic):
  - Desglose del precio plegable en cada tarjeta: tarifa estándar, descuento, subtotal, IVA, total, exención para extranjeros, costo de cancelar y cuándo se paga.
  - Etiqueta en vivo «La opción más económica para tus fechas».
  - Parqueadero incluido sujeto a disponibilidad (confirmado por Felipe).
  - Check-in 3 p. m., check-out 1 p. m. y recepción 24 horas.
- /reservar tiene un selector de orden:
  - «Destacadas» (por defecto): primero las que tienen etiqueta y luego las demás, cada grupo de menor a mayor precio.
  - «Menor precio» y «Mayor precio».
  - La elección se guarda en la sesión y se registra el evento sort_results.
- En Booking, esa misma tarifa de Twin Doble no era reembolsable («Pago del 100 % por cancelar»), mientras que la reserva directa se cancela gratis hasta 72 h antes. Es una ventaja para comunicar, pero hay que verificarla canal por canal antes de afirmarla.

- 13 dic 2026 · **Guía local = Roseliere Recomienda (un solo concepto).** "Roseliere Recomienda" es el nombre de la sección y "Guía local de Bucaramanga y Floridablanca" su descriptor (y la etiqueta del menú). Todo vive en `/guia-local`: portada, `/guia-local/<tema>`, `/guia-local/articulos` (todos) y `/guia-local/<tema>/<slug>`. `/blog` redirige 301 a `/guia-local/articulos`. Cabecera, barra de temas y tarjetas compartidas (`src/components/guide/`). Ilustración propia por tema (`tema-<slug>` en `blog-imagenes.json`). Los temas solo aparecen con artículos: no hay "próximos".
- 13 dic 2026 · **Niño adicional en el motor:** el valor que cobra el motor está en SiteMinder › Reservas directas › Tarifas › (habitación) › Editar tarifa › PRECIO › "Tarifa por niño adicional" (hoy 40.000). El 50.000 de Habitaciones y tarifas › Planes tarifarios no lo usa el motor directo. Pendiente aprobación de Felipe para cambiarlo en las 10 tarifas.
- 13 dic 2026 · **Fotos de habitaciones:** se sumaron baños y ángulos nuevos desde Drive (Fotografías/2025). Los originales son de ~500 px, por eso se escalaron a 2K con IA en Higgsfield (sin alterar el contenido) y el workflow los descarga (`src/content/fotos-habitaciones.json` → `scripts/room-photos.mjs`). Ideal a futuro: originales en alta del fotógrafo. Ojo: las fotos de Twin del sitio (ropa de cama rosada) y las de Drive (ropa de cama verde agua) muestran decoraciones distintas; confirmar cuál es la actual.
- 13 dic 2026 · **Guía local ampliada a toda el área metropolitana y Santander.** Nuevo tema `pueblos` (Pueblos de Santander). Cola repriorizada con volúmenes reales de DataForSEO (CO): Barichara 60.500, Zapatoca 40.500, clima en Bucaramanga 33.100, restaurantes en Bucaramanga 14.800, Mesa de los Santos 14.800, San Gil 12.100, Málaga 12.100, Socorro 9.900, Piedecuesta 8.100, Girón 6.600, obleas Floridablanca 6.600, pepitoria 6.600. La tarea diaria investiga temas nuevos cuando quedan menos de 10 y reporta 3 los lunes.
- 13 dic 2026 · **Plan Noche de bodas** (`/planes/noche-de-bodas`): Suite Presidencial con jacuzzi, decoración y desayuno; $150.000 según el sitio actual. ⚠️ Confirmar con el hotel si $150.000 es el plan completo o la decoración que se suma a la tarifa de la Suite. Banda en /eventos y FAQ. Las ambientaciones Platino/Gold/Diamante ahora muestran qué incluyen (tomado del sitio actual).
- 13 dic 2026 · **Origen del nombre (Felipe):** Roseliere viene de *roselière*, cañaveral en francés, por el barrio Cañaveral donde nació el hotel. Es parte de la identidad junto con la amatista. Usado en /sobre-nosotros (encabezado con video dron-torre-atardecer y galería editorial).
- 13 dic 2026 · **Estrategia de precios (Felipe):** la tarifa base ("Oferta por tiempo limitado" en SiteMinder, sin IVA) trae un 13 % extra para poder bajar en directo. OTAS = base ×1,28 (cubre 10 % Genius + 18 % comisión; para recibir la base completa haría falta ×1,355, así que no se baja). Channel Plus = base ×1,16. "Tarifa Estandar", OTAS y Channel Plus derivan de la base. Demand Plus vende con la tarifa directa (15 % de comisión en metabuscadores). Set competitivo en SiteMinder Insights (Booking, con impuestos): Dann Carlton, Holiday Inn Cacique, Sonesta (núcleo), Punta Diamante, Club Campestre; BGA Hotel se excluye (siempre muy bajo). Regla: quedar 3–5 % por debajo del promedio del núcleo en cada fecha.
- 13 dic 2026 · **Aplicado en SiteMinder:** (1) temporada alta 29 dic–2 ene: base +16 % (Deluxe y Twin Sencilla 435.000; Ejecutiva y Twin Doble 460.000; Suite 640.000); antes Roseliere era el más barato del set esas noches y la Ejecutiva estaba casi vendida. (2) Tarifa directa Deluxe "Oferta por tiempo limitado": dejó de tener precios manuales fijos (375.000) y ahora deriva de la base como las demás; nombre visible "Tarifa estándar" (antes "Standard Rate"). Pendiente confirmar en el motor cuando sincronice.
- 13 dic 2026 · **Pendiente de pricing (requiere el piso por noche de Felipe):** bajar la base en noches normales (hoy Booking ~412.645 vs núcleo 307–455 mil), activar la automatización de la tarificación dinámica con mínimos/máximos, regla de rendimiento de último minuto por ocupación, tarifas directas de reserva anticipada (≥30 días, no reembolsable, −10 %) y estadía larga (≥3 noches, −10 %), y revisar la tarifa directa "Tarifa Estandar" con cargo de cancelación que hoy cuesta más que la flexible. En el motor también está activo un descuento de miembros del 15 %.
- 13 dic 2026 · **Planes (Felipe):** Plan Romántico en dos opciones: Deluxe ($600.000: habitación Deluxe, desayuno, piscina y SPA) y Presidencial ($800.000: habitación presidencial, desayuno, ambientación Gold, jacuzzi y SPA). La ambientación Platino se eliminó; quedan Gold ($100.000) y Diamante ($150.000). La foto del plan es la de la decoración roja (romance-01). Noche de bodas sin precio ("Se consulta"): habitación presidencial con jacuzzi, desayuno y decoración; SPA, alimentación y otros servicios según el plan; foto de la novia (bodas-01), también en /eventos. Pendiente: qué ambientación incluye ahora el Romántico Deluxe (antes Platino) y la autorización de uso de imagen de la novia.
- 13 dic 2026 · **Reseñas (Felipe):** la sección de reseñas del inicio muestra las calificaciones reales de Google (4,6/5 · 574), Booking.com (8,4/10 · 300) y Expedia (8,8/10 · 83), con sus logos en un color y el color de marca al pasar el mouse, y 9 comentarios literales de las tres plataformas. Datos en `src/data/reviews.ts`; actualizar cada trimestre.
- 15 dic 2026 · **Planes con los PDF oficiales del hotel (Felipe):** "Noches románticas 2025" y "Plan noche de bodas 2025". Romántico: Deluxe $600.000 (decoración, 2 copas de vino y copa de maní, desayuno buffet, SPA) y Suite Presidencial $800.000 (decoración, champaña JP 200 ml y entrada de fresas, jacuzzi, desayuno buffet, SPA), 2 personas, impuestos incluidos; pago 100 %, cancelación hasta 48 h, saldo a favor 3 meses. Noche de bodas: opción 1 y opción 2 (suma vino blanco 750 ml y copa de fresas) en la Suite Presidencial; precio "Se consulta" por decisión de Felipe (el PDF trae tarifas 2025: $950.000 y $1.050.000); check-in 9 a. m. sujeto a disponibilidad, decoración hasta 5 p. m., máx. 7 personas ($60.000 por persona adicional), pago total, cancelación hasta 72 h, saldo a favor 6 meses. Ya no aplica "ambientación Gold incluida" en el Romántico Presidencial.
- 15 dic 2026 · **Spa y fotos (Felipe):** /spa muestra la carta del Express Spa Roseliere (15 rituales de los flyers oficiales; Terapia Renovadora $110.000). El spa es un servicio del Express Spa Roseliere con su propia línea, no del hotel; la página usa la tipografía del hotel. Fotos recortadas de los flyers, ampliadas (EDSR x2) y con corrección de color suave. Felipe confirmó la autorización de uso de imagen de las personas de los flyers del spa (incluidos los niños) y de la foto de la novia. Ambientaciones Gold y Diamante sin precio en el Plan Romántico; la foto "platino_marzo2024" se usa como Gold (vino, quesos, chocolates).
- 15 dic 2026 · **Correcciones (Felipe):** camas de la Twin Sencilla 120 × 190 cm. Peaje: del hotel al aeropuerto no hay peaje; del aeropuerto al hotel sí. Se eliminó el plan Spa + noche (precio "desde $75.000" inducía a error); /planes/spa-y-noche redirige a /spa y el inicio muestra Noche de bodas en su lugar.
- 15 dic 2026 · **Spa en Google (Felipe):** la página /spa muestra 6 reseñas de 5 estrellas de la ficha de Google del spa ("Spa Roseliere", 3,8 con 27 opiniones) con enlace a todas las reseñas; no se muestra el promedio. Menú móvil: corregido el botón de llamar que tapaba la barra inferior.
- 18 dic 2026 · **PQR (Felipe):** formulario en `/pqr/` (`public/pqr/index.php` reutiliza encabezado y pie de `/contacto/`) que envía con `public/api/pqr.php` a contacto@hotelroseliere.com y manda acuse al cliente con número de radicado y fecha límite (15 días hábiles, festivos de Colombia). Correos en HTML con la identidad del hotel (logo `public/assets/marca/email/logo-email.png`, generado desde `src/data/logo.ts`). Configuración y contraseña SMTP fuera de la web en `config/pqr.php` (plantilla: `deploy/config-pqr.example.php`); registros y adjuntos en `config/`. La fecha de la visita usa el calendario con las clases `dp-*` del selector de reservas. Enlace en el pie de página (columna Hablemos y barra legal). Las respuestas a reseñas negativas de Google remiten a hotelroseliere.com/pqr. Pendiente: definir si el radicado pasa a consecutivo anual (`HR-PQR-2026-00001`).

### 18 dic 2026 · PQR en base de datos y panel de gestión
- Cada PQR se guarda en MySQL de Hostinger (`u165461641_pqr`; conexión en `config/pqr-db.php`, fuera de la web y de GitHub). El CSV `config/pqr-log.csv` sigue como respaldo y el panel importa lo que falte.
- Radicado consecutivo anual: `HR-PQR-AAAA-NNNNN` (contador con bloqueo en la tabla `pqr_contador`). Si la base falla, la PQR igual se recibe con `HR-PQR-AAAA-Rxxxx` y se importa después.
- Panel privado `hotelroseliere.com/pqr-admin/`: acceso por enlace de un solo uso enviado al correo autorizado (sin contraseña); estados Radicada / En trámite / Respondida / Cerrada, responsable, respuesta, notas internas, historial, adjuntos, días hábiles restantes, envío de la respuesta al cliente por correo (con copia al hotel) y descarga en CSV.
