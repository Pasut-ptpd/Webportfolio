const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];

// Header background and active menu item.
const header = document.querySelector<HTMLElement>('[data-header]')!;
const links = all<HTMLAnchorElement>('[data-nav]');
const sections = links.map((link) => document.querySelector<HTMLElement>(link.hash)!);
const pill = document.querySelector<HTMLElement>('[data-pill]')!;
const onScroll = () => {
  header.toggleAttribute('data-scrolled', scrollY > 10);
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? sections.length - 1 : sections.findLastIndex((s) => s.getBoundingClientRect().top <= innerHeight * 0.4);
  links.forEach((link, i) => link.setAttribute('aria-current', String(i === active)));
  const current = links[active];
  pill.style.opacity = current ? '1' : '0';
  if (current) {
    pill.style.width = `${current.offsetWidth}px`;
    pill.style.translate = `${current.offsetLeft}px`;
  }
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
document.fonts.ready.then(onScroll);
onScroll();

// Project accordion: click or hover opens a card.
const cards = all('[data-accordion] > li');
for (const card of cards) {
  const open = () => cards.forEach((c) => c.toggleAttribute('data-active', c === card));
  card.addEventListener('click', open);
  card.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && open());
}

if (!reduced) {
  // Scroll reveal and count-up.
  document.documentElement.classList.add('js');
  const countUp = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.max(0, Math.min((now - start) / 1500, 1));
      el.textContent = String(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  all('[data-count]').forEach((el) => (el.textContent = '0'));
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('in');
      target.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
      observer.unobserve(target);
    }
  }, { threshold: 0.1 });
  all('.reveal, .draw').forEach((el) => observer.observe(el));

  // Typewriter: type 65ms, pause 1400ms, delete 35ms.
  const typed = document.querySelector<HTMLElement>('[data-type]')!;
  const words: string[] = JSON.parse(typed.dataset.type!);
  let word = 0;
  let length = 0;
  let deleting = false;
  const type = () => {
    length += deleting ? -1 : 1;
    typed.textContent = words[word].slice(0, length);
    let wait = deleting ? 35 : 65;
    if (!deleting && length === words[word].length) {
      deleting = true;
      wait = 1400;
    } else if (deleting && length === 0) {
      deleting = false;
      word = (word + 1) % words.length;
    }
    setTimeout(type, wait);
  };
  typed.textContent = '';
  setTimeout(type, 3400);

}
