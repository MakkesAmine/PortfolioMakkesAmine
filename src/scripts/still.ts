import type { Threads } from '../threads/engine';

const KEY = 'still';

/** "Hold still" stops everything that moves by itself, on this page and the next ones. */
export function still(threads: Threads): void {
  const button = document.querySelector<HTMLButtonElement>('#calm');
  if (!button) return;
  const set = (on: boolean) => { threads.hold(on); button.setAttribute('aria-pressed', String(on)); };
  let on = false;
  try { on = localStorage.getItem(KEY) === '1'; } catch { /* storage refused: the choice lasts one page */ }
  if (on) set(true);
  button.addEventListener('click', () => {
    on = !on;
    set(on);
    try { on ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch { /* same */ }
  });
}
