// Lógica del cliente: atribución, fechas, deep link al motor SiteMinder, precios en vivo y dataLayer.
// Contrato de eventos: cerebro 05-tracking-ads-remarketing.md §4.

const BOOKING_BASE = 'https://direct-book.com/properties/hotelroseliere';
const ATTR_KEY = 'rh_attrib';
const STAY_KEY = 'rh_stay';
const ATTR_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid'];

// Ocupación por habitación. Reglas de SiteMinder (13 dic 2026): 1–2 adultos, 0–2 niños, máx. 3 huéspedes
// (adultos + niños); bebés 0–2 por habitación, no cuentan para el máximo ni tienen cargo. Hasta 4 habitaciones en línea.
export interface RoomOcc { ad: number; ch: number; inf: number }
export interface Stay { in: string; out: string; ad: number; ch: number; promo?: string; rooms?: RoomOcc[] }
export const MAX_ROOMS = 4;
export const clampRoom = (r: Partial<RoomOcc>): RoomOcc => {
  const ad = Math.min(2, Math.max(1, Math.round(Number(r.ad) || 1)));
  const ch = Math.min(3 - ad, 2, Math.max(0, Math.round(Number(r.ch) || 0)));
  const inf = Math.min(2, Math.max(0, Math.round(Number(r.inf) || 0)));
  return { ad, ch, inf };
};
export const roomsOf = (s: Stay): RoomOcc[] => (s.rooms && s.rooms.length ? s.rooms : [{ ad: s.ad, ch: s.ch, inf: 0 }]).map(clampRoom);
export const totalsOf = (s: Stay) => roomsOf(s).reduce((t, r) => ({ ad: t.ad + r.ad, ch: t.ch + r.ch, inf: t.inf + r.inf, rooms: t.rooms + 1 }), { ad: 0, ch: 0, inf: 0, rooms: 0 });
export const encodeRooms = (rs: RoomOcc[]) => rs.map((r) => `${r.ad}-${r.ch}-${r.inf}`).join(',');
export function decodeRooms(v: string | null | undefined): RoomOcc[] | null {
  if (!v) return null;
  const rs = v.split(',').slice(0, MAX_ROOMS).map((x) => { const [ad, ch, inf] = x.split('-').map(Number); return clampRoom({ ad, ch, inf }); });
  return rs.length ? rs : null;
}

declare global { interface Window { dataLayer: Record<string, unknown>[] } }

const store = {
  get<T>(k: string): T | null { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } },
  set(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* modo privado */ } },
};

/* ---------- Atribución (90 días) ---------- */
export function captureAttribution() {
  const p = new URLSearchParams(location.search);
  const found: Record<string, string> = {};
  ATTR_PARAMS.forEach((k) => { const v = p.get(k); if (v) found[k] = v; });
  if (Object.keys(found).length) {
    store.set(ATTR_KEY, { ...found, landing: location.pathname, ts: Date.now() });
  }
}
export function getAttribution(): Record<string, string> {
  const a = store.get<Record<string, string> & { ts: number }>(ATTR_KEY);
  if (!a || Date.now() - a.ts > 90 * 864e5) return {};
  return a;
}

/* ---------- Fechas ---------- */
export const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
export function defaultStay(): Stay {
  const a = new Date(); a.setDate(a.getDate() + 1);
  const b = new Date(a); b.setDate(b.getDate() + 1);
  return { in: iso(a), out: iso(b), ad: 2, ch: 0 };
}
export function getStay(): Stay | null {
  const s = store.get<Stay>(STAY_KEY);
  if (!s) return null;
  if (s.in < iso(new Date())) return null; // fechas vencidas
  return s;
}
export function saveStay(s: Stay) { store.set(STAY_KEY, s); }
export const nightsOf = (s: Stay) => Math.max(1, Math.round((Date.parse(s.out) - Date.parse(s.in)) / 864e5));
export const leadTime = (s: Stay) => Math.max(0, Math.round((Date.parse(s.in) - Date.parse(iso(new Date()))) / 864e5));

/* ---------- Deep link (formato verificado 13 dic 2026, cerebro 04 §5) ---------- */
// Tarifa de la API (roomRateUuid) → ID de tarifa del motor (rateId). Con rateId + roomTypeId + selected=0 en /book,
// el motor abre directo en «Sus datos» con la habitación y la tarifa ya elegidas (verificado 13 dic 2026).
// Si la tarifa más barata que devuelve la API no está en esta tabla (p. ej. una promoción nueva), el huésped va a la
// página de selección del motor filtrada por su habitación, como respaldo.
export const ENGINE_RATE: Record<string, { rateId: string; roomType: string }> = {
  'cbb3b861-837b-49ef-9299-9533ab82a273': { rateId: '883812', roomType: '442999' }, // Deluxe · Tarifa estándar (con descuento)
  '90764cff-70b6-4b18-9559-0b2ddcae54ae': { rateId: '883813', roomType: '442995' }, // Ejecutiva
  '864c84af-5223-49a1-b078-e2ae7a7f25bd': { rateId: '883814', roomType: '442996' }, // Suite Presidencial
  'e149c0bd-2789-4842-9e92-365f8da16cee': { rateId: '883816', roomType: '442994' }, // Twin Doble
  '34d00676-1f4c-4c72-877d-8135e915df30': { rateId: '883817', roomType: '442993' }, // Twin Sencilla
  // «Tarifa Estandar» (sin descuento): la que el motor acepta con 3 huéspedes en estas habitaciones
  '5aadeb84-e1d8-4f1e-82ce-7ed7eda21cd7': { rateId: '1071959', roomType: '442995' }, // Ejecutiva
  'ce05a2ef-2ee6-49d9-a842-507bd327ad8c': { rateId: '1071960', roomType: '442996' }, // Suite Presidencial
  'f105bd82-363e-4289-a0a5-fc8b0fc46381': { rateId: '1071964', roomType: '442993' }, // Twin Sencilla
};
export function buildBookingUrl(s: Stay | null, opts: { roomType?: string; ratePlanId?: string; rateUuid?: string; rates?: string[] } = {}) {
  // La API (quote.php) devuelve solo tarifas que el motor acepta para cada ocupación, así que el paso directo vale con niños,
  // bebés y varias habitaciones (verificado 13 dic 2026: 2 habitaciones abren directo en «Sus datos» con el total correcto).
  const rooms = s ? roomsOf(s) : [];
  const rates = opts.rates && opts.rates.length ? opts.rates : (opts.rateUuid ? rooms.map(() => opts.rateUuid!) : []);
  const mapped = rates.map((r) => ENGINE_RATE[r]);
  const direct = s && rates.length === rooms.length && mapped.every((m) => m && m.roomType === mapped[0]!.roomType) ? mapped as { rateId: string; roomType: string }[] : undefined;
  const u = new URL(BOOKING_BASE + (direct ? '/book' : ''));
  u.searchParams.set('locale', typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'es');
  rooms.forEach((r, i) => {
    u.searchParams.set(`items[${i}][adults]`, String(r.ad));
    u.searchParams.set(`items[${i}][children]`, String(r.ch));
    u.searchParams.set(`items[${i}][infants]`, String(r.inf));
    if (direct) u.searchParams.set(`items[${i}][rateId]`, direct[i].rateId);
  });
  u.searchParams.set('currency', 'COP');
  if (s) {
    u.searchParams.set('checkInDate', s.in);
    u.searchParams.set('checkOutDate', s.out);
  }
  u.searchParams.set('trackPage', 'yes');
  if (direct) { u.searchParams.set('roomTypeId', direct[0].roomType); u.searchParams.set('selected', String(rooms.length - 1)); u.searchParams.set('step', 'step1'); }
  else if (opts.roomType) u.searchParams.set('room_type', opts.roomType);
  if (opts.ratePlanId && !direct) u.searchParams.set('ratePlanId', opts.ratePlanId);
  if (s?.promo) u.searchParams.set('promotion_code', s.promo);
  const a = getAttribution();
  ATTR_PARAMS.forEach((k) => { if (a[k]) u.searchParams.set(k, a[k]); });
  return u.toString();
}

/* ---------- Dominio cruzado con el motor (GA4 / Google Ads) ---------- */
// El motor vive en direct-book.com: para que GA4 y Google Ads unan la visita del sitio con la reserva, el enlace debe llevar
// el parámetro _gl de la etiqueta de Google. La etiqueta solo decora enlaces <a> que el usuario pulsa (mousedown/keyup),
// no las navegaciones hechas con location.href, así que se crea un enlace temporal y se le dispara ese evento.
// Requiere el vinculador de conversiones con dominio cruzado direct-book.com en GTM-58786PTM (cerebro 05 §18).
export function decorateCrossDomain(url: string): string {
  if (typeof document === 'undefined') return url;
  try {
    // 1) Con el vinculador de conversiones (GTM) activo existe glBridge: se genera un _gl con TODAS las cookies
    //    (_ga y _ga_<ID> para GA4, _gcl_* para Google Ads), porque el vinculador por sí solo solo incluye las de Ads.
    const gb = (window as unknown as { google_tag_data?: { glBridge?: { generate?: (c: Record<string, string>) => string } } }).google_tag_data?.glBridge;
    if (gb?.generate) {
      const ck: Record<string, string> = {};
      document.cookie.split('; ').forEach((c) => {
        const i = c.indexOf('=');
        if (i < 1) return;
        const k = c.slice(0, i);
        const v = decodeURIComponent(c.slice(i + 1));
        if (/^_ga(_[A-Z0-9]+)?$/.test(k)) { const m = v.match(/^G[AS]\d\.\d\.(.+)$/); if (m) ck[k] = m[1]; }
        else if (/^_gcl_(au|aw|gb|dc)$/.test(k)) ck[k] = v;
      });
      const gl = Object.keys(ck).length ? gb.generate(ck) : '';
      if (gl) { const u = new URL(url); u.searchParams.set('_gl', gl); return u.toString(); }
    }
    // 2) Respaldo: enlace temporal decorado por la etiqueta de Google (mousedown/keyup).
    const a = document.createElement('a');
    a.href = url;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    a.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Enter' }));
    const out = a.href;
    a.remove();
    return out;
  } catch {
    return url;
  }
}

/* ---------- dataLayer ---------- */
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
export function track(event: string, data: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  if (data.ecommerce) window.dataLayer.push({ ecommerce: null });
  const event_id = uuid();
  window.dataLayer.push({ event, event_id, page_type: document.body.dataset.pageType || 'other', ...data });
  return event_id;
}
export function stayPayload(s: Stay) {
  const t = totalsOf(s);
  return { check_in: s.in, check_out: s.out, nights: nightsOf(s), adults: t.ad, children: t.ch, infants: t.inf, rooms: t.rooms, lead_time_days: leadTime(s) };
}

/* ---------- Precios en vivo (proxy PHP → SiteMinder Direct Booking API) ---------- */
export interface LiveRoom { roomTypeUuid: string; name: string; total: number; net?: number; netBefore?: number; pct?: number; discount?: number; promoDiscount?: number; promoCode?: string | null; discountType?: string | null; perNight: number; depositType?: string | null; beds?: string; extraGuest?: number; depositAmount?: number | null; available: number; currency: string; roomRateUuid?: string; rates?: string[]; roomsCount?: number; withChild?: number | null }

async function fetchOne(s: Stay, ad: number, ch: number): Promise<LiveRoom[] | null> {
  const q = new URLSearchParams({ in: s.in, out: s.out, ad: String(ad), ch: String(ch) });
  if (s.promo) q.set('promo', s.promo);
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 9000);
    const r = await fetch(`/api/quote.php?${q}`, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
    clearTimeout(t);
    if (!r.ok) return null;
    const j = await r.json();
    if (Array.isArray(j.cards)) (window as unknown as { RH_CARDS?: unknown }).RH_CARDS = j.cards;
    return Array.isArray(j.rooms) ? j.rooms : null;
  } catch {
    return null;
  }
}

/** Precios en vivo para la estadía. Con varias habitaciones suma, por tipo de habitación, la tarifa de cada una según su
 *  ocupación (los bebés no cambian el precio en el motor). Solo devuelve tipos que pueden alojar a todas las habitaciones. */
export async function fetchQuotes(s: Stay): Promise<LiveRoom[] | null> {
  const rooms = roomsOf(s);
  const keys = [...new Set(rooms.map((r) => `${r.ad}-${r.ch}`))];
  const res = await Promise.all(keys.map((k) => { const [a, c] = k.split('-').map(Number); return fetchOne(s, a, c); }));
  if (res.some((x) => x === null)) return null;
  const byKey = Object.fromEntries(keys.map((k, i) => [k, res[i]!]));
  if (rooms.length === 1) return byKey[keys[0]].map((r) => ({ ...r, rates: r.roomRateUuid ? [r.roomRateUuid] : [], roomsCount: 1 }));
  const types = byKey[keys[0]].map((r) => r.roomTypeUuid);
  const out: LiveRoom[] = [];
  for (const t of types) {
    const rows = rooms.map((r) => byKey[`${r.ad}-${r.ch}`].find((x) => x.roomTypeUuid === t));
    if (rows.some((x) => !x)) continue; // este tipo no admite alguna de las ocupaciones
    const rs = rows as LiveRoom[];
    const avail = Math.min(...rs.map((x) => x.available));
    const sum = (f: (x: LiveRoom) => number) => Math.round(rs.reduce((a, x) => a + (f(x) || 0), 0) * 100) / 100;
    const disc = sum((x) => x.discount || 0) + sum((x) => x.promoDiscount || 0);
    const before = sum((x) => x.netBefore || x.net || 0);
    // El motor aplica el impuesto sobre la suma de las habitaciones (no por habitación): 768.053,44 × 1,19 = 913.983,59
    const netAll = sum((x) => x.net || 0), totAll = sum((x) => x.total);
    const taxRate = netAll > 0 ? Math.round((totAll / netAll) * 10000) / 10000 : 0;
    const total = taxRate ? Math.round(netAll * taxRate * 100) / 100 : totAll;
    out.push({
      ...rs[0],
      total, net: netAll, perNight: sum((x) => x.perNight),
      discount: sum((x) => x.discount || 0), promoDiscount: sum((x) => x.promoDiscount || 0), netBefore: before,
      pct: disc > 0 && before > 0 ? Math.round((100 * disc) / before) : 0,
      extraGuest: sum((x) => x.extraGuest || 0), withChild: null,
      available: avail >= rooms.length ? avail : 0,
      rates: rs.map((x) => x.roomRateUuid || ''), roomsCount: rooms.length,
    });
  }
  return out;
}

const norm = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export function matchLive(live: LiveRoom[], uuid: string, smName: string): LiveRoom | undefined {
  if (uuid) return live.find((r) => r.roomTypeUuid === uuid);
  return live.find((r) => norm(r.name).includes(norm(smName)));
}
