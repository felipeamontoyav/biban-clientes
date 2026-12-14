# 15 · Estrategia de precios (revenue) · Hotel Roseliere

> Definida con Felipe el 13 dic 2026. Fuente de tarifas de la competencia: SiteMinder › Insights › Tarifas de la competencia (Booking.com, tarifa más baja, 2 adultos, impuestos incluidos).

## 1. Reglas de Felipe (no negociables)
1. **Tarifa base** = plan "Oferta por tiempo limitado" en SiteMinder, **sin IVA**. Trae un 13 % de margen para bajar.
2. **Piso**: ningún canal puede dejarle al hotel menos de **base × 0,87** neto (después de comisiones y descuentos).
3. **Posicionamiento**: quedar **un poco más económicos que Sonesta y Dann Carlton**. BGA Hotel no se usa como referencia (siempre muy bajo).
4. Los descuentos se usan como herramienta de venta, pero nunca rompen el piso.
5. **Mínimos absolutos de la página web (Felipe, 13 dic 2026, sin IVA):** Deluxe 319.000 · Twin 1.20 (Twin Sencilla) 319.000 · Ejecutiva 336.000 · Twin 1.40 (Twin Doble) 336.000 · Suite Presidencial 468.000. La página web siempre es la mejor tarifa; en las OTAs el precio debe cubrir Genius, descuentos y comisión.

## 2. Fórmulas
- Neto OTA = base × (1 + recargo) × (1 − descuentos apilados) × (1 − comisión).
- Booking: comisión 18 %, Genius 10 %. Con recargo 28 %: 1,28 × 0,90 × (1 − p) × 0,82 ≥ 0,87 → **p ≤ 7,9 %** (una sola promoción además de Genius).
- Directo: el huésped paga base × (1 − d) + IVA; **d ≤ 13 %**.
- Base por fecha (para quedar 3 % debajo del más barato entre Sonesta y Dann en el canal directo): **base = máx(375.000; 0,97 × mín(Sonesta, Dann) ÷ (1,19 × 0,87))** para la Deluxe. Las demás habitaciones se mueven en el mismo porcentaje.

## 3. Hallazgo clave
- Con base 375.000, el precio más bajo posible respetando el piso es **388.238 con IVA en directo** y **≈478.000 con IVA en Booking** (por la comisión).
- **En directo** Roseliere queda por debajo de Sonesta casi todas las noches y por debajo de Dann en temporada y en enero. **En Booking no puede quedar por debajo de Sonesta/Dann en noches normales sin romper el piso.**
- Por eso la estrategia es: **Booking da visibilidad con precios que respetan el piso; el precio ganador está en el canal directo** (sitio, Google Hotel Ads/Demand Plus, WhatsApp), y se comunica como "hasta 13 % menos reservando directo".
- Antes del cambio, Booking apilaba Genius 10 % + Early Booker 15 % + tarifa por país 5 %: el huésped Genius pagaba 348.840 sin IVA y el hotel recibía ≈286.000 (76 % de la base, **por debajo del piso**).

## 4. Configuración por canal
| Canal | Configuración | Precio huésped (Deluxe, base 375.000) | Neto hotel |
|---|---|---|---|
| Directo · Tarifa estándar | −14,9 % desde 1 noche (desde el 13 dic, 21:15; sin regla de 3+ noches; membresía desactivada) | 319.125 + IVA | 319.125 |
| Booking · Genius + 1 promoción | Recargo 24 % · Genius 10 % · una promoción de 7 % | 389.205 + IVA | 319.148 |
| Booking · sin Genius con promoción | Recargo 24 % · 7 % | 432.450 + IVA | 354.609 |
| Expedia | Recargo 28 % · promoción ≤ 15 % si no hay otra apilada (pendiente revisar la extranet) | 408.000 + IVA | ≈334.600 (con 18 %) |
| Demand Plus | Vende con la tarifa directa; 15 % de comisión se trata como **costo de marketing por estancia** (no como descuento) | igual al directo | ≈287.000 |

### Promociones de Booking (objetivo)
- **Genius**: se mantiene (visibilidad).
- **Early Booker**: de "más de 5 días" y 15 % → **30 días o más, 7 %**.
- **Last Minute**: de "0–8 horas" → **0–2 días, 7 %**.
- **Estadía larga** (3+ noches): **7 %**.
- **Late Escape**: **eliminar** (se cruzaba con Early Booker).
- **Tarifas por país 5 %** (Colombia, internacional, EE. UU., Reino Unido, Brasil, EEE; creadas el 13 dic): **desactivar**, se apilan con todo.

## 5. Base por fecha (dic 2026 – ene 2027)
| Fecha | Más barato (Sonesta/Dann) | Base Deluxe | Directo máx. desc. (con IVA) | Booking Genius + 7 % (con IVA) |
|---|---|---|---|---|
| 15 dic | 444.387 | 416.000 | 430.685 | 530.366 |
| 19–28 dic | 324–356 mil | 375.000 (piso) | 388.238 | 478.094 |
| 29 dic | 426.753 | 400.000 | 414.120 | 509.967 |
| 30 dic | 543.140 | 509.000 | 526.968 | 648.933 |
| 31 dic | 550.193 (Sonesta) | 515.000 | 533.180 | 656.583 |
| 1 ene | 486.710 (Sonesta) | 456.000 | 472.097 | 581.363 |
| 2 ene | 454.968 | 426.000 | 441.038 | 543.115 |
| 3–10 ene | 370–395 mil | 375.000 (4 ene: 380.000) | 388–393 mil | 478–484 mil |

Ejecutiva y Twin Doble = Deluxe + 20.000 aprox.; Suite = Deluxe × 1,47 (mismo % de cambio por fecha).

## 6. Ritmo de revisión
- Semanal (lunes): actualizar la base de las próximas 8 semanas con la regla del §2 usando Insights.
- Diario: si la ocupación de una fecha supera 85 % a 7 días, +10 % a la base de esa fecha; si está por debajo de 40 % a 3 días, base al piso (375.000).
- Activar la automatización de la tarificación dinámica de SiteMinder con mínimo = 375.000 (Deluxe) y máximo = 620.000.

## 7. Aplicado el 13 dic 2026 (con aprobación de Felipe)
- **SiteMinder, bases por fecha** ("Oferta por tiempo limitado"; OTAS, Channel Plus, Airbnb y "Tarifa Estandar" derivan de ella):
  | Fecha | Deluxe / Twin Sencilla | Ejecutiva / Twin Doble | Suite |
  |---|---|---|---|
  | 15 dic | 416.000 | 438.000 | 610.000 |
  | 19–28 dic | 375.000 | 395.000 | 550.000 |
  | 29 dic | 400.000 | 421.000 | 587.000 |
  | 30 dic | 509.000 | 536.000 | 747.000 |
  | 31 dic | 515.000 | 542.000 | 755.000 |
  | 1 ene | 456.000 | 480.000 | 669.000 |
  | 2 ene | 426.000 | 449.000 | 625.000 |
  | 4 ene | 380.000 | 400.000 | 557.000 |
- **Motor directo (actualizado 13 dic, 21:15, decisión de Felipe):** el descuento dinámico del plan base quedó en una sola regla: **14,9 % desde 1 noche**. Se eliminó la regla de 3+ noches. **Membresía desactivada** (0 %). Así la web llega exactamente a los mínimos de Felipe en noches normales. Verificado en el motor el 19 ene 2027: Deluxe y Twin Sencilla 375.000 → 319.125, Ejecutiva y Twin Doble 395.000 → 336.145, Suite 550.000 → 468.050 (el motor redondea el aviso a "Ahorre un 15 %"). Las tarifas directas derivan de la base y se muestran como "Tarifa estándar". Antes: 10 % desde 1 noche, 13 % desde 3 noches, membresía 13 %.
- **Tarificación dinámica:** mínimos/máximos guardados (Deluxe y Twin Sencilla 375.000–620.000; Ejecutiva y Twin Doble 395.000–650.000; Suite 550.000–900.000). **La automatización no se activó**: aplicaría las recomendaciones del algoritmo y sobrescribiría las bases por fecha fijadas contra Sonesta y Dann. Se activa solo si Felipe prefiere el algoritmo.
- **OTAS:** recargo bajado de +28 % a **+24 %** el 13 dic a las 21:10, con aprobación de Felipe. Se cambió en el plan y en las 5 tarifas de habitación. Así el neto mínimo en Booking (Genius 10 % + promoción 7 % + comisión 18 %) queda en el mínimo de la web: 1,24 × 0,90 × 0,93 × 0,82 = 0,851. Deluxe 319.200, Ejecutiva 336.200, Suite 468.100. En Expedia (15 %, comisión 18 %) el neto es 0,864. Verificado en el inventario: OTAS Deluxe 465.000 en noches normales, 631.160 el 30 dic; Ejecutiva 489.800. **No se puede agregar ningún descuento más en las OTAs sin romper los mínimos.**
- **Booking:** Late Escape desactivada; Early Booker → 30 días o más, 7 %; Last Minute → 0–2 días, 7 %. Las promociones de Booking se acumulan con Genius y con la tarifa móvil o por país, por eso las tarifas por país del 5 % se desactivan (con ellas: 1,28 × 0,90 × 0,93 × 0,95 × 0,82 = 0,834 < 0,87). Las 6 tarifas por país (Brasil, nacional, EEE, internacional, Reino Unido, EE. UU.) quedaron desactivadas. Creada "Estadia larga 3+ noches" (oferta estándar, 7 %, mínimo 3 noches, acumulable con Genius, estancias 13 dic 2026–13 mar 2027): 1,28 × 0,90 × 0,93 × 0,82 = 0,879 ≥ 0,87. Activas al cierre: Early Booker 7 %, Last Minute 7 %, Estadía larga 7 %. Las promociones estándar de Booking no se suman entre sí (aplica la mayor). Renovar la estadía larga antes del 13 mar 2027.
- **Expedia (revisado 13 dic, sin cambios):** promociones activas: "Contracted Improved Member Only Deal" 10 % (negociada, solo miembros), "MinimaEstadia" 15 % (2+ noches), "Ultima hora" 15 % (mismo día) y "Reserva anticipada" 15 %. Auto-stack **inactivo** y la oferta de miembros **no se acumula**, así que el huésped recibe solo el mayor descuento (15 %). Con comisión 18 %: 1,28 × 0,85 × 0,82 = 0,892 ≥ 0,87, cumple el piso. **No activar el auto-stack ni el stacking de miembros**: 10 % + 15 % daría 0,803. Pendiente confirmar la comisión real de Expedia (se asumió 18 %; el piso aguanta hasta una comisión del 20 % con 15 % de descuento).
- **Verificación del motor directo (13 dic, 21:00):** el motor sí sigue la base. 31 dic Deluxe 515.000 → 463.500 (−10 %). 12–15 ene (3 noches): Deluxe y Twin Sencilla 326.250/noche, Ejecutiva y Twin Doble 343.650, Suite 478.500 (−13 %). El descuento de miembros (13 %) **no se suma** al de 3+ noches: el precio más bajo posible queda por encima de los mínimos de Felipe. Lo que se veía el 30 dic (435.000) era caché del motor.
- **OTAs frente a Sonesta y Dann:** con el mínimo neto de Felipe (Deluxe 319.000), el precio más bajo posible en Booking para un cliente Genius con promoción es 319.000 ÷ 0,82 = 389.000 + IVA ≈ 463.000. En noches normales Sonesta y Dann están entre 324.000 y 356.000 con impuestos en Booking: quedar por debajo de ellos en la OTA exigiría un neto cercano a 234.000. No es posible sin romper los mínimos. La ventaja de precio frente a ellos está en el canal directo.
