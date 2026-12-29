import type { Threads } from '../threads/engine';

/** Point at a tool: its threads turn to gold, and so do the projects where it serves. */
export function tools(threads: Threads): void {
  const section = document.querySelector<HTMLElement>('#tools');
  if (!section) return;
  const all = [...section.querySelectorAll<HTMLElement>('[data-tool]')], made = [...section.querySelectorAll<HTMLElement>('[data-project]')];
  const name = section.querySelector('#tool')!, count = section.querySelector<HTMLElement>('#tool-count')!;
  const light = (i: number) => {
    const slugs = all[i]!.dataset.tool!.split(' ');
    all.forEach((t, k) => t.classList.toggle('lit', k === i));
    made.forEach((p) => p.classList.toggle('lit', slugs.includes(p.dataset.project!)));
    name.textContent = all[i]!.textContent;
    count.textContent = slugs.length > 1 ? count.dataset.many!.replace('2', String(slugs.length)) : count.dataset.one!;
    const s = threads.scene('tools');
    if (s && s.lit !== i) { s.lit = i; threads.touch('tools'); }
  };
  all.forEach((t, i) => { t.addEventListener('pointerenter', () => light(i)); t.addEventListener('click', () => light(i)); });
  light(0);
}
