// Calendario de llegada y salida con la identidad de Roseliere (reemplaza el selector nativo del navegador).
// Los valores siguen en los campos ocultos name="in" / name="out" (formato AAAA-MM-DD), así que toda la lógica de
// reservas (ui.ts) no cambia. Escritorio: dos meses en un panel bajo el campo. Móvil: hoja inferior con un mes.
const EN = () => document.documentElement.lang === 'en';
const LOC = () => (EN() ? 'en-US' : 'es-CO');
const T = (es: string, en: string) => (EN() ? en : es);
const pad = (n: number) => String(n).padStart(2, '0');
const isoOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => new Date(s + 'T12:00:00');
const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return isoOf(d); };
const todayIso = () => isoOf(new Date());
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const nights = (a: string, b: string) => Math.round((parse(b).getTime() - parse(a).getTime()) / 864e5);

function fmtField(v: string) {
  if (!v) return T('Elige fecha', 'Choose date');
  return cap(parse(v).toLocaleDateString(LOC(), { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, ''));
}

/** Actualiza el texto visible de los campos de fecha de un formulario (llamar tras cambiar los valores por código). */
export function syncDates(form: HTMLFormElement) {
  form.querySelectorAll<HTMLButtonElement>('[data-date-for]').forEach((b) => {
    const inp = form.elements.namedItem(b.dataset.dateFor!) as HTMLInputElement | null;
    const t = b.querySelector('[data-date-text]');
    if (inp && t) t.textContent = fmtField(inp.value);
  });
}

let pop: HTMLDivElement | null = null;
let state: { form: HTMLFormElement; mode: 'in' | 'out'; month: Date; hover: string | null; anchor: HTMLElement } | null = null;

function val(n: 'in' | 'out') { return (state!.form.elements.namedItem(n) as HTMLInputElement).value; }
function setVal(n: 'in' | 'out', v: string) {
  const inp = state!.form.elements.namedItem(n) as HTMLInputElement;
  inp.value = v;
  inp.dispatchEvent(new Event('change', { bubbles: true }));
}

function monthGrid(first: Date) {
  const y = first.getFullYear(), m = first.getMonth();
  const startDow = (new Date(y, m, 1).getDay() + 6) % 7; // semana desde el lunes
  const days = new Date(y, m + 1, 0).getDate();
  const title = cap(first.toLocaleDateString(LOC(), { month: 'long', year: 'numeric' }));
  const dows = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(LOC(), { weekday: 'narrow' }));
  const a = val('in'), b = val('out'), h = state!.hover, today = todayIso();
  const endPreview = state!.mode === 'out' && a && h && h > a ? h : b;
  let cells = '';
  for (let i = 0; i < startDow; i++) cells += '<span class="dp-c dp-empty"></span>';
  for (let d = 1; d <= days; d++) {
    const v = `${y}-${pad(m + 1)}-${pad(d)}`;
    const past = v < today;
    const cls = ['dp-c'];
    if (v === today) cls.push('dp-today');
    if (v === a) cls.push('dp-start');
    if (v === endPreview && a && endPreview > a) cls.push('dp-end');
    if (a && endPreview && v > a && v < endPreview) cls.push('dp-in');
    const label = parse(v).toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    cells += `<button type="button" class="${cls.join(' ')}" data-d="${v}" ${past ? 'disabled' : ''} aria-label="${label}" aria-pressed="${v === a || v === b}">${d}</button>`;
  }
  return `<div class="dp-month"><p class="dp-title">${title}</p><div class="dp-dows">${dows.map((x) => `<span>${x}</span>`).join('')}</div><div class="dp-grid">${cells}</div></div>`;
}

function render() {
  if (!pop || !state) return;
  const wide = window.matchMedia('(min-width: 760px)').matches;
  const m1 = new Date(state.month.getFullYear(), state.month.getMonth(), 1);
  const m2 = new Date(m1.getFullYear(), m1.getMonth() + 1, 1);
  const a = val('in'), b = val('out');
  const n = a && b && b > a ? nights(a, b) : 0;
  const now = new Date(); const canPrev = m1 > new Date(now.getFullYear(), now.getMonth(), 1);
  const head = state.mode === 'in' ? T('Elige tu llegada', 'Choose your check-in') : T('Elige tu salida', 'Choose your check-out');
  pop.innerHTML = `
    <div class="dp-top">
      <p class="dp-step">${head}</p>
      <button type="button" class="dp-x" data-dp-close aria-label="${T('Cerrar calendario', 'Close calendar')}">×</button>
    </div>
    <div class="dp-sum">
      <span class="${state.mode === 'in' ? 'is-on' : ''}"><small>${T('Llegada', 'Check-in')}</small>${a ? fmtField(a) : '—'}</span>
      <span class="${state.mode === 'out' ? 'is-on' : ''}"><small>${T('Salida', 'Check-out')}</small>${b ? fmtField(b) : '—'}</span>
      <span class="dp-n">${n ? `${n} ${n === 1 ? T('noche', 'night') : T('noches', 'nights')}` : ''}</span>
    </div>
    <div class="dp-nav">
      <button type="button" data-dp-prev ${canPrev ? '' : 'disabled'} aria-label="${T('Mes anterior', 'Previous month')}">‹</button>
      <button type="button" data-dp-next aria-label="${T('Mes siguiente', 'Next month')}">›</button>
    </div>
    <div class="dp-months">${monthGrid(m1)}${wide ? monthGrid(m2) : ''}</div>
    <div class="dp-foot">
      <span>${T('Las tarifas incluyen 2 huéspedes', 'Rates include 2 guests')}</span>
      <button type="button" class="dp-ok" data-dp-close>${T('Listo', 'Done')}</button>
    </div>`;
  place();
}

function place() {
  if (!pop || !state) return;
  const wide = window.matchMedia('(min-width: 760px)').matches;
  pop.classList.toggle('dp-sheet', !wide);
  if (!wide) { pop.style.left = ''; pop.style.top = ''; return; }
  const r = state.anchor.getBoundingClientRect();
  const w = pop.offsetWidth, h = pop.offsetHeight;
  let left = Math.min(Math.max(12, r.left), window.innerWidth - w - 12);
  let top = r.bottom + 8;
  if (top + h > window.innerHeight - 12 && r.top - h - 8 > 12) top = r.top - h - 8; // abre hacia arriba si no cabe
  pop.style.left = `${left}px`; pop.style.top = `${Math.max(12, top)}px`;
}

function open(form: HTMLFormElement, mode: 'in' | 'out', anchor: HTMLElement) {
  close();
  const host = form.closest('dialog') || document.body; // dentro de un <dialog> modal el panel debe vivir en él
  pop = document.createElement('div');
  pop.className = 'dp';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', T('Calendario de fechas', 'Date calendar'));
  host.appendChild(pop);
  const base = (form.elements.namedItem(mode) as HTMLInputElement).value || (form.elements.namedItem('in') as HTMLInputElement).value || todayIso();
  const d = parse(base);
  state = { form, mode, month: new Date(d.getFullYear(), d.getMonth(), 1), hover: null, anchor };
  form.querySelectorAll('[data-date-for]').forEach((b) => b.classList.toggle('is-open', (b as HTMLElement).dataset.dateFor === mode));
  render();
  pop.addEventListener('click', onClick);
  // Vista previa del rango solo con mouse: en pantallas táctiles el toque disparaba un 'mouseover' que redibujaba el
  // calendario y el navegador (iOS) descartaba el clic; la salida no se guardaba aunque el rango se viera marcado.
  pop.addEventListener('pointerover', (e) => { if ((e as PointerEvent).pointerType === 'mouse') onHover(e); });
  setTimeout(() => (pop?.querySelector('.dp-start, .dp-c:not([disabled])') as HTMLElement | null)?.focus({ preventScroll: true }), 30);
}

function close() {
  if (state) { state.form.querySelectorAll('[data-date-for]').forEach((b) => b.classList.remove('is-open')); syncDates(state.form); }
  pop?.remove(); pop = null; state = null;
}

function onHover(e: Event) {
  if (!state || state.mode !== 'out') return;
  const c = (e.target as HTMLElement).closest<HTMLElement>('[data-d]');
  const v = c?.dataset.d || null;
  if (v !== state.hover) { state.hover = v; const sc = pop!.querySelector('.dp-months')!.scrollTop; render(); pop!.querySelector('.dp-months')!.scrollTop = sc; }
}

function onClick(e: Event) {
  if (!state) return;
  const t = e.target as HTMLElement;
  if (t.closest('[data-dp-close]')) { close(); return; }
  if (t.closest('[data-dp-prev]')) { state.month = new Date(state.month.getFullYear(), state.month.getMonth() - 1, 1); render(); return; }
  if (t.closest('[data-dp-next]')) { state.month = new Date(state.month.getFullYear(), state.month.getMonth() + 1, 1); render(); return; }
  const c = t.closest<HTMLButtonElement>('[data-d]');
  if (!c || c.disabled) return;
  const v = c.dataset.d!;
  if (state.mode === 'in' || !val('in') || v <= val('in')) {
    setVal('in', v);
    // ui.ts ajusta la salida al día siguiente si hace falta; aquí se pide elegirla
    state.mode = 'out'; state.hover = null; syncDates(state.form); render();
    state.form.querySelectorAll('[data-date-for]').forEach((b) => b.classList.toggle('is-open', (b as HTMLElement).dataset.dateFor === 'out'));
    return;
  }
  setVal('out', v);
  syncDates(state.form);
  close();
}

export function initDatepickers() {
  document.querySelectorAll<HTMLFormElement>('[data-search]').forEach((form) => {
    syncDates(form);
    form.querySelectorAll<HTMLButtonElement>('[data-date-for]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.preventDefault();
        const mode = b.dataset.dateFor as 'in' | 'out';
        if (state && state.form === form && state.mode === mode) { close(); return; }
        open(form, mode, b.closest('.sf-field') as HTMLElement || b);
      });
    });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pop) { e.stopPropagation(); close(); } }, true);
  document.addEventListener('pointerdown', (e) => {
    if (!pop || !state) return;
    const t = e.target as HTMLElement;
    if (pop.contains(t) || t.closest('[data-date-for]')) return;
    close();
  });
  window.addEventListener('resize', () => { if (pop) render(); });
  window.addEventListener('scroll', () => { if (pop && !pop.classList.contains('dp-sheet')) place(); }, { passive: true });
}

export { addDays };
