/* ==========================================================================
   Home Healthcare Medical Company (HNMC) — Vanilla JavaScript
   - Bilingual AR (RTL) / EN (LTR) switch with localStorage persistence
   - Luminous header state & accessible full-screen mobile drawer
   - Interactive Care Stage tabs on Home (full keyboard & ARIA support)
   - Purposeful scroll reveal & journey scroll progress spine
   - Honest contact form (WhatsApp message preparation + FORM_ENDPOINT hook)
   ========================================================================== */

(() => {
  'use strict';

  /**
   * Optional backend endpoint for the contact form.
   * Leave empty ('') for static WhatsApp message preparation mode.
   * Drop in a Formspree, Web3Forms, or Cloudflare Worker URL later to submit directly.
   */
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/info@hnmcksa.com';

  const WHATSAPP_NUMBER = '966557633222';
  const LANG_KEY = 'hnmc_lang';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const html = document.documentElement;
  const body = document.body;

  /* ------------------------------------------------------------------------
     1. Language Switch (AR RTL primary / EN LTR)
     ------------------------------------------------------------------------ */
  // Each language now lives on its own URL (Arabic at /, English at /en/),
  // so the page's own <html lang> decides which language is shown.
  function getSavedLang() {
    return html.lang === 'en' ? 'en' : 'ar';
  }

  function applyLanguage(lang) {
    const isEn = lang === 'en';
    html.lang = isEn ? 'en' : 'ar';
    html.dir = isEn ? 'ltr' : 'rtl';

    const titleAttr = isEn ? body.dataset.titleEn : body.dataset.titleAr;
    if (titleAttr) document.title = titleAttr;

    const descAttr = isEn ? body.dataset.descEn : body.dataset.descAr;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (descAttr && metaDesc) metaDesc.setAttribute('content', descAttr);

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.textContent = isEn ? el.dataset.en : el.dataset.ar;
    });

    document.querySelectorAll('[data-ph-ar][data-ph-en]').forEach((el) => {
      el.setAttribute('placeholder', isEn ? el.dataset.phEn : el.dataset.phAr);
    });

    document.querySelectorAll('[data-aria-ar][data-aria-en]').forEach((el) => {
      el.setAttribute('aria-label', isEn ? el.dataset.ariaEn : el.dataset.ariaAr);
    });

    document.querySelectorAll('[data-alt-ar][data-alt-en]').forEach((el) => {
      el.setAttribute('alt', isEn ? el.dataset.altEn : el.dataset.altAr);
    });

    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }

  applyLanguage(getSavedLang());

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = html.lang === 'ar' ? 'en' : 'ar';
      const alt = document.querySelector(`link[rel="alternate"][hreflang="${target}"]`);
      try { localStorage.setItem(LANG_KEY, target); } catch { /* ignore */ }
      if (alt) {
        const u = new URL(alt.href);
        window.location.assign(u.pathname + window.location.search + window.location.hash);
      } else {
        applyLanguage(target);
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. Luminous Header Scroll State & Accessible Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function updateHeader() {
    if (!header) return;
    header.classList.toggle(
      'is-solid',
      window.scrollY > 24 || (mobileDrawer && mobileDrawer.classList.contains('is-open'))
    );
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    body.style.overflow = open ? 'hidden' : '';
    updateHeader();
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. 3D Spatial Rotating Care Deck (Home Services Selector)
     ------------------------------------------------------------------------ */
  const careTabs = Array.from(document.querySelectorAll('[data-care-tab]'));
  const carePanels = Array.from(document.querySelectorAll('[data-care-panel]'));

  if (careTabs.length && carePanels.length) {
    function activateCareTab(idx, shouldFocus = false) {
      const total = carePanels.length;
      careTabs.forEach((tab, i) => {
        const active = i === idx;
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
      });
      carePanels.forEach((panel, i) => {
        const offset = (i - idx + total) % total;
        let pos = 'back';
        if (offset === 0) pos = 'active';
        else if (offset === 1) pos = 'next';
        else if (offset === 2) pos = 'after';
        panel.dataset.deckPos = pos;
        panel.setAttribute('aria-hidden', String(offset !== 0));
      });
      if (shouldFocus) careTabs[idx].focus();
    }

    careTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateCareTab(idx));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          activateCareTab((idx + 1) % careTabs.length, true);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          activateCareTab((idx - 1 + careTabs.length) % careTabs.length, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          activateCareTab(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          activateCareTab(careTabs.length - 1, true);
        }
      });
    });

    activateCareTab(0);
  }

  /* ------------------------------------------------------------------------
     4. Purposeful Scroll Reveals & Journey Spine Progress
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (!reducedMotion && 'IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const spineWrap = document.querySelector('[data-spine]');
  const spineFill = document.querySelector('[data-spine-fill]');
  if (spineWrap && spineFill) {
    if (reducedMotion) {
      spineFill.style.height = '100%';
    } else {
      let ticking = false;
      const updateSpine = () => {
        const vh = window.innerHeight;
        const rect = spineWrap.getBoundingClientRect();
        const total = rect.height - vh * 0.45;
        const passed = vh * 0.52 - rect.top;
        const pct = total > 0 ? Math.max(0, Math.min(100, (passed / total) * 100)) : 0;
        spineFill.style.height = `${pct.toFixed(1)}%`;
        ticking = false;
      };
      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            requestAnimationFrame(updateSpine);
            ticking = true;
          }
        },
        { passive: true }
      );
      updateSpine();
    }
  }

  /* ------------------------------------------------------------------------
     5. Services Page Sticky Jump Bar Highlight
     ------------------------------------------------------------------------ */
  const jumpLinks = document.querySelectorAll('.jump-bar a[href^="#"]');
  if (jumpLinks.length && 'IntersectionObserver' in window) {
    const sections = Array.from(jumpLinks)
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    const secObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            jumpLinks.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px' }
    );
    sections.forEach((s) => secObserver.observe(s));
  }

  /* ------------------------------------------------------------------------
     6. Honest Contact Form (WhatsApp Preparation + Optional FORM_ENDPOINT)
     ------------------------------------------------------------------------ */
  const form = document.getElementById('care-form');
  if (form) {
    const nameInput = document.getElementById('f-name');
    const phoneInput = document.getElementById('f-phone');
    const serviceSelect = document.getElementById('f-service');
    const detailsInput = document.getElementById('f-details');
    const outputBox = document.getElementById('form-output');
    const outputPre = document.getElementById('form-output-text');
    const outputTitle = document.getElementById('form-output-title');
    const waSendLink = document.getElementById('form-wa-send');
    const copyBtn = document.getElementById('form-copy');
    const copyStatus = document.getElementById('copy-status');

    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get('service');
    if (requestedService && serviceSelect) {
      const match = Array.from(serviceSelect.options).find((o) => o.value === requestedService);
      if (match) serviceSelect.value = requestedService;
    }

    function setError(input, msgAr, msgEn) {
      const errEl = document.getElementById(`${input.id}-err`);
      if (!errEl) return;
      if (msgAr) {
        input.setAttribute('aria-invalid', 'true');
        errEl.innerHTML = `<span class="t-ar">${msgAr}</span><span class="t-en">${msgEn}</span>`;
      } else {
        input.removeAttribute('aria-invalid');
        errEl.textContent = '';
      }
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const isEn = html.lang === 'en';
      let valid = true;

      const nameVal = nameInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const detailsVal = detailsInput.value.trim();
      const selectedOpt = serviceSelect.options[serviceSelect.selectedIndex];
      const serviceLabel = isEn
        ? (selectedOpt.dataset.en || selectedOpt.textContent)
        : (selectedOpt.dataset.ar || selectedOpt.textContent);

      if (nameVal.length < 2) {
        setError(nameInput, 'يرجى كتابة الاسم.', 'Please enter your name.');
        valid = false;
      } else {
        setError(nameInput, '', '');
      }

      if (phoneVal.replace(/\D/g, '').length < 9) {
        setError(phoneInput, 'يرجى إدخال رقم جوال صحيح.', 'Please enter a valid mobile number.');
        valid = false;
      } else {
        setError(phoneInput, '', '');
      }

      if (!valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const lines = isEn
        ? [
            'Hello Home Healthcare Medical Company,',
            `Name: ${nameVal}`,
            `Mobile: ${phoneVal}`,
            `Service requested: ${serviceLabel}`,
            detailsVal ? `Details: ${detailsVal}` : ''
          ].filter(Boolean)
        : [
            'السلام عليكم شركة الرعاية الصحية المنزلية الطبية،',
            `الاسم: ${nameVal}`,
            `رقم الجوال: ${phoneVal}`,
            `الخدمة المطلوبة: ${serviceLabel}`,
            detailsVal ? `نبذة عن الحالة: ${detailsVal}` : ''
          ].filter(Boolean);

      const messageText = lines.join('\n');

      if (FORM_ENDPOINT) {
        try {
          const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              name: nameVal,
              phone: phoneVal,
              service: serviceLabel,
              details: detailsVal,
              language: html.lang,
              _subject: 'طلب جديد من الموقع — ' + nameVal,
              _template: 'table',
              _captcha: 'false',
              _honey: (form.querySelector('[name="_honey"]') || {}).value || ''
            })
          });
          const out = await res.json().catch(() => ({}));
          if (!res.ok || out.success === 'false' || out.success === false) throw new Error('Request failed');
          outputTitle.innerHTML =
            '<span class="t-ar">تم استلام طلبكم بنجاح. سنتواصل معكم قريباً.</span>' +
            '<span class="t-en">Your request has been received. We will contact you shortly.</span>';
          outputPre.textContent = messageText;
          waSendLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
          outputBox.classList.add('is-visible');
          outputBox.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
          return;
        } catch {
          // Could not send: fall through to the WhatsApp fallback below
        }
      }

      outputTitle.innerHTML =
        '<span class="t-ar">تعذّر إرسال الطلب الآن. يمكنكم إرساله عبر واتساب بالضغط على الزر أدناه، أو الاتصال بنا على 055 763 3222.</span>' +
        '<span class="t-en">We could not send your request right now. You can send it via WhatsApp using the button below, or call us on 055 763 3222.</span>';
      outputPre.textContent = messageText;
      waSendLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
      outputBox.classList.add('is-visible');
      if (copyStatus) copyStatus.textContent = '';
      outputBox.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(outputPre.textContent);
          if (copyStatus) {
            copyStatus.innerHTML = '<span class="t-ar">تم النسخ</span><span class="t-en">Copied</span>';
          }
        } catch {
          if (copyStatus) {
            copyStatus.innerHTML = '<span class="t-ar">حددوا النص أعلاه للنسخ</span><span class="t-en">Select the text above to copy</span>';
          }
        }
      });
    }
  }
})();
