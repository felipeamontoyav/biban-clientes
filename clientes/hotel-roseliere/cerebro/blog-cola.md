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
6. **Cerrar:** marcar el tema con `[x] AAAA-MM-DD` aquí y aplicar la "Investigación continua" (sección de abajo) si quedan menos de 10 temas pendientes.

## Alcance y método de investigación (actualizado 13 dic 2026)

- **Alcance:** el área metropolitana de Bucaramanga (Bucaramanga, Floridablanca, Girón, Piedecuesta y la Mesa de los Santos/Lebrija como vecinos) y **todo Santander** (pueblos, parques, naturaleza, gastronomía, eventos). Siempre con el ángulo "desde Floridablanca": cómo llegar, cuánto tarda, cuándo ir y dónde dormir antes o después.
- **Volúmenes:** DataForSEO (Google Ads, Colombia, `location_code` 2170, español), medidos el 13 dic 2026. Prioridad = volumen alto + competencia baja + que el hotel sea una base lógica.
- **Investigación continua (cada ejecución):** si quedan menos de 10 temas pendientes, consulta en DataForSEO 20 a 40 búsquedas nuevas de Santander (municipios, atractivos, platos, eventos con fecha) y agrega a la cola las 5 mejores con su volumen. **Cada lunes**, el reporte a Felipe incluye 3 temas nuevos encontrados y por qué.
- **Estacionalidad:** subir en la cola los temas con pico próximo (Parque del Agua en diciembre, Feria Bonita en septiembre, Semana Santa en Girón/Barichara, vacaciones de mitad de año).
- Temas por municipio van en `pueblos`; los planes de un día con naturaleza o aventura en `escapadas`; el área metropolitana en `que-hacer`.

## Cola (de arriba hacia abajo)

| Estado | Tema | Título de trabajo | Keyword objetivo (vol./mes CO) | Enlaza a |
|---|---|---|---|---|
| [x] 2026-12-13 | noticias | Navidad 2026 en Bucaramanga y Floridablanca | alumbrados bucaramanga | /guia-local/familias, /reservar |
| [x] 2026-12-13 | bienestar | Spa en Bucaramanga: cómo elegir masaje | spa bucaramanga (1.900) | /spa |
| [x] 2026-12-14 | viajero | Clima en Bucaramanga mes a mes: temperatura, lluvias y la mejor época para viajar | clima en bucaramanga (33.100) | /reservar |
| [x] 2026-12-15 | familias | Parque del Agua de Bucaramanga: horarios, show de luces y cómo llegar | parque del agua bucaramanga (1.900; 6.600 en dic) | /guia-local/familias |
| [x] 2026-12-16 | pueblos | Zapatoca: qué hacer, cómo llegar desde Bucaramanga y cuánto tiempo darle | zapatoca (40.500) | /guia-local/pueblos |
| [ ] | escapadas | Mesa de los Santos: qué hacer en un fin de semana (mercado, cascadas, parapente y glamping) | mesa de los santos (14.800) · glamping mesa de los santos (590) | /guia-local/escapadas |
| [ ] | pueblos | Girón, el pueblo patrimonio a 20 minutos: qué ver en un día | girón santander (6.600) | /guia-local/que-hacer |
| [ ] | gastronomia | Obleas de Floridablanca: historia, dónde comerlas y cómo pedirlas | obleas floridablanca (6.600) | /guia-local/gastronomia |
| [ ] | pueblos | San Gil: qué hacer, Parque El Gallineral y deportes de aventura | san gil santander (12.100) · parque gallineral (2.900) · rafting san gil (390) | /guia-local/escapadas |
| [ ] | gastronomia | Mute y pepitoria: los platos santandereanos que tienes que probar | pepitoria (6.600) · mute santandereano (5.400) | /guia-local/gastronomia |
| [ ] | que-hacer | Jardín Botánico Eloy Valenzuela: guía para visitarlo | jardín botánico eloy valenzuela (4.400) | /guia-local/que-hacer |
| [ ] | pueblos | Piedecuesta: qué hacer, dulces y planes de un día | piedecuesta santander (8.100) | /guia-local/que-hacer |
| [ ] | negocios | Cómo llegar a CENFER desde Cañaveral (y qué saber si vas a una feria) | cenfer (5.400) | /corporativo |
| [ ] | gastronomia | Restaurantes en Bucaramanga y Floridablanca por zona | restaurantes en bucaramanga (14.800) · restaurantes en floridablanca (2.400) | /vertigo |
| [ ] | pueblos | Socorro: la cuna de los comuneros en un día | socorro santander (9.900) | /guia-local/pueblos |
| [ ] | pueblos | Málaga, Santander: cómo llegar y qué hacer | málaga santander (12.100) | /guia-local/pueblos |
| [ ] | viajero | Centros comerciales de Bucaramanga: Cacique, Cañaveral y más | cacique centro comercial (33.100) · centros comerciales bucaramanga (2.900) | /ubicacion |
| [ ] | pueblos | Pueblos de Santander: 12 que vale la pena conocer y cuánto tiempo darles | pueblos de santander (2.900) · sitios turísticos de santander (480) | /guia-local/pueblos |
| [ ] | pueblos | Vélez y el bocadillo veleño: ruta dulce de Santander | vélez santander (6.600) · bocadillo veleño (2.900) | /guia-local/gastronomia |
| [ ] | negocios | Neomundo: cómo llegar y qué tener en cuenta si eres expositor | neomundo (3.600) | /corporativo |
| [ ] | viajero | Lebrija y el aeropuerto Palonegro: qué hay cerca y cómo moverte | lebrija santander (5.400) | /guia-local/viajero |
| [ ] | escapadas | Páramo de Santurbán: qué es, cómo visitarlo de forma responsable | páramo de santurbán (2.900) | /guia-local/escapadas |
| [ ] | que-hacer | Ruitoque: parapente, miradores y planes en la meseta | ruitoque (2.900) · parapente bucaramanga (720) | /guia-local/que-hacer |
| [ ] | pueblos | Charalá: historia, cascadas y cómo llegar | charalá (4.400) | /guia-local/pueblos |
| [ ] | escapadas | Glamping cerca de Bucaramanga: qué saber antes de reservar | glamping bucaramanga (1.900) | /guia-local/escapadas |
| [ ] | pueblos | Curití y la Cueva del Indio: aventura cerca de San Gil | curití (1.600) · cueva del indio (880) | /guia-local/escapadas |
| [ ] | pueblos | Guane y el Camino Real desde Barichara | guane santander (1.000) · camino real barichara guane (390) | /guia-local/escapadas |
| [ ] | pueblos | San Vicente de Chucurí: cacao y naturaleza | san vicente de chucurí (4.400) | /guia-local/pueblos |
| [ ] | gastronomia | Restaurantes con vista en Bucaramanga: comer en las alturas | rooftop bucaramanga (320) | /vertigo |
| [ ] | parejas | Dónde celebrar un aniversario en Bucaramanga | aniversario bucaramanga | /planes/romantico |
| [ ] | salud | Turismo de salud en Bucaramanga: cómo organizar el viaje de un paciente | turismo de salud bucaramanga | /estancias-salud |
| [ ] | bienestar | Piscinas y pasadías en Bucaramanga | pasadía bucaramanga (720) | /planes/pasadia |
| [ ] | noticias | Agenda de ferias y congresos 2027 en Bucaramanga | eventos bucaramanga 2027 | /corporativo |
| [ ] | pueblos | Barbosa, Santander: qué hacer, cómo llegar y paradas en la ruta a Bogotá | barbosa santander (18.100; 22.200 en ene) | /guia-local/pueblos |
| [ ] | pueblos | Aratoca: el pueblo a la entrada del Chicamocha, qué ver y cómo llegar | aratoca (6.600) | /guia-local/escapadas |
| [ ] | pueblos | Puente Nacional: qué hacer y cómo llegar desde Bucaramanga | puente nacional santander (3.600) | /guia-local/pueblos |
| [ ] | noticias | Feria Bonita 2027: fechas y programación (publicar en agosto) | feria bonita bucaramanga (210 en ago–sep) | /reservar |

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
| 2026-12-14 | viajero/clima-en-bucaramanga-mes-a-mes |
| 2026-12-15 | familias/parque-del-agua-bucaramanga |
| 2026-12-16 | pueblos/zapatoca-que-hacer-como-llegar |
