export {};

// These diagrams are transient worked examples, separate from saved assessments.
for (const lab of document.querySelectorAll<HTMLElement>('[data-ip-lab]')) {
  const controls = lab.querySelector<HTMLElement>('[data-ip-lab-controls]');
  const choices = [...lab.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-ip-lab-choice]')];
  const states = [...lab.querySelectorAll<HTMLElement>('[data-ip-lab-state]')];
  const status = lab.querySelector<HTMLElement>('[data-ip-lab-status]');
  if (!controls || !choices.length || !states.length) continue;
  for (const output of lab.querySelectorAll('output')) output.setAttribute('aria-live', 'off');
  function show(key: string, announce: boolean) {
    const active = states.find((state) => state.dataset.ipLabState === key);
    if (!active) return;
    for (const state of states) state.hidden = state !== active;
    const label = active.dataset.ipLabLabel ?? active.dataset.ipLabSummary ?? key;
    for (const output of lab.querySelectorAll('[data-ip-lab-value]')) output.textContent = label;
    for (const input of choices)
      if (input instanceof HTMLInputElement && input.type === 'range') input.setAttribute('aria-valuetext', label);
    if (status && announce) status.textContent = active.dataset.ipLabSummary ?? '';
  }
  for (const input of choices) {
    input.addEventListener('change', () => {
      if (input instanceof HTMLInputElement && input.type === 'radio' && !input.checked) return;
      show(input.value, true);
    });
    if (input instanceof HTMLInputElement && input.type === 'range') input.addEventListener('input', () => show(input.value, false));
  }
  const initial = choices.find((input) => input instanceof HTMLInputElement && input.type === 'radio' && input.checked)
    ?? choices.find((input) => !(input instanceof HTMLInputElement) || input.type !== 'radio');
  if (initial) show(initial.value, false);
  controls.hidden = false;
}
