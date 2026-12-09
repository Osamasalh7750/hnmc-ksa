# FIXES.md — Review findings (from the audit of the Antigravity rebuild)
# ملاحظات المراجعة — للتنفيذ بواسطة Antigravity

Audit scope: 7 pages × (375 / 768 / 1440 px) × (AR / EN). Technical result: **0 console errors, 0 broken images/links, 0 horizontal overflow, language switch clean, no forbidden data (CR number, wrong phone, invented stats), form is honest (WhatsApp-prepared, empty FORM_ENDPOINT).** Phone numbers display correctly in RTL.

The items below are **design/content** issues. Fix them without breaking anything above. A motion layer was added separately (`css/motion.css`, `js/motion.js`) — keep it, and adapt it if you change section markup.

## P1 — Must fix

1. **Image repetition.** The same photos are reused across the site:
   - blood-pressure photo: home hero, home services panel, services hero, services chapter 1, journey step 2
   - "consultation" photo: about hero + journey step 1
   Every page/section needs its own distinct image. Source more images (Section 5 of README.md) so that no photo appears twice on one page and hero images differ from the section images below them.
2. **Saudi/Gulf context is missing.** Current people are non-Saudi stock (Western elderly man without thobe/ghutra, mixed-ethnicity pairs in Western living rooms, jeans). README asked for: nurse in hijab with consistent teal/green scrubs, elderly Saudi man in thobe/ghutra or elderly woman, a modern Gulf majlis/home interior. Replace at minimum: home hero, about hero, services hero, journey step images. Keep one consistent photographic grade. Update `CREDITS.md`.
3. **Face cropped at the mouth** in the home "من نحن" arch image and about page (`.sanctuary-arch img`, `object-position`). Use an image where the face is not cut, or reposition (`object-position`) so the crop is deliberate (hands/stethoscope detail is fine, half a face is not).

## P2 — Should fix

4. **"Care journey" cards (home) and the 6-step list look templated.** Six identical cards with a top border. Vary the rhythm: e.g. a horizontal timeline with a drawn connecting line, or alternating large numerals/photos. The journey page spine is better — reuse that idea on the home page.
5. **Quote band is plain** (emblem + sentence on flat mist). Give it a full-bleed warm photograph with a dark teal overlay, or a subtle arch pattern, so it works as a cinematic break (as in the client's liked reference).
6. **Not yet "imaginative" (خيالي).** The design is clean but safe. Suggested concept to add on top: *a day at home* — as the visitor scrolls the home page, the section background shifts subtly from morning light (cool porcelain) to golden afternoon to evening teal, with the arch from the logo as the recurring shape. Keep it restrained; no glow orbs, no gradient text.
7. **Services page hero image is small** relative to the headline; give the hero more presence (larger arch, or full-bleed on desktop).

## P3 — Polish

8. Verify fonts load on a real browser (Noto Kufi Arabic headings, Noto Sans Arabic body). The audit sandbox could not load Google Fonts. If the client sees fallback fonts, self-host the WOFF2 files under `assets/fonts/`.
9. `Plus Jakarta Sans` is loaded for English UI text in addition to Cormorant Garamond — confirm it is actually used, otherwise drop it from the Google Fonts URL (performance).
10. Optional SEO: add `hreflang`-style handling or separate `/en/` pages later if English search traffic matters; currently a single URL toggles languages client-side.
11. Add a short Google Maps link / working hours only when the company supplies real data (see NOTES.md). Do not invent them.

## Motion layer (already added — do not remove)
- `css/motion.css` + `js/motion.js`, linked from all 7 pages after `style.css` / `main.js`.
- Hero entrance (staggered rise, arch image opens upward, arc lines draw, underline draws), scroll reveals with stagger, image clip reveals, gentle parallax, quote words fade in, heartbeat on the quote emblem, scroll progress line, call bar slides up on mobile, button arrow/shine hover, care-tab panel crossfade.
- Fully disabled under `prefers-reduced-motion`. Content is never left hidden if JS fails (hidden states are only added by JS).
