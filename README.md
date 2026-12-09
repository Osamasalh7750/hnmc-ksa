# HNMC Website — Rebuild Brief for Antigravity
# موقع شركة التمريض المنزلي الطبية — تعليمات إعادة البناء

**ملخص بالعربية:** هذا المجلد يحتوي نسخة الموقع السابقة. المطلوب: **هدم التصميم السابق بالكامل وبناء موقع جديد من الصفر** بتصميم احترافي في أوج قوته، يبدو كعمل مصمم بشري محترف وليس كقالب ذكاء اصطناعي. الموقع **ثابت (HTML + CSS + JS فقط)**. الصور تُجلب من الإنترنت (مصادر مرخصة) وتُحمَّل محلياً. النصوص المعتمدة في `CONTENT.md`.

---

## 0. Read first

1. `README.md` (this file) — the brief and the rules.
2. `CONTENT.md` — the ONLY approved copy (Arabic + English). Do not invent anything beyond it.
3. `reference/liked-design.html` — a design the client said "this style suits us". **Aesthetic reference only.** It contains facts that are WRONG and must NOT be copied (see Section 3).
4. The current site (`index.html`, `about.html`, `services.html`, `journey.html`, `faq.html`, `contact.html`, `privacy.html`, `styles.css`, `app.js`) — **this is the old design. Demolish it.** Reuse nothing of its layout, CSS or structure. You may reuse the *text* (it is also in `CONTENT.md`) and `assets/emblem.png` (the real company logo).
5. `assets/` — the company's own photos, usable only as fallback. Prefer better photography you source (Section 5).

## 1. The company

| | |
|---|---|
| Name (AR) | شركة التمريض المنزلي الطبية |
| Name (EN) | Home Medical Nursing Company |
| Business | Home healthcare and nursing — Riyadh, Saudi Arabia |
| Location | Riyadh, Laban District (الرياض، حي لبن) |
| Phone / WhatsApp | **055 763 3222** → `tel:+966557633222`, `https://wa.me/966557633222` |
| Email | info@hnmcksa.com |
| Domain | hnmcksa.com (hosted later on Cloudflare Pages) |
| Tagline | رعاية تليق بأحبابكم... في راحة منزلهم. / Expert care. The comfort of home. |
| Logo | `assets/emblem.png` (house + heart emblem, green, with a small red cross-heart) |

Brand colors (from the company profile): deep green, medical green, gold, ivory, white. Visual motifs in the company profile: arches, a house-and-heart emblem, calm cream/green/gold.

## 2. Why we are rebuilding (client feedback so far — do not repeat these mistakes)

- "It looks like AI made it." → avoid every AI-template tell: glassmorphism, glowing orbs, gradient text, pills and rounded cards everywhere, identical card grids, generic bento boxes, floating chips, emoji-style icons, meaningless animation.
- "This is a profile, not a website." → it must behave like a real company website: clear navigation, multiple pages, conversion paths, footer, SEO.
- "The font is unsuitable." → typography must be elegant and corporate. Client chose **Noto Kufi Arabic (headings) + Noto Sans Arabic (body)**. For English use a refined serif/sans pairing of your choice (Cormorant Garamond was used for English accents). Verify every weight actually loads.
- "I want it imaginative (خيالي)." → one distinctive, memorable concept — not a template with nicer colors.
- "Images must be beautiful and suitable." → real, warm, consistent photography; backgrounds are photos, not colored shapes or patterns.

## 3. Hard content rules (non-negotiable)

- **NO commercial-registration data anywhere** (no CR number, no unified number, no issue dates, no status). The reference file contains one — remove it.
- **Phone is 055 763 3222 only.** The reference file contains a different number (+966 56 252 7847) — that is wrong, do not use it.
- **Do not invent**: statistics ("100% qualified", "24/7", "+6 services"), "EST. 20xx", years of experience, patient counts, licenses, accreditations, partners, testimonials, reviews, awards, outcomes, guarantees, insurance, working hours, social accounts.
- Not an emergency service. Where relevant: "In an emergency call 997" (Saudi Red Crescent).
- No medical advice or promises. Neutral, compassionate, professional Arabic. Fix typos from the reference file (e.g. use **أحبابكم**, **نقيّم**).
- Contact form must be honest. Without a backend it must say it only *prepares a WhatsApp message*. Provide a single clearly marked `FORM_ENDPOINT` constant in `js/main.js` so a real endpoint (Formspree / Web3Forms / Cloudflare Worker) can be dropped in later. Never show fake "sent" success.

## 4. Design direction (the client's orders — you add your own expertise on top)

**Goal: peak quality.** The result must look like a premium, art-directed website made by a senior human designer for an established Saudi healthcare brand.

**Tone:** cinematic, calm, warm, trustworthy, premium. Restraint over decoration.

**Reference mood (what the client liked in `reference/liked-design.html`):** dark ink-green and warm cream sections alternating; big confident Arabic display type; small uppercase mono-style labels; thin gold rules; full-bleed photographs with dark overlays; a full-width image break with a single quote; an asymmetric cinematic services grid; subtle grain; subtle parallax. Take the *mood*, then go far beyond it — more refined, more original.

**Palette** (adjust if the logo demands it, keep it disciplined):
- Ink green `#07120F`, deep green `#0B2B26`/`#104E46`, medical green `#1E6F66`/`#1A7063`
- Gold `#C2A35C`–`#E3B04B` — a restrained accent only
- Ivory `#F3EEE3`/`#F5F2EA`, white, readable neutral grays

**Concept suggestion (use it, improve it, or replace it with something better):** *"A day at home"* — the page tells one day of care from morning light to evening light as the visitor scrolls; warm window-light photography, the background tone shifting subtly from dawn to dusk. The arch from the company profile is the recurring shape (image masks, section dividers) — used sparingly. The house-and-heart emblem can become a quiet motif.

**Layout rules:** no repetitive section layouts; vary rhythm (full-bleed, split, editorial, list, big type); generous white space; strong hierarchy; real grid; asymmetric where it earns its place; every section has a purpose.

**Motion:** purposeful and sparse — reveal on scroll, gentle parallax, image reveals, hover states, an optional scroll-driven moment. Respect `prefers-reduced-motion`. The site must look finished with animation off.

**Header/footer:** header transparent over hero → solid on scroll; AR/EN switch; "Request care" CTA; mobile full-screen menu. Footer with logo, short description, links, services, contact, privacy.

## 5. Images and video — YOU source them from the internet

Find, choose and download the images yourself, matched to your final design.

- Sources: Unsplash, Pexels, Pixabay, Wikimedia Commons (CC0/CC-BY only), or similar with clear licensing. No random web images, no watermarked/stock-preview images.
- **Subjects wanted:** a Saudi/Gulf home setting (modern majlis/living room, warm window light, Arabic architectural details); a nurse in a hijab and **consistent green/teal scrubs** caring for an elderly Saudi man in thobe/ghutra or an elderly woman; blood-pressure check, medication, wound care, walking assistance, hand-holding, family at home; a modern Riyadh villa at golden hour; calm detail shots (hands, tea, window light) for texture.
- Dignified, natural, unstaged. Elderly people shown with dignity, never helpless. No exaggerated smiles, no over-processed or obviously AI-generated imagery, no clinical/hospital-scary images, no visible third-party logos, minimal text in images.
- Keep one coherent photographic style (light, color temperature, grading) across the site; apply a consistent CSS/grade treatment if needed.
- Download and **host locally** in `assets/images/` — no hotlinking, no broken URLs. Convert to WebP (+ JPG fallback), responsive sizes (`srcset`), hero ≤ ~250 KB, others ≤ ~150 KB, `loading="lazy"` except the hero, explicit `width/height`, real Arabic `alt` text.
- Never put text over faces. Make sure Arabic RTL text sits where the image has quiet space.
- Optional hero **video** (stock, muted, looped, 10–15 s, ≤ 4 MB, poster + fallback image, off for reduced-motion/saver mode). Use only if it genuinely improves the site.
- Record every image/video: source URL, author, license → `CREDITS.md`.
- Existing company photos in `assets/` may be used where they are good; do not force them if better ones exist.

## 6. Technical requirements — STATIC SITE

- **Plain HTML + CSS + vanilla JavaScript only.** No framework, no build step, no npm, no backend. Open `index.html` or deploy the folder as-is (Cloudflare Pages).
- Suggested structure:
  ```
  index.html  about.html  services.html  journey.html  faq.html  contact.html  privacy.html
  (optional) individual service pages: services/<slug>.html
  css/  js/  assets/images/  assets/video/  assets/fonts (optional self-host)
  sitemap.xml  robots.txt  CREDITS.md  NOTES.md
  ```
- **Bilingual:** Arabic RTL primary + English LTR, working language switch, remembered choice, correct `lang`/`dir`, mirrored layout and icons, no mixed-up text. Design for Arabic first, not as a mirrored English layout.
- **Responsive, mobile-first:** test 375, 768, 1024, 1440. No horizontal overflow. Large tap targets. A sticky/easy contact action on mobile (call + WhatsApp).
- **Fonts:** Google Fonts allowed (preconnect + `display=swap`) or self-hosted. Noto Kufi Arabic + Noto Sans Arabic for Arabic.
- **SEO:** unique title + meta description per page, canonical `https://hnmcksa.com/…`, Open Graph/Twitter tags, JSON-LD `Organization` (real data only), semantic headings, descriptive alt text, `sitemap.xml`, `robots.txt`, Arabic and English metadata.
- **Accessibility:** WCAG AA contrast, visible focus, keyboard navigation, skip link, labelled form fields, accessible FAQ (`<details>` or ARIA), reduced-motion support.
- **Performance:** Lighthouse ≥ 90 on mobile for Performance/Accessibility/SEO/Best Practices as a target. Preload hero, no heavy libraries (a tiny scroll/animation helper is fine if justified).
- **Pages:** Home, About, Services, Care Journey, FAQ, Contact, Privacy. Add individual service pages only if they genuinely improve the experience. Every button and link must work; no dead ends.

## 7. Working method

1. Read everything above. Study `reference/liked-design.html` and the old site; list what must NOT survive.
2. Decide the concept, grid, type scale, spacing and motion language. Write a short `DESIGN.md` (colors with roles, type scale, spacing, components, motion).
3. Source and prepare images (Section 5).
4. Build the new site from scratch (delete the old CSS/JS/HTML; keep only text and the logo).
5. Test thoroughly: all pages, AR and EN, 4 breakpoints, console errors, broken links, overflow, forms, reduced-motion, Lighthouse. **Fix problems, do not just report them.**
6. Review critically as the client would: "Does this look AI-made?" "Is it a website or a profile?" "Is it imaginative?" "Are the fonts right?" Iterate until the answer is clearly good.

## 8. Deliverables

- The finished static website in this folder, ready to open or deploy.
- `CREDITS.md` — every media asset, source and license.
- `NOTES.md` — how to run/deploy, how to connect the contact form, and a list of missing company information (working hours, social accounts, detailed address, Google Maps link, real testimonials/licenses only if the company provides them).
- `DESIGN.md` — the design system you used.

**Final standard:** a beautiful, trustworthy, functional, fast, accessible, production-ready website — static HTML/CSS/JS — that a Saudi family would trust and a design professional would respect.
