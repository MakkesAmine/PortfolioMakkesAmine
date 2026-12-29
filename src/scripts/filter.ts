import type { Threads } from '../threads/engine';

/** WHERE role = ... : the rows left out lose their order, and the address keeps the choice. */
export function filter(threads: Threads): void {
  const where = document.querySelector<HTMLElement>('.where'), rows = [...document.querySelectorAll<HTMLElement>('.rows > li')], count = document.querySelector<HTMLElement>('#count');
  if (!where || !count) return;
  const apply = (role: string) => {
    const on = rows.map((li) => role === 'any' || li.dataset.role!.split(' ').includes(role)), left = on.filter(Boolean).length;
    rows.forEach((li, i) => li.classList.toggle('out', !on[i]));
    count.textContent = `(${left} ${left > 1 ? count.dataset.many : count.dataset.one})`;
    const s = threads.scene('index');
    if (s) { s.rows.forEach((r, i) => (r.out = !on[i])); s.lit = Math.max(0, on.indexOf(true)); threads.touch('index'); }
  };
  where.addEventListener('change', (e) => {
    const role = (e.target as HTMLInputElement).value, url = new URL(location.href);
    apply(role);
    if (role === 'any') url.searchParams.delete('role'); else url.searchParams.set('role', role);
    history.replaceState(null, '', url);
  });
  rows.forEach((li, i) => {
    const light = () => { const s = threads.scene('index'); if (s) { s.lit = i; threads.touch('index'); } };
    li.addEventListener('pointerenter', light);
    li.addEventListener('focusin', light);
  });
  const asked = where.querySelector<HTMLInputElement>(`input[value="${CSS.escape(new URL(location.href).searchParams.get('role') ?? 'any')}"]`);
  if (asked && asked.value !== 'any') { asked.checked = true; apply(asked.value); }
}
