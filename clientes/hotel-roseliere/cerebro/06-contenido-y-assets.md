# 06 · Contenido y assets (imágenes, video, MotionSites)

## Principio
**Lo real vende hoteles.** MotionSites aporta la estructura, el movimiento y los patrones de interacción.
Las imágenes y los videos protagonistas deben ser **del hotel real**: fotos actuales mejoradas y clips generados a partir de ellas.
Un fondo genérico de stock en el hero de un hotel le resta confianza a la reserva.

## 1. Inventario y rescate de imágenes de hotelroseliere.com
Las fotos de habitaciones, piscina, spa, salones y planes están en `hotelroseliere.com/wp-content/uploads/`.

**Proceso (lo ejecuta Claude desde el chat):**
1. Descargar todas las imágenes de las páginas del sitio actual a `/assets-origen/` (conservar el nombre original y registrar la URL en `inventario.csv`).
2. Clasificarlas en `inventario.csv` → columnas: `archivo, url_origen, categoria (habitacion|piscina|spa|vertigo|salon|lobby|exterior|plan), habitacion_slug, resolucion, calidad (A/B/C), uso_propuesto`.
3. Calidad **A** (≥ 2000 px, nítida) → usar tal cual. **B** (aceptable) → mejorar. **C** (borrosa, mal encuadre) → reemplazar o volver a fotografiar.
4. Mejora de las B: **upscale ×2 a ×4** (Higgsfield `upscale_image` o MotionSites Studio), corrección de color hacia la paleta (blancos cálidos y sombras con tinte amatista leve), enderezar verticales.
   **No alterar** la arquitectura, el tamaño de las habitaciones ni las amenidades: la foto debe representar lo que el huésped va a recibir.
5. Exportar a **AVIF + WebP** en 3 tamaños (640, 1280, 2048 px), nombres en minúscula con guiones: `suite-presidencial-01-1280.avif`.
6. Texto `alt` descriptivo en español, con palabra clave natural ("Suite Presidencial con vista 360° de Floridablanca").

**Brechas probables (confirmar con el inventario):** Vértigo de noche, el lobby de piedra con agua, el spa en uso, detalles sensoriales (texturas, coctelería), vistas al atardecer desde las habitaciones.
→ Pedir una **sesión de foto y video** de medio día al hotel (lista de tomas en §4). Mientras tanto, se pueden usar las fotos del proyecto en `/assets-proyecto/` (las imágenes de WhatsApp de abril 2026 incluyen el spa y la piscina con huéspedes reales).

## 2. Video
| Uso | Fuente | Especificación |
|---|---|---|
| Hero de la Home (8–12 s en loop) | Clips reales o **image-to-video** a partir de las mejores fotos A (MotionSites Studio `make_video` 5 s o Higgsfield) | 1920×1080 y 1080×1920 móvil, MP4 H.264 + WebM, ≤ 2,5 MB, sin audio, con póster AVIF |
| Hero de Vértigo | Toma nocturna del skybar (real) | Igual |
| Tarjetas de habitación (hover/tap) | Micro clip de 3–4 s de cada habitación | ≤ 800 KB |
| Ads Reels/Stories | Higgsfield (avatar Sofia ID `bba3087a-ad14-42c2-b51b-7c22b632abf4`) + clips reales | 9:16, 8 s, 720p |

Reglas: `autoplay muted playsinline loop`, `preload="none"` debajo del pliegue, respetar `prefers-reduced-motion` (mostrar solo el póster).

## 3. MotionSites: shortlist inicial (pendiente de elegir con Felipe)
La cuenta tiene acceso a todas las partes de este plan. Úsese el **código y el movimiento**; el contenido y la paleta se sustituyen por los de Roseliere.

**Hero / página base**
| ID | Nombre | Acceso | Por qué |
|---|---|---|---|
| `evr-ventures-hero` | EVR | premium | Recomendado por el planificador para un estilo editorial de lujo |
| `capsule-hotel` | Komori | premium | Plantilla de hotel: estructura de reserva |
| `travel-booking` | Krung | gratis | Viajes con lógica de búsqueda/reserva |
| `impact-ventures` | Atelier | gratis | Hero editorial animado |
| `rare-gallery` | Aurevon | gratis | Galería curada: sirve para Vértigo y el spa |

**Secciones que combinan con el hero**
| Sección | ID | Nombre | Acceso |
|---|---|---|---|
| Beneficios | `guardnet-benefits` | Emberorb | gratis |
| Redes sociales | `velorah-focus-hero` | Twinfocus | premium |
| CTA | `nimbus-ops` | Goldpane | premium |
| Footer | `offline-footer` | Offline | gratis |

**Fondos en movimiento (solo como acento, nunca en el hero principal)**
| ID | Qué muestra | Dónde |
|---|---|---|
| `4487522c` | Campo de lavanda al anochecer, púrpura | Banda del spa (eco amatista) |
| `9be460b1` | Loto translúcido sobre negro | Rituales de spa |
| `9971b8e4` | Flor blanca sobre agua esmeralda oscura | Bienestar |
| `70d8fc79` | Arco de piedra iluminado sobre un lago nocturno | Bloque del lobby de piedra y agua |
| `bbae57e2` | Skyline nocturno púrpura tras una ventana con lluvia | Teaser de Vértigo |
| `131fe008` | Llanura lavanda con luna creciente | CTA final nocturno |

**Cómo traer un diseño (desde el chat):** pedir *"Trae el diseño `evr-ventures-hero` de MotionSites y adáptalo a Roseliere según 01-negocio-y-marca.md"*.
Regla de MotionSites: el sitio final debe ser autónomo; se descargan todas las imágenes y videos a `/public/assets` y no se carga nada desde los CDN de MotionSites.

**Adaptaciones obligatorias al importar:** border-radius 0, sin degradados, Playfair/Montserrat/Inter, paleta de marca, buscador de fechas en el hero.

## 4. Lista de tomas para la sesión de producción
1. Atardecer → noche desde Vértigo (timelapse de 30 s + tomas fijas).
2. Coctelería de autor en primer plano (mano + vaso + ciudad desenfocada).
3. Lobby: agua sobre la piedra (macro + plano general).
4. Cada habitación: plano general con luz natural, cama, baño, vista desde la ventana.
5. Spa: ritual en curso (manos, piedras, aceites), jacuzzi con espuma, turco.
6. Piscina con pareja real (consentimiento de imagen firmado).
7. Salones montados para boda y para reunión corporativa.
8. Exterior de la torre y la zona de Cañaveral (malls, puente peatonal).
