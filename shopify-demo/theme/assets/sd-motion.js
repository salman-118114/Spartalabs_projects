// Saffron & Dew motion: word-split headings, staggered scroll reveals, count-up stats and a light hero parallax.
const root = document.documentElement;
const motionOk = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

function split(el) {
  if (el.dataset.sdSplit) return;
  el.dataset.sdSplit = '1';
  let n = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.append(part);
            return;
          }
          const outer = document.createElement('span');
          outer.className = 'sd-w';
          const inner = document.createElement('span');
          inner.textContent = part;
          inner.style.setProperty('--w', String(n++));
          outer.append(inner);
          frag.append(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };
  walk(el);
  el.classList.add('sd-split');
}

function countUp(el) {
  const match = el.textContent.trim().match(/^(\d+)(.*)$/);
  if (!match) return;
  const target = Number(match[1]);
  const suffix = match[2];
  if (!target) return;
  const start = performance.now();
  const duration = 1600;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = Math.round(target * eased) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0' + suffix;
  requestAnimationFrame(tick);
}

if (motionOk) {
  root.classList.add('sd-motion');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-in');
        if (el.matches('.sd-stats strong')) countUp(el);
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );

  document.querySelectorAll('.sd-hero .sd-display').forEach((el) => {
    split(el);
    el.style.setProperty('--d', '180ms');
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
  });

  document.querySelectorAll('.sd-h2').forEach((el) => {
    split(el);
    observer.observe(el);
  });

  const groups = ['.sd-steps', '.sd-grid', '.sd-review-grid', '.sd-perks', '.sd-story__copy', '.sd-section__head'];
  document.querySelectorAll(groups.join(',')).forEach((group) => {
    [...group.children].forEach((child, index) => {
      if (child.matches('.sd-h2')) return;
      child.dataset.sdReveal = '';
      child.style.setProperty('--i', String(Math.min(index, 7)));
      observer.observe(child);
    });
  });

  document.querySelectorAll('.sd-story__media, .sd-bundle, .sd-acc').forEach((el, index) => {
    el.dataset.sdReveal = '';
    if (el.matches('.sd-acc')) el.style.setProperty('--i', String(index % 3));
    observer.observe(el);
  });

  document.querySelectorAll('.sd-stats strong').forEach((el) => observer.observe(el));

  const heroImg = document.querySelector('.sd-hero__img');
  if (heroImg) {
    let ticking = false;
    const update = () => {
      const y = Math.min(window.scrollY, window.innerHeight) * 0.08;
      heroImg.style.translate = `0 ${y.toFixed(1)}px`;
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
  }
}
