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

## Round 2 audit (after the Saudi imagery + self-hosted fonts update)
Technical: 0 errors, 0 broken images, 0 overflow, fonts load locally, no duplicate image within a page.

- **FIXED by reviewer:** `.k-line { overflow:hidden }` clipped the two dots under the final "ي" in the home H1 ("في" rendered as "فى"). Added padding/negative-margin compensation at the end of `css/motion.css`. Do not remove it; if you change the line-mask, re-check Arabic descenders/dots in every heading.
- **Images are AI-generated, but CREDITS.md calls them "bespoke art-directed visuals".** Say so plainly in CREDITS.md and NOTES.md ("AI-generated illustrative images") — the client must know, and must decide whether to keep them or replace them with real photos of the team before launch. Do not present generated people as real staff/patients anywhere in the copy.
- The generated images look glossy/uniform (same faces and lighting across pages) — this is the "looks AI-made" risk the client complained about. Prefer real licensed photography where possible; if keeping them, vary framing and add slight film grain/grade consistency.
- Mobile hero: the point-cloud canvas (`sanctuary3d.js`) overlaps the three hero pillars at 375 px and makes the small text hard to read. Hide or fade the canvas on narrow screens, or keep it away from text.
- The same `saudi-hero-nursing` image is used on 5 pages (home, services, journey, contact, privacy) — fine as a small thumbnail, but avoid it as a big visual twice on the same page flow.

## Round 3 — Client business corrections (FOR ANTIGRAVITY — NOT YET APPLIED)
Already applied by reviewer (do not redo): new hero narrative ("Healing feels different when you're home"), philosophy text, brand statement ("Professional care. Personal connection. The comfort of home."), quote band, and **all visible mentions of Riyadh removed** (service covers the whole Kingdom). Riyadh remains only in the invisible JSON-LD address; an `areaServed: Saudi Arabia` was added. A backup of the previous HTML is in `../hnmc-website_backup_before_msgs/`.

The client has now clarified the real business. These need content, imagery and structure changes — please implement:

1. **Service scope is the whole of Saudi Arabia** (not Riyadh). Keep copy national everywhere, including NOTES.md / CREDITS.md wording.
2. **It is not elderly-only. It is care for everyone.** Remove "elderly care" as the lead positioning (hero pillars, marquee strip, service list, about, FAQ, meta). Audiences to show: **children, patients recovering from illness, people with disabilities / wheelchair users ("مقعدين"), and older adults** — one among several.
3. **The work is home care after illness — not nursing.** The company name still says "Medical Nursing", but the service description should stop promising "nursing"/"التمريض" as the core offer. Reframe services around **home care** (رعاية منزلية): post-illness care, child care, care for people with illness, care for people who use wheelchairs, daily living support. Suggested service set (revise freely): 1) Post-illness recovery care 2) Child care 3) Care for patients with illness 4) Care for people with mobility disabilities / wheelchair users 5) Daily living support. Avoid medical claims (no diagnosis, no treatment promises). Review the legal wording with the client if "nursing" must remain because of the company name.
4. **Caregivers are Filipina, not Saudi.** Replace every image of a Saudi hijabi nurse with imagery consistent with the real team (Filipina caregivers), and update alt texts, CREDITS.md and any copy such as "كوادر نسائية سعودية / خصوصية البيت السعودي" so nothing implies Saudi staff. Patients/families can stay Saudi/Gulf. Keep images dignified; no text over faces; note clearly in CREDITS.md which images are AI-generated.
5. New imagery needed: children being cared for at home, a person using a wheelchair at home with a caregiver, post-illness recovery at home, mixed ages. One consistent photographic grade.
6. Update the FAQ, services page, journey page and NOTES.md to match points 2–4. Update `<title>`/meta descriptions accordingly.
7. Keep the contact form honest, the phone **055 763 3222**, no CR data, no invented stats.
