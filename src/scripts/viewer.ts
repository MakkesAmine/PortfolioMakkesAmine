/** A picture opens large from where it is, then the arrows go through the others of the same project. */
export function viewer(): void {
  const zoom = document.querySelector<HTMLDialogElement>('#zoom');
  if (!zoom) return;
  const figure = zoom.querySelector('figure')!, big = zoom.querySelector('img')!, words = zoom.querySelector('.words')!, rank = zoom.querySelector('.rank')!;
  let set: HTMLElement[] = [], at = 0;
  const show = (k: number) => {
    at = (k + set.length) % set.length;
    const shot = set[at]!, small = shot.querySelector('img')!, text = shot.querySelector('span')!.textContent!;
    // The small picture is already there: it holds the place while the large one arrives
    big.src = small.currentSrc || small.src;
    const full = new Image(), asked = at;
    full.src = shot.dataset.full!;
    full.decode().then(() => { if (asked === at) big.src = full.src; }, () => { /* the small one stays */ });
    big.alt = text;
    words.textContent = text;
    rank.textContent = `${at + 1} / ${set.length}`;
    figure.classList.toggle('small', Number(shot.dataset.wide) < 1000);
  };
  document.querySelectorAll<HTMLElement>('.shot').forEach((b) => b.addEventListener('click', () => {
    set = [...b.closest('.shots')!.querySelectorAll<HTMLElement>('.shot')];
    show(set.indexOf(b));
    zoom.showModal();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = b.querySelector('img')!.getBoundingClientRect(), z = big.getBoundingClientRect();
    big.animate([{ transform: `translate(${a.x + a.width / 2 - z.x - z.width / 2}px, ${a.y + a.height / 2 - z.y - z.height / 2}px) scale(${a.width / z.width})` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.23,1,.32,1)' });
  }));
  zoom.querySelector('.back')!.addEventListener('click', () => show(at - 1));
  zoom.querySelector('.next')!.addEventListener('click', () => show(at + 1));
  zoom.querySelector('.shut')!.addEventListener('click', () => zoom.close());
  zoom.addEventListener('click', (e) => { if (e.target === zoom) zoom.close(); });
  zoom.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  // Back to the page, the strip shows the picture that was open
  zoom.addEventListener('close', () => { const shot = set[at]; shot?.focus({ preventScroll: true }); shot?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
}
