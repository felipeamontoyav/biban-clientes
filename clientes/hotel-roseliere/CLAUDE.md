# CEREBRO · Nuevo sitio web Hotel Roseliere

> Archivo de entrada. Cualquier IA o agente (Claude Code, Claude chat, etc.) lee esto PRIMERO.
> Versión 1.0 · 13 dic 2026 · Responsable: Felipe Montoya (Biban.co)

## 1. Misión del proyecto

Construir el nuevo **hotelroseliere.com**: un sitio de **alta conversión** que maximice las **reservas directas**
que llegan por **Google Ads y Meta Ads**. Debe:

1. Mostrar **precio y disponibilidad reales** de SiteMinder dentro del propio sitio (Direct Booking API).
2. Llevar al huésped al motor de SiteMinder con **fechas, huéspedes y habitación ya cargados**: cero fricción.
3. Medir cada paso del embudo (búsqueda → habitación → motor → compra) en GA4, Google Ads y Meta, con atribución real (hoy el 91 % de los ingresos llega sin origen; ver 05).
4. Alimentar **audiencias de remarketing** útiles: "buscó fechas y no reservó", "vio Vértigo", "vio spa".
5. Verse y sentirse como una marca boutique **amatista**, con contenido en movimiento (MotionSites + videos reales).

6. Posicionar a Roseliere en Google como **el hotel moderno en Floridablanca, a ~15 minutos de Bucaramanga**, y como el **experto local** del área, con un blog (archivos 11 y 12).

**Métrica norte:** reservas directas confirmadas en el motor por cada 1.000 sesiones pagas (CVR de reserva).
Cada decisión de diseño o código se justifica contra esa métrica.

## 2. Mapa del cerebro (leer según la tarea)

| Archivo | Cuándo leerlo |
|---|---|
| `cerebro/01-negocio-y-marca.md` | Siempre antes de diseñar o escribir copy |
| `cerebro/02-audiencias-y-conversion.md` | Copy, ofertas, landings de Ads, orden de secciones |
| `cerebro/03-arquitectura-del-sitio.md` | Mapa del sitio, plantillas de página, componentes |
| `cerebro/04-siteminder-integracion.md` | Todo lo que toque reservas, precios, disponibilidad |
| `cerebro/05-tracking-ads-remarketing.md` | Diagnóstico de medición, GTM, GA4, Pixel/CAPI, Google Ads, Kommo offline, audiencias |
| `cerebro/06-contenido-y-assets.md` | Imágenes, video, MotionSites, Higgsfield |
| `cerebro/07-banco-de-copy.md` | Titulares, CTAs y microcopy aprobados |
| `cerebro/08-stack-y-despliegue.md` | Tecnología, estructura de carpetas, rendimiento y despliegue |
| `cerebro/09-roadmap-y-kpis.md` | Fases, entregables y metas |
| `cerebro/10-pendientes-y-preguntas.md` | Datos y accesos que faltan. **Revisar antes de programar la integración** |
| `cerebro/11-seo-estrategia.md` | Posicionamiento, palabras clave con volumen, SEO local, técnico y para IA |
| `cerebro/12-seo-plan-editorial.md` | Calendario del blog, plantilla de artículo y flujo de producción |
| `cerebro/13-crecimiento-y-caso-de-exito.md` | Pauta, distribución, ingresos, CRM, reputación, cumplimiento y cómo convertir Roseliere en caso replicable de Biban |
| `cerebro/16-serp-hoteles-y-lanzamiento-seo.md` | Quién gana "hoteles en Bucaramanga/Floridablanca" y cómo superarlos; indexación y redirecciones al lanzar en la raíz del dominio |
| `cerebro/17-google-ads-auditoria-y-plan.md` | Auditoría de Google Ads (presencia vs. interés, términos, llamadas) y plan. Estándar: `_estandares/google-ads-hoteles.md` |
| `cerebro/medicion/gtm-contenedor-roseliere-v1.json` | Contenedor de GTM listo para importar (lo genera `cerebro/medicion/build_gtm.py`) |
| `roseliere-web/` | Código del sitio (Astro). Proxy SiteMinder en `public/api/`, datos en `src/data/` |

## 3. Reglas no negociables (resumen)

**Marca**
- Concepto central: **amatista** (elevación, renovación). No es solo un color: organiza toda la narrativa.
- Paleta: amatista `#441d70`, amatista-2 `#5e1c5e`, azul `#3b5c75`, celeste `#b5d6e5`, crema `#efe1c3`.
- Titulares siempre en **Playfair Display**. Cuerpo en **Montserrat**. Inter solo en botones (CTAs).
- **Esquinas rectas (border-radius: 0)**. **Sin degradados**: solo colores planos de marca.

**Comercial**
- Mensaje frente a las OTAs: *"Mejor precio garantizado al reservar directo"*. **Nunca** se muestran precios
  de Booking/Expedia tachados ni copy confrontacional ("paga menos que en Booking").
- **La escasez y la urgencia solo se usan con datos reales** del motor (campo `availability` de la API). Nada inventado.
- **No existe programa de lealtad**: no se inventa. El reconocimiento se comunica como trato VIP directo.
- Vértigo Rooftop es un **destino con nombre propio**, no una amenidad.

**Técnica**
- Stack: **Astro (estático) + Tailwind + PHP para el proxy**, alojado en **Hostinger Cloud**. Código en **GitHub** (`felipeamontoyav/biban-clientes`, carpeta `clientes/hotel-roseliere/`); GitHub Actions compila y el auto-deploy de Git de Hostinger publica.
- Ramas: `develop` → staging `nuevo.hotelroseliere.com` (noindex) · `main` → producción **en vivo desde el 17 dic 2026** en la raíz de hotelroseliere.com (publica un cron del servidor; ver 08 §10). Para publicar: push a `develop`, revisar staging y `git push origin develop:main`. El WordPress anterior vive en `/sitio-anterior` (noindex).
- La API key de SiteMinder **nunca** va al navegador ni a GitHub. Vive en `/home/u165461641/domains/hotelroseliere.com/config/roseliere.php` y la lee `api/quote.php`.
- Hostinger es Linux y distingue **mayúsculas/minúsculas** en los nombres de archivo.
- **Modo conversacional**: Felipe trabaja desde el chat de Claude (proyecto "Hotel Roseliere"); Claude escribe, prueba, hace commit y push. Felipe no usa terminal.
- Presupuesto de rendimiento: LCP < 2,5 s en móvil 4G, CLS < 0,1, INP < 200 ms.
- Diseño móvil primero: más del 80 % del tráfico de Ads es móvil.

## 4. Forma de trabajo con Felipe
- Prefiere **entregables concretos y completos** (código listo, archivos, copy final) en lugar de marcos teóricos.
- Itera rápido y corrige de forma directa. Cuando falta algo, se reconoce el vacío y se corrige sin justificar.
- Todo cambio va por Git: commit con un mensaje claro en español → push a `develop` → revisar en staging. No se suben archivos a mano por FTP.
- Cuando Felipe deba hacer algo en un panel (GitHub, Hostinger, SiteMinder, Meta, GA4), las instrucciones van **paso a paso, con la ruta exacta de clics**. Las credenciales nunca se pegan en el chat.
- Idioma de trabajo: español. El sitio sale primero en español; la versión en inglés es la fase 2.

## 5. Cómo usar este cerebro (modo conversacional)
1. El cerebro vive en el proyecto de Claude **"Hotel Roseliere"** (carpeta `cerebro-web/`) y en el repo `biban-clientes` (`clientes/hotel-roseliere/`). Ambas copias se mantienen iguales.
2. Felipe abre un chat dentro del proyecto y pide la tarea, por ejemplo: *"Construye la página de Spa según el cerebro y publícala en staging."*
3. Claude lee los archivos que correspondan, escribe el código, verifica el build, hace commit y push a `develop` y entrega el enlace de staging.
4. Cada decisión nueva se registra en el archivo que corresponda y en `10-pendientes-y-preguntas.md` (sección "Decisiones tomadas").
5. El repo agrupa a todos los clientes de Biban; estándares comunes en `_estandares/` (raíz del repo).
