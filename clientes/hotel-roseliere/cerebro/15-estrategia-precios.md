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
| Expedia | Recargo 24 % · una promoción de 15 % (sin acumulación) | 395.250 + IVA | ≈324.100 (con 18 %) |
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
- **Channel Plus y Airbnb (13 dic, 22:15, aprobado por Felipe):** recargo bajado de +16 % a **+2 %**, en el plan y en cada tarifa de habitación. Channel Plus = Channels Plus de SiteMinder (37 canales, entre ellos Trip.com; 15 % de comisión; 1 reserva en 12 meses: 443.572 brutos, 372.750 netos, o sea 16 % de costo). Con +2 % y 16 % de costo el hotel recibe 0,857 de la base: Deluxe ≈321.300, Ejecutiva ≈338.400, Suite ≈471.200, por encima de los mínimos web. Antes, con +16 %, Channel Plus cobraba 435.000 por la Deluxe (≈365.000 netos), el único canal por encima del mínimo, y por eso no vendía. Airbnb: 4 planes, cada uno con una sola habitación: "Airbnb DELUX" → "Suite con vistas a la ciudad" (deriva de DELUXE; estaba en +28 %, no en +16 %); "Airbnb Familiar" → "Suite de 3 dormitorios" (deriva de SUITE PRESIDENCIAL); "Airbnb Suite de lujo" → "Suite con bañera de hidromasaje" (deriva de SUITE PRESIDENCIAL); "Airbnb Twin Doble" → "Suite doble estándar" (deriva de TWIN DOBLE). Tarifa mínima 200.000 en 3 de los planes de Airbnb (ya existía). Pendientes: Trip.com pide aceptar condiciones nuevas en Channels Plus (lo hace Felipe); 2 ofertas especiales de "tripszn" (0 % de comisión, tarifa cerrada VIP) sin aceptar porque no se conoce el canal; revisar en el panel de Airbnb que los descuentos de allá (semanal, mensual, anticipación, etc.) no bajen de los mínimos; confirmar la comisión real de Airbnb.
- **Booking:** Late Escape desactivada; Early Booker → 30 días o más, 7 %; Last Minute → 0–2 días, 7 %. Las promociones de Booking se acumulan con Genius y con la tarifa móvil o por país, por eso las tarifas por país del 5 % se desactivan (con ellas: 1,28 × 0,90 × 0,93 × 0,95 × 0,82 = 0,834 < 0,87). Las 6 tarifas por país (Brasil, nacional, EEE, internacional, Reino Unido, EE. UU.) quedaron desactivadas. Creada "Estadia larga 3+ noches" (oferta estándar, 7 %, mínimo 3 noches, acumulable con Genius, estancias 13 dic 2026–13 mar 2027): 1,28 × 0,90 × 0,93 × 0,82 = 0,879 ≥ 0,87. Activas al cierre: Early Booker 7 %, Last Minute 7 %, Estadía larga 7 %. Las promociones estándar de Booking no se suman entre sí (aplica la mayor). Renovar la estadía larga antes del 13 mar 2027.
- **Expedia (revisado 13 dic, sin cambios):** promociones activas: "Contracted Improved Member Only Deal" 10 % (negociada, solo miembros), "MinimaEstadia" 15 % (2+ noches), "Ultima hora" 15 % (mismo día) y "Reserva anticipada" 15 %. Auto-stack **inactivo** y la oferta de miembros **no se acumula**, así que el huésped recibe solo el mayor descuento (15 %). Con comisión 18 %: 1,28 × 0,85 × 0,82 = 0,892 ≥ 0,87, cumple el piso. **No activar el auto-stack ni el stacking de miembros**: 10 % + 15 % daría 0,803. Pendiente confirmar la comisión real de Expedia (se asumió 18 %; el piso aguanta hasta una comisión del 20 % con 15 % de descuento).
- **Verificación del motor directo (13 dic, 21:00):** el motor sí sigue la base. 31 dic Deluxe 515.000 → 463.500 (−10 %). 12–15 ene (3 noches): Deluxe y Twin Sencilla 326.250/noche, Ejecutiva y Twin Doble 343.650, Suite 478.500 (−13 %). El descuento de miembros (13 %) **no se suma** al de 3+ noches: el precio más bajo posible queda por encima de los mínimos de Felipe. Lo que se veía el 30 dic (435.000) era caché del motor.
- **OTAs frente a Sonesta y Dann:** con el mínimo neto de Felipe (Deluxe 319.000), el precio más bajo posible en Booking para un cliente Genius con promoción es 319.000 ÷ 0,82 = 389.000 + IVA ≈ 463.000. En noches normales Sonesta y Dann están entre 324.000 y 356.000 con impuestos en Booking: quedar por debajo de ellos en la OTA exigiría un neto cercano a 234.000. No es posible sin romper los mínimos. La ventaja de precio frente a ellos está en el canal directo.

## 8. Booking por debajo de Sonesta y Dann (13 dic 2026, 21:45, decisión de Felipe: "hay que bajar")
- **Comparación** hecha en Booking.com público, sin sesión (precio que ve cualquier cliente, sin Genius), 1 noche, 2 adultos, sin impuestos (Booking suma 19 % a los tres hoteles). Tarifa más barata de cada hotel.
- **Regla:** precio en Booking = 3 % por debajo del más barato entre Sonesta y Dann ese día. Por encima de los mínimos de la web; Felipe aceptó bajar del mínimo en Booking para ganar posición.
- **Cómo se aplicó:** ofertas estándar en la extranet de Booking, para todo el público, acumulables con Genius. Booking aplica solo la promoción más alta, así que en esas fechas reemplazan al Early Booker y al Last Minute. SiteMinder y la web no se tocaron.

| Oferta | Fechas de estancia | Precio Deluxe en Booking (sin IVA) | Más barato Sonesta/Dann |
|---|---|---|---|
| Competitivo 18 % | 14–17 dic | 381.300 (14, 17) · 423.000 (15) · 389.400 (16) | 400.200 · 437.840 · 437.060 · 400.200 |
| Competitivo 27 % | 18–23 dic y 27 dic | 339.450 | 350.740 (Dann) |
| Competitivo 20 % | 24–28 dic (27 queda con 27 %) | 372.000 | 384.480 (Dann) |
| Competitivo 17 % | 29 dic–2 ene | 411.680 · 523.860 · 530.040 · 469.320 · 438.440 | 451.920 · 568.840 · 554.600 · 492.100 · 456.860 |
| Competitivo 23 % | 3–4 ene | 358.050 · 362.820 | 373.000 · 402.400 |
| Competitivo 14 % | 5–7 ene | 399.900 | 413.120 · 418.600 · 423.680 |
| Competitivo 23 % | 8–11 ene | 358.050 | 373.260 · 387.040 · 383.180 · 389.220 |
| Competitivo 17 % | 12–17 ene | 385.950 | 399.860–416.400 (Sonesta) |

- **Lo que recibe el hotel** (Deluxe, comisión 18 %): con 27 % unos 278.000 por noche; con Genius además unos 250.000. En esas fechas el cliente Genius ve en Booking un precio menor que la web (319.125). Decisión aceptada para ganar posición.
- **Pendiente:** las ofertas tienen fecha de reserva desde el 14 dic; verificar en Booking público el 14 dic. Desde el 18 ene ya se estaba por debajo con el Early Booker (por ejemplo 19 ene: 432.460 frente a 453.280 / 462.200), pero cuando esas fechas entren a menos de 30 días se pierde el 7 % y hay que revisarlas.
- **Expedia (aplicado 13 dic, 22:30):** barrido de Expedia.com público (1 noche, 2 adultos) del 14 dic al 17 ene; mismo objetivo (3 % por debajo del más barato entre Sonesta y Dann). Promociones "Create your own" para todo el público, sin acumulación (auto-stack inactivo), así que reemplazan al 15 % en esas fechas. La fecha de reserva termina el mismo día que la estancia (Expedia lo exige).

| Promoción Expedia | Estancias | Precio Deluxe en Expedia | Más barato Sonesta/Dann en Expedia |
|---|---|---|---|
| Competitivo 30 % | 15 dic | 361.094 | Sonesta 375.014 |
| Competitivo 22 % | 14–17 dic (15 queda con 30 %) | 362.700 · 370.406 · 362.700 | 378.296 · 402.901 · 400.797 |
| Competitivo 27 % | 18–23 dic y 27 dic (sin 24–26) | 339.450 | Dann 351.260–353.988 |
| Competitivo 20 % | 24–28 dic (27 queda con 27 %) | 372.000 | Dann 388.026 |
| Competitivo 18 % | 31 dic–1 ene | 523.652 · 463.661 | Sonesta 543.717 · 482.432 |
| Competitivo 24 % | 2–13 ene (sin 5–7) | 353.400–401.462 | Sonesta 357.839–426.560 |
| Competitivo 17 % | 5–6 ene | 385.950 | Sonesta 400.932 · 406.230 |
| Competitivo 27 % | 14–17 ene | 339.450 | Sonesta 352.802–365.809 |

- 29 y 30 dic y 7 ene ya estaban por debajo de los dos con el 15 % actual; no se tocaron. Con 27–30 % en Expedia el hotel recibe unos 278.000–296.000 por noche (comisión 18 % supuesta).
- Expedia no reflejó los cambios en el buscador en los primeros minutos; verificar el 14 dic.
- **Revisión semanal:** repetir el barrido en Booking (y Expedia) cada lunes para las próximas 6 semanas y ajustar las ofertas "Competitivo".
