# Changes: professional bilingual redesign (v0.1.3)

Branch `v0.1.3.redesign`, built on `v0.1.2.prod_web` (logo and school details). Merging into `main` deploys both.

## What changed

### Design system
- **`src/index.css`**:
  - **Colour:** a full brand scale built on `#8a8b9c` (`brand-50` … `brand-950`). `brand` and `brand-dark` are kept as aliases.
  - **Neutrals and accents:** ink `#1d1e26`, surface `#fafafb`, one gold accent `#e0a93b`, danger `#c0392b`, and `leaf-700` for success buttons.
  - **Type scale:** `text-h1`, `text-h2`, `text-h3` and `eyebrow` utilities.
  - **Bangla:** lighter heading weights, line-height ≥ 1.35, no tracking and no capitals.
  - **Motion:** smooth scroll and scroll-in reveals only when reduced motion is off.
  - Removed: the yellow `cream` background and coral CTAs.
- **`src/fonts.css`** (new): self-hosted fonts.
  - English: Plus Jakarta Sans for headings, Inter for body text.
  - Bangla: Anek Bangla for headings, Hind Siliguri for body text.
  - The Google Fonts request is gone. `vite.config.ts` preloads Inter 400 and Jakarta 800.
- **`src/components/ui/`** (new): `Container`, `Section`, `SectionHeading`, `Button`/`ButtonLink`, `Card`, `IconBadge`, `Badge`, `Reveal`, `BrandIcons`. `SectionTitle.tsx` is deleted.
- **`src/assets/illustrations/`** (new): three original SVG illustrations (school, books, map). They stand in wherever a photo is missing.

### Brand assets
- **`brand/logo-source.svg`**: the master logo, moved out of `public/`.
- **`scripts/build-brand-assets.mjs`** (new) builds every derived file from it:
  - `public/logo.svg` (SVGO, 98 KB → 50 KB) and the old file name as a copy.
  - `logo-mark.svg` (just the round seal).
  - `logo-mark-48.webp` and `-96.webp` (2 KB and 6 KB, used in the header instead of the 98 KB SVG).
  - `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `logo-192.png`, `logo-512.png`.
- **`public/site.webmanifest`** (new).
- **`public/og-image.png`** (new): 1200×630 link preview with the name in both scripts, rendered from `scripts/og-image.html`.

### Content, language and SEO
- **`src/data/content.ts`**: restructured to match the new page.
  - **Removed:** every placeholder (fake phone, fake email, invented stats, made-up hours) and every emoji.
  - **Programs:** now the real ladder, Play, Nursery, Class 1–5, grouped into Early Years and Primary.
  - **New sections:** notice (Session 2027), principal, facilities, routine, gallery, testimonials, FAQ, contact, 404 and error text.
  - **Unknowns** are empty `TODO(school)` fields, and their blocks stay hidden (checklist below).
- **`src/i18n.tsx`**:
  - Language is chosen from `?lang=` first, then the saved choice, then the browser's language.
  - localStorage access is wrapped in try/catch.
  - The toggle keeps `?lang=` in the address bar in step.
- **`src/components/SeoManager.tsx`** (new): per-page and per-language description, Open Graph and Twitter text, `og:locale`, canonical and `hreflang` links.
- **`index.html`**:
  - theme colour `#5e5f70`, Open Graph and Twitter tags, canonical and hreflang links
  - `School`/`Preschool` JSON-LD: name in both languages, founded 1997, address, map pin, phone, Facebook, logo
  - `<noscript>` fallback, favicon set and manifest
- **`public/robots.txt`**, **`public/sitemap.xml`** (new): `/` and `/admission`, each with its `?lang=bn` alternate.
- **`FAQ.tsx`**: adds `FAQPage` JSON-LD while the section is on the page.

### Public site sections (`src/components/`)
- **Navbar**:
  - round seal logo, with the full name from `md` and a short name on phones
  - desktop links from `xl`, a menu panel below that
  - solid white header with a shadow once the page is scrolled
  - the current section is highlighted (`aria-current`)
  - the menu traps focus, closes on Esc and on navigation, locks page scroll, and ends with Apply and Call buttons
- **LangToggle**: a segmented control (`role="group"`, `aria-pressed`) with no inline font styles.
- **Hero**:
  - Session 2027 badge, a one-colour heading with a brand underline
  - "Apply online" and "Call the office" buttons, and a trust line (Est. 1997, location, Reg. No. 450)
  - the illustration (or a photo once supplied) with two floating info cards
  - a stats bar that shows only real figures; Bangla digits in Bangla
- **About**: the school's story, the registration number, mission and vision cards, and the principal's message (hidden until supplied).
- **Programs**:
  - 7 class cards in two groups, each with age, description and 3 points
  - "Apply for this class" links to `/admission?class=<id>`, which pre-selects that class
  - a coaching block, hidden until supplied
- **WhyUs** (replaces `Features.tsx`): a dark section with Lucide icons.
- **Facilities, DailyRoutine, Gallery, Testimonials** (new): each stays hidden while its content is empty. The Gallery lightbox supports arrow keys, Esc, a focus trap, and returns focus to the photo that opened it.
- **Admission**:
  - numbered timeline: vertical on phones, horizontal on desktop
  - a neutral QR card with the logo
  - "Start online admission" button for people already on their phone
  - a documents list, hidden until supplied
- **Contact**:
  - The fake form is gone; it only pretended to send.
  - Address, phone, WhatsApp and Facebook cards (hours and email appear once supplied), plus Call, WhatsApp and Facebook buttons.
  - The Google map loads only when the visitor presses "Show map", which keeps the page fast and free of Google cookies until then.
- **Footer**: four columns (school, quick links, classes, contact) on brand-950, Bangla digits in the © year, and a "Back to top" button.
- **ScrollManager**: honours reduced motion, clears the sticky header, and moves keyboard focus to the target heading.
- **App**:
  - skip-to-content link and `<main id="main">`
  - bilingual error page (`ErrorBoundary`)
  - bilingual 404 page (`pages/NotFound.tsx`, marked `noindex`) in place of the redirect to home
  - a Call · Apply bar on phones (home page only), which hides while the Admission section is on screen
- **Hooks** (`src/hooks/`): `useActiveSection`, `useScrolled`, `useInView`, `useDocumentTitle`; `useReducedMotion` moved here.

### Inner pages
- **New routes** (`src/App.tsx`): `/about`, `/contact`, `/classes` and one page per class at `/classes/:classId` (`play`, `nursery`, `class1` … `class5`). An unknown class id shows the 404 page.
- **`src/pages/AboutPage.tsx`**: page hero, the About section, stats (filled ones only), Why us, Facilities (hidden while empty) and a closing call to action.
- **`src/pages/ContactPage.tsx`**: page hero, the Contact section with the click-to-load map, and the FAQ.
- **`src/pages/ClassesPage.tsx`**: all seven classes, grouped into Early Years and Primary.
- **`src/pages/ClassPage.tsx`**: class name, age and stage, overview, what children learn, subjects, how we teach, how progress is checked, admission card (with the documents list once filled), previous/next class and "All classes".
- **"Programs" is now "Classes"**: `Programs.tsx` → `Classes.tsx`, `content.programs` → `content.classes`, section id `#classes`. The whole class card opens the class page; "Apply for this class" stays as a secondary link.
- **Navigation:** About, Classes and Contact in the header and footer now open their pages; the footer's class links open the class pages. The header highlights the current page.
- **New shared pieces:** `components/ui/PageHero.tsx` (breadcrumb, h1, subtitle) and `components/PageCta.tsx`.
- **Class page layout:** hero with an "At a glance" card (age, stage, number of subjects, assessment, admission status), numbered learning goals, subject cards with their own icons, "How we teach" steps, an admission card, and previous/next class cards. On phones the sticky Call · Apply bar appears on class pages too, with the class pre-selected.
- **About page:** a facts band (founded 1997, years of teaching, 7 classes, Reg. No. 450). **Contact page:** quick Call / WhatsApp / Map buttons in the hero; the duplicate section heading is hidden. **Classes page:** quick links to each class.
- **Closing call to action** (`PageCta`) is a card on white, so it no longer runs into the dark footer.
- **SEO:**
  - `src/seo/routes.ts` holds every page's title and description (English and Bangla); `useDocumentTitle(title, description)` applies them, including Open Graph and Twitter tags.
  - JSON-LD: `BreadcrumbList` on every inner page and `Course` on each class page (`src/seo/head.ts` → `useJsonLd`).
  - **Prerendered heads:** after `vite build`, the `iks-prerender-heads` plugin in `vite.config.ts` writes `dist/about.html`, `dist/classes/play.html`, etc., with that page's English title, description, canonical and hreflang. Cloudflare serves `/about` from `about.html`, so WhatsApp/Facebook previews and non-JS crawlers see the right page. Unknown paths still fall back to the SPA.
  - `public/sitemap.xml` lists the new pages in both languages.

### Admission flow (`src/admission/`): restyle only, no logic, state, API or Worker changes
- **Buttons:**
  - primary is brand-700 (was coral); success is `leaf-700` (white text passes AA)
  - all buttons are at least 48px tall and have a visible focus ring
- **Stepper**: solid brand progress bar; current step brand-700, completed steps green with a tick.
- **Inputs:** brand-500 focus ring, AA-red errors (`#c0392b`) with an alert icon.
- **Page background:** plain brand-50, no blurred blobs.
- **ClassCards**:
  - Lucide icons on soft tints
  - one card per row on Bangla phones, so names like "প্রথম শ্রেণি" never break
  - brand-500 ring when selected
- **Emoji replaced by Lucide icons** everywhere outside the children's activity (`test/*`): Handoff, Result, Strengths, Roadmap, Poster, Share, Success, Photo, Camera, Form, Turnstile and Notice. The reduced-motion confetti is now CSS shapes.
- **Share images** (`render/theme.ts`, `draw.ts`): new palette and fonts, and a brand-950 footer bar with a gold stripe. The logo keeps its real proportions.

### Performance work
- **Fonts:**
  - English pages load only Latin font files and Bangla pages only Bengali ones.
  - Bangla uses Hind Siliguri 400/600 and Anek Bangla 600, which cuts the Bangla page's fonts from about 600 KB to about 200 KB.
- **CSS:** 30 KB → 11 KB gzipped.
- **Language boot script:** a tiny inline script in `index.html` (added by `vite.config.ts`) sets `<html lang>` and preloads that language's fonts before the first paint. Before this, Bangla pages re-flowed after loading (layout shift 0.27).

## Verification (local production build served by `wrangler dev`, Dec 2026)
- `npm run build` and `npm run lint`: pass with no errors or warnings.
- **Lighthouse 12, mobile** (simulated slow 4G; scores are Performance / Accessibility / Best Practices / SEO):

  | Page | Scores | LCP | CLS | TBT |
  | --- | --- | --- | --- | --- |
  | `/?lang=en` | 93 / 100 / 100 / 100 | 2.9 s | 0 | 20 ms |
  | `/?lang=bn` | 92 / 100 / 100 / 100 | 3.3 s | 0 | 20 ms |
  | `/admission?lang=bn` | 89 / 100 / 100 / 100 | 3.7 s | 0.01 | – |

  **Not met:** the target was LCP < 2.5 s, and it is 2.9–3.3 s in this simulation. The page is rendered in the browser, so text appears only after the JavaScript runs. Pre-rendering the home page HTML at build time would be the next step to close that gap.
- **No horizontal overflow** at 320, 375, 768, 1024, 1280 and 1536 px, in both languages. The Bangla desktop navigation stays on one line at 1280 px.
- **Contrast:** all text and background pairs in the token set checked against WCAG AA (for example brand-700 on white is 6.3:1, danger on white 5.4:1, brand-200 on brand-950 10.9:1). Muted text was raised to `ink/70` (6:1).
- **Keyboard:**
  - the skip link is the first Tab stop
  - the menu traps focus, closes on Esc and returns focus to its button
  - FAQ items are `<details>`
  - every page has a single `h1`
  - 404 pages are `noindex`
- **Admission flow:** checked end to end in Bangla against the local API with Turnstile test keys and no OpenAI key.
  - `?class=class3` pre-selects Class 3.
  - The path runs from details through hand-off, activity and results (template roadmap and share image) to the form and success (`IKS-2026-00005`).
  - `/admission` and `public/admission-qr.png` are unchanged.
- **Screenshots:** in `docs/screenshots/`: the home page in English and Bangla (desktop 1440 px, mobile 390 px), and the admission first step.

## New dependencies
- `lucide-react`
- `@fontsource/plus-jakarta-sans`, `@fontsource/inter`, `@fontsource/anek-bangla`, `@fontsource/hind-siliguri`
- dev: `svgo`

## Database
No new migration. The contact form was replaced by direct Call, WhatsApp and Facebook buttons, so there is no `/api/contact` and nothing new to store.

## Content the school needs to provide (`TODO(school)` in `src/data/content.ts`)

Each item below is hidden on the site until it is filled in.

- [ ] **Photos**:
  - school front for the hero (`heroImage`)
  - gallery photos (`gallery.items`)
  - facility photos
  - Real photos only, with permission; no stock photos of children.
- [ ] **Principal's message**: name, title, photo and message (`about.principal`).
- [ ] **Real figures**: number of students, teachers, students per teacher (`stats.items`).
- [ ] **Email address** (`SCHOOL.email`).
- [ ] **Office or school hours** (`contact.hours`).
- [ ] **Fees note**: the FAQ answer currently says "please call the office" (`faq.items`).
- [ ] **Documents needed for admission** (`admission.documents`, and the FAQ answer).
- [ ] **Session 2027 admission deadline** (`notice.deadline`).
- [ ] **Facilities**: confirm and describe, e.g. classrooms, CCTV, play area, reading corner (`facilities.items`).
- [ ] **Daily routine**: timetable (`routine.items`).
- [ ] **Testimonials**: parent quotes, with permission (`testimonials.items`).
- [ ] **Coaching / after-school support**: title, description, points (`classes.coaching`).
- [ ] **Confirm the class pages** (`classes.classes`): description, overview, learning points and subjects for each class. They describe typical learning at each level of the Bangladesh primary curriculum.
- [ ] **Confirm how each stage is taught and assessed** (`classes.groups[].approach` and `.assessment`), shown on every class page.
- [ ] **Confirm the uniform and transport answers** in the FAQ, or provide details.

---

# Future Thinkers page and presentation (`/future-thinkers`)

**Two parts:**
- **`/future-thinkers`** is an ordinary page of the site (navbar and footer), reached from **Future Thinkers** in the footer's Quick links. It covers the problem, our approach and how the system works, a day in the life, the five pilot policies, research and measurement, benefits for parents, and the team. It has a **View the presentation** button, a "View slide N" link in each section, and a "Go to any slide" list of all 15 slides.
- **`/future-thinkers/presentation`** is the full-screen deck. Its **Back** button (top left) returns to the page.
  - **Slide 2, "At a glance"** (new, `OverviewSlide` / `OverviewLayout`): the whole pitch on one slide, in three cards: **The problem → Our solution → Admit your child to IKS: what they get**, plus an "Admission open for 2027" line. The benefits card opens with a highlighted box of three **school services from the school** (not the research files): arrival and leaving alerts by WhatsApp or SMS, results published online, and CCTV camera access for guardians. Below it are six short benefits summarised from the benefits slide and `whyUs` (titles only, to fit). The same three services are the first three of eight points on the **For parents** slide (slide 13, now four columns) and in the matching web page section; the note box there spans the full width.

Both are built from the same text (`slides.ts`), so they always say the same thing.

The deck is a 15-slide presentation for parents and directors: "Future Thinkers: The Next Einzo Project — Tablab Research × Ideal Kindergarten School". It is in English and Bangla. All text comes from the two research files in `frontend/src/future_thinkers/` (the research direction and the five-policy pilot design). The research has not started yet (baseline Jan–Feb 2027), so every slide describes plans and goals, never results. Items marked [Check] in the policy file are not used, and there are no IQ claims or invented numbers.

## Files
- **New, `src/future_thinkers/`**:
  - `slides.ts`: all slide text, typed as `Deck`, so a missing slide or field in either language fails `tsc`. Each fact has a code comment naming its source section.
  - `FutureThinkersPage.tsx`: the web page (lazy-loaded, inside the site `Layout`).
  - `outline.ts`: slide order, short slide names and the page/presentation paths.
  - `PresentationPage.tsx`: the deck.
    - `?slide=` is kept in the URL with `replaceState`. Invalid or out-of-range values are clamped, and `?lang=` is kept.
    - Keyboard: ←/→, PageUp/PageDown, Space/Shift+Space, Home/End, and F for full screen.
    - Swipe left or right; vertical scrolling is ignored.
    - On each change, focus moves to the new slide's heading, and an `aria-live` region announces it.
  - `components/`:
    - `SlideFrame`: the slide shell, `aria-roledescription="slide"`.
    - `DeckControls`: prev/next with a "3 / 15" counter, the Back link, the language toggle and the full-screen button.
    - `ProgressBar`.
    - `layouts.tsx`: cover, problem, statement, evidence + timeline, story, system diagram, policy, benefits, team, call to action.
    - `icons.ts`, `tints.ts`.
- **Layout**:
  - Landscape screens of at least 900×500 get a 1280×720 stage, scaled to fit.
  - Phones and portrait screens get one scrolling page per slide.
  - Layouts use container queries, so the scaled stage always gets the wide layout.
  - Checked at 1440×900, 1280×720, 390×844 and 360 px in both languages: no overflow.
- **`src/App.tsx`**: `/future-thinkers` is a normal page inside the `Layout`. `/future-thinkers/presentation` is rendered outside it (no navbar, footer or phone bar), with `SeoManager` and `ErrorBoundary`. Each is lazy-loaded as its own chunk.
- **`src/components/Footer.tsx`**: a **Future Thinkers** link in Quick links, which opens the page.
- **`src/seo/routes.ts`**, **`src/data/content.ts`** (`meta.futureThinkers*` and `meta.futureThinkersDeck*`): the build prerenders `dist/future-thinkers.html` and `dist/future-thinkers/presentation.html`, each with its own title and link preview.
- **`public/sitemap.xml`**: both paths, each with its `?lang=bn` alternate.
- **`src/index.css`**: `animate-slide-next` / `animate-slide-prev` (off with reduced motion).

## Open `TODO(research)` items (in `src/future_thinkers/slides.ts`)
- [ ] **Oral Check**: the research files don't describe this product piece. Its card shows one neutral line and a "Details coming" badge (`system.pieces`, en and bn).
- [ ] **Number of children and sections in the pilot** (`evidence.participants`): hidden until the school roll is known (pilot design §2.1, [Decide]).

## Decisions needed (school / Tablab)
- **Bangla copy**: the Bangla text was written for this deck. A native speaker at the school should review it, especially the policy names and the names of the team members.
- **Product names**: "Teacher Assistant", "Smart Grouping", "Progress Dashboard", "Answer Card Scanner" and "Oral Check" are not named in the research files. The first four are described from the files' shared-technology table (§2.6) and the exit-ticket workflow (§3.8).
- **Comparison groups**: the benefits slide says some classes or children keep today's teaching during the study year and get the best approach afterwards (the wait-list rule, §2.2). The school may want to explain this to parents in person as well.
- **Linking**: the page is linked from the footer only, not from the main menu. Add it to the menu if the school wants it more visible.
