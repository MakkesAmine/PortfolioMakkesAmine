/** The bar: solid once the page moves, with a length of golden thread under the current part. */
export function bar(): void {
  const top = document.querySelector<HTMLElement>('.top')!, mark = top.querySelector<HTMLElement>('.mark')!, links = [...top.querySelectorAll<HTMLAnchorElement>('nav a')];
  let here: HTMLAnchorElement | null = null;
  const follow = () => {
    mark.style.opacity = here ? '1' : '0';
    if (here) mark.style.transform = `translateX(${here.offsetLeft + 17}px) scaleX(${(here.offsetWidth - 34) / 100})`;
  };
  const solid = () => { top.classList.toggle('on', scrollY > 24); top.classList.toggle('past', scrollY > innerHeight * 0.6); };
  addEventListener('scroll', solid, { passive: true });
  addEventListener('resize', follow);
  document.fonts.ready.then(follow);
  solid();

  const seen = new IntersectionObserver((all) => {
    for (const e of all) if (e.isIntersecting) {
      const to = ['', 'top'].includes(e.target.id) ? null : (links.find((a) => a.hash === `#${e.target.id}`) ?? links[0]!);
      if (to === here) continue;
      here?.removeAttribute('aria-current');
      here = to;
      here?.setAttribute('aria-current', 'true');
      follow();
    }
  }, { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll('[data-scene]').forEach((el) => seen.observe(el));

  // The other language opens at the same place, with the same filter
  top.querySelectorAll<HTMLAnchorElement>('.langs a').forEach((a) => a.addEventListener('click', () => { a.search = location.search; a.hash = nearest(); }));
  const nearest = () => [...document.querySelectorAll<HTMLElement>('[data-scene][id]')].filter((el) => el.getBoundingClientRect().top < innerHeight / 2).at(-1)?.id ?? '';
}
