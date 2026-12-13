// Lógica de interfaz compartida: header, menú móvil, buscadores, hoja de búsqueda, precios en vivo y botón Reservar.
import { CARD_ALIAS, CARD_NAMES } from '../data/card-icons';
// Flujo de reserva: el huésped elige fechas y habitación UNA vez; el motor abre con room_type + ratePlanId.
import {
  captureAttribution, defaultStay, getStay, saveStay, track, stayPayload, buildBookingUrl, iso,
  nightsOf, fetchQuotes, matchLive, type Stay, type LiveRoom,
} from './booking';

const COP = (n: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
const fmtDay = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }).replace('.', '');

/* ---------- Estadía desde la URL (?in=&out=&ad=&ch=&promo=) ---------- */
function stayFromUrl(): Stay | null {
  const p = new URLSearchParams(location.search);
  const a = p.get('in'), b = p.get('out');
  if (!a || !b || b <= a || a < iso(new Date())) return null;
  return { in: a, out: b, ad: Math.min(2, Math.max(1, +(p.get('ad') || 2))), ch: Math.min(1, +(p.get('ch') || 0)), promo: p.get('promo') || undefined };
}
export function currentStay(): Stay | null {
  const u = stayFromUrl();
  if (u) { saveStay(u); return u; }
  return getStay();
}
const stayQuery = (s: Stay) => {
  const q = new URLSearchParams({ in: s.in, out: s.out, ad: String(s.ad), ch: String(s.ch) });
  if (s.promo) q.set('promo', s.promo);
  return q.toString();
};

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
  hd.querySelector('[data-menu-open]')?.addEventListener('click', () => { menu!.hidden = false; document.body.style.overflow = 'hidden'; });
  hd.querySelector('[data-menu-close]')?.addEventListener('click', () => { menu!.hidden = true; document.body.style.overflow = ''; });
}

/* ---------- Buscadores ---------- */
function goToEngine(stay: Stay, card?: HTMLElement | null, live?: LiveRoom) {
  const d = card?.dataset || {};
  const roomType = d.roomtype || '';
  const ratePlanId = d.rateplan || ''; // ID numérico del motor; el roomRateUuid de la API no sirve en el deep link
  const value = live?.total || (Number(d.ref || 0) * nightsOf(stay));
  const item = { item_id: d.slug || 'motor', item_name: d.name || 'Motor de reservas', price: value, quantity: 1 };
  if (card) track('select_item', { ecommerce: { items: [item] } });
  track('begin_checkout', { stay: stayPayload(stay), ecommerce: { currency: 'COP', value, items: [item] } });
  location.href = buildBookingUrl(stay, { roomType, ratePlanId });
}

function fillForm(form: HTMLFormElement, s: Stay) {
  const $ = (n: string) => form.elements.namedItem(n) as HTMLInputElement | null;
  const today = iso(new Date());
  if ($('in')) { $('in')!.min = today; $('in')!.value = s.in; }
  if ($('out')) { $('out')!.min = s.in; $('out')!.value = s.out; }
  if ($('ad')) $('ad')!.value = String(s.ad);
  if ($('ch')) $('ch')!.value = String(s.ch);
  if ($('promo') && s.promo) $('promo')!.value = s.promo;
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
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!$('in').value || !$('out').value || $('out').value <= $('in').value) {
        if (msg) msg.textContent = 'Elige una fecha de salida posterior a la llegada.';
        return;
      }
      const stay: Stay = { in: $('in').value, out: $('out').value, ad: +$('ad').value, ch: +$('ch').value, promo: ($('promo')?.value || '').trim().toUpperCase() || undefined };
      saveStay(stay);
      track('search', { stay: stayPayload(stay) });
      const room = $('room')?.value;
      if (room) {
        const card = document.querySelector<HTMLElement>(`[data-room-card][data-slug="${room}"]`);
        if (msg) msg.textContent = 'Te llevamos al pago seguro con tu habitación elegida…';
        goToEngine(stay, card);
        return;
      }
      if (document.body.dataset.pageType === 'room') {
        closeSheet();
        document.dispatchEvent(new CustomEvent('rh:stay', { detail: stay }));
      } else if (location.pathname.replace(/\/$/, '') === '/reservar') {
        history.replaceState(null, '', '/reservar?' + stayQuery(stay));
        closeSheet();
        document.dispatchEvent(new CustomEvent('rh:stay', { detail: stay }));
        document.getElementById('resultados')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        location.href = '/reservar?' + stayQuery(stay);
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
  d.querySelector('[data-sheet-title]')!.textContent = roomName ? roomName : '¿Cuándo nos visitas?';
  d.querySelector('[data-sheet-kicker]')!.textContent = roomName ? 'Elige tus fechas para reservar' : 'Reserva directa';
  form.querySelector('[data-sf-label]')!.textContent = room ? 'Continuar al pago seguro' : 'Ver precios';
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
  if (s) {
    el.textContent = `${fmtDay(s.in)} – ${fmtDay(s.out)} · ${s.ad + s.ch} huésp.`;
    if (go) go.href = '/reservar?' + stayQuery(s);
  }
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
  if (!implicit) cards.forEach((c) => { c.querySelector('[data-rc-note]')!.textContent = 'Buscando la mejor tarifa para ti…'; });
  LIVE = await fetchQuotes(stay);
  const shown: Record<string, unknown>[] = [];
  cards.forEach((c, i) => {
    const d = c.dataset;
    const live = LIVE ? matchLive(LIVE, d.uuid || '', d.smname || '') : undefined;
    const label = c.querySelector('[data-rc-label]')!, price = c.querySelector('[data-rc-price]')!;
    const unit = c.querySelector('[data-rc-unit]')!, note = c.querySelector('[data-rc-note]')!;
    const badge = c.querySelector<HTMLElement>('[data-rc-badge]')!;
    const was = c.querySelector<HTMLElement>('[data-rc-was]'), off = c.querySelector<HTMLElement>('[data-rc-off]'), save = c.querySelector<HTMLElement>('[data-rc-save]');
    [was, off, save].forEach((el) => { if (el) el.hidden = true; });
    const btn = c.querySelector<HTMLElement>('[data-book]')!;
    c.classList.remove('is-soldout'); badge.hidden = true;
    const bedsEl = c.querySelector<HTMLElement>('[data-rc-beds]');
    if (bedsEl && (d.beds || live?.beds)) { bedsEl.textContent = d.beds ? d.beds.charAt(0).toUpperCase() + d.beds.slice(1) : bedsEs(live!.beds!); bedsEl.hidden = false; }
    if (live && live.available > 0) {
      const g = stay.ad + stay.ch;
      label.textContent = implicit ? `Desde · precio para el ${fmtDay(stay.in)}` : `${fmtDay(stay.in)} – ${fmtDay(stay.out)} · ${g} ${g === 1 ? 'huésped' : 'huéspedes'} · por noche`;
      const ex = c.querySelector<HTMLElement>('.rc-extra, .rm-extra');
      const xg = live.extraGuest || 0;
      if (ex) ex.textContent = !implicit && g > 2
        ? (xg ? `Incluye huésped adicional (+${COP(xg)} por noche)` : 'Precio para 3 huéspedes')
        : (xg ? `Precio para 2 huéspedes · huésped adicional +${COP(xg)} por noche` : 'Precio para 2 huéspedes · huésped adicional con costo');
      price.textContent = COP(live.perNight); unit.textContent = ' / noche';
      note.textContent = implicit ? `${COP(live.total)} con impuestos · elige tus fechas para ver tu total` : `Total ${n} ${n === 1 ? 'noche' : 'noches'} con impuestos: ${COP(live.total)}`;
      // Descuento real del motor (deal del hotel o código promocional): precio normal tachado + % + ahorro
      const saved = (live.discount || 0) + (live.promoDiscount || 0);
      if (saved > 0 && live.netBefore && live.pct) {
        if (was) { was.textContent = COP(Math.round(live.netBefore / n)); was.hidden = false; }
        if (off) { off.textContent = `-${live.pct} %`; off.hidden = false; }
        if (save) {
          const why = live.promoDiscount && live.promoCode ? `con el código ${live.promoCode}` : 'reservando directo';
          save.textContent = `Ahorras ${COP(saved)} ${why} · oferta por tiempo limitado`; save.hidden = false;
        }
      }
      if (!implicit && live.available <= 3) { badge.textContent = `Quedan ${live.available} para tus fechas`; badge.hidden = false; }
      btn.textContent = 'Reservar esta habitación';
      shown.push({ item_id: d.slug, item_name: d.name, price: live.total, index: i });
    } else if (live && live.available === 0 && !implicit) {
      c.classList.add('is-soldout');
      label.textContent = 'Sin disponibilidad'; price.textContent = '—'; unit.textContent = '';
      note.textContent = 'No hay cupo para estas fechas · prueba otras';
      btn.textContent = 'Cambiar fechas';
      c.parentElement?.appendChild(c); // agotadas al final
    } else {
      const ref = Number(d.ref || 0);
      label.textContent = implicit ? 'Desde' : `Desde · ${n} ${n === 1 ? 'noche' : 'noches'}`;
      price.textContent = COP(ref); unit.textContent = ' / noche';
      note.textContent = implicit ? 'Elige fechas para ver el total exacto' : 'Precio de referencia. Al continuar verás la tarifa exacta.';
      shown.push({ item_id: d.slug, item_name: d.name, price: ref * n, index: i });
    }
  });
  renderPayment(LIVE);
  if (!implicit) track('view_item_list', { stay: stayPayload(stay), ecommerce: { currency: 'COP', items: shown } });
  document.dispatchEvent(new CustomEvent('rh:prices', { detail: { live: !!LIVE } }));
}

/* ---------- Camas (texto del motor en inglés → español) ---------- */
function bedsEs(txt: string) {
  // Medidas estándar en Colombia (ancho × largo, cm). ⚠️ Reemplazar por las medidas reales del hotel cuando las confirme.
  const T: Record<string, [string, string, string]> = { 'king bed': ['cama King', 'camas King', '200 × 200 cm'], 'queen bed': ['cama Queen', 'camas Queen', '160 × 190 cm'], 'double bed': ['cama doble', 'camas dobles', '140 × 190 cm'], 'single bed': ['cama sencilla', 'camas sencillas', '100 × 190 cm'], 'twin bed': ['cama sencilla', 'camas sencillas', '100 × 190 cm'], 'sofa bed': ['sofá cama', 'sofás cama', ''] };
  return txt.split(' + ').map((p) => {
    const m = p.match(/^(\d+)\s+(.*)$/); if (!m) return p;
    const n = +m[1], k = m[2].toLowerCase(), t = T[k];
    return t ? `${n} ${n === 1 ? t[0] : t[1]}${t[2] ? ` (${t[2]})` : ''}` : p;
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
      ? 'Pagas en el hotel. Te pedimos una tarjeta de crédito solo para garantizar la reserva: no hacemos ningún cargo al reservar.'
      : 'Esta tarifa pide un depósito al reservar; el motor te muestra el monto antes de confirmar.';
    if (list && cards.length) {
      const keys = cards.map((c) => CARD_ALIAS[c.type.toLowerCase().replace(/[\s_]/g, '-')] || '').filter((k, i, a) => k && a.indexOf(k) === i);
      void keys; // los logos visibles son los que publica el motor (CARDS_DEFAULT), no la lista técnica de la API
      const sur = cards.filter((c) => c.surcharge && ['visa', 'mastercard', 'amex'].includes(CARD_ALIAS[c.type.toLowerCase()] || ''));
      if (sur.length) list.insertAdjacentHTML('afterend', `<p class="card-sur">Recargo: ${sur.map((c) => `${CARD_NAMES[CARD_ALIAS[c.type.toLowerCase()] || ''] || c.type} +${c.surcharge} %`).join(' · ')}</p>`);
      list.hidden = false;
    }
    b.hidden = false;
  });
  document.querySelectorAll<HTMLElement>('[data-pay-short]').forEach((el) => { if (noDeposit) { el.textContent = 'Pagas en el hotel · sin cargo al reservar'; el.hidden = false; } });
}

function initBook() {
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-book]');
    if (!btn) return;
    e.preventDefault();
    const card = btn.closest<HTMLElement>('[data-room-card]') || document.querySelector<HTMLElement>(`[data-room-card][data-slug="${btn.dataset.slug}"]`);
    const stay = currentStay();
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
    if (a.href.includes('wa.me/')) track('contact', { method: 'whatsapp', link_text: a.dataset.track || '' });
    else if (a.href.startsWith('tel:')) track('contact', { method: 'phone' });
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
  initBook();
  initVideos();
  initReveal();
  initTracking();
  priceCards(currentStay());
  document.addEventListener('rh:stay', (ev) => { const s = (ev as CustomEvent).detail as Stay; updateMobileBar(s); priceCards(s); });
}
