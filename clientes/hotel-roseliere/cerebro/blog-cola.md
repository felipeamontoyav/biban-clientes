# Roseliere Recomienda · cola de publicación diaria

> La tarea programada «Roseliere Recomienda · artículo diario» toma **el primer tema sin marcar** (ignora los marcados [x]) de la tabla, lo escribe,
> lo ilustra, lo publica en staging y lo marca con `[x]` y la fecha. Felipe o Claude pueden reordenar, agregar o quitar temas aquí.
> Los artículos viven en `roseliere-web/src/content/blog/<tema>/<slug>.md` y las ilustraciones en `src/content/blog-imagenes.json`.

## Reglas obligatorias (no negociables)

0. **Guía local = Roseliere Recomienda: una sola sección.** Cada tema solo aparece cuando tiene artículos (no hay "próximos"). La ilustración de cada tema vive en `blog-imagenes.json` como `tema-<slug>`; un tema nuevo necesita su ilustración y su entrada en `src/data/guide.ts`.

1. **Cero datos inventados.** Cada precio, horario, distancia, fecha o cifra sale de una fuente consultada ese día (WebSearch/WebFetch),
   va en `fuentes:` y se redacta con su fecha ("a diciembre de 2026"). Si un dato no se puede verificar, **no se publica**: se omite o
   se remite a los canales oficiales. Nunca afirmar que un lugar está abierto sin confirmarlo (ejemplo: Acualago está cerrado desde la
   pandemia; el Parque El Lago reabriría en 2027).
2. **Hechos del hotel (solo estos):** Cl. 30 #24-38, Cañaveral, Floridablanca, **frente al Parque La Pera**. Incluido en la reserva: desayuno,
   2 h de coworking, piscina (piso 6), wifi y parqueadero sujeto a disponibilidad. **Los rooftops NO están incluidos**: Vértigo Sky Bar
   (piso 21, al aire libre) y Restaurante Vértigo (piso 22, vidrio) están en el mismo edificio, abiertos al público, consumo aparte.
   Express Spa (piso 6) con su propia línea de WhatsApp; nunca mostrar precios del spa. Check-in 3:00 p. m., check-out 1:00 p. m., recepción 24 h.
   Cancelación gratis hasta 72 h antes; se paga en el hotel. Hasta 3 huéspedes por habitación (2A+1N o 1A+2N) y hasta 2 bebés gratis; hay cunas.
   Piedra amatista a la entrada (no existe "lobby de agua"). Suite Presidencial: 43 m², la única con jacuzzi.
   Frases prohibidas: "mejor precio garantizado", "oferta por tiempo limitado", "rooftops incluidos", superlativos sin dato ("el mejor de").
3. **Plantilla:** `cerebro/12-seo-plan-editorial.md` §4 y los 10 artículos existentes como modelo (frontmatter idéntico al esquema de
   `src/content.config.ts`: title ≤110, seoTitle ≤62, description ≤155, resumen de 2–3 frases, cta, faq 3–4, fuentes).
   1.000–1.600 palabras, español colombiano, tuteo, tono de anfitrión local, apertura narrativa (storytelling) y datos en tablas.
   Keyword en título, primer párrafo, una H2, alt de la imagen y slug. Mínimo 3 enlaces internos (a artículos existentes, a la página
   pilar `/guia-local/<tema>` y a una página del hotel). Cerrar con "## Dónde quedarte" (útil, sin tono de anuncio).
4. **Ilustración:** Higgsfield `generate_image` (modelo `auto`, `aspect_ratio` 3:2, 1 crédito) con este estilo fijo:
   "Elegant editorial travel illustration, flat solid colors only, no gradients, no text, no logos. Strict palette: deep amethyst purple #441d70,
   plum #5e1c5e, slate blue #3b5c75, pale sky blue #b5d6e5, warm cream #efe1c3, off-white #faf6ee, dark ink #1e1529. Clean geometric shapes,
   boutique hotel poster style, subtle paper grain. Scene: …" (Santander es tropical: **nunca montañas nevadas**; personas sin rasgos identificables).
   Revisar la imagen en Chrome antes de usarla; si tiene texto, nieve o errores, regenerar. Agregar `"<slug>": "<result_url>"` a `src/content/blog-imagenes.json`
   (el workflow de GitHub Actions la descarga y la convierte a WebP).
5. **Publicar:** `npm run build` sin errores (el esquema valida el frontmatter) → commit en español → push a `develop` → esperar el workflow
   `roseliere-web.yml` en verde → deploy con Hostinger (`hosting_git_deploy-website-repository`, rama `deploy/roseliere-staging`, carpeta `nuevo`)
   → abrir el artículo en staging y confirmar que carga con su imagen. Nunca tocar `main` ni producción.
6. **Cerrar:** marcar el tema con `[x] AAAA-MM-DD` aquí, y si la cola tiene menos de 5 temas pendientes, proponer 5 nuevos (con keyword y
   volumen de DataForSEO si está disponible) al final de la tabla.

## Cola (de arriba hacia abajo)

| Estado | Tema | Título de trabajo | Keyword objetivo (vol./mes CO) | Enlaza a |
|---|---|---|---|---|
| [x] 2026-12-13 | noticias | Navidad 2026 en Bucaramanga y Floridablanca: alumbrados, ferias y planes hasta el 11 de enero | alumbrados bucaramanga | /guia-local/familias, /reservar |
| [x] 2026-12-13 | bienestar | Spa en Bucaramanga: cómo elegir un ritual y qué preguntar antes de reservar | spa bucaramanga (1.900) | /spa |
| [ ] | que-hacer | Jardín Botánico Eloy Valenzuela: guía para visitarlo (y ver perezosos) | jardín botánico eloy valenzuela (720) | /guia-local/que-hacer |
| [ ] | viajero | Clima en Bucaramanga mes a mes: la mejor época para viajar | clima bucaramanga (33.100) | /reservar |
| [ ] | que-hacer | Parapente en Bucaramanga: cómo es el vuelo, mejores horas y qué llevar | parapente bucaramanga (720) | /guia-local/que-hacer |
| [ ] | escapadas | Mesa de los Santos: qué hacer en un fin de semana | mesa de los santos (14.800) | /guia-local/escapadas |
| [ ] | negocios | Cómo llegar a CENFER desde Cañaveral (y dónde quedarte si vas a una feria) | cenfer (5.400) | /corporativo |
| [ ] | bienestar | Piscinas en Bucaramanga: pasadías con vista para desconectarte | piscina bucaramanga (1.900) · pasadía bucaramanga (720) | /planes/pasadia |
| [ ] | viajero | Centro Comercial Cañaveral y alrededores: compras, cine y comida a pie | centro comercial cañaveral (9.900) | /ubicacion |
| [ ] | que-hacer | Miradores de Bucaramanga: los mejores lugares para ver la ciudad | miradores bucaramanga (590) | /espacios/sky-bar |
| [ ] | gastronomia | Restaurantes con vista en Bucaramanga: comer en las alturas | rooftop bucaramanga (320) | /vertigo |
| [ ] | negocios | Neomundo: cómo llegar y qué tener en cuenta si eres expositor | neomundo (3.600) | /corporativo |
| [ ] | salud | Turismo de salud en Bucaramanga: cómo organizar el viaje de un paciente | turismo de salud bucaramanga | /estancias-salud |
| [ ] | parejas | Dónde celebrar un aniversario en Bucaramanga | aniversario bucaramanga | /planes/romantico |
| [ ] | escapadas | Girón y Piedecuesta en un día desde Floridablanca | qué hacer en girón (70) | /guia-local/escapadas |
| [ ] | gastronomia | Mercado campesino y sabores santandereanos: guía de comida típica | mercado campesino bucaramanga (390) | /guia-local/gastronomia |
| [ ] | familias | Bucaramanga en familia: itinerario de 3 días con niños | bucaramanga con niños | /habitaciones |
| [ ] | noticias | Agenda de ferias y congresos 2027 en Bucaramanga | eventos bucaramanga 2027 | /corporativo |
| [ ] | bienestar | Masajes en Bucaramanga: tipos de masaje y beneficios | masajes bucaramanga (1.000) | /spa |
| [ ] | viajero | Qué empacar para Bucaramanga según la temporada | qué llevar a bucaramanga | /reservar |

## Publicados

| Fecha | Artículo |
|---|---|
| 2026-12-13 | que-hacer/que-hacer-en-bucaramanga-y-floridablanca |
| 2026-12-13 | viajero/aeropuerto-palonegro-a-floridablanca |
| 2026-12-13 | que-hacer/cerro-del-santisimo-floridablanca |
| 2026-12-13 | salud/hospedaje-cerca-de-foscal |
| 2026-12-13 | negocios/viaje-de-negocios-a-bucaramanga |
| 2026-12-13 | parejas/planes-romanticos-en-bucaramanga |
| 2026-12-13 | familias/bucaramanga-con-ninos-planes-en-familia |
| 2026-12-13 | escapadas/canon-del-chicamocha-desde-floridablanca |
| 2026-12-13 | escapadas/barichara-desde-bucaramanga-en-un-dia |
| 2026-12-13 | gastronomia/hormigas-culonas-y-comida-santandereana |
| 2026-12-13 | noticias/navidad-en-bucaramanga-y-floridablanca |
| 2026-12-13 | bienestar/spa-en-bucaramanga-como-elegir-masaje |
