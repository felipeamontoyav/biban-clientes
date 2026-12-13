// Selector de habitaciones y huéspedes (adultos, niños, bebés por habitación) con la identidad de Roseliere.
// Escribe en los campos ocultos del formulario: rooms ("2-0-0,1-2-0"), ad y ch (de la primera habitación, por compatibilidad).
// Reglas de SiteMinder: 1–2 adultos, 0–2 niños, máx. 3 huéspedes por habitación; 0–2 bebés (no cuentan ni tienen cargo).
import { clampRoom, decodeRooms, encodeRooms, MAX_ROOMS, type RoomOcc } from './booking';

const EN = () => document.documentElement.lang === 'en';
const T = (es: string, en: string) => (EN() ? en : es);
const WA = 'https://wa.me/573004747694?text=';

const roomsOfForm = (form: HTMLFormElement): RoomOcc[] => {
  const v = (form.elements.namedItem('rooms') as HTMLInputElement | null)?.value;
  const ad = Number((form.elements.namedItem('ad') as HTMLInputElement | null)?.value || 2);
  const ch = Number((form.elements.namedItem('ch') as HTMLInputElement | null)?.value || 0);
  return decodeRooms(v) || [clampRoom({ ad, ch, inf: 0 })];
};

export function summaryText(rs: RoomOcc[]) {
  const t = rs.reduce((a, r) => ({ ad: a.ad + r.ad, ch: a.ch + r.ch, inf: a.inf + r.inf }), { ad: 0, ch: 0, inf: 0 });
  const p: string[] = [];
  p.push(`${rs.length} ${rs.length === 1 ? T('hab.', 'room') : T('hab.', 'rooms')}`);
  p.push(`${t.ad} ${t.ad === 1 ? T('adulto', 'adult') : T('adultos', 'adults')}`);
  if (t.ch) p.push(`${t.ch} ${t.ch === 1 ? T('niño', 'child') : T('niños', 'children')}`);
  if (t.inf) p.push(`${t.inf} ${t.inf === 1 ? T('bebé', 'infant') : T('bebés', 'infants')}`);
  return p.join(' · ');
}

/** Escribe las habitaciones en el formulario y actualiza el texto del campo. */
export function setRooms(form: HTMLFormElement, rs: RoomOcc[]) {
  const clean = rs.slice(0, MAX_ROOMS).map(clampRoom);
  const set = (n: string, v: string) => { const i = form.elements.namedItem(n) as HTMLInputElement | null; if (i) i.value = v; };
  set('rooms', encodeRooms(clean)); set('ad', String(clean[0].ad)); set('ch', String(clean[0].ch));
  syncGuests(form);
}
export function syncGuests(form: HTMLFormElement) {
  const t = form.querySelector('[data-guests-text]');
  if (t) t.textContent = summaryText(roomsOfForm(form));
}

let pop: HTMLDivElement | null = null;
let cur: { form: HTMLFormElement; rooms: RoomOcc[]; anchor: HTMLElement } | null = null;

function stepper(i: number, key: keyof RoomOcc, label: string, hint: string, val: number, min: number, max: number) {
  return `<div class="gp-row"><span class="gp-l">${label}<small>${hint}</small></span>
    <span class="gp-st"><button type="button" data-gp="${i}:${key}:-1" ${val <= min ? 'disabled' : ''} aria-label="${T('Quitar', 'Remove')} ${label}">−</button>
    <b aria-live="polite">${val}</b>
    <button type="button" data-gp="${i}:${key}:1" ${val >= max ? 'disabled' : ''} aria-label="${T('Agregar', 'Add')} ${label}">+</button></span></div>`;
}

function render() {
  if (!pop || !cur) return;
  const rs = cur.rooms;
  pop.innerHTML = `
    <div class="dp-top"><p class="dp-step">${T('Habitaciones y huéspedes', 'Rooms and guests')}</p>
      <button type="button" class="dp-x" data-gp-close aria-label="${T('Cerrar', 'Close')}">×</button></div>
    <div class="gp-rooms">${rs.map((r, i) => `
      <div class="gp-room">
        <div class="gp-head"><span>${T('Habitación', 'Room')} ${i + 1}</span>${rs.length > 1 ? `<button type="button" data-gp-del="${i}">${T('Quitar', 'Remove')}</button>` : ''}</div>
        ${stepper(i, 'ad', T('Adultos', 'Adults'), T('13 años o más', 'Age 13+'), r.ad, 1, Math.min(2, 3 - r.ch))}
        ${stepper(i, 'ch', T('Niños', 'Children'), T('Entre 2 y 12 años', 'Ages 2 to 12'), r.ch, 0, Math.min(2, 3 - r.ad))}
        ${stepper(i, 'inf', T('Bebés', 'Infants'), T('Menos de 2 años · sin costo · tenemos cunas', 'Under 2 · free of charge · cribs available'), r.inf, 0, 2)}
        ${r.inf ? `<p class="gp-crib">${T('¿Necesitas cuna?', 'Need a crib?')} <a href="${WA + encodeURIComponent(T(`Hola, voy a reservar con un bebé y quisiera pedir una cuna para la habitación ${i + 1}.`, `Hi, I am booking with an infant and would like to request a crib for room ${i + 1}.`))}" target="_blank" rel="noopener" data-track="cuna">${T('Pídela por WhatsApp', 'Request it on WhatsApp')}</a> ${T('o escríbelo en «petición especial» al reservar.', 'or add it under “special request” when booking.')}</p>` : ''}
      </div>`).join('')}
    </div>
    ${rs.length < MAX_ROOMS ? `<button type="button" class="gp-add" data-gp-add>+ ${T('Agregar habitación', 'Add room')}</button>` : `<p class="gp-note">${T('¿Más de 4 habitaciones?', 'More than 4 rooms?')} <a href="${WA + encodeURIComponent(T('Hola, queremos reservar más de 4 habitaciones.', 'Hi, we would like to book more than 4 rooms.'))}" target="_blank" rel="noopener">${T('Escríbenos', 'Message us')}</a></p>`}
    <div class="dp-foot"><span>${T('La tarifa incluye 2 huéspedes; el tercero (niño) tiene un valor por noche. Máx. 3 por habitación; los bebés no cuentan.', 'The rate includes 2 guests; a third guest (child) has a nightly charge. Up to 3 per room; infants don\'t count.')}</span>
      <button type="button" class="dp-ok" data-gp-close>${T('Listo', 'Done')}</button></div>`;
  place();
}

function place() {
  if (!pop || !cur) return;
  const wide = window.matchMedia('(min-width: 760px)').matches;
  pop.classList.toggle('dp-sheet', !wide);
  if (!wide) { pop.style.left = ''; pop.style.top = ''; pop.style.maxHeight = ''; return; }
  const r = cur.anchor.getBoundingClientRect();
  pop.style.maxHeight = '';
  const w = pop.offsetWidth, h = pop.offsetHeight, vh = window.innerHeight;
  const left = Math.min(Math.max(12, r.right - w), window.innerWidth - w - 12);
  const below = vh - r.bottom - 20, above = r.top - 20;
  let top: number;
  if (h <= below || below >= above) { top = r.bottom + 8; pop.style.maxHeight = `${Math.max(260, below)}px`; }
  else { pop.style.maxHeight = `${above}px`; top = r.top - 8 - Math.min(h, above); }
  pop.style.left = `${left}px`; pop.style.top = `${Math.max(12, top)}px`;
}

function open(form: HTMLFormElement, anchor: HTMLElement) {
  close();
  pop = document.createElement('div');
  pop.className = 'dp gp';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', T('Habitaciones y huéspedes', 'Rooms and guests'));
  (form.closest('dialog') || document.body).appendChild(pop);
  cur = { form, rooms: roomsOfForm(form), anchor };
  form.querySelector('[data-guests]')?.classList.add('is-open');
  render();
  pop.addEventListener('click', onClick);
}

function close() {
  if (cur) { setRooms(cur.form, cur.rooms); cur.form.querySelector('[data-guests]')?.classList.remove('is-open'); }
  pop?.remove(); pop = null; cur = null;
}

function onClick(e: Event) {
  if (!cur) return;
  const t = e.target as HTMLElement;
  if (t.closest('[data-gp-close]')) { close(); return; }
  if (t.closest('[data-gp-add]')) { cur.rooms.push({ ad: 2, ch: 0, inf: 0 }); setRooms(cur.form, cur.rooms); render(); return; }
  const del = t.closest<HTMLElement>('[data-gp-del]');
  if (del) { cur.rooms.splice(Number(del.dataset.gpDel), 1); setRooms(cur.form, cur.rooms); render(); return; }
  const b = t.closest<HTMLButtonElement>('[data-gp]');
  if (!b || b.disabled) return;
  const [i, k, d] = b.dataset.gp!.split(':');
  const r = { ...cur.rooms[Number(i)] };
  r[k as keyof RoomOcc] += Number(d);
  cur.rooms[Number(i)] = clampRoom(r);
  setRooms(cur.form, cur.rooms);
  render();
}

export function initGuests() {
  document.querySelectorAll<HTMLFormElement>('[data-search]').forEach((form) => {
    syncGuests(form);
    form.querySelector<HTMLButtonElement>('[data-guests]')?.addEventListener('click', (e) => {
      e.preventDefault();
      if (cur && cur.form === form) { close(); return; }
      open(form, (e.currentTarget as HTMLElement).closest('.sf-field') as HTMLElement || (e.currentTarget as HTMLElement));
    });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pop) close(); }, true);
  document.addEventListener('pointerdown', (e) => {
    if (!pop || !cur) return;
    const t = e.target as HTMLElement;
    if (pop.contains(t) || t.closest('[data-guests]')) return;
    close();
  });
  window.addEventListener('resize', () => { if (pop) render(); });
  window.addEventListener('scroll', () => { if (pop && !pop.classList.contains('dp-sheet')) place(); }, { passive: true });
}
