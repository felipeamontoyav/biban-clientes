# Roseliere Recomienda · cola de publicación diaria

> La tarea programada «Roseliere Recomienda · 3 artículos diarios» toma **los tres primeros temas sin marcar** (ignora los marcados [x]) de la tabla,
> los escribe, los ilustra, los publica en staging y los marca con `[x]` y la fecha (ritmo de 3 artículos por día, decidido por Felipe el 16 dic 2026). Felipe o Claude pueden reordenar, agregar o quitar temas aquí.
> Los artículos viven en `roseliere-web/src/content/blog/<tema>/<slug>.md` y las ilustraciones en `src/content/blog-imagenes.json`.

## Reglas obligatorias (no negociables)

0. **Guía local = Roseliere Recomienda: una sola sección.** Cada tema solo aparece cuando tiene artículos (no hay "próximos"). La ilustración de cada tema vive en `blog-imagenes.json` como `tema-<slug>`; un tema nuevo necesita su ilustración y su entrada en `src/data/guide.ts`.

1. **Cero datos inventados.** Cada precio, horario, distancia, fecha o cifra sale de una fuente consultada ese día (WebSearch/WebFetch),
   va en `fuentes:` y se redacta con su fecha ("a diciembre de 2026"). Si un dato no se puede verificar, **no se publica**: se omite o
   se remite a los canales oficiales. Nunca afirmar que un lugar está abierto sin confirmarlo (ejemplo: Acualago está cerrado desde la
   pandemia; el Parque El Lago reabriría en 2027).
2. **Hechos del hotel (solo estos):** Cl. 30 #24-38, Cañaveral, Floridablanca, **frente al Parque La Pera**. Incluido en la reserva: desayuno,
   2 h de coworking, piscina (piso 6), wifi y parqueadero gratis sujeto a disponibilidad (gratis confirmado por Felipe, 18 dic 2026). **Los rooftops NO están incluidos**: Vértigo Sky Bar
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
6. **Apoyo a "hoteles en Bucaramanga" y "hoteles en Floridablanca" (decisión de Felipe, 16 dic 2026).** Son las búsquedas de reserva de más
   tráfico (ver tabla abajo). **El blog no las ataca como keyword** (canibalizaría a la Home): las posiciona la Home `/` y `/ubicacion`, y el blog
   las **respalda**. Única excepción: la guía pilar "Dónde hospedarse en Bucaramanga y Floridablanca" (ver `16-serp-hoteles-y-lanzamiento-seo.md`),
   que compite por el plural "hoteles en Bucaramanga" con formato de guía por zonas, como hacen los que hoy están en el top. Cada artículo nuevo incluye, en "## Dónde quedarte", **un enlace a `/`** con un anchor natural que rote entre: "hotel en
   Floridablanca", "hoteles en Floridablanca, Santander", "hotel en Cañaveral", "hotel cerca de Bucaramanga" y "hotel en el área metropolitana de
   Bucaramanga" (los 3 artículos del día llevan anchors distintos; nunca "a 15 minutos" hasta que se mida, ver 11 §1). Además del enlace a su página de
   dinero temática. En el cuerpo, cuando sea natural, menciona que Roseliere está en Floridablanca, área metropolitana de Bucaramanga.
7. **Agenda de eventos (decisión de Felipe, 31 dic 2026):** en cada ejecución revisa `cerebro/agenda-eventos.md` y las agendas de CENFER, Neomundo, Teatro Santander, estadios y coliseos. Agrega los eventos nuevos con fuente, sube en la cola el tema ligado a un evento grande 4 a 6 semanas antes, y nombra los eventos nuevos en el reporte.
   **Artículo semanal de eventos (decisión de Felipe, 31 dic 2026):** cada **jueves** (hora de Bogotá), uno de los 3 artículos del día es la agenda de la semana: `noticias/eventos-en-bucaramanga-semana-<d>-al-<d>-de-<mes>-<año>`, título tipo «Eventos en Bucaramanga y el área metropolitana: qué hacer del jueves X al miércoles Y de <mes> (<año>)». Cubre los 7 días siguientes: conciertos, teatro, partidos, ferias, congresos y planes recurrentes con fecha (caminatas guiadas, festivales), cada uno con fecha, hora, recinto, cómo llegar desde Floridablanca y fuente. Keyword «eventos en bucaramanga» (480) y secundarias «eventos en bucaramanga hoy» (210), «eventos en bucaramanga este fin de semana» (90) y «que hacer en bucaramanga este fin de semana» (70) (DataForSEO, 31 dic 2026). Solo eventos con fuente; si hay menos de 4, se completa con planes de temporada verificados y se dice. Enlaza a la semana anterior, a `agenda-eventos.md`→temas ligados (CENFER, Teatro Santander, estadio) y en «Dónde quedarte» rota el anchor a la Home. Los otros 2 artículos del jueves salen de la cola.
8. **Cerrar:** marcar el tema con `[x] AAAA-MM-DD` aquí y aplicar SIEMPRE la "Investigación continua" (sección de abajo).

## Lo que aprendimos de la SERP (16 dic 2026, ver `16-serp-hoteles-y-lanzamiento-seo.md`)

Los que ganan en Google usan: títulos con número, año o dato ("12 planes", "2027", "a 68 km"), tablas con datos concretos por opción,
respuesta directa a las "Otras preguntas de los usuarios", y fecha de actualización visible. Por eso, en cada artículo:
- **Antes de escribir**, consulta la SERP de su keyword con DataForSEO (`/v3/serp/google/organic/live/regular`, location_code 2170, language_code "es",
  device "mobile", depth 10, una tarea por llamada) y anota los 5 primeros resultados y las preguntas de "Otras preguntas de los usuarios".
- Las FAQ del artículo usan **esas preguntas reales** (redactadas igual o casi igual) cuando haya datos verificados para responderlas.
- El título lleva un número, el año o un dato concreto cuando sea natural.
- Cubre lo que tienen los 3 primeros resultados **y** agrega lo que ninguno tiene (tiempos desde Floridablanca, tablas, datos con fecha).
- Si un artículo se actualiza con datos nuevos, agrega `actualizado:` (sale en el sitemap como lastmod).

## Alcance y método de investigación (actualizado 13 dic 2026)

- **Alcance:** el área metropolitana de Bucaramanga (Bucaramanga, Floridablanca, Girón, Piedecuesta y la Mesa de los Santos/Lebrija como vecinos) y **todo Santander** (pueblos, parques, naturaleza, gastronomía, eventos). Siempre con el ángulo "desde Floridablanca": cómo llegar, cuánto tarda, cuándo ir y dónde dormir antes o después.
- **Volúmenes:** DataForSEO (Google Ads, Colombia, `location_code` 2170, español), medidos el 13 dic 2026. Prioridad = volumen alto + competencia baja + que el hotel sea una base lógica.
- **Investigación continua (cada ejecución, siempre; decisión de Felipe, 16 dic 2026):** en **todas** las ejecuciones, además de las palabras de dinero de la tabla, consulta en DataForSEO 20 a 40 búsquedas nuevas que puedan traer **tráfico de alto valor**: (a) intención de reserva o de viaje con fecha (hotel + zona, + piscina, + cerca de un lugar, ferias, congresos, temporadas, puentes festivos) y (b) planeación de viaje en Santander (municipios, atractivos, platos, eventos). Prioriza volumen alto + competencia baja/media + que el hotel sea una base lógica. Agrega a la cola las 3 a 5 mejores con su volumen (mínimo una de intención cercana a la reserva cuando exista), anota en la tabla de palabras de dinero las que deban ir a una página del hotel y no al blog, y mantén siempre más de 10 temas pendientes. **Cada lunes**, el reporte a Felipe incluye 3 temas nuevos encontrados y por qué.
- **Estacionalidad:** subir en la cola los temas con pico próximo (Parque del Agua en diciembre, Feria Bonita en septiembre, Semana Santa en Girón/Barichara, vacaciones de mitad de año).
- Temas por municipio van en `pueblos`; los planes de un día con naturaleza o aventura en `escapadas`; el área metropolitana en `que-hacer`.

## Palabras de dinero que el blog respalda (DataForSEO, Colombia, 16 dic 2026)

| Keyword | Vol./mes | Competencia | Página que debe posicionar |
|---|---|---|---|
| hoteles en bucaramanga · hoteles bucaramanga · hotel en bucaramanga (Google las agrupa) | 5.400 (6.600 en ene, mar y ago) | Alta | `/` |
| hotel bucaramanga | 3.600 (4.400 en dic–ene) | Alta | `/` |
| hotel floridablanca | 1.300 | Media | `/` + `/ubicacion` |
| hoteles en floridablanca · hoteles floridablanca · hoteles en floridablanca santander | 1.000 (1.300 en ene y oct) | Alta | `/` + `/ubicacion` |
| hoteles baratos en bucaramanga | 880 | Alta | No se ataca (no es el posicionamiento) |
| hoteles en cabecera bucaramanga | 590 | Alta | `/` + `/ubicacion` |
| hoteles con piscina en bucaramanga · hoteles en bucaramanga con piscina · hotel bucaramanga piscina (Google las agrupa, 26 dic) | 590 (880 en ene) | Alta | `/planes/pasadia` y Home |
| hoteles en cañaveral | 390 | Media | `/ubicacion` |
| hotel cañaveral floridablanca | 260 | Alta | `/ubicacion` |
| hotel 5 estrellas bucaramanga (nueva, 16 dic) | 170 (260 en ene) | Alta | No se ataca (Roseliere no se promociona por estrellas) |
| hoteles cerca al aeropuerto de bucaramanga (nueva, 16 dic) | 90 | Alta | `/ubicacion` + artículo del aeropuerto |
| hoteles en girón santander (nueva, 17 dic) · hoteles en giron (medida el 29 dic) | 880 (1.000 en pico) · 1.300 (1.900 en ene) | Alta | `/` + `/ubicacion`, respaldada por el artículo de Girón |
| hoteles en lebrija santander (nueva, 19 dic) | 480 (590 en ene) | Alta | `/ubicacion` + artículo del aeropuerto Palonegro (respaldo con el artículo de Lebrija de la cola) |
| hoteles en piedecuesta santander (nueva, 20 dic) | 480 (590 en oct–ene) | Alta | `/ubicacion`, respaldada por el artículo de Piedecuesta de la cola (ángulo "base en Floridablanca, al lado") |
| hotel con jacuzzi bucaramanga (nueva, 18 dic) | 320 (390 en pico) | Alta | `/habitaciones` (Suite Presidencial, la única con jacuzzi) y Home |
| hotel boutique bucaramanga (nueva, 21 dic) | 50 (70 en pico) | Alta | `/` (Roseliere es hotel boutique: usar la frase en la Home y en `/sobre-nosotros`) |
| hotel campestre bucaramanga · hotel pet friendly bucaramanga (nuevas, 21 dic) | 170 · 50 | Media · Alta | No se atacan: Roseliere no es campestre y no hay política de mascotas confirmada (pendiente Felipe) |
| coworking bucaramanga (nueva, 23 dic) | 720 (880 en pico) | Baja | `/corporativo` (2 h de coworking incluidas en la reserva) y `/espacios` |
| hotel con parqueadero bucaramanga (nueva, 23 dic) | 40 (90 en pico) | Media | `/` (parqueadero gratis sujeto a disponibilidad) |
| hoteles en bucaramanga cerca al aeropuerto (nueva, 24 dic) | 30 (40 en pico) | Alta | `/ubicacion` + artículo del aeropuerto (se suma a «hoteles cerca al aeropuerto de bucaramanga») |
| hoteles en bucaramanga centro (nueva, 25 dic) | 390 (480 en ago) | Alta | `/ubicacion` (sección de zonas: Centro vs. Cañaveral) y la guía pilar «Dónde hospedarse» |
| apartahotel bucaramanga (nueva, 26 dic) | 50 (90 en oct) | Alta | No se ataca (Roseliere no es apartahotel) |
| lugares para visitar en bucaramanga · sitios turisticos de bucaramanga (nuevas, 29 dic) | 720 (1.000 en ene) · 320 (390 en ene) | Baja | Sumarlas a las secundarias del pilar «Qué hacer en Bucaramanga y Floridablanca» (no abrir artículo nuevo: canibalizaría) |
| hotel floridablanca santander (nueva, 30 dic) | 1.000 (1.300 en pico) | Alta | `/` + `/ubicacion` (usar la frase exacta en el H1 o el primer párrafo de la Home) |
| hoteles en bucaramanga economicos (nueva, 30 dic) | 1.300 (1.600 en pico) | Alta | No se ataca (como «hoteles baratos»: no es el posicionamiento) |
| monumento a la santandereanidad · bucaramanga turismo (nuevas, 30 dic) | 320 (880 en pico) · 590 (880) | Baja | Sumarlas a las secundarias del artículo del Chicamocha y del pilar «Qué hacer en Bucaramanga y Floridablanca» (no abrir artículo nuevo) |
| panachi (nueva, 26 dic) | 4.400 (6.600 en ene) | Baja | Ya la cubre el artículo del Chicamocha: sumarla a sus secundarias y enlazar desde el del Acuaparque |
| piscinas en floridablanca (nueva, 22 dic) | 110 (210 en pico) | Baja | `/planes/pasadia` (la piscina del piso 6 y el pasadía; respaldada por el artículo de Los Trinitarios) |
| hoteles cerca a la foscal (nueva, 27 dic) | 10 (20 en jul) | Alta | `/estancias-salud`, respaldada por el artículo de hospedaje cerca de la FOSCAL |
| hostal bucaramanga (nueva, 27 dic) | 260 (390 en ene y mar) | Alta | No se ataca (Roseliere no es hostal) |
| parque nacional del chicamocha · teleferico chicamocha (nuevas, 27 dic) | 12.100 (22.200 en ene) · 480 (720 en ene) | Baja | Ya las cubre el artículo del Chicamocha (están en sus secundarias); enlazar desde el de parapente y el de enero |
| hotel cerca a la uis (nueva, 28 dic) | 50 (110 en oct) | Alta | No se ataca (la UIS queda en Bucaramanga; respaldo indirecto desde la guía «Dónde hospedarse») |
| salto del duende (nueva, 28 dic) | 390 (590 en ene) | Baja | Ya la cubren el artículo de la Mesa de los Santos y el de cascadas: sumarla a sus secundarias |
| hotel cabecera bucaramanga (nueva, 31 dic) | 210 (260 en mar y sep) | Alta | `/ubicacion` (zonas: Cabecera vs. Cañaveral) y la guía pilar «Dónde hospedarse» (se suma a «hoteles en cabecera bucaramanga») |
| motel floridablanca (nueva, 31 dic) | 210 (260 en pico) | Baja | No se ataca (no es el posicionamiento) |
| hotel en piedecuesta (nueva, 1 ene 2027) | 1.900 (2.400 en nov–ene) | Media | `/ubicacion`, respaldada por el artículo de Piedecuesta (ángulo «base en Floridablanca, al lado»; se suma a «hoteles en piedecuesta santander») |
| hotel cerca al estadio americo montanini (nueva, 1 ene 2027) | 30 (90 en ago y nov) | Alta | `/` + artículo del estadio |
| boletas atletico bucaramanga · cuadra play bucaramanga · zona rosa bucaramanga · karaoke bucaramanga (nuevas, 1 ene 2027) | 260 (880 en oct) · 720 · 590 · 720 | Baja | No son de reserva: las dos de zonas ya están en las secundarias del artículo de vida nocturna; boletas, sumarla al artículo del Alfonso López; karaoke, posible ampliación del de vida nocturna |
| cañaveral floridablanca · salones para eventos bucaramanga (nuevas, 2 ene 2027) | 320 (390 en pico) · 70 (110) | Baja | `/ubicacion` (barrio del hotel) · `/espacios` |
| uis bucaramanga · tiquetera uis · atletico bucaramanga vs santa fe (nuevas, 2 ene 2027) | 8.100 · 590 (1.000) · 720 (8.100 en la final de dic) | Baja | No son de reserva: las dos de la UIS quedan en las secundarias del artículo del Auditorio Luis A. Calvo; la de Santa Fe, al del Américo Montanini cuando haya fecha |
| hoteles en san gil · hoteles en barichara (nuevas, 17 dic) | 2.400 · 1.600 | Alta | No se atacan (Roseliere no es base lógica para dormir en esos pueblos); los artículos de San Gil y Barichara usan el ángulo "noche antes en Floridablanca" |

Hoy estas SERP las dominan las OTAs y el panel de hoteles de Google (ver 11 §2): el primer lugar se gana con la Home y la ubicación muy completas,
el Perfil de Empresa con reseñas reales y la autoridad que suman los artículos enlazando a la Home. Nada posiciona mientras el sitio siga en staging (noindex).

## Cola (de arriba hacia abajo)

| Estado | Tema | Título de trabajo | Keyword objetivo (vol./mes CO) | Enlaza a |
|---|---|---|---|---|
| [x] 2026-12-13 | noticias | Navidad 2026 en Bucaramanga y Floridablanca | alumbrados bucaramanga | /guia-local/familias, /reservar |
| [x] 2026-12-13 | bienestar | Spa en Bucaramanga: cómo elegir masaje | spa bucaramanga (1.900) | /spa |
| [x] 2026-12-14 | viajero | Clima en Bucaramanga mes a mes: temperatura, lluvias y la mejor época para viajar | clima en bucaramanga (33.100) | /reservar |
| [x] 2026-12-15 | familias | Parque del Agua de Bucaramanga: horarios, show de luces y cómo llegar | parque del agua bucaramanga (1.900; 6.600 en dic) | /guia-local/familias |
| [x] 2026-12-16 | pueblos | Zapatoca: qué hacer, cómo llegar desde Bucaramanga y cuánto tiempo darle | zapatoca (40.500) | /guia-local/pueblos |
| [x] 2026-12-16 | viajero | Dónde hospedarse en Bucaramanga y Floridablanca: zonas, precios y cómo elegir hotel (2027) | hoteles en bucaramanga (5.400) · hoteles en floridablanca (1.000) · hoteles en cabecera bucaramanga (590) · hoteles en cañaveral (390) | / (Home) y /ubicacion |
| [x] 2026-12-16 | que-hacer | Floridablanca, Santander: qué hacer, cómo moverte y por qué es buena base para conocer el área metropolitana | floridablanca santander (8.100, comp. baja) · qué hacer en floridablanca (90) | / (Home) |
| [x] 2026-12-16 | que-hacer | Centro Comercial Cañaveral: qué hay, cómo llegar y qué más hacer en Cañaveral | centro comercial cañaveral (9.900, comp. baja) | /ubicacion |
| [x] 2026-12-17 | gastronomia | Tamal santandereano: qué lleva, en qué se diferencia y dónde probarlo en Bucaramanga y Floridablanca (pico en diciembre) | tamal santandereano (1.900; 4.400 en dic, comp. baja) | /guia-local/gastronomia, /vertigo |
| [x] 2026-12-17 | noticias | Festivos y puentes 2027 en Colombia: escapadas desde Bucaramanga para cada puente | festivos 2027 colombia (4.400; 18.100 en nov) | /reservar |
| [x] 2026-12-17 | escapadas | Mesa de los Santos: qué hacer en un fin de semana (mercado, cascadas, parapente y glamping) | mesa de los santos (14.800) · glamping mesa de los santos (590) · hoteles en la mesa de los santos (1.600, comp. media: ángulo "duerme en Floridablanca y sube de día") | /guia-local/escapadas |
| [x] 2026-12-18 | pueblos | Girón, el pueblo patrimonio a 20 minutos: qué ver en un día | girón santander (6.600) · hoteles en girón santander (880, comp. alta: respalda `/` y `/ubicacion`) | /guia-local/que-hacer |
| [x] 2026-12-18 | escapadas | Cascada Juan Curí: cómo llegar desde Floridablanca, qué llevar y cuándo ir | cascada juan curí (590; 1.000 en ene, comp. baja) · cascadas en santander (260) | /guia-local/escapadas |
| [x] 2026-12-18 | gastronomia | Carne oreada y arepa santandereana: qué son, cómo se comen y dónde probarlas (nueva, 17 dic) | carne oreada (2.900, comp. baja) · arepa santandereana (1.900; 5.400 en pico, comp. baja) · cabrito santandereano (260) | /guia-local/gastronomia, /vertigo |
| [x] 2026-12-19 | pueblos | Guadalupe, Santander, y Las Gachas: cómo llegar desde Floridablanca y qué saber antes de ir (nueva, 17 dic) | guadalupe santander (4.400; 6.600 en pico, comp. baja) · las gachas guadalupe (260) | /guia-local/pueblos |
| [x] 2026-12-19 | pueblos | Oiba, Santander: qué ver y paradas en la ruta (nueva, 17 dic) | oiba santander (3.600; 6.600 en pico, comp. baja) | /guia-local/pueblos |
| [x] 2026-12-19 | pueblos | Tona y Berlín: páramo, frío y truchas a una hora del área metropolitana (nueva, 18 dic) | tona santander (1.900; 3.600 en pico, comp. baja) | /guia-local/pueblos |
| [x] 2026-12-20 | que-hacer | Parque San Pío de Bucaramanga: qué hay alrededor y cómo combinarlo con Cabecera (nueva, 18 dic) | parque san pio bucaramanga (590; 720 en pico, comp. baja) | /guia-local/que-hacer |
| [x] 2026-12-20 | pueblos | Suaita y San José de Suaita: qué ver y cómo llegar desde Floridablanca, en la ruta de Guadalupe (nueva, 19 dic; incluye la cascada Los Caballeros, que está en San José de Suaita y no en Mogotes) | suaita santander (1.900; 2.400 en ene, comp. baja) · san josé de suaita (480; 720 en pico) · cascada los caballeros (720) | /guia-local/pueblos |
| [x] 2026-12-24 | que-hacer | Estadio Américo Montanini: eventos, cómo llegar desde Floridablanca y qué saber si vas a un concierto o partido (nueva, 23 dic; verificar qué eventos hay en 2027) | estadio americo montanini (2.900; 5.400 en pico, comp. baja) | / (Home) |
| [x] 2026-12-24 | pueblos | Aguada, Santander: Cañón Alférez Real, Laberinto del Chocho y cómo llegar por Barbosa (nueva, 23 dic; fuente: Vanguardia 20 dic 2026, operador Aguada Travel) | aguada santander (720; 1.000 en pico, comp. baja) · cañon alferez real (50; 170 en pico) | /guia-local/pueblos |
| [x] 2026-12-24 | pueblos | El Carmen de Chucurí: la rana de cristal, la Serranía de los Yariguíes y cómo llegar desde Floridablanca (nueva, 23 dic; ruta Market Ready Topocoro, enlazar con Topocoro) | el carmen de chucuri (1.000; 1.300 en pico, comp. baja) · serrania de los yariguies (210; 320 en pico, comp. baja) | /guia-local/pueblos |
| [x] 2026-12-26 | familias | Acuaparque del Cañón del Chicamocha: qué hay, cómo llegar desde Floridablanca y cómo combinarlo con Panachi (nueva, 25 dic; pico en enero; enlazar con el artículo del Chicamocha; tarifas solo de la web oficial) | acuaparque chicamocha (480; 1.000 en ene, comp. baja) | /guia-local/familias |
| [x] 2026-12-26 | noticias | Semana Santa 2027: fechas, festivos y planes en Santander (Girón, Barichara, Zapatoca) desde Floridablanca (nueva, 25 dic; Semana Santa es del 21 al 28 de marzo de 2027, verificar; enlazar con festivos 2027) | semana santa 2027 (33.100; 135.000 en nov, comp. baja) | /reservar |
| [x] 2026-12-27 | escapadas | Parapente en el Cañón del Chicamocha: dónde se vuela, cuánto dura y cómo llegar desde Floridablanca (nueva, 26 dic; pico en enero; enlazar con el artículo del Chicamocha y con Panachi; precios solo de operadores con registro) | parapente chicamocha (1.000; 2.400 en ene, comp. baja) | /guia-local/escapadas |
| [x] 2026-12-27 | escapadas | Cueva del Nitro en Zapatoca: cómo es el recorrido, qué llevar y cómo llegar desde Floridablanca (nueva, 26 dic; pico en enero; ampliar sin repetir el artículo de Zapatoca) | cueva del nitro (1.900; 2.900 en ene, comp. baja) | /guia-local/escapadas |
| [x] 2026-12-27 | que-hacer | Planes en Bucaramanga para enero de 2027: agenda, vacaciones y qué hacer en el área metropolitana (nueva, 26 dic; publicar antes del 5 ene; datos de agenda solo de alcaldías y Vanguardia) | planes en bucaramanga (590; 1.000 en ene, comp. baja) · cosas que hacer en bucaramanga (90) | / (Home) |
| [x] 2026-12-28 | escapadas | Salto del Mico: qué es, dónde queda y cómo llegar desde Floridablanca (nueva, 27 dic; pico en enero; verificar primero su ubicación exacta y si es base lógica desde el área metropolitana; si no, saltarlo) | salto del mico (2.400; 3.600 en ene, comp. baja) | /guia-local/escapadas |
| [x] 2026-12-28 | que-hacer | Miradores en Bucaramanga y Floridablanca: 8 lugares para ver la ciudad desde arriba (nueva, 27 dic; incluir Santísimo, Ruitoque y los rooftops del edificio con consumo aparte; enlazar con el de Ruitoque) | miradores en bucaramanga (1.000; 1.300 en pico, comp. baja) | /espacios/sky-bar |
| [x] 2026-12-28 | escapadas | Cascadas cerca de Bucaramanga: cuáles hay, cómo llegar desde Floridablanca y cuándo ir (nueva, 27 dic; pico en enero; enlazar con Juan Curí, Mesa de los Santos y Los Santos sin repetirlos; verificar cada sitio abierto) | cascadas en bucaramanga (140; 260 en ene, comp. baja) · cascadas en santander (260) | /guia-local/escapadas |
| [x] 2026-12-29 | noticias | Puente de Reyes 2027: fechas, festivo y escapadas desde Floridablanca (nueva, 28 dic; publicar antes del 8 ene; verificar la fecha del festivo en la Ley Emiliani y enlazar con festivos 2027 y planes de enero) | puente de reyes 2027 (720; 3.600 en nov, comp. baja) | /reservar |
| [x] 2026-12-29 | escapadas | Cañón de las Iguanas en Girón: cascada de 40 m, ruta y cómo llegar desde Floridablanca (nueva, 28 dic; pico en junio; verificar acceso vigente y seguridad) | cañon de las iguanas (590; 2.400 en jun, comp. baja) | /guia-local/escapadas |
| [x] 2026-12-29 | que-hacer | Morrorico: murales de Explora BGA, miradores de los cerros orientales y cómo ir con guía (nueva, 28 dic; fuente: Vanguardia 12 dic 2026; enlazar con miradores y Los Venados) | morrorico bucaramanga (390, comp. baja) · parque morrorrico (320) | /guia-local/que-hacer |
| [x] 2026-12-30 | gastronomia | Restaurantes en Cañaveral: dónde comer cerca del C. C. Cañaveral y el Parque La Pera, por tipo de comida (nueva, 29 dic; el barrio del hotel; sin calificar negocios ni inventar precios, solo datos de cartas o webs oficiales; incluir Vértigo con consumo aparte) | restaurantes en cañaveral (2.400; 2.900 en dic, comp. baja) · bares en cañaveral (70) | /vertigo |
| [x] 2026-12-30 | que-hacer | Parque Las Cigarras: dónde queda, qué hay y cómo llegar desde Cañaveral (nueva, 29 dic; verificar primero su ubicación exacta y que sea un parque de visita y no solo de barrio; si no es base lógica, saltarlo) | parque las cigarras (2.900; 4.400 en dic, comp. baja) | /guia-local/que-hacer |
| [x] 2026-12-30 | pueblos | Malecón y río de Oro en Girón: qué hacer junto al casco antiguo (nueva, 29 dic; ampliar sin repetir el artículo de Girón) | malecon giron (170; 210 en ene) · rio de oro giron (140) · fritanga giron (210; 320 en pico, medido el 30 dic), comp. baja | /guia-local/pueblos |
| [x] 2026-12-31 | viajero | Clima en Floridablanca mes a mes: temperatura, lluvias y qué empacar (nueva, 30 dic; ampliar sin repetir el de clima en Bucaramanga, enlazarlo; datos solo del IDEAM o fuentes con fecha) | clima en floridablanca (6.600; 8.100 en pico, comp. baja) · clima floridablanca (6.600) | / (Home) |
| [x] 2026-12-31 | gastronomia | Comida típica de Santander: 15 platos, qué llevan y dónde probarlos desde Floridablanca (nueva, 30 dic; enlazar con mute, carne oreada, tamal, hormigas, obleas y fritanga de Girón sin repetirlos) | comida tipica de santander (480; 1.300 en pico) · comida tipica santandereana (480; 880) · platos tipicos de santander (320; 1.000 en pico), comp. baja | /guia-local/gastronomia, /vertigo |
| [x] 2026-12-31 | escapadas | Senderismo en Bucaramanga: 10 caminatas desde Floridablanca con tiempos y dificultad (nueva, 29 dic; enlazar con Iguanas, cascadas, Morrorico, Santísimo y Cerro La Judía; solo rutas con fuente vigente) | senderismo bucaramanga (70; 110 en ene y abr) · caminatas en bucaramanga (70) · cerro la judia (70), comp. baja | /guia-local/escapadas |
| [x] 2027-01-01 | que-hacer | Teatro Santander: historia, cómo llegar desde Floridablanca y cómo ver su programación 2027 (nueva, 31 dic; programación solo de su taquilla oficial; ver `agenda-eventos.md`) | teatro santander (6.600; 9.900 en mar, comp. baja) · teatro santander bucaramanga (880; 1.600 en sep) | / (Home) |
| [ ] | escapadas | Aguas termales en Santander: cuáles existen, cómo llegar y qué saber (nueva, 26 dic; verificar cada sitio abierto; saltado el 1 ene 2027: el único termal del departamento con fuente es Agua Caliente, en Concepción (Vanguardia, nov 2026; El País, oct 2025), sin temperatura, acceso, horario ni estado verificables; la SERP la dominan termales de Norte de Santander (Bochalema, Raizón) y «termales cerca de bucaramanga» no tiene volumen; retomar con fuente oficial de Concepción) | aguas termales santander (170; 390 en ene, comp. baja) · termales en santander (70) | /guia-local/escapadas |
| [x] 2027-01-01 | que-hacer | Vida nocturna en Bucaramanga y Floridablanca: discotecas, bares de Cabecera y rooftops, por zona (nueva, 31 dic; sin calificar negocios ni inventar precios; incluir el Vértigo Sky Bar con consumo aparte; enlazar con restaurantes en Cañaveral y miradores) | discotecas en bucaramanga (1.300; 1.600 en ene, comp. baja) · bares en bucaramanga cabecera (70; 90 en pico) · rumba en bucaramanga (40) | /espacios/sky-bar |
| [ ] | pueblos | San Andrés, Santander: qué ver en el pueblo de García Rovira y cómo llegar desde Floridablanca (nueva, 24 dic; verificar fuente oficial; saltado el 25 dic: la web de la Alcaldía no se pudo leer, su gran atractivo, la Laguna de Ortices, lleva «cuatro años sin turistas» y el puente El Congreso no se entregó el 15 dic (Vanguardia, 3 dic 2026); sin tiempos de viaje, fiestas ni comida verificables; retomar junto con Ortices cuando haya paso; saltado otra vez el 26 dic: el puente El Congreso sigue sin entregarse y Blu Radio lo aplaza a 2027) | san andres santander (1.300, comp. baja; ojo: no confundir con la isla) | /guia-local/pueblos |
| [ ] | pueblos | Simacota, Santander: puerta al Parque Nacional Serranía de los Yariguíes y qué ver (nueva, 24 dic; pico en enero, enlazar con El Carmen de Chucurí; saltado el 25 dic: la web de la Alcaldía no se pudo leer, sin distancias ni rutas verificables (solo Wikipedia y El Espectador 2012) y el PNN Serranía de los Yariguíes está «Cerrado» al público según Parques Nacionales (9 sep 2026); retomar con fuente oficial) | simacota santander (1.000; 1.600 en ene, comp. baja) | /guia-local/pueblos |
| [x] 2026-12-25 | pueblos | Chima y Hato, Santander: dos pueblos de la ruta del Socorro (nueva, 24 dic; publicado solo Chima: de Hato no hubo fuentes verificables, quedó como tema aparte) | chima santander (880; 1.300 en pico) · hato santander (720; 1.000 en ago), comp. baja | /guia-local/pueblos |
| [ ] | que-hacer | Lagos del Cacique: qué hacer junto al centro comercial y cómo llegar desde Cañaveral (nueva, 24 dic; unir al de centros comerciales si se publica primero; saltado el 25 dic: la SERP es 100 % inmobiliaria (Fincaraíz, Metrocuadrado, Mercado Libre) y las preguntas son de barrio y comuna, sin intención de viaje: mejor unirlo al de centros comerciales) | lagos del cacique bucaramanga (260; 390 en mar, comp. baja) | /ubicacion |
| [ ] | escapadas | Cascada Los Venados (Las Tres Judías): rutas desde Morrorico, cuánto se camina y qué saber (nueva, 28 dic; pico en enero; ampliar sin repetir el artículo de cascadas; solo con fuente vigente del acceso; saltado el 29 dic: las únicas fuentes de acceso son Vanguardia 2020 y 2022, Weekend Santander 2022 y redBus sin fecha, con inicios contradictorios (Morrorico/vía a Cúcuta, Puente Rojo, Helechales) y sin dato vigente de la finca Altamira; Wikiloc y AllTrails no se pudieron leer; la SERP la dominan videos y operadores; retomar con fuente de 2026; saltado otra vez el 30 dic: la SERP sigue siendo de videos de TikTok/Instagram y no apareció ninguna fuente de 2026 del acceso; saltado por tercera vez el 31 dic: la SERP sigue siendo de la ficha de Google, videos y fichas sin fecha; bajado en la cola hasta que haya fuente vigente) | cascada los venados (1.000; 1.900 en ene, comp. baja) · cascada los venados floridablanca (40; 90 en pico, medido el 30 dic) · cascada la judia (140) | /guia-local/escapadas |
| [ ] | pueblos | Landázuri, Santander: cascadas y cómo llegar por Vélez (nueva, 24 dic; saltado el 25 dic: el Concejo municipal lo ubica a 286 km de Bucaramanga, Roseliere no es base lógica; se priorizó Mute y pepitoria, 12.000 búsquedas al mes) | landazuri santander (720; 880 en ene, comp. baja) | /guia-local/pueblos |
| [x] 2026-12-25 | pueblos | Lebrija, la capital piñera: Pozos Azules de El Conchal, cascada Las Margaritas y el aeropuerto (nueva, 23 dic; Semana 4 ago 2026; unir al tema de Lebrija y Palonegro si se publica primero) | lebrija santander (5.400) | /guia-local/viajero |
| [ ] | pueblos | Mogotes: Hoyo de los Pájaros, cascadas y cómo llegar (nueva, 19 dic; pico en enero; saltado el 20 dic: sin distancia ni transporte verificables desde Bucaramanga, fuentes de 2019–2020 y la web de la Alcaldía no cargó; la cascada Los Caballeros quedó en el artículo de Suaita; saltado otra vez el 21 dic: solo FONTUR y Vanguardia de 2021 (129 km de Bucaramanga, 33 de San Gil), nada vigente del Hoyo; retomar leyendo primero mogotes-santander.gov.co/noticias/el-hoyo-de-los-pajaros; saltado otra vez el 22 dic: la web de la Alcaldía no se pudo leer y la única fuente vigente (Vanguardia, 29 may 2026, Ruta del Encanto Mogotano) no trae acceso, distancias ni estado del Hoyo; saltado otra vez el 23 dic: búsqueda sin fuentes nuevas) | mogotes santander (1.600; 1.900 en pico, comp. baja) · hoyo de los pajaros (720; 1.300 en ene, comp. baja) | /guia-local/escapadas |
| [ ] | pueblos | Villanueva, Santander: qué hacer y cómo llegar desde Floridablanca (nueva, 19 dic; saltado el 20, 21, 22 y 23 dic: solo una crónica de 2021 como fuente y la web de la Alcaldía no se pudo leer; retomar con fuente oficial) | villanueva santander (3.600; 6.600 en ago, comp. baja) | /guia-local/pueblos |
| [ ] | escapadas | Ventanas de Tisquizoque: qué son, cómo llegar a Florián y cuántos días darle desde Floridablanca (nueva, 20 dic; saltado el 21 dic: la Alcaldía de Florián lo cerró temporalmente tras la muerte de una visitante en un puente colgante el 3 oct 2026 (Vanguardia, 4 y 6 oct 2026) y no hay noticia de reapertura (revisado otra vez el 22 y el 23 dic); retomar solo cuando reabra oficialmente; queda a unos 275 km y 8 h de Bucaramanga) | ventanas de tisquizoque (6.600; 8.100 en abr y oct, comp. baja) · florian santander (2.900; 3.600 en ene y jun–jul, comp. baja; nueva, 21 dic) | /guia-local/escapadas |
| [x] 2026-12-21 | pueblos | Pinchote, Santander: qué ver en el pueblo vecino de San Gil (nueva, 20 dic) | pinchote santander (1.000; 1.300 en nov, comp. baja) | /guia-local/pueblos |
| [x] 2026-12-21 | pueblos | Gámbita, Santander: qué ver y cómo combinarlo con Suaita (nueva, 20 dic) | gambita santander (1.300; 1.600 en ene y abr, comp. baja) | /guia-local/pueblos |
| [x] 2026-12-21 | pueblos | Los Santos, Santander: el municipio de la Mesa, qué hacer y cómo llegar desde Floridablanca (nueva, 20 dic; pico en agosto y diciembre; enlazar con el artículo de la Mesa sin repetirlo) | los santos santander (2.900; 9.900 en ago, 6.600 en dic, comp. baja) · salto del duende (390) | /guia-local/escapadas |
| [x] 2026-12-22 | gastronomia | Cafés en Bucaramanga y Floridablanca: dónde tomar café de origen santandereano (nueva, 19 dic) | cafes en bucaramanga (720; 1.000 en ene, comp. baja) · bares en bucaramanga (590, comp. baja) | /vertigo |
| [x] 2026-12-22 | familias | Parque acuático Los Trinitarios y Betulia: cómo llegar desde Floridablanca, qué hay y cómo combinarlo con Topocoro (nueva, 21 dic; abrió en 2026, ver Vanguardia 25 abr 2026; pico en vacaciones) | parque acuatico los trinitarios (1.600; 3.600 en abr–may, comp. baja) · betulia santander (2.400; 3.600 en abr y jun, comp. baja) · topocoro (5.400; 8.100 en pico, medido el 22 dic) | /guia-local/familias |
| [ ] | escapadas | Laguna de Ortices: qué es, cómo llegar desde Floridablanca y qué saber antes de ir (nueva, 21 dic; pico en enero; saltado el 22 dic: la avalancha de 2023 cortó el puente El Congreso, el puente militar se retiró en ago–sep 2026, Vanguardia (18 oct 2026) dice que el turismo "está en pausa" y Blu Radio reporta que la entrega del puente se aplazó para 2027; saltado otra vez el 23 dic; retomar cuando haya paso vehicular) | laguna de ortices (1.300; 1.900 en ene, comp. baja) | /guia-local/escapadas |
| [x] 2026-12-23 | escapadas | Embalse de Topocoro: qué hacer, cómo llegar desde Floridablanca y planes en Betulia, El Carmen y San Vicente (nueva, 22 dic; enlazar con el artículo de Los Trinitarios) | topocoro (5.400; 8.100 en pico, comp. baja) · embalse de topocoro (590; 880 en pico) | /guia-local/escapadas |
| [x] 2026-12-23 | pueblos | El Peñón, Santander: el pueblo de las cavernas que busca ser mejor pueblo turístico del mundo (nueva, 22 dic; Vanguardia jun 2026) | el peñon santander (1.900; 2.400 en pico, comp. baja) | /guia-local/pueblos |
| [ ] | familias | Mundo Guarigua y parques de Cajasan en San Gil: qué hay y cómo combinarlo con El Gallineral (nueva, 22 dic; saltado el 23 dic: SERP navegacional y sin página oficial de tarifas legible, retomar con la página de Mundo Guarigua en cajasan.com; enlazar con el artículo de San Gil) | cajasan san gil (880; 1.300 en pico, comp. baja) · mundo guarigua (590; 880 en pico, comp. baja) | /guia-local/familias |
| [x] 2026-12-23 | pueblos | Curití: Pescaderito, Cueva de la Vaca y cómo llegar desde San Gil (nueva, 22 dic; adelantado el 23 dic sobre Cajasan/Mundo Guarigua, cuya SERP es navegacional (oficinas y CIS de Cajasan) y sin tarifas oficiales legibles; reemplaza el foco del tema de Curití y la Cueva del Indio si se publica primero) | curiti santander (1.900; 2.900 en pico) · pescaderito curiti (480; 880 en pico) · cueva de la vaca curiti (140), comp. baja | /guia-local/escapadas |
| [x] 2026-12-20 | gastronomia | Obleas de Floridablanca: historia, dónde comerlas y cómo pedirlas (adelantado el 20 dic sobre Cafés: 6.600 vs. 720 búsquedas y es el municipio del hotel) | obleas floridablanca (6.600) | /guia-local/gastronomia |
| [x] 2026-12-22 | pueblos | San Gil: qué hacer, Parque El Gallineral y deportes de aventura (adelantado el 22 dic por saltar Laguna de Ortices) | san gil santander (12.100) · parque gallineral (2.900) · rafting san gil (390) · pozo azul san gil (390) | /guia-local/escapadas |
| [x] 2026-12-25 | gastronomia | Mute y pepitoria: los platos santandereanos que tienes que probar | pepitoria (6.600) · mute santandereano (5.400) | /guia-local/gastronomia |
| [x] 2026-12-26 | que-hacer | Jardín Botánico Eloy Valenzuela: guía para visitarlo (adelantado el 26 dic: San Andrés sigue sin puente y los temas saltados de arriba siguen sin fuente oficial o cerrados; ojo: la web de la CDMB no se pudo leer, horario y tarifas son de la reapertura de 2021, actualizar cuando haya dato oficial) | jardín botánico eloy valenzuela (4.400) · jardin botanico bucaramanga (1.300; 1.900 en ene, comp. baja, medido el 26 dic) | /guia-local/que-hacer |
| [x] 2027-01-01 | pueblos | Piedecuesta: qué hacer, dulces y planes de un día (adelantado el 1 ene 2027: los temas sin marcar de arriba siguen saltados por las mismas razones; publicado en pueblos; ninguna fuente menciona dulces, se cubrió tabaco, vino de mora y cascadas) | piedecuesta santander (8.100) · hoteles en piedecuesta (1.900, comp. media: ángulo "base en Floridablanca, al lado") | /guia-local/que-hacer |
| [ ] | noticias | Conciertos en Bucaramanga 2027: agenda por recinto y cómo llegar desde Floridablanca (nueva, 31 dic; subido el 2 ene 2027: Beéle en el Américo Montanini el 20 feb, Camilo 28 abr, Carlos Vives 8 may y Andrés Cepeda 28 may en CENFER; publicar antes del 25 ene y actualizar con `agenda-eventos.md`) | conciertos en bucaramanga (1.900; 4.400 en ago, comp. baja) | / (Home) |
| [ ] | gastronomia | Restaurantes en Piedecuesta: dónde comer en el pueblo vecino, por tipo de comida (nueva, 1 ene 2027; sin calificar negocios ni inventar precios; enlazar con el artículo de Piedecuesta y comida típica; saltado el 2 ene 2027: la SERP es de Tripadvisor, Instagram y Facebook, y ninguna fuente de prensa u oficial nombra restaurantes de Piedecuesta (Vanguardia solo habla de la «Calle del Sabor», jul 2026, sin nombres); retomar con un listado oficial de la Alcaldía, la Cámara de Comercio o la Ruta Turística Gastronómica de la Gobernación (nov 2026)) | restaurantes en piedecuesta (3.600; 4.400 en dic, ene y may, comp. baja) | /guia-local/gastronomia |
| [x] 2027-01-02 | que-hacer | Auditorio Luis A. Calvo de la UIS: cómo llegar desde Floridablanca y cómo ver su programación (nueva, 1 ene 2027; datos solo de la UIS) | auditorio luis a calvo (1.000; 1.600 en may, comp. baja) | / (Home) |
| [x] 2027-01-02 | que-hacer | Coliseo Bicentenario de Bucaramanga: eventos, cómo llegar desde Floridablanca y qué saber (nueva, 1 ene 2027; publicado con keyword «coliseo bicentenario», 3.600 y 8.100 en pico, medida el 2 ene 2027; el pico de feb 2026 no se explicó: ninguna fuente pone un evento grande allí ese mes) | coliseo bicentenario (3.600; 8.100 en pico, comp. baja) · coliseo bicentenario bucaramanga (480; 2.400 en feb, comp. baja) | / (Home) |
| [ ] | negocios | Cómo llegar a CENFER desde Cañaveral (y qué saber si vas a una feria; publicar antes de mediados de marzo: Agroferia 21–24 abr, Camilo 28 abr, Carlos Vives 8 may y Andrés Cepeda 28 may 2027, ver `agenda-eventos.md`; saltado el 2 ene 2027: ninguna fuente leída da la dirección ni el municipio (ARQALIA y HayPlanes lo ubican en Girón; el artículo de negocios dice «vía a Girón») y cenfer.com no se pudo leer; retomar leyendo primero cenfer.com) | cenfer (5.400) · cenfer eventos (40) | /corporativo |
| [ ] | noticias | Arena Bonita: el nuevo escenario de conciertos de Santander, dónde queda, aforo y cuándo abre (nueva, 2 ene 2027; solo con fuente de la Gobernación o Vanguardia con fecha; en jun 2026 iba en 25 %; enlazar con Coliseo Bicentenario y conciertos 2027) | arena bonita bucaramanga (320; 590 en pico, comp. baja) | / (Home) |
| [ ] | pueblos | Contratación, Santander: qué ver y cómo llegar desde Floridablanca (nueva, 2 ene 2027; fiestas de inicio de año en Vanguardia, 25 dic 2026) | contratacion santander (1.000; 1.300 en pico, comp. baja) | /guia-local/pueblos |
| [ ] | gastronomia | Restaurantes en Bucaramanga y Floridablanca por zona | restaurantes en bucaramanga (14.800) · restaurantes en floridablanca (2.400) | /vertigo |
| [x] 2027-01-02 | pueblos | Socorro: la cuna de los comuneros en un día (adelantado el 2 ene 2027 por saltar Restaurantes en Piedecuesta y CENFER) | socorro santander (9.900) · el socorro santander (1.600; 1.900 en pico, comp. baja, medido el 2 ene 2027) · catedral del socorro (90) | /guia-local/pueblos |
| [ ] | pueblos | Málaga, Santander: cómo llegar y qué hacer | málaga santander (12.100) | /guia-local/pueblos |
| [ ] | viajero | Centros comerciales de Bucaramanga: Cacique, Cañaveral y más | cacique centro comercial (33.100) · centros comerciales bucaramanga (2.900) | /ubicacion |
| [ ] | pueblos | Pueblos de Santander: 12 que vale la pena conocer y cuánto tiempo darles | pueblos de santander (2.900) · sitios turísticos de santander (480) · lugares turísticos de santander (260; 480 en may, medido el 27 dic) · pueblos cerca de bucaramanga (320; 390 en mar, comp. baja, medido el 31 dic) | /guia-local/pueblos |
| [ ] | pueblos | Vélez y el bocadillo veleño: ruta dulce de Santander | vélez santander (6.600) · bocadillo veleño (2.900; 3.600 en pico, comp. baja, medido el 31 dic) | /guia-local/gastronomia |
| [ ] | negocios | Neomundo: cómo llegar y qué tener en cuenta si eres expositor | neomundo (3.600) · neomundo eventos (70; 170 en ago) | /corporativo |
| [x] 2026-12-25 | viajero | Lebrija y el aeropuerto Palonegro: qué hay cerca y cómo moverte (unido al artículo de Lebrija del 25 dic) | lebrija santander (5.400) | /guia-local/viajero |
| [ ] | escapadas | Páramo de Santurbán: qué es, cómo visitarlo de forma responsable | páramo de santurbán (2.900) | /guia-local/escapadas |
| [ ] | que-hacer | Ruitoque: parapente, miradores y planes en la meseta | ruitoque (2.900) · parapente bucaramanga (720) | /guia-local/que-hacer |
| [ ] | pueblos | Charalá: historia, cascadas y cómo llegar | charalá (4.400) | /guia-local/pueblos |
| [ ] | escapadas | Glamping cerca de Bucaramanga: qué saber antes de reservar | glamping bucaramanga (1.900) | /guia-local/escapadas |
| [ ] | pueblos | Curití y la Cueva del Indio: aventura cerca de San Gil | curití (1.600) · curiti santander (1.900; 2.900 en oct–nov, comp. baja; medido el 21 dic) · cueva del indio (880) | /guia-local/escapadas |
| [ ] | pueblos | Guane y el Camino Real desde Barichara | guane santander (1.000) · camino real barichara guane (390) | /guia-local/escapadas |
| [ ] | pueblos | San Vicente de Chucurí: cacao y naturaleza | san vicente de chucurí (4.400; 6.600 medido el 22 dic, 9.900 en pico; enlazar con Topocoro y Los Trinitarios) | /guia-local/pueblos |
| [ ] | gastronomia | Restaurantes con vista en Bucaramanga: comer en las alturas | rooftop bucaramanga (320) | /vertigo |
| [ ] | parejas | Dónde celebrar un aniversario en Bucaramanga | aniversario bucaramanga | /planes/romantico |
| [ ] | salud | Turismo de salud en Bucaramanga: cómo organizar el viaje de un paciente | turismo de salud bucaramanga | /estancias-salud |
| [ ] | bienestar | Piscinas y pasadías en Bucaramanga | piscinas en bucaramanga (1.900, comp. baja) · pasadía bucaramanga (720) | /planes/pasadia |
| [ ] | noticias | Agenda de ferias y congresos 2027 en Bucaramanga | eventos bucaramanga 2027 · eventos en bucaramanga (480; 590 en abr, ago y sep, comp. baja, medido el 31 dic) | /corporativo |
| [ ] | pueblos | Vetas y California: la ruta del oro y el páramo de Santurbán desde Floridablanca (nueva, 18 dic) | vetas santander (1.900; 2.900 en pico) · california santander (1.600; 2.900 en pico), comp. baja | /guia-local/pueblos |
| [ ] | pueblos | Rionegro, Santander: qué hacer y cómo llegar desde el área metropolitana (nueva, 17 dic; saltado el 19 dic: sin fuentes confiables de atractivos, altitud contradictoria y Vanguardia reportó basuras en Puerto Amor en 2026; retomar con fuente oficial) | rionegro santander (4.400, comp. baja) | /guia-local/pueblos |
| [ ] | pueblos | Matanza, Santander: qué ver y cómo llegar desde Bucaramanga (nueva, 18 dic) | matanza santander (1.300; 1.900 en pico, comp. baja) | /guia-local/pueblos |
| [ ] | pueblos | Barbosa, Santander: qué hacer, cómo llegar y paradas en la ruta a Bogotá | barbosa santander (18.100; 22.200 en ene) | /guia-local/pueblos |
| [ ] | pueblos | Aratoca: el pueblo a la entrada del Chicamocha, qué ver y cómo llegar | aratoca (6.600) | /guia-local/escapadas |
| [ ] | pueblos | Puente Nacional: qué hacer y cómo llegar desde Bucaramanga | puente nacional santander (3.600) | /guia-local/pueblos |
| [ ] | viajero | Terminal de Transportes de Bucaramanga: cómo llegar desde Floridablanca y rutas a los pueblos | terminal de transporte bucaramanga (8.100, comp. baja) | /ubicacion |
| [ ] | que-hacer | Estadio Alfonso López: cómo ir a un partido del Atlético Bucaramanga desde Floridablanca | estadio alfonso lopez (880) · atletico bucaramanga partidos (590) | / (Home) |
| [ ] | que-hacer | Parque La Flora de Bucaramanga: qué hacer y cómo combinarlo con Cabecera | parque la flora bucaramanga (390, comp. baja) · lugares turísticos de bucaramanga (210, comp. baja) | /guia-local/que-hacer |
| [ ] | gastronomia | Mercado campesino de Bucaramanga: días, lugares y qué comprar | mercado campesino bucaramanga (390; 720 en jul–ago) | /guia-local/gastronomia |
| [ ] | pueblos | Capitanejo, Santander: el pueblo del Chicamocha en la provincia de García Rovira, qué ver y cómo llegar (nueva, 21 dic) | capitanejo santander (1.900; 2.400 en ene, comp. baja) · cerrito santander (1.300, comp. baja) · enciso santander (880) | /guia-local/pueblos |
| [ ] | pueblos | Hato, Santander: qué ver y cómo llegar por Socorro (separado de Chima el 25 dic; sin fuentes verificables ese día; retomar con la web de la Alcaldía o el perfil del DANE) | hato santander (720; 1.000 en ago, comp. baja) | /guia-local/pueblos |
| [ ] | viajero | Vuelos a Bucaramanga: aerolíneas, rutas a Palonegro y cómo llegar a Floridablanca (nueva, 25 dic; datos solo de Aerocivil y las aerolíneas; enlazar con el artículo del aeropuerto) | vuelos a bucaramanga (5.400; 6.600 en jun–ago, comp. alta) | /ubicacion |
| [ ] | pueblos | Onzaga, Santander: qué ver y cómo llegar (nueva, 25 dic) | onzaga santander (880; 1.300 en jun, comp. baja) | /guia-local/pueblos |
| [ ] | pueblos | Cepitá: el pueblo del Chicamocha, qué ver y cómo llegar desde Floridablanca (nueva, 25 dic; pico en enero) | cepita santander (590; 880 en ene, comp. baja) | /guia-local/escapadas |
| [ ] | noticias | Semana de receso de octubre 2027: fechas por calendario escolar y escapadas desde Floridablanca (nueva, 31 dic; publicar en agosto–septiembre; fechas solo de secretarías de educación; enlazar con festivos 2027) | semana de receso octubre 2027 (260; 880 en nov, comp. baja) | /reservar |
| [ ] | noticias | Ferias y Fiestas Dulces de Floridablanca 2027: fechas, agenda y cómo vivirlas desde Cañaveral (nueva, 1 ene 2027; publicar en octubre; en 2026 fueron en noviembre por los 209 años, ver Vanguardia 6 nov 2026) | feria de floridablanca (110; 720 en nov, comp. baja) | /reservar |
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
| 2026-12-16 | viajero/donde-hospedarse-en-bucaramanga-y-floridablanca |
| 2026-12-16 | que-hacer/floridablanca-santander-que-hacer |
| 2026-12-16 | que-hacer/centro-comercial-canaveral-floridablanca |
| 2026-12-17 | gastronomia/tamal-santandereano |
| 2026-12-17 | noticias/festivos-y-puentes-2027-colombia |
| 2026-12-17 | escapadas/mesa-de-los-santos-que-hacer |
| 2026-12-18 | pueblos/giron-santander-que-ver-en-un-dia |
| 2026-12-18 | escapadas/cascada-juan-curi-como-llegar |
| 2026-12-18 | gastronomia/carne-oreada-y-arepa-santandereana |
| 2026-12-19 | pueblos/guadalupe-santander-las-gachas |
| 2026-12-19 | pueblos/oiba-santander-que-ver |
| 2026-12-19 | pueblos/tona-y-berlin-santander |
| 2026-12-20 | que-hacer/parque-san-pio-bucaramanga |
| 2026-12-20 | pueblos/suaita-y-san-jose-de-suaita |
| 2026-12-20 | gastronomia/obleas-de-floridablanca |
| 2026-12-21 | pueblos/pinchote-santander-que-ver |
| 2026-12-21 | pueblos/gambita-santander-que-ver |
| 2026-12-21 | pueblos/los-santos-santander-que-hacer |
| 2026-12-22 | familias/parque-acuatico-los-trinitarios |
| 2026-12-22 | pueblos/san-gil-santander-que-hacer |
| 2026-12-22 | gastronomia/cafes-en-bucaramanga-cafe-de-especialidad |
| 2026-12-23 | escapadas/embalse-de-topocoro-que-hacer |
| 2026-12-23 | pueblos/el-penon-santander-cavernas |
| 2026-12-23 | pueblos/curiti-santander-pescaderito |
| 2026-12-24 | que-hacer/estadio-americo-montanini-bucaramanga |
| 2026-12-24 | pueblos/aguada-santander-canones |
| 2026-12-24 | pueblos/el-carmen-de-chucuri-santander |
| 2026-12-25 | pueblos/chima-santander-que-ver |
| 2026-12-25 | pueblos/lebrija-santander-que-hacer |
| 2026-12-25 | gastronomia/mute-y-pepitoria-santandereana |
| 2026-12-26 | familias/acuaparque-chicamocha |
| 2026-12-26 | noticias/semana-santa-2027-santander |
| 2026-12-26 | que-hacer/jardin-botanico-eloy-valenzuela |
| 2026-12-27 | escapadas/parapente-canon-del-chicamocha |
| 2026-12-27 | escapadas/cueva-del-nitro-zapatoca |
| 2026-12-27 | que-hacer/planes-en-bucaramanga-enero-2027 |
| 2026-12-28 | escapadas/salto-del-mico-barichara |
| 2026-12-28 | que-hacer/miradores-en-bucaramanga-y-floridablanca |
| 2026-12-28 | escapadas/cascadas-cerca-de-bucaramanga |
| 2026-12-29 | noticias/puente-de-reyes-2027-santander |
| 2026-12-29 | escapadas/canon-de-las-iguanas-giron |
| 2026-12-29 | que-hacer/morrorico-bucaramanga |
| 2026-12-30 | gastronomia/restaurantes-en-canaveral-floridablanca |
| 2026-12-30 | que-hacer/parque-las-cigarras-bucaramanga |
| 2026-12-30 | pueblos/malecon-de-giron-rio-de-oro |
| 2026-12-31 | viajero/clima-en-floridablanca-mes-a-mes |
| 2026-12-31 | gastronomia/comida-tipica-de-santander |
| 2026-12-31 | escapadas/senderismo-en-bucaramanga |
| 2027-01-01 | que-hacer/teatro-santander-bucaramanga |
| 2027-01-01 | que-hacer/vida-nocturna-en-bucaramanga |
| 2027-01-01 | pueblos/piedecuesta-santander-que-hacer |
| 2027-01-02 | que-hacer/auditorio-luis-a-calvo-uis |
| 2027-01-02 | que-hacer/coliseo-bicentenario-bucaramanga |
| 2027-01-02 | pueblos/el-socorro-santander-que-ver |
