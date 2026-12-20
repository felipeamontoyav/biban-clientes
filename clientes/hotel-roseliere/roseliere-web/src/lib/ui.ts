// Lógica de interfaz compartida: header, menú móvil, buscadores, hoja de búsqueda, precios en vivo y botón Reservar.
import { CARD_ALIAS, CARD_NAMES } from '../data/card-icons';

import { initDatepickers, syncDates } from './datepicker';
import { initGuests, setRooms } from './guests';

// Valor estimado de un contacto (WhatsApp o llamada) = reserva promedio × cierre estimado. Ajustar con el dato real de Kommo.
const CONTACT_VALUE = 50000;

// Flujo de reserva: el huésped elige fechas y habitación UNA vez; el motor abre con room_type + ratePlanId.
import {
  captureAttribution, defaultStay, getStay, saveStay, track, stayPayload, buildBookingUrl, decorateCrossDomain, iso,
  nightsOf, fetchQuotes, matchLive, roomsOf, totalsOf, encodeRooms, decodeRooms, type Stay, type LiveRoom,
} from './booking';

// Idioma de la página (las páginas en inglés las genera scripts/i18n.mjs con <html lang="en">)
const EN = typeof document !== 'undefined' && document.documentElement.lang === 'en';
const L = (es: string, en: string) => (EN ? en : es);
const P = (path: string) => (EN ? '/en' + path : path);
// Igual que el motor: sin decimales cuando el valor es entero y con centavos cuando los tiene (p. ej. $ 348.826,72)
const COP = (n: number) => { const r = Math.round(n * 100) / 100; return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: Number.isInteger(r) ? 0 : 2, maximumFractionDigits: 2 }).format(r); };
const fmtDay = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString(EN ? 'en-US' : 'es-CO', { day: 'numeric', month: 'short' }).replace('.', '');

/* ---------- Estadía desde la URL (?in=&out=&ad=&ch=&r=2-0-0,1-2-0&promo=) ---------- */
function stayFromUrl(): Stay | null {
  const p = new URLSearchParams(location.search);
  const a = p.get('in'), b = p.get('out');
  if (!a || !b || b <= a || a < iso(new Date())) return null;
  const rooms = decodeRooms(p.get('r')) || decodeRooms(`${p.get('ad') || 2}-${p.get('ch') || 0}-0`)!;
  return { in: a, out: b, ad: rooms[0].ad, ch: rooms[0].ch, rooms, promo: p.get('promo') || undefined };
}
export function currentStay(): Stay | null {
  const u = stayFromUrl();
  if (u) { saveStay(u); return u; }
  return getStay();
}
const stayQuery = (s: Stay) => {
  const rs = roomsOf(s);
  const q = new URLSearchParams({ in: s.in, out: s.out, ad: String(rs[0].ad), ch: String(rs[0].ch) });
  if (rs.length > 1 || rs.some((r) => r.inf)) q.set('r', encodeRooms(rs));
  if (s.promo) q.set('promo', s.promo);
  return q.toString();
};
const guestsWord = (g: number) => (EN ? (g === 1 ? 'guest' : 'guests') : (g === 1 ? 'huésped' : 'huéspedes'));
const roomsWord = (n: number) => (EN ? (n === 1 ? 'room' : 'rooms') : (n === 1 ? 'habitación' : 'habitaciones'));

/* ---------- Header ---------- */
function initHeader() {
  const hd = document.querySelector<HTMLElement>('[data-header]');
  if (!hd) return;
  const overlay = hd.classList.contains('hd-overlay');
  const sticky = hd.dataset.stickySearch === '1';
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const onScroll = () => {
    const y = scrollY;
    const limit = hero ? hero.offsetHeight - 90 : 40;
    if (overlay) hd.classList.toggle('is-solid', y > 40);
    if (sticky) hd.classList.toggle('show-search', y > limit);
    document.body.classList.toggle('past-hero', !hero || y > limit - 200);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const menu = hd.querySelector<HTMLElement>('[data-menu]');
  hd.querySelector('[data-menu-open]')?.addEventListener('click', () => { menu!.hidden = false; document.body.style.overflow = 'hidden'; document.documentElement.classList.add('menu-open'); });
  hd.querySelector('[data-menu-close]')?.addEventListener('click', () => { menu!.hidden = true; document.body.style.overflow = ''; document.documentElement.classList.remove('menu-open'); });
}

/* ---------- Buscadores ---------- */
function goToEngine(stay: Stay, card?: HTMLElement | null, live?: LiveRoom) {
  const d = card?.dataset || {};
  const roomType = d.roomtype || '';
  const ratePlanId = d.rateplan || ''; // ID numérico del motor; el roomRateUuid de la API no sirve en el deep link
  const value = live?.total || (Number(d.ref || 0) * nightsOf(stay));
  const rooms = roomsOf(stay).length;
  const item = { item_id: d.slug || 'motor', item_name: d.name || 'Motor de reservas', price: rooms > 1 ? value / rooms : value, quantity: rooms };
  if (card) track('select_item', { ecommerce: { items: [item] } });
  // Paso «Eligió habitación»: mismo nombre que usa el motor (add_to_cart) para que GA4/Ads/Meta vean un solo embudo.
  track('add_to_cart', { stay: stayPayload(stay), ecommerce: { currency: 'COP', value, items: [item] } });
  // Con la tarifa en vivo de esta habitación el huésped llega directo a «Sus datos» en el motor
  // (una tarifa por habitación: cada una según su ocupación)
  const rateUuid = live?.roomRateUuid || d.rateuuid || '';
  location.href = decorateCrossDomain(buildBookingUrl(stay, { roomType, ratePlanId, rateUuid, rates: live?.rates }));
}

function fillForm(form: HTMLFormElement, s: Stay) {
  const $ = (n: string) => form.elements.namedItem(n) as HTMLInputElement | null;
  const today = iso(new Date());
  if ($('in')) { $('in')!.min = today; $('in')!.value = s.in; }
  if ($('out')) { $('out')!.min = s.in; $('out')!.value = s.out; }
  setRooms(form, roomsOf(s));
  if ($('promo') && s.promo) $('promo')!.value = s.promo;
  syncDates(form);
}

function initSearch() {
  const forms = Array.from(document.querySelectorAll<HTMLFormElement>('[data-search]'));
  const s = currentStay() || defaultStay();
  forms.forEach((form) => {
    const $ = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
    const msg = form.querySelector<HTMLElement>('[data-sf-msg]');
    fillForm(form, s);
    $('in').addEventListener('change', () => {
      const a = new Date($('in').value + 'T12:00:00');
      const next = new Date(a); next.setDate(a.getDate() + 1);
      $('out').min = iso(next);
      if (!$('out').value || $('out').value <= $('in').value) $('out').value = iso(next);
      syncDates(form);
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!$('in').value || !$('out').value || $('out').value <= $('in').value) {
        if (msg) msg.textContent = L('Elige una fecha de salida posterior a la llegada.', 'Choose a check-out date after your check-in date.');
        return;
      }
      // Las reglas de ocupación (máx. 3 huéspedes por habitación, 4 habitaciones) las aplica el selector de huéspedes
      const rooms = decodeRooms($('rooms')?.value) || decodeRooms(`${$('ad').value}-${$('ch').value}-0`)!;
      const stay: Stay = { in: $('in').value, out: $('out').value, ad: rooms[0].ad, ch: rooms[0].ch, rooms, promo: ($('promo')?.value || '').trim().toUpperCase() || undefined };
      saveStay(stay);
      track('search', { stay: stayPayload(stay) });
      const room = $('room')?.value;
      if (room) {
        const card = document.querySelector<HTMLElement>(`[data-room-card][data-slug="${room}"]`);
        if (msg) msg.textContent = L('Te llevamos al pago seguro con tu habitación elegida…', 'Taking you to secure checkout with your selected room…');
        // Consulta la tarifa en vivo para abrir el motor directo en «Sus datos»; si tarda o falla, va a la selección
        const timeout = new Promise<null>((r) => setTimeout(() => r(null), 3500));
        Promise.race([fetchQuotes(stay), timeout]).catch(() => null).then((live) => {
          const lr = live && card ? matchLive(live, card.dataset.uuid || '', card.dataset.smname || '') : undefined;
          goToEngine(stay, card, lr);
        });
        return;
      }
      if (document.body.dataset.pageType === 'room') {
        closeSheet();
        document.dispatchEvent(new CustomEvent('rh:stay', { detail: stay }));
      } else if (location.pathname.replace(/\/$/, '') === P('/reservar')) {
        history.replaceState(null, '', P('/reservar') + '?' + stayQuery(stay));
        closeSheet();
        document.dispatchEvent(new CustomEvent('rh:stay', { detail: stay }));
        document.getElementById('resultados')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        location.href = P('/reservar') + '?' + stayQuery(stay);
      }
    });
  });
  updateMobileBar(currentStay());
}

/* ---------- Hoja de búsqueda ---------- */
const sheet = () => document.querySelector<HTMLDialogElement>('[data-sheet]');
function closeSheet() { const d = sheet(); if (d?.open) d.close(); }
function openSheet(room?: string, roomName?: string) {
  const d = sheet();
  if (!d) return;
  const form = d.querySelector<HTMLFormElement>('[data-search]')!;
  (form.elements.namedItem('room') as HTMLInputElement).value = room || '';
  d.querySelector('[data-sheet-title]')!.textContent = roomName ? roomName : L('¿Cuándo nos visitas?', 'When are you visiting?');
  d.querySelector('[data-sheet-kicker]')!.textContent = roomName ? L('Elige tus fechas para reservar', 'Choose your dates to book') : L('Reserva directa', 'Direct booking');
  form.querySelector('[data-sf-label]')!.textContent = room ? L('Continuar al pago seguro', 'Continue to secure checkout') : L('Ver precios', 'See rates');
  d.showModal();
}
function initSheet() {
  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-open-search]');
    if (!t) return;
    // En /reservar con fechas, "Reservar" solo baja a resultados
    e.preventDefault();
    openSheet(t.dataset.room, t.dataset.roomName);
  });
  const d = sheet();
  d?.querySelector('[data-sheet-close]')?.addEventListener('click', closeSheet);
  d?.addEventListener('click', (e) => { if (e.target === d) closeSheet(); });
}

function updateMobileBar(s: Stay | null) {
  const el = document.querySelector('[data-mb-dates]');
  const go = document.querySelector<HTMLAnchorElement>('[data-mb-go]');
  if (!el) return;
  // En /reservar los precios ya están en pantalla: el botón de la barra sirve para cambiar la búsqueda
  if (go && document.body.dataset.pageType === 'results') { go.textContent = L('Cambiar', 'Change'); go.setAttribute('data-open-search', ''); go.setAttribute('href', '#buscar'); }
  if (s) {
    const t = totalsOf(s);
    el.textContent = `${fmtDay(s.in)} – ${fmtDay(s.out)} · ${t.rooms > 1 ? `${t.rooms} ${L('hab.', 'rooms')} · ` : ''}${t.ad + t.ch + t.inf} ${L('huésp.', 'guests')}`;
    if (go && document.body.dataset.pageType !== 'results') go.href = P('/reservar') + '?' + stayQuery(s);
  }
}

/* ---------- Orden de resultados en /reservar ---------- */
// Destacadas (por defecto): orden comercial de FEATURED_ORDER (rooms.ts).
// Las agotadas o que no admiten la ocupación van siempre al final.
function sortCards() {
  const list = document.querySelector<HTMLElement>('[data-rs-list]');
  if (!list) return;
  const mode = document.querySelector<HTMLInputElement>('[data-rs-sort]')?.value || 'feat';
  const rc = Array.from(list.querySelectorAll<HTMLElement>(':scope > .rc[data-room-card]'));
  const out = (c: HTMLElement) => c.classList.contains('is-soldout') || c.classList.contains('is-occ') || c.hidden;
  const price = (c: HTMLElement) => Number(c.dataset.sortp || c.dataset.ref || 0);
  const feat = (c: HTMLElement) => Number(c.dataset.feat ?? 99);
  rc.sort((a, b) => {
    if (out(a) !== out(b)) return out(a) ? 1 : -1;
    if (mode === 'desc') return price(b) - price(a);
    if (mode === 'feat') return feat(a) - feat(b);
    return price(a) - price(b);
  }).forEach((c) => list.appendChild(c));
}
function initSort() {
  const input = document.querySelector<HTMLInputElement>('[data-rs-sort]');
  const btn = document.querySelector<HTMLButtonElement>('[data-rs-sort-btn]');
  const list = document.querySelector<HTMLElement>('[data-rs-sort-list]');
  const label = document.querySelector<HTMLElement>('[data-rs-sort-label]');
  if (!input || !btn || !list || !label) return;
  const opts = Array.from(list.querySelectorAll<HTMLElement>('[role=option]'));
  const set = (v: string, user = false) => {
    const o = opts.find((x) => x.dataset.v === v) || opts[0];
    input.value = o.dataset.v!; label.textContent = o.textContent;
    opts.forEach((x) => x.setAttribute('aria-selected', String(x === o)));
    if (user) {
      try { sessionStorage.setItem('rh_sort', input.value); } catch { /* sin almacenamiento */ }
      sortCards(); track('sort_results', { sort: input.value });
    }
  };
  const open = (on: boolean) => {
    list.hidden = !on; btn.setAttribute('aria-expanded', String(on));
    if (on) (opts.find((x) => x.getAttribute('aria-selected') === 'true') || opts[0]).focus();
  };
  try { const v = sessionStorage.getItem('rh_sort'); if (v) set(v); } catch { /* sin almacenamiento */ }
  btn.addEventListener('click', () => open(list.hidden));
  opts.forEach((o, i) => {
    o.addEventListener('click', () => { set(o.dataset.v!, true); open(false); btn.focus(); });
    o.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); opts[Math.min(i + 1, opts.length - 1)].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); opts[Math.max(i - 1, 0)].focus(); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.click(); }
      else if (e.key === 'Escape' || e.key === 'Tab') { open(false); if (e.key === 'Escape') btn.focus(); }
    });
  });
  document.addEventListener('pointerdown', (e) => { if (!list.hidden && !(e.target as HTMLElement).closest('.rs-dd')) open(false); });
}

/* ---------- Precios en vivo + botón Reservar ---------- */
let LIVE: LiveRoom[] | null = null;
async function priceCards(chosen: Stay | null) {
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-room-card]'));
  if (!cards.length) return;
  // Sin fechas elegidas: precio real de la próxima noche (con su descuento), marcado como referencia
  const implicit = !chosen;
  const stay = chosen || defaultStay();
  const n = nightsOf(stay);
  const T = totalsOf(stay), multi = T.rooms > 1;
  const occTxt = multi ? `${T.rooms} ${roomsWord(T.rooms)}` : '';
  // Precarga: el bloque de precio queda en espera hasta tener la tarifa en vivo (o la de referencia si la API falla)
  cards.forEach((c) => { c.classList.add('is-loading'); c.setAttribute('aria-busy', 'true'); });
  LIVE = await fetchQuotes(stay);
  const shown: Record<string, unknown>[] = [];
  let fromMin = Infinity;
  cards.forEach((c, i) => {
    const d = c.dataset;
    const live = LIVE ? matchLive(LIVE, d.uuid || '', d.smname || '') : undefined;
    const label = c.querySelector('[data-rc-label]')!, price = c.querySelector('[data-rc-price]')!;
    const unit = c.querySelector('[data-rc-unit]')!, note = c.querySelector('[data-rc-note]')!;
    const badge = c.querySelector<HTMLElement>('[data-rc-badge]')!;
    const was = c.querySelector<HTMLElement>('[data-rc-was]'), off = c.querySelector<HTMLElement>('[data-rc-off]'), save = c.querySelector<HTMLElement>('[data-rc-save]');
    [was, off, save].forEach((el) => { if (el) el.hidden = true; });
    const btn = c.querySelector<HTMLElement>('[data-book]')!;
    c.classList.remove('is-soldout', 'is-occ'); badge.hidden = true; delete c.dataset.sortp;
    const bd0 = c.querySelector<HTMLDetailsElement>('[data-rc-bd]'); if (bd0) { bd0.hidden = true; bd0.open = false; }
    const ch0 = c.querySelector<HTMLElement>('[data-rc-cheap]'); if (ch0) ch0.hidden = true;
    if (c.matches('.rc')) c.hidden = false;
    const bedsEl = c.querySelector<HTMLElement>('[data-rc-beds]');
    if (bedsEl && (d.beds || live?.beds)) { bedsEl.textContent = d.beds ? (EN ? (d.bedsEn || d.beds) : d.beds.charAt(0).toUpperCase() + d.beds.slice(1)) : (EN ? bedsEn(live!.beds!) : bedsEs(live!.beds!)); bedsEl.hidden = false; }
    if (live && live.available > 0) {
      // Decisión de Felipe (13 dic 2026): tarifa SIN impuestos en grande y, justo debajo, el valor con impuestos y el total.
      // La proporción impuestos/neto sale de la API para cada habitación.
      const g = stay.ad + stay.ch; // primera habitación (sin varias habitaciones, la única)
      const gAll = T.ad + T.ch + T.inf;
      const tax = live.net && live.net > 0 ? live.total / live.net : 1;
      const withKids = T.ch > 0 || g > 2;
      label.textContent = implicit
        ? L(`Desde · precio para el ${fmtDay(stay.in)}`, `From · rate for ${fmtDay(stay.in)}`)
        : c.matches('.rc') // en el listado las fechas ya están arriba: solo noches y huéspedes
          ? `${L(`${n} ${n === 1 ? 'noche' : 'noches'}`, `${n} ${n === 1 ? 'night' : 'nights'}`)} · ${multi ? occTxt + ' · ' : ''}${gAll} ${guestsWord(gAll)}`
          : `${fmtDay(stay.in)} – ${fmtDay(stay.out)} · ${multi ? occTxt + ' · ' : ''}${gAll} ${guestsWord(gAll)} · ${L(`total ${n} ${n === 1 ? 'noche' : 'noches'}`, `total for ${n} ${n === 1 ? 'night' : 'nights'}`)}`;
      const ex = c.querySelector<HTMLElement>('.rc-extra, .rm-extra');
      // Huésped adicional: valores en vivo de SiteMinder (nada fijo en el sitio); solo se muestra cuando aplica
      const xg = live.extraGuest || 0; // sin impuestos, como el precio grande
      const babies = T.inf ? L(` · ${T.inf === 1 ? 'bebé' : 'bebés'} sin costo`, ` · ${T.inf === 1 ? 'infant' : 'infants'} free of charge`) : '';
      if (ex) {
        let t = '';
        if (!implicit && multi) t = L(`Precio de las ${T.rooms} habitaciones juntas (${T.ad} ${T.ad === 1 ? 'adulto' : 'adultos'}${T.ch ? `, ${T.ch} ${T.ch === 1 ? 'niño' : 'niños'}` : ''})`, `Price for all ${T.rooms} rooms (${T.ad} ${T.ad === 1 ? 'adult' : 'adults'}${T.ch ? `, ${T.ch} ${T.ch === 1 ? 'child' : 'children'}` : ''})`) + (xg ? L(` · incluye huéspedes adicionales: +${COP(xg)} por noche`, ` · includes additional guests: +${COP(xg)} per night`) : '') + babies;
        else if (!implicit && g > 2) t = xg ? L(`Incluye niño adicional: +${COP(xg)} por noche`, `Includes additional child: +${COP(xg)} per night`) + babies : L('Precio para 3 huéspedes', 'Rate for 3 guests') + babies;
        else if (!implicit && withKids) t = L('Precio para 2 huéspedes', 'Rate for 2 guests') + babies;
        else if (!implicit && T.inf) t = babies.replace(/^ · /, '').replace(/^./, (m) => m.toUpperCase());
        ex.textContent = t; ex.hidden = !t;
      }
      const netAll = live.net && live.net > 0 ? live.net : live.total / tax;
      // Sin fechas: tarifa de una noche. Con fechas (decisión de Felipe, 19 dic 2026): el TOTAL de la estadía en grande, antes de ir al motor.
      if (implicit) { price.textContent = COP(netAll / n); unit.textContent = L(' / noche + impuestos', ' / night + taxes'); }
      else { price.textContent = COP(netAll); unit.textContent = L(` total · ${n} ${n === 1 ? 'noche' : 'noches'} + impuestos`, ` total · ${n} ${n === 1 ? 'night' : 'nights'} + taxes`); }
      note.textContent = implicit
        ? L(`Con impuestos: ${COP(live.total)} por noche · elige tus fechas para ver tu total`, `With taxes: ${COP(live.total)} per night · choose your dates to see your total`)
        : L(`Total con impuestos: ${COP(live.total)}${n > 1 ? ` · ${COP(netAll / n)} por noche + impuestos` : ''}`, `Total with taxes: ${COP(live.total)}${n > 1 ? ` · ${COP(netAll / n)} per night + taxes` : ''}`);
      // Descuento real del motor frente a la tarifa estándar (o código promocional): precio normal tachado + % + ahorro
      const saved = (live.discount || 0) + (live.promoDiscount || 0);
      if (saved > 0 && live.netBefore && live.pct) {
        if (was) { was.textContent = COP(implicit ? live.netBefore / n : live.netBefore); was.hidden = false; }
        if (off) { off.textContent = `-${live.pct} %`; off.hidden = false; }
        if (save) {
          const why = live.promoDiscount && live.promoCode ? L(`con el código ${live.promoCode}`, `with code ${live.promoCode}`) : L('frente a la tarifa estándar', 'vs. the standard rate');
          save.textContent = L(`Ahorras ${COP(saved)} ${why}`, `You save ${COP(saved)} ${why}`); save.hidden = false;
        }
      }
      if (!implicit && !multi && g > 2 && !(saved > 0) && save) {
        save.textContent = L('El descuento aplica para 2 huéspedes; con 3 se cobra la tarifa estándar.', 'The discount applies to 2 guests; with 3 the standard rate is charged.');
        save.hidden = false;
      }
      if (!implicit && live.available <= Math.max(3, T.rooms)) { badge.textContent = L(`Quedan ${live.available} para tus fechas`, `Only ${live.available} left for your dates`); badge.hidden = false; }
      btn.textContent = multi ? L(`Reservar ${T.rooms} habitaciones`, `Book ${T.rooms} rooms`) : L('Reservar esta habitación', 'Book this room');
      // Desglose del precio: tarifa, descuento, IVA, total, cancelación y pago (datos en vivo)
      const bd = c.querySelector<HTMLDetailsElement>('[data-rc-bd]'), bdb = c.querySelector<HTMLElement>('[data-rc-bd-body]');
      if (bd && bdb && !implicit) {
        const iva = live.total - netAll, ivaPct = Math.round((tax - 1) * 100);
        const row = (k: string, v: string, cls = '') => `<dt class="${cls}">${k}</dt><dd class="${cls}">${v}</dd>`;
        let rows = '';
        if (saved > 0 && live.netBefore) {
          rows += row(L(`Tarifa estándar · ${n} ${n === 1 ? 'noche' : 'noches'}`, `Standard rate · ${n} ${n === 1 ? 'night' : 'nights'}`), COP(live.netBefore));
          rows += row(live.promoDiscount && live.promoCode ? L(`Código ${live.promoCode}`, `Code ${live.promoCode}`) : L('Descuento reserva directa', 'Direct-booking discount'), '−' + COP(saved), 'bd-off');
        }
        rows += row(L('Subtotal sin impuestos', 'Subtotal before taxes'), COP(netAll));
        if (iva > 0.5) rows += row(L(`IVA (${ivaPct} %)`, `VAT (${ivaPct}%)`), COP(iva));
        rows += row(L('Total con impuestos', 'Total with taxes'), COP(live.total), 'bd-total');
        bdb.innerHTML = `<dl>${rows}</dl>`
          + (iva > 0.5 ? `<p>${L('Extranjeros no residentes: no pagan IVA. Lo descontamos en el hotel al validar tu documento.', "Non-resident foreigners don't pay VAT. We deduct it at the hotel after checking your ID.")}</p>` : '')
          + `<p><b>${L('¿Cuánto cuesta cancelar?', 'How much does it cost to cancel?')}</b> ${L('Nada si cancelas hasta 72 horas antes de tu llegada.', 'Nothing if you cancel up to 72 hours before arrival.')}</p>`
          + `<p><b>${L('¿Cuándo pagas?', 'When do you pay?')}</b> ${live.depositType ? L('Esta tarifa pide un depósito; verás el monto antes de confirmar.', 'This rate requires a deposit; you will see the amount before confirming.') : L('Durante tu estadía en el hotel. No cobramos nada al reservar.', 'During your stay at the hotel. Nothing is charged when you book.')}</p>`;
        bd.hidden = false;
      }
      if (!implicit) fromMin = Math.min(fromMin, netAll / n);
      c.dataset.sortp = String(netAll / n);
      shown.push({ item_id: d.slug, item_name: d.name, price: live.total, index: i });
    } else if (!implicit && ((live && live.available === 0) || (LIVE && !live))) {
      // Agotada (decisión de Felipe, 19 dic 2026): se muestra siempre, nunca se oculta. SiteMinder no devuelve las habitaciones
      // sin cupo para la búsqueda (fechas, huéspedes o cantidad de habitaciones), así que si no viene en la respuesta, está agotada.
      c.classList.add('is-soldout');
      badge.textContent = L('Agotada', 'Sold out'); badge.hidden = false;
      label.textContent = `${fmtDay(stay.in)} – ${fmtDay(stay.out)}`; price.textContent = L('Agotada', 'Sold out'); unit.textContent = '';
      note.textContent = multi
        ? L(`No quedan ${T.rooms} habitaciones de este tipo para tus fechas. Prueba otras fechas o mira las demás habitaciones.`, `There are not ${T.rooms} rooms of this type left for your dates. Try other dates or see the other rooms.`)
        : L('No quedan habitaciones de este tipo para tus fechas. Prueba otras fechas o mira las demás habitaciones.', 'There are no rooms of this type left for your dates. Try other dates or see the other rooms.');
      // En el listado: cambiar fechas. En la página de la habitación ya hay un botón de cambiar fechas: llevar a las disponibles.
      btn.textContent = c.matches('.rc') ? L('Cambiar fechas', 'Change dates') : L('Ver habitaciones disponibles', 'See available rooms');
      c.parentElement?.appendChild(c); // agotadas al final
    } else {
      const ref = Number(d.ref || 0);
      label.textContent = implicit ? L('Desde', 'From') : L(`Desde · ${n} ${n === 1 ? 'noche' : 'noches'}`, `From · ${n} ${n === 1 ? 'night' : 'nights'}`);
      price.textContent = COP(ref); unit.textContent = L(' / noche + impuestos', ' / night + taxes');
      note.textContent = implicit ? L('Elige fechas para ver el total exacto', 'Choose dates to see the exact total') : L('Precio de referencia. Al continuar verás la tarifa exacta.', 'Reference rate. You will see the exact rate when you continue.');
      shown.push({ item_id: d.slug, item_name: d.name, price: ref * n, index: i });
    }
  });
  cards.forEach((c) => { c.classList.remove('is-loading'); c.removeAttribute('aria-busy'); });
  // De menor a mayor precio en vivo (las agotadas o no disponibles van al final)
  sortCards();
  // Como en Booking, pero solo si es cierto para estas fechas: la más económica disponible
  if (!implicit) {
    const avail = cards.filter((c) => c.dataset.sortp && !c.hidden && !c.classList.contains('is-soldout') && !c.classList.contains('is-occ'));
    const min = avail.sort((a, b) => Number(a.dataset.sortp) - Number(b.dataset.sortp))[0];
    const cheap = min?.querySelector<HTMLElement>('[data-rc-cheap]');
    if (cheap) cheap.hidden = false;
  }
  renderPayment(LIVE);
  // Resumen arriba de los resultados: cuántas habitaciones sirven y desde cuánto (con impuestos)
  const fromEl = document.querySelector<HTMLElement>('[data-rs-from]');
  if (fromEl) {
    const ok = cards.filter((c) => !c.hidden && !c.classList.contains('is-soldout') && !c.classList.contains('is-occ')).length;
    fromEl.textContent = !implicit && Number.isFinite(fromMin) && ok
      ? L(`${ok} ${ok === 1 ? 'habitación disponible' : 'habitaciones disponibles'} desde ${COP(fromMin)} por noche + impuestos`, `${ok} ${ok === 1 ? 'room' : 'rooms'} available from ${COP(fromMin)} per night + taxes`)
      : '';
    fromEl.hidden = !fromEl.textContent;
  }
  if (!implicit) track('view_item_list', { stay: stayPayload(stay), ecommerce: { currency: 'COP', items: shown } });
  document.dispatchEvent(new CustomEvent('rh:prices', { detail: { live: !!LIVE } }));
}

/* ---------- Camas (texto del motor en inglés → español) ---------- */
function bedsEs(txt: string) {
  // Medidas estándar en Colombia (ancho × largo, cm). ⚠️ Reemplazar por las medidas reales del hotel cuando las confirme.
  const T: Record<string, [string, string, string]> = { 'king bed': ['cama King', 'camas King', '200 × 200 cm'], 'queen bed': ['cama Queen', 'camas Queen', '160 × 190 cm'], 'double bed': ['cama doble', 'camas dobles', '140 × 190 cm'], 'single bed': ['cama sencilla', 'camas sencillas', '120 × 190 cm'], 'twin bed': ['cama sencilla', 'camas sencillas', '120 × 190 cm'], 'sofa bed': ['sofá cama', 'sofás cama', ''] };
  return txt.split(' + ').map((p) => {
    const m = p.match(/^(\d+)\s+(.*)$/); if (!m) return p;
    const n = +m[1], k = m[2].toLowerCase(), t = T[k];
    return t ? `${n} ${n === 1 ? t[0] : t[1]}${t[2] ? ` (${t[2]})` : ''}` : p;
  }).join(' + ');
}

function bedsEn(txt: string) {
  const T: Record<string, string> = { 'king bed': '200 × 200 cm', 'queen bed': '160 × 190 cm', 'double bed': '140 × 190 cm', 'single bed': '120 × 190 cm', 'twin bed': '120 × 190 cm', 'sofa bed': '' };
  return txt.split(' + ').map((p) => {
    const m = p.match(/^(\d+)\s+(.*)$/); if (!m) return p;
    const n = +m[1], k = m[2].toLowerCase(), size = T[k];
    const name = k.replace(' bed', '').replace(/^\w/, (c) => c.toUpperCase()) + (n === 1 ? ' bed' : ' beds');
    return `${n} ${name}${size ? ` (${size})` : ''}`;
  }).join(' + ');
}

/* ---------- Condiciones de pago y tarjetas (datos del motor) ---------- */
function renderPayment(live: LiveRoom[] | null) {
  const boxes = document.querySelectorAll<HTMLElement>('[data-pay]');
  if (!boxes.length || !live || !live.length) return;
  const noDeposit = live.every((r) => !r.depositType);
  const cards = ((window as unknown as { RH_CARDS?: { type: string; surcharge: number }[] }).RH_CARDS || []);
  boxes.forEach((b) => {
    const t = b.querySelector<HTMLElement>('[data-pay-text]'), list = b.querySelector<HTMLElement>('[data-pay-cards]');
    if (t) t.textContent = noDeposit
      ? L('Pagas en el hotel. Te pedimos una tarjeta de crédito solo para garantizar la reserva: no hacemos ningún cargo al reservar.', 'You pay at the hotel. We ask for a credit card only to guarantee your booking: we don\'t charge anything when you book.')
      : L('Esta tarifa pide un depósito al reservar; la página de reservas te muestra el monto antes de confirmar.', 'This rate requires a deposit when booking; the booking page shows you the amount before you confirm.');
    if (list && cards.length) {
      const keys = cards.map((c) => CARD_ALIAS[c.type.toLowerCase().replace(/[\s_]/g, '-')] || '').filter((k, i, a) => k && a.indexOf(k) === i);
      void keys; // los logos visibles son los que publica el motor (CARDS_DEFAULT), no la lista técnica de la API
      const sur = cards.filter((c) => c.surcharge && ['visa', 'mastercard', 'amex'].includes(CARD_ALIAS[c.type.toLowerCase()] || ''));
      if (sur.length) list.insertAdjacentHTML('afterend', `<p class="card-sur">${L('Recargo', 'Surcharge')}: ${sur.map((c) => `${CARD_NAMES[CARD_ALIAS[c.type.toLowerCase()] || ''] || c.type} +${c.surcharge} %`).join(' · ')}</p>`);
      list.hidden = false;
    }
    b.hidden = false;
  });
  // En las tarjetas del listado, «sin pago por adelantado» va en su propia línea y solo si es cierto para estas tarifas
  document.querySelectorAll<HTMLElement>('[data-pay-nodep]').forEach((el) => { el.hidden = !noDeposit; });
  document.querySelectorAll<HTMLElement>('[data-pay-short="split"]').forEach((el) => { el.textContent = L('Cancelación gratis hasta 72 h antes', 'Free cancellation up to 72 h before'); });
  document.querySelectorAll<HTMLElement>('[data-pay-short]:not([data-pay-short="split"])').forEach((el) => { el.textContent = noDeposit ? L('Cancelación gratis hasta 72 h antes · pagas en el hotel', 'Free cancellation up to 72 h before · pay at the hotel') : L('Cancelación gratis hasta 72 h antes de tu llegada', 'Free cancellation up to 72 h before arrival'); el.hidden = false; });
}

function initBook() {
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-book]');
    if (!btn) return;
    e.preventDefault();
    const card = btn.closest<HTMLElement>('[data-room-card]') || document.querySelector<HTMLElement>(`[data-room-card][data-slug="${btn.dataset.slug}"]`);
    const stay = currentStay();
    if (card?.classList.contains('is-soldout') && stay && !card.matches('.rc')) { location.href = P('/reservar') + '?' + stayQuery(stay); return; }
    if (card?.classList.contains('is-soldout') || !stay) {
      openSheet(card?.dataset.slug, card?.dataset.name);
      return;
    }
    const live = LIVE && card ? matchLive(LIVE, card.dataset.uuid || '', card.dataset.smname || '') : undefined;
    goToEngine(stay, card, live);
  });
}

/* ---------- Video de fondo: solo cuando se ve, y nunca con ahorro de datos ---------- */
function initVideos() {
  const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const ok = !matchMedia('(prefers-reduced-motion: reduce)').matches && !(conn && (conn.saveData || /2g/.test(conn.effectiveType || '')));
  const vids = Array.from(document.querySelectorAll<HTMLVideoElement>('video[data-bg]'));
  if (!ok) return;
  const small = matchMedia('(max-width: 768px)').matches;
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    const v = en.target as HTMLVideoElement;
    if (en.isIntersecting) {
      if (!v.src) { v.src = small ? v.dataset.sm! : v.dataset.lg!; v.addEventListener('playing', () => v.classList.add('is-ready'), { once: true }); }
      v.play().catch(() => {});
    } else v.pause();
  }), { threshold: 0.15 });
  vids.forEach((v) => io.observe(v));
}

/* ---------- Animaciones de entrada ---------- */
function initReveal() {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

/* ---------- Medición de clics ---------- */
function initTracking() {
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (!a) return;
    // Contactos: conversión primaria en Google Ads con valor estimado (cerebro 05 §7). El valor viaja también a GA4 y Meta.
    if (a.href.includes('wa.me/')) track('contact', { method: 'whatsapp', link_text: a.dataset.track || '', value: CONTACT_VALUE, currency: 'COP' });
    else if (a.href.startsWith('tel:')) track('contact', { method: 'phone', link_text: a.dataset.track || '', value: CONTACT_VALUE, currency: 'COP' });
  });
  const pt = document.body.dataset.pageType || '';
  if (pt.startsWith('space_')) track('view_space', { space: pt.replace('space_', '') });
  if (pt === 'room') {
    const c = document.querySelector<HTMLElement>('[data-room-card]');
    if (c) track('view_item', { ecommerce: { currency: 'COP', items: [{ item_id: c.dataset.slug, item_name: c.dataset.name, price: Number(c.dataset.ref) }] } });
  }
}

export function initUI() {
  captureAttribution();
  initHeader();
  initSheet();
  initSearch();
  initDatepickers();
  initGuests();
  initSort();
  initBook();
  initVideos();
  initReveal();
  initTracking();
  priceCards(currentStay());
  document.addEventListener('rh:stay', (ev) => { const s = (ev as CustomEvent).detail as Stay; updateMobileBar(s); priceCards(s); });
}
