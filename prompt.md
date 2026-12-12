You are a senior product designer and frontend engineer working on the bilingual (`en` and `bn`) **Future Thinkers** parent presentation (`/future-thinkers/presentation`) and companion page (`/future-thinkers`) for **Ideal Kindergarten School × Tablab Research** (React, TypeScript, Vite, Tailwind CSS, Lucide Icons).

### Objective
Audit, redesign, and refactor all 9 slides of the presentation deck so the UI/UX is clean, uncluttered, cohesive, and production-grade across both languages (`en` and `bn`), both on the scaled `1280×720` desktop stage and on mobile/portrait viewports.

---

### Global Engineering & Design Constraints
1. **Strict Bilingual Parity:** Keep `en` and `bn` completely synchronised in `src/future_thinkers/slides.ts` (`SlideTuple`). TypeScript must compile with zero errors (`npm run build` and `npm run lint`).
2. **Shared Data Integrity:** `FutureThinkersPage.tsx` consumes `slides.ts`. If you remove or reshape fields in `slides.ts`, update `layouts.tsx`, `GrowthWheel.tsx`, `FutureThinkersPage.tsx`, and `presentation_slides.md` together so nothing breaks.
3. **1280×720 Stage Discipline & Zero Overlap:** Every slide must fit comfortably within the `1280×720` stage without clipping, vertical scrolling inside the stage, or overlapping the persistent bottom footer (`Ideal Kindergarten School × Tablab Research`).
4. **Design System Consistency:** Use the existing Tailwind `@theme` tokens in `src/index.css` (`brand-*`, `ink`, `surface`, `leaf-*`, gold accent), self-hosted fonts (`Plus Jakarta Sans` / `Inter` for `en`; `Anek Bangla` / `Hind Siliguri` for `bn`), and `lucide-react` icons.
5. **Accessibility & Motion:** All new SVG/CSS animations must honour `prefers-reduced-motion: reduce` and preserve keyboard navigation, ARIA landmarks, and WCAG AA contrast.
6. **Factual & Pilot Accuracy:** Keep the 2027 pilot framing accurate (no fabricated results). For school services not yet confirmed as live (such as parent arrival/departure notifications and parent CCTV access), retain clear `Proposed` / `প্রস্তাবিত` status badges as defined in `slides.ts`.

---

### Phase 1: Design & Architecture Plan (Do This First)
Before editing code, inspect `src/future_thinkers/` (`slides.ts`, `outline.ts`, `PresentationPage.tsx`, `FutureThinkersPage.tsx`, `components/layouts.tsx`, `components/GrowthWheel.tsx`, `components/SlideFrame.tsx`) and output a concise architectural plan covering:
1. Updated TypeScript schema changes in `slides.ts` (removed/condensed fields and added services).
2. Visual hierarchy, spacing, and grid system upgrades across the `1280×720` stage to eliminate card overuse and visual noise.
3. Component architecture for the custom animated SVG visuals (Slide 1 Einzo Venn diagram & Slide 2 Classroom learning-pace visual), including reduced-motion fallbacks.
4. Impact on `FutureThinkersPage.tsx` and responsive mobile stacking.

Then proceed immediately to implement Phase 2.

---

### Phase 2: Slide-by-Slide Implementation Specification

#### Slide 1 (`cover` — The Promise)
- **Remove Card Clutter:** Remove the boxed card-grid system (the 4 bottom cards for School / Programme / Philosophy / Research Partner) and avoid trapping the right-side diagram inside a heavy bordered card box. Present brand/partner hierarchy using clean, borderless editorial typography and subtle dividers.
- **Upgrade the Einzo Diagram:** Redesign the `Einzo = Einstein × Picasso` Venn visual into a crisp, production-grade SVG diagram with refined geometry, balanced translucent gradients, sharp iconography, clear bilingual labels, and subtle ambient motion (disabled under `prefers-reduced-motion`).

#### Slide 2 (`problem` — The Classroom Challenge)
- **Upgrade the Classroom Visual + Add Animation:** Replace the current basic flat classroom illustration with a bespoke, production-grade animated SVG illustration depicting one teacher and multiple students learning at visibly different paces/needs (e.g., subtle animated thought/progress indicators, pacing pulses, or attention arcs that visually communicate the "one-size-fits-all" bottleneck—respecting `prefers-reduced-motion`).
- **Remove the Bottom Point Card:** Completely remove the `contrastTitle` / `contrastStages` 4-pill card ("From memorising to true thinking" / "মুখস্থ থেকে বোঝা, প্রয়োগ ও চিন্তার পথে") below the illustration from the UI (and clean up unused schema fields if no longer needed).

#### Slide 3 (`solution` — A Better Balance)
- **Condense "How the classroom loop stays human":** Significantly trim the text in the right-hand 3-step loop section (`Learn & Explore` → `Teachers Review` → `Teachers Plan Next Step`). Replace verbose paragraphs with crisp, scannable micro-copy (short title + 1 concise line per step) and polish the circular loop diagram so the whole right panel feels executive-ready.

#### Slide 4 (`fatherStory` — Sakib's Father's Story)
- **Rename Ayaan → Sakib:** Audit all copy across `slides.ts` (`en` and `bn`), `FutureThinkersPage.tsx`, and components to ensure **every** reference to `Ayaan` / `আয়ান` (including "Ayaan's Father" / "আয়ানের বাবা") is replaced with `Sakib` / `সাকিব` ("Sakib's Father" / "সাকিবের বাবা").
- **Reduce Whitespace & Tighten Layout:** Remove excessive vertical gaps and oversized padding inside/between the left comparison panel, right comparison panel, and bottom reflective quote callout. Use tighter, well-proportioned spacing so the comparison reads cleanly at a glance.

#### Slide 5 (`atomicStory` — Sakib's 1% Growth Wheel)
- **Rename Ayaan → Sakib:** Replace every remaining `Ayaan` / `আয়ান` reference (and any sample IDs such as `AYN-02` → `SKB-02` if rendered in `GrowthWheel.tsx` or `slides.ts`) with `Sakib` / `সাকিব`.
- **Remove Bottom Card Extra Text & Disclaimer:** Remove the extra bottom card text and the `"Learning philosophy — not a guaranteed daily rate"` (`"এটি একটি Learning Philosophy—প্রতিদিন 1% উন্নতির কোনো Guarantee নয়"`) badge/note from the bottom of Slide 5. Keep the wheel and its 5 step callouts clean and uncluttered.

#### Slide 6 (`pillars` — Five Learning Pillars)
- **Remove Class Badge Names:** Remove the grade/class range pill badges (e.g., `১ম–৫ম শ্রেণি`, `২য়–৫ম শ্রেণি`, `প্লে–৫ম শ্রেণি` / `Play–Class 5`) from the pillar cards.
- **Remove Extra Text:** Strip out secondary descriptive paragraphs and redundant example boxes on each pillar card. Keep each card focused on its icon/illustration, clear title, and one concise single-line takeaway.

#### Slide 7 (`schoolBenefits` — Why IKS)
- **Remove Leadership Section:** Completely remove the **"Programme & school leadership"** / **"School & Research Leadership"** section from Slide 7.
- **Trim Copy:** Reduce overall word count across the service/environment cards so the layout has strong breathing room and fast scannability.
- **Add Mobile Arrival & Departure Notifications:** Ensure Slide 7 clearly highlights the mobile notification system sent to parents' phones when their child arrives at school and leaves/returns from school (labeled accurately with its `Proposed` / `প্রস্তাবিত` status badge).
- **Add Parent CCTV Access:** Ensure Slide 7 clearly highlights authorised parent CC camera access so parents can check on their child's school environment (labeled accurately with its `Proposed` / `প্রস্তাবিত` status badge).

#### Slide 8 (`researchFaq` — Research & Trust)
- **Remove the Timeline UI:** Completely remove the bottom `IKS Pilot Evaluation Timeline` bar (`Baseline Assessment`, `Midline Review`, `Endline Assessment`, `Retention Check`) and its footnote text (which currently collides with the footer in the layout).
- **Trim Text & Polish Layout:** Condense the 4 research finding summaries and 4 parent assurance cards into crisp, high-impact 1–2 line statements. Ensure generous clearance above the slide footer and keep a single clean link/CTA to the full research page if appropriate.

#### Slide 9 (`cta` — Admission 2027)
- **Remove Extra Cards:** Remove the 3-step admission process cards (`Phone/Online Apply`, `Campus Visit`, `Admission Complete`) and any unnecessary secondary card clutter.
- **Enlarge the QR Code:** Make the QR code significantly larger and make it the unmistakable visual anchor on the right side so parents can easily scan it from across a room/projector.
- **Remove WhatsApp & Call Buttons:** Remove both the WhatsApp contact button and the phone Call button. Keep only the primary **`Apply Online`** CTA button and clean supporting admission/research metadata.

---

### Verification Steps (After Implementation)
1. Run `npm run build` and `npm run lint` to verify zero TypeScript, ESLint, or Vite bundling errors.
2. Verify all 9 slides in both `?lang=en` and `?lang=bn` on:
   - Desktop `1280×720` (and `1440×900`) — confirm zero vertical overflow, zero clipped text, and zero overlap with the deck footer.
   - Mobile `390×844` — confirm clean vertical stacking and zero horizontal overflow.
3. Confirm `grep -ri "ayaan\|আয়ান" src/` returns zero matches.
4. Summarise all modified files and any design trade-offs made.