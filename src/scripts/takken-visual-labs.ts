export {};
// Lesson visual controls are transient teaching examples. They never read or write study records.
for (const lab of document.querySelectorAll<HTMLElement>('[data-tk-lab]')) {
  const controls = lab.querySelector<HTMLElement>('[data-tk-lab-controls]');
  const inputs = [...lab.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-tk-lab-choice]')];
  const states = [...lab.querySelectorAll<HTMLElement>('[data-tk-lab-state]')];
  const status = lab.querySelector<HTMLElement>('[data-tk-lab-status]');
  if (!controls || !inputs.length || !states.length) continue;
  for (const output of lab.querySelectorAll<HTMLElement>('output[data-tk-lab-value]'))
    output.setAttribute('aria-live', 'off');
  function show(value: string, announce: boolean) {
    const active = states.find((state) => state.dataset.tkLabState === value);
    if (!active) return;
    for (const state of states) state.hidden = state !== active;
    for (const label of lab.querySelectorAll<HTMLElement>('[data-tk-lab-value]'))
      label.textContent = active.dataset.tkLabLabel ?? active.dataset.tkLabSummary ?? value;
    for (const input of inputs)
      if (input instanceof HTMLInputElement && input.type === 'range')
        input.setAttribute('aria-valuetext', active.dataset.tkLabLabel ?? active.dataset.tkLabSummary ?? value);
    if (status && announce) status.textContent = active.dataset.tkLabSummary ?? '';
  }
  for (const input of inputs) input.addEventListener('change', () => {
    if (input instanceof HTMLInputElement && input.type === 'radio' && !input.checked) return;
    show(input.value, true);
  });
  for (const input of inputs)
    if (input instanceof HTMLInputElement && input.type === 'range')
      input.addEventListener('input', () => show(input.value, false));
  const initial = inputs.find((input) => input instanceof HTMLInputElement && input.type === 'radio' && input.checked)
    ?? inputs.find((input) => !(input instanceof HTMLInputElement) || input.type !== 'radio');
  if (initial) show(initial.value, false);
  controls.hidden = false;
}

for (const lab of document.querySelectorAll<HTMLElement>('[data-tk-area-simulator]')) {
  const area = lab.querySelector<HTMLInputElement>('[data-tk-area-input]');
  const floors = lab.querySelector<HTMLInputElement>('[data-tk-floors-input]');
  const controls = lab.querySelector<HTMLElement>('[data-tk-area-controls]');
  const house = lab.querySelector<SVGSVGElement>('[data-tk-house]');
  const parts = lab.querySelector<SVGGElement>('[data-tk-house-parts]');
  if (!area || !floors || !controls || !house || !parts) continue;
  for (const output of lab.querySelectorAll('output')) output.setAttribute('aria-live', 'off');
  const ns = 'http://www.w3.org/2000/svg';
  const edge = 'var(--muted)', front = 'var(--paper)', side = 'var(--blue)', roof = 'var(--mint)';
  const shape = (tag: string, attrs: Record<string, string | number>) => {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    parts!.append(node);
    return node;
  };
  const polygon = (points: number[][], fill: string) => shape('polygon', {
    points: points.map((point) => point.join(',')).join(' '), fill, stroke: edge,
    'stroke-width': 1, 'stroke-linejoin': 'round',
  });
  let announceTimer: ReturnType<typeof setTimeout>;
  function update(announce = false) {
    const b = Number(area!.value), n = Number(floors!.value);
    const values: Record<string, string> = { 'area-value': `${b}㎡`, 'floors-value': `${n}階`,
      'total-area': `${b * n}㎡`, 'coverage-result': `${b / 2}％`, 'far-result': `${b * n / 2}％`, 'footprint-label': `${b}㎡` };
    for (const [key, value] of Object.entries(values))
      for (const output of lab.querySelectorAll<HTMLElement>(`[data-tk-${key}]`)) output.textContent = value;
    area!.setAttribute('aria-valuetext', `${b}平方メートル`);
    floors!.setAttribute('aria-valuetext', `${n}階`);
    lab.querySelector('[data-tk-footprint]')?.setAttribute('height', String(b));
    lab.querySelector('[data-tk-roof-ridge]')?.setAttribute('y2', String(53 + b));
    lab.querySelector('[data-tk-area-plot] [data-tk-footprint-label]')?.setAttribute('y', String(59 + b / 2));
    const description = `敷地200平方メートル。建築面積${b}平方メートル、各階同じ床面積の${n}階建て。延べ面積${b * n}平方メートル、建ぺい率${b / 2}％、容積率${b * n / 2}％。算入除外なし。`;
    lab.querySelector('[data-tk-house-desc]')!.textContent = description;
    lab.querySelector('[data-tk-area-plot]')?.setAttribute('aria-label', description);
    const dx = 55 * b / 80, dy = dx * .55, base = 240, level = 32, y = base - n * level;
    parts!.replaceChildren();
    polygon([[42,244],[207,244],[212+dx,244-dy],[47+dx,244-dy]], 'var(--background)');
    polygon([[200,base],[200+dx,base-dy],[200+dx,y-dy],[200,y]],side);
    polygon([[60,base],[200,base],[200,y],[60,y]],front);
    for (let i = 0; i < n; i++) {
      const bottom = base - i * level;
      if (i > 0) {
        shape('line', { x1:60,y1:bottom,x2:200,y2:bottom,stroke:edge });
        shape('line', { x1:200,y1:bottom,x2:200+dx,y2:bottom-dy,stroke:edge });
      }
      for (const x of [80,120,160]) shape('rect', { x,y:bottom-25,width:19,height:15,fill:'var(--mint)',stroke:edge,'stroke-width':.7 });
      for (const t of [.30,.70]) polygon([[200+dx*t,bottom-dy*t-23],[200+dx*(t+.16),bottom-dy*(t+.16)-23],[200+dx*(t+.16),bottom-dy*(t+.16)-8],[200+dx*t,bottom-dy*t-8]],roof);
    }
    shape('rect', { x:106,y:base-24,width:18,height:24,fill:'var(--line)',stroke:edge,'stroke-width':.7 });
    polygon([[60,y],[130,y-25],[200,y]],front);
    polygon([[54,y],[130,y-28],[130+dx,y-28-dy],[54+dx,y-dy]],roof);
    polygon([[130,y-28],[206,y],[206+dx,y-dy],[130+dx,y-28-dy]],side);
    const bounds = parts!.getBBox();
    house!.setAttribute('viewBox', `${bounds.x-8} ${bounds.y-8} ${bounds.width+16} ${bounds.height+16}`);
    house!.setAttribute('width', String(bounds.width+16));
    house!.setAttribute('height', String(bounds.height+16));
    if (announce) {
      clearTimeout(announceTimer);
      announceTimer = setTimeout(() => { const status = lab.querySelector('[data-tk-area-status]'); if (status) status.textContent = description; }, 200);
    }
  }
  area.addEventListener('input', () => update(true));
  floors.addEventListener('input', () => update(true));
  update(); controls.hidden = false;
}
