# 03 · Arquitectura del sitio

## Concepto (aprobado 13 dic 2026)
"Booking de un solo hotel": buscador siempre a mano y dos puertas, **Habitaciones** y **Espacios**. El huésped elige fechas y habitación una sola vez; el motor abre con `room_type` + `ratePlanId`. Documento completo: "Roseliere · Arquitectura y experiencia del nuevo sitio" (Claude Docs).

## Mapa del sitio (fase 1, español · 33 páginas)
```
/                                   Inicio
/reservar                           Resultados: 5 habitaciones con precio real para las fechas
/habitaciones                       Listado
/habitaciones/{suite-presidencial|ejecutiva|deluxe|twin-doble|twin-sencilla}
/espacios                           Las 6 experiencias
/espacios/sky-bar                   Sky Bar · piso 21 (terraza al aire libre, tomas de dron)
/vertigo                            Restaurante Vértigo · piso 22 → vertigorooftop.co
/spa                                Express Spa · piso 6
/espacios/piscina                   Piscina y terraza · piso 6
/salones                            Marsella y Versalles
/espacios/coworking                 2 h incluidas
/planes · /planes/{romantico|spa-y-noche|pasadia}
/eventos · /corporativo · /estancias-salud · /ubicacion · /contacto · /sobre-nosotros
/guia-local · /guia-local/[tema] · /guia-local/[tema]/[articulo]   (antes /blog)
/legal/{terminos-y-condiciones|politica-de-privacidad|cookies|cancelacion-y-reservas|escnna}
```
Fase 2: `/en/...`.

## Menú
Escritorio: `Habitaciones ▾ · Espacios ▾ · Planes · Eventos · Guía local` + WhatsApp + **Reservar**. Mega menús con foto.
Al pasar el hero, la barra de fechas se pega bajo el header.
Móvil: logo + Reservar + menú; **barra inferior fija** `[fechas · Ver precios] [WhatsApp]`; selector de fechas en hoja inferior a pantalla completa.

## Inicio: orden de secciones
1. Hero: loop de dron Sky Bar 21 al atardecer → noche, H1 SEO + "Eleva tu manera de descansar", buscador encima.
2. Incluido en tu estadía (desayuno · 2 h coworking · piscina · Sky Bar 21 y Vértigo 22) + mejor precio directo.
3. Habitaciones: 5 tarjetas tipo resultado (precio real si hay fechas).
4. Espacios: grilla editorial de 6, Sky Bar 21 grande.
5. La torre piso por piso (lobby → habitaciones → piscina/spa 6 → Sky Bar 21 → Vértigo 22).
6. Reseñas con fuente.
7. Planes aprobados.
8. Ubicación (mapa + datos verificados).
9. Eventos.
10. Guía local (3 artículos).
11. Cierre: buscador + WhatsApp sobre `skybar21-noche`.
12. Footer.
Nunca: restaurante viejo del piso 6.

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
