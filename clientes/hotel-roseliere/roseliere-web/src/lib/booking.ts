// Lógica del cliente: atribución, fechas, deep link al motor SiteMinder, precios en vivo y dataLayer.
// Contrato de eventos: cerebro 05-tracking-ads-remarketing.md §4.

const BOOKING_BASE = 'https://direct-book.com/properties/hotelroseliere';
const ATTR_KEY = 'rh_attrib';
const STAY_KEY = 'rh_stay';
const ATTR_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid'];

export interface Stay { in: string; out: string; ad: number; ch: number; promo?: string }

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
export function buildBookingUrl(s: Stay | null, opts: { roomType?: string; ratePlanId?: string } = {}) {
  const u = new URL(BOOKING_BASE);
  u.searchParams.set('locale', typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'es');
  if (s) {
    u.searchParams.set('items[0][adults]', String(s.ad));
    u.searchParams.set('items[0][children]', String(s.ch));
    u.searchParams.set('items[0][infants]', '0');
  }
  u.searchParams.set('currency', 'COP');
  if (s) {
    u.searchParams.set('checkInDate', s.in);
    u.searchParams.set('checkOutDate', s.out);
  }
  u.searchParams.set('trackPage', 'yes');
  if (opts.roomType) u.searchParams.set('room_type', opts.roomType);
  if (opts.ratePlanId) u.searchParams.set('ratePlanId', opts.ratePlanId);
  if (s?.promo) u.searchParams.set('promotion_code', s.promo);
  const a = getAttribution();
  ATTR_PARAMS.forEach((k) => { if (a[k]) u.searchParams.set(k, a[k]); });
  return u.toString();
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
  return { check_in: s.in, check_out: s.out, nights: nightsOf(s), adults: s.ad, children: s.ch, lead_time_days: leadTime(s) };
}

/* ---------- Precios en vivo (proxy PHP → SiteMinder Direct Booking API) ---------- */
export interface LiveRoom { roomTypeUuid: string; name: string; total: number; net?: number; netBefore?: number; pct?: number; discount?: number; promoDiscount?: number; promoCode?: string | null; discountType?: string | null; perNight: number; depositType?: string | null; beds?: string; extraGuest?: number; depositAmount?: number | null; available: number; currency: string; roomRateUuid?: string }

export async function fetchQuotes(s: Stay): Promise<LiveRoom[] | null> {
  const q = new URLSearchParams({ in: s.in, out: s.out, ad: String(s.ad), ch: String(s.ch) });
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

const norm = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export function matchLive(live: LiveRoom[], uuid: string, smName: string): LiveRoom | undefined {
  if (uuid) return live.find((r) => r.roomTypeUuid === uuid);
  return live.find((r) => norm(r.name).includes(norm(smName)));
}
