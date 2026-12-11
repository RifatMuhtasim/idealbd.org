# idealbd.org

Website for Ideal Kindergarten School (English and Bangla), built with React, Vite, TypeScript and Tailwind CSS, served by a Cloudflare Worker.

```bash
cd frontend
npm install
npm run dev
```

## Public website (`/`)

One page: Hero → About → Programs → Why us → Facilities → Daily routine → Gallery → Testimonials → Admission → FAQ → Contact. Every section lives in `frontend/src/components/` and reads its text from `frontend/src/data/content.ts`.

### Editing content

- **All visible text** is in `src/data/content.ts`, once in `en` and once in `bn`. TypeScript fails the build if a key is missing in either language.
- **School facts shared by both languages** (phone link, WhatsApp, Facebook, map pin, email) are in `SCHOOL` at the top of the same file.
- **TODO convention:** anything the school hasn't provided yet is an empty string, empty list or `null`, marked `TODO(school)`. The block that shows it stays hidden until it is filled in, so nothing made-up ever appears. Search for `TODO(school)` to find them all, or see the checklist in `CHANGES.md`.
- **Language:** `?lang=bn` or `?lang=en` in a link picks the language (used for search engines and sharing); otherwise the visitor's last choice, and Bangla for first-time visitors.

### Photos

Put photos in `frontend/public/images/` (for example `public/images/gallery/sports-day.jpg`), resized to about 1600 px on the long side and compressed (WebP or JPEG). Then add them in `content.ts` with their real size and alt text in each language:

```ts
heroImage: { src: '/images/school-front.jpg', width: 1600, height: 1200, alt: 'The front of the school building' },
gallery: { …, items: [{ src: '/images/gallery/sports-day.jpg', width: 1600, height: 1067, alt: 'Children at sports day' }] },
```

Until a photo is added, the hero and facility cards show the built-in illustrations. Only use photos the school owns and has permission to publish; never stock photos of other children.

### Logo and icons

The master logo is `frontend/brand/logo-source.svg`. After replacing it, rebuild every derived file (optimised `logo.svg`, the round `logo-mark` for the header, favicons, app icons):

```bash
cd frontend
node scripts/build-brand-assets.mjs
```

`public/og-image.png` (the link preview on Facebook and WhatsApp) is rendered from `scripts/og-image.html`; the command is at the top of that file.

### Design tokens

Colours, fonts and the type scale are in `src/index.css` (`@theme`). The brand colour `#8a8b9c` is `brand-500`; use `brand-700` or darker for text and for buttons with white text (AA contrast). Shared building blocks (`Section`, `SectionHeading`, `Button`, `Card`, `IconBadge`, `Badge`, `Reveal`) are in `src/components/ui/`. Icons come from `lucide-react`; fonts are self-hosted with `@fontsource` (Plus Jakarta Sans + Inter for English, Anek Bangla + Hind Siliguri for Bangla).

## Online admission (`/admission`)

Parents reach `/admission` by scanning `frontend/public/admission-qr.png`. The flow has 6 steps:

1. **Student details:** name, class (Play to Class 5), parent's mobile, optional photo.
2. **Hand-off:** "Please give the phone to your child", then a 3-2-1 countdown.
3. **Activity:** a silent 2-minute picture activity (8–10 questions, tap to answer, swipe up to skip).
4. **Results:** strengths, an AI 12-month learning roadmap and, if there is a photo, an AI "future poster". Both are rendered to shareable PNGs.
5. **Admission form:** prefilled, protected by Turnstile.
6. **Success:** a reference number such as `IKS-2026-00123`.

The browser never talks to OpenAI. A Cloudflare Worker in the same project serves `/api/*` and keeps the key server-side.

### Folder structure

```
frontend/
  wrangler.jsonc          Worker + static assets, D1 / R2 / Queue bindings, public vars
  migrations/             D1 schema (applied by CI before each deploy)
  shared/                 Code used by both browser and Worker: zod schemas, classes, skills,
                          BD phone normalizer, fallback roadmap template
  worker/                 Hono API
    index.ts              routes + queue consumer export
    routes/               session, photo, results, roadmap, poster, media, applications, config
    services/             openai, rate limits, Turnstile, reference numbers, IP hashing
    jobs/poster.ts        queue consumer that paints the poster
    config/professions.ts skill → profession mapping, labels, image prompt
  src/admission/
    AdmissionPage.tsx     stepper + steps (later steps are lazy-loaded)
    api.ts                typed API client (timeouts, retries, zod-validated responses)
    config/classes.ts     the 7 classes (id, icon, tint, typical age, activity mode), also used by the home page
    state/                reducer + context, persisted to sessionStorage
    steps/                one component per step, plus the cards they use
    test/                 activity runner, question bank, selection and scoring
    render/               canvas images (lazy): poster, roadmap, combined
  src/components/         public site sections; ui/ holds the shared building blocks
  src/pages/              HomePage, NotFound
  src/data/content.ts     all visible text and school details, English and Bangla
  src/brand.ts            logo file paths
  brand/logo-source.svg   master logo; scripts/build-brand-assets.mjs builds public/logo*.svg, icons
  public/                 logo, icons, og-image.png, admission-qr.png, robots.txt, sitemap.xml
```

### Local development

One-time setup:

```bash
cd frontend
npm install
cp .dev.vars.example .dev.vars        # local secrets (Turnstile test keys are already filled in)
npm run db:migrate:local              # creates the local D1 database in .wrangler/
```

Run the whole app (built site + API, with local D1, R2 and Queue simulated by `wrangler dev`):

```bash
npm run preview:worker                # builds, then serves http://localhost:8787
```

For hot reload while editing the UI, run the API and Vite side by side. Vite proxies `/api` to port 8787:

```bash
npm run build && npm run dev:api      # terminal 1: Worker on :8787 (needs ./dist to exist once)
npm run dev                           # terminal 2: Vite on :5173
```

Without `OPENAI_API_KEY` in `.dev.vars`, the roadmap uses the class template and the poster shows its friendly "try again" state. Add a key to test the AI paths.

After changing `wrangler.jsonc`, regenerate the Worker types with `npm run cf-typegen`.

### Deploying

Production is deployed by GitHub Actions on every push to `main` (`.github/workflows/deploy.yml`: lint, build, D1 migrations, deploy). To deploy by hand from `frontend/`:

```bash
npm run build && npx wrangler d1 migrations apply ADMISSIONS_DB --remote && npx wrangler deploy
```

### Cloudflare resources, secrets and bindings

Create these once (names must match `wrangler.jsonc`), then paste the D1 `database_id` into `wrangler.jsonc`:

```bash
npx wrangler d1 create iks-admissions
npx wrangler r2 bucket create iks-admission-media     # keep it private: no public bucket access
npx wrangler queues create iks-poster-jobs
```

| Binding / name | Kind | Purpose |
| --- | --- | --- |
| `ADMISSIONS_DB` | D1 | applications, rate-limit counters, reference counter |
| `ADMISSION_MEDIA` | R2 (private) | `photos/{id}.jpg`, `posters/{id}.jpg`, served only via `/api/media/...` |
| `POSTER_QUEUE` | Queue | poster jobs (consumer runs up to 15 min, unlike `waitUntil`'s 30 s) |
| `OPENAI_API_KEY` | secret | OpenAI key, Worker only |
| `TURNSTILE_SECRET_KEY` | secret | Turnstile server secret |
| `IP_HASH_SALT` | secret | any long random string; IPs are stored only as salted hashes |
| `APPLICATIONS_ADMIN_PASSWORD` | secret | shared password for the `/applications` management portal |
| `TURNSTILE_SITE_KEY` | var | Turnstile site key (public), sent to the browser by `GET /api/config` |
| `OPENAI_TEXT_MODEL`, `OPENAI_TEXT_REASONING_EFFORT` | var | roadmap model (default `gpt-6-luna`: fast enough for the 20 s limit; effort `none`) |
| `OPENAI_IMAGE_MODEL`, `OPENAI_IMAGE_QUALITY` | var | poster model (default `gpt-image-2.5-sunburst`, quality `high`) |
| `POSTER_DAILY_LIMIT` | var | cost guard: posters started per day across everyone (default 300) |

```bash
npx wrangler secret put OPENAI_API_KEY
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put IP_HASH_SALT
npx wrangler secret put APPLICATIONS_ADMIN_PASSWORD
```

The GitHub Actions token (`CLOUDFLARE_API_TOKEN`) needs Workers Scripts, D1, R2 and Queues edit permissions. `deploy.yml` runs lint and build, applies D1 migrations, then deploys.

**Reading applications** (staff portal at `/applications` and `/applications/:id`, protected by `APPLICATIONS_ADMIN_PASSWORD`):

- `POST /api/applications/auth` verifies the shared password and returns a short-lived HMAC-signed token.
- `GET /api/applications` and `GET /api/applications/:id` return paginated application lists and full student profiles.
- `GET /api/applications/:id/photo` and `GET /api/applications/:id/documents/:kind` stream or download private R2 files.

**Optional documents** (NID card, birth certificate, transfer certificate) are stored privately in the `iks-admission-media` R2 bucket under `documents/`, never behind a public URL. Their keys are in `doc_nid_key`, `doc_birth_certificate_key` and `doc_transfer_certificate_key`; download one with:

```bash
npx wrangler r2 object get "iks-admission-media/<key>" --remote --file <local-file>
```

### How to change things

- **Logo:** replace `frontend/brand/logo-source.svg` and run `node scripts/build-brand-assets.mjs` (see "Logo and icons" above).
- **School name, website, phone on the images:** `school.name`, `school.website` and `school.phone` in `src/data/content.ts` (both `en` and `bn`).
- **Admission flow text:** `src/data/content.ts` → `admissionFlow`. Every key exists in `en` and `bn`, and TypeScript fails the build if one is missing.
- **Question banks:** `src/admission/test/questionBank.ts`. One list per class. Option `a` is always the expected answer (options are shuffled per session). Each item needs a `skill` and English + Bangla text. The number of questions per session is `QUESTIONS_PER_SESSION` in `test/selectQuestions.ts`.
- **Skill → profession mapping:** `worker/config/professions.ts` (`SKILL_PROFESSIONS`, labels, and the attire used in the image prompt).
- **Fallback roadmap:** `shared/roadmapTemplate.ts` (three stages: Play/Nursery, Class 1–2, Class 3–5).
- **Limits:** sessions per IP per hour (`worker/routes/session.ts`), roadmap and poster attempts (`worker/routes/roadmap.ts`, `worker/routes/poster.ts`), activity length (`test/scoring.ts`).
