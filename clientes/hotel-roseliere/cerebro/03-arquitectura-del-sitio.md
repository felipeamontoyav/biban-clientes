# 03 · Arquitectura del sitio

## Mapa del sitio (fase 1, español)
```
/                         Home: hero + buscador + habitaciones + Vértigo + spa + planes + reseñas
/habitaciones             Listado con precio real según fechas
/habitaciones/[slug]      Detalle: galería, ficha, precio real, Reservar
/planes                   Planes y ofertas
/planes/[slug]            Landing de plan (para Ads): romántico, pasadía, spa, etc.
/spa                      Express Spa: rituales y protocolos
/vertigo                  Vértigo Rooftop & Skybar (destino) → enlaza a vertigorooftop.co para mesas
/eventos                  Salones Marsella y Versalles, bodas, eventos privados → lead
/corporativo              Tarifa empresas, factura electrónica, beneficios
/estancias-salud          Cercanía a FOSCAL, estancias largas
/ubicacion                Cañaveral: seguridad, malls, aeropuerto, planes cercanos (ex "Recomienda")
/contacto
/politicas/*              Contrato de alojamiento, datos personales, cookies
/reservar                 Página puente: buscador completo → motor (destino de CTAs genéricos)
/blog                     Índice del blog (ver archivos 11 y 12)
/blog/[cluster]           Página pilar: que-hacer, escapadas, gastronomia, viajero, salud, negocios, bienestar
/blog/[cluster]/[slug]    Artículo
/equipo/[nombre]          Perfil de autor (E-E-A-T)
/sobre-nosotros           Historia, RNT, equipo
```
Fase 2: `/en/...` (inglés). El blog arranca en la fase 1 (SEO: archivos 11 y 12).

## Menú
`Habitaciones · Planes · Spa · Vértigo · Eventos · Guía local` + botón **Reservar** (amatista, siempre visible).
"Guía local" = `/blog` (refuerza el posicionamiento de experto local); "Ubicación" va en el footer y dentro de la Guía.
En móvil: menú hamburguesa + **barra inferior fija**: `[Fechas ▸ Ver precios]` `[WhatsApp]`.

## Home: orden de secciones (de arriba hacia abajo)
1. **Hero en movimiento**: video corto real (rooftop al atardecer → habitación → piscina), titular amatista y **buscador de fechas encima**.
2. **Barra de beneficios de reserva directa** (3 íconos lineales).
3. **Habitaciones**: tarjetas con foto, m², ocupación y "desde $X" (precio real cuando hay fechas; precio de referencia si no las hay).
4. **Vértigo**: bloque de pantalla completa, nocturno; titular sensorial; CTA "Conoce Vértigo".
5. **Spa**: rituales destacados con precio; CTA a `/spa`.
6. **Planes**: carrusel de ofertas (romántico, pasadía, bodas).
7. **Ubicación y seguridad**: mapa estilizado + 4 datos verificados de Cañaveral.
8. **Reseñas**: puntaje con su fuente, 3 citas reales.
9. **Eventos**: bloque corto con CTA a `/eventos`.
10. **CTA final**: buscador + WhatsApp.
11. **Footer**: dirección, RNT, políticas, redes, co-branding Biban.

## Componentes clave (reutilizables)
| Componente | Función | Datos |
|---|---|---|
| `BookingBar` | Fechas (rango), adultos, niños, código promo | Escribe en la URL (`?in=&out=&ad=&ch=`) y en localStorage |
| `RoomCard` | Foto, nombre, m², ocupación, precio, botón | Contenido local + `/api/quote` |
| `RoomPrice` | Estados: sin fechas ("desde"), cargando (skeleton), disponible, agotado, error | `/api/quote` |
| `ScarcityBadge` | Se muestra solo si `availability` ≤ 3 | `/api/quote` |
| `DirectPerks` | Beneficios de reservar directo | Copy aprobado (archivo 07) |
| `BookButton` | Arma el deep link y dispara `begin_checkout` | Archivo 04 §5 |
| `WhatsAppCTA` | Abre WhatsApp con mensaje prellenado según la página + evento `contact` | Números del archivo 01 |
| `ReviewStrip` | Puntaje y reseñas con fuente | Estático, actualizado a mano |
| `MotionHero` | Video de fondo con póster, `prefers-reduced-motion` | Archivo 06 |
| `EventLeadForm` | 4 campos → Kommo/WhatsApp + `generate_lead` | Archivo 05 |

## Estados del buscador (UX)
- Sin fechas → las tarjetas muestran "Desde $X" de referencia, sin escasez.
- Con fechas → precio total de la estancia + precio por noche; habitaciones agotadas al final, en gris, con texto "Sin disponibilidad para estas fechas · prueba otras".
- Error de la API → mostrar precio de referencia y un botón que lleva al motor de todas formas (**nunca bloquear la reserva**).
- Las fechas persisten entre páginas (URL + localStorage) para que el usuario no tenga que reescribirlas.
