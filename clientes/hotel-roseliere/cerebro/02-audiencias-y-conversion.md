# 02 · Audiencias y principios de conversión

## Segmentos prioritarios y su "código reptil"
| Segmento | Código | Lo que debe sentir/leer | Landing de Ads |
|---|---|---|---|
| Parejas / romance | **Placer** | Lenguaje sensorial: spa, jacuzzi, atardecer en Vértigo, elevación | `/planes/romantico` |
| Bienestar / spa | **Placer** | Rituales, aromas, circuito hídrico, piscina con vista (modelo Elixia) | `/spa` |
| Negocios / corporativo | **Seguridad + Reconocimiento** | Tarifa corporativa, factura electrónica, check-in flexible y late checkout, wifi y zona de trabajo | `/corporativo` |
| Turismo de salud (FOSCAL) | **Seguridad** | Cercanía, tranquilidad, estancias largas, acompañantes | `/estancias-salud` |
| Turista nacional / fin de semana | **Placer + Seguridad** | Vista 360°, Vértigo, zona segura, malls a pie, planes cercanos (Barichara, parapente) | `/` o `/escapadas` |
| Eventos / bodas | **Reconocimiento** | Salones Marsella y Versalles, Vértigo privado, coordinación personalizada | `/eventos` (lead a WhatsApp de Eventos) |

**Seguridad transversal (todos los segmentos):** narrativa amatista + *mejor precio al reservar directo* +
*cancelación gratis hasta 24 h* (⚠️ confirmar la política real configurada en SiteMinder antes de publicarla).

## Principios de alta conversión (checklist por página)
1. **Buscador de fechas visible sin scroll** en móvil y escritorio (barra fija/sticky al bajar).
2. **Precio real "desde"** apenas el usuario elige fechas: llamada a `/api/quote` (ver archivo 04).
3. **Un CTA primario por pantalla**: "Ver disponibilidad" → "Reservar esta habitación". WhatsApp es el canal secundario.
4. **Barra de beneficios de reservar directo** cerca de cada precio: mejor precio garantizado · cancelación flexible · detalle de bienvenida (⚠️ confirmar cuál).
5. **Prueba social** junto al CTA: puntaje de Google/Booking con su fuente y fecha. Nunca reseñas inventadas.
6. **Escasez real**: "Quedan 2 habitaciones para tus fechas" **solo** si `availability` ≤ 3 en la respuesta de la API.
7. **Continuidad del anuncio a la landing**: el titular de la landing repite la promesa del anuncio (mismo plan, mismo precio).
8. **Formularios mínimos**: la reserva sucede en el motor; en el sitio no se piden datos para reservar.
   Solo se piden para eventos (nombre, fecha, número de personas, WhatsApp).
9. **Velocidad**: cada 1 s extra de carga en móvil resta conversión. Video del hero con póster y carga diferida (lazy).
10. **Confianza**: dirección, mapa, RNT, políticas visibles, sello de pago seguro del motor, fotos reales.

## Embudo objetivo
```
Anuncio (Meta / Google) → Landing con promesa coherente
  → Buscar fechas (evento: search)
  → Ver habitaciones con precio real (view_item_list)
  → Elegir habitación (select_item)
  → Salto al motor SiteMinder con todo pre-cargado (begin_checkout)
  → Pago confirmado en el motor (purchase)
Rutas alternas: WhatsApp (contact) · Formulario de eventos (generate_lead)
```

## Ofertas para Ads (solo las que existen o que el hotel apruebe)
- Plan Romántico Deluxe / Noche Romántica Presidencial (Placer).
- Pasadía lun–mié (llena días valle; buena audiencia de remarketing para estancias).
- Ritual de spa para pareja + noche (combinar con Plan Romántico).
- Tarifa corporativa (formulario o WhatsApp; **no se publica un precio** si el hotel no lo aprueba).
- Códigos promocionales del motor (`promotion_code`) por campaña, para medir y cerrar el ciclo (ver archivo 04).
