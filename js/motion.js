/* HNMC — Motion layer. Pure vanilla JS, no dependencies. Safe to remove (site works without it). */
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  if (reduce) return;
  root.classList.add('m-on');

  /* 1. Stagger index for siblings that reveal together */
  $$('.home-spine-list, .promise-list, .support-grid, .quality-list, .channel-list, .faq-list, .diptych, .footer-grid, .spine-wrap').forEach((p) => {
    $$(':scope > *', p).forEach((c, i) => c.style.setProperty('--i', i));
  });
  $$('[data-reveal]').forEach((el) => {
    if (el.style.getPropertyValue('--i')) return;
    const sibs = $$(':scope > [data-reveal]', el.parentElement);
    if (sibs.length > 1) el.style.setProperty('--i', sibs.indexOf(el));
  });

  /* 2. Extra reveal targets on inner pages + clip-path image reveals */
  const extra = '.home-spine-item, .spine-step, .svc-chapter, .quality-row, .support-row, .channel-row, .faq-item, .diptych-panel, .footer-col';
  const targets = $$(extra);
  targets.forEach((el) => el.setAttribute('data-m', ''));
  const clips = $$('.sanctuary-arch, .svc-chapter-media, .spine-step-media, .diptych-panel img').filter((el) => !el.closest('.hero-sanctuary, .inner-hero'));
  const clipHosts = clips.map((el) => ({ host: el.tagName === 'IMG' ? (el.parentElement || el) : el, img: el.tagName === 'IMG' ? el : el.querySelector('img') })).filter((o) => o.img);
  clipHosts.forEach((o) => o.img.classList.add('m-clip'));
  const parallax = $$('.sanctuary-arch, .svc-chapter-media, .spine-step-media, .sanctuary-quote-bg');
  parallax.forEach((el) => el.setAttribute('data-parallax', ''));

  /* 3. Quote: split into words with preserved real space nodes */
  const quote = document.querySelector('.sanctuary-quote');
  if (quote) {
    $$('blockquote > span', quote).forEach((span) => {
      const words = span.textContent.trim().split(/\s+/);
      span.textContent = '';
      words.forEach((w, i) => {
        const s = document.createElement('span');
        s.className = 'w';
        s.style.setProperty('--w', i);
        s.textContent = w;
        span.appendChild(s);
        if (i < words.length - 1) span.appendChild(document.createTextNode(' '));
      });
    });
  }

  /* 4. One observer for all reveal-type elements */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        const ch = clipHosts.find((o) => o.host === e.target);
        if (ch) ch.img.classList.add('is-visible');
        if (e.target === quote) quote.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.concat(clips).forEach((el) => io.observe(el.tagName === 'IMG' ? (el.parentElement || el) : el));
    if (quote) io.observe(quote);
  } else {
    targets.concat(clips).forEach((el) => el.classList.add('is-visible'));
    clipHosts.forEach((o) => o.img.classList.add('is-visible'));
    if (quote) quote.classList.add('is-in');
  }

  /* 5. Hero cameo: start the slow float after its entrance */
  const cameo = document.querySelector('.portal-cameo');
  if (cameo) setTimeout(() => cameo.classList.add('m-live'), 2000);

  /* 6. Scroll: progress line, call bar, parallax (rAF-throttled) */
  const bar = document.createElement('div');
  bar.className = 'm-progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY, h = root.scrollHeight - window.innerHeight;
      bar.style.setProperty('--p', h > 0 ? Math.min(1, y / h).toFixed(4) : 0);
      root.classList.toggle('m-scrolled', y > 80);
      const vh = window.innerHeight;
      parallax.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const k = (r.top + r.height / 2 - vh / 2) / vh;       // -1..1
        el.style.setProperty('--py', (k * -22).toFixed(1) + 'px');
      });
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
