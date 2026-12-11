# Upgrade Future Thinkers — Complete Presentation & Page Refactoring Prompt

You are a senior product designer, presentation strategist, education-marketing specialist, UX engineer, and React/TypeScript developer.

Your task is to refactor and upgrade the existing **Future Thinkers** presentation and information page into a polished, emotionally engaging, parent-facing admission presentation for **Ideal Kindergarten School (IKS)**.

The presentation must explain why the Future Thinkers programme matters, show how it works in a child's everyday classroom experience, establish trust with parents, and encourage families to apply for admission.

This is not an academic research presentation. It is a **school admission and parent-conversion presentation supported by credible research**.

The final result must feel like a premium education brand presentation—not a collection of ordinary website cards or a research report converted into slides.

---

# 1. Main Objective

Refactor the existing `/future-thinkers` experience into two connected experiences:

### A. Parent-facing presentation

Route:

`/future-thinkers/presentation`

Create a **9-slide presentation** in English and Bangla.

Its purpose is to help parents understand:

1. What problem Future Thinkers is trying to solve.
2. Why traditional memorisation-focused learning needs to evolve.
3. How Future Thinkers supports children's thinking, creativity, and understanding.
4. What a child's learning experience looks like.
5. What practical benefits parents can expect from IKS.
6. Why the programme is credible and how children's safety is protected.
7. How to apply for admission.

The presentation should lead parents through this emotional and logical journey:

**Attention → Problem → Promise → Emotion → Demonstration → Benefits → Trust → Admission**

### B. Detailed programme and research page

Route:

`/future-thinkers`

Keep this page as the deeper information resource.

It should contain:

- Five Pilot Policies.
- Research and policy references.
- Detailed methodology.
- AI responsibilities and limitations.
- 2027–2028 evaluation timeline.
- Evaluation design and comparison groups.
- Parent consent and child protection.
- Data privacy and security.
- Implementation limitations and risks.
- Detailed programme explanations.

Do not remove valuable research information simply because it is not appropriate for the presentation.

The presentation should link to this page when parents want more detail.

---

# 2. Brand Positioning and Message Hierarchy

Use the following brand hierarchy consistently.

### Primary school brand

**Ideal Kindergarten School (IKS)**

IKS is the school parents are considering for their children. It must be the primary brand in the presentation.

### Programme

**Future Thinkers**

Future Thinkers is the learning programme introduced at IKS.

### Learning philosophy

**Einzo = Einstein × Picasso**

A child who thinks like a scientist and creates like an artist.

Explain this concept visually and simply. Do not make it feel like an unrelated technology product.

### Research and technology partner

**Tablab Research**

Tablab Research supports the research, programme design, and technology infrastructure.

### Brand relationship

Present the relationship clearly:

- Ideal Kindergarten School: The school and learning environment.
- Future Thinkers: The educational programme.
- Einzo: The learning philosophy.
- Tablab Research: Research and technology partner.

Do not make Tablab Research look more important than the school in the admission presentation.

### Footer on all 9 slides

English:

`Ideal Kindergarten School × Tablab Research`

Bangla:

`আইডিয়াল কিন্ডারগার্টেন স্কুল × Tablab Research`

---

# 3. Important Content and Accuracy Rules

These rules take priority over marketing language or visual creativity.

### 3.1 Never invent information

Never invent:

- Student performance results.
- School statistics.
- Parent testimonials.
- Teacher qualifications.
- School facilities.
- Research findings.
- Pilot results.
- Photos of the actual school.
- Operational services that have not been confirmed.
- Admission conditions or policies.

If information is unavailable, use an explicit placeholder such as `TODO(school)` or omit the claim.

### 3.2 Distinguish existing services from planned features

Before displaying a school service, inspect the existing codebase and available school information.

Classify each feature as:

1. **Currently available:** The school already provides it.
2. **Confirmed for 2027:** The school has formally agreed to provide it.
3. **Planned or under development:** It is not yet available.
4. **Unconfirmed:** There is not enough information to make a claim.

Do not present planned or unconfirmed features as existing services.

This applies especially to:

- WhatsApp arrival and departure alerts.
- Guardian CCTV access.
- Online results.
- Teacher training.
- AI-assisted assessments.
- Offline scanning.
- Parent progress reports.
- Admission application services.

If a feature is planned, label it accurately.

### 3.3 Research honesty

The IKS pilot starts in 2027.

Never imply that Future Thinkers has already demonstrated improved student outcomes at IKS.

Clearly distinguish:

- Published research from other educational settings.
- The programme's proposed classroom approach.
- The future IKS pilot.
- Results that will only be available after evaluation.

Use wording such as:

`Built on published educational research. Evaluated through the IKS pilot starting in 2027.`

Do not claim that global research proves that the IKS programme itself works.

### 3.4 Statistical claims

Before displaying a statistic:

- Find its original source in the project research documents.
- Verify the year, population, grade, country, and measurement.
- Preserve the original meaning.
- Include a short citation or source note.
- Do not turn a qualified finding into a universal statement.

For example, do not use a Grade 3 mathematics statistic to imply that all Bangladeshi children are behind.

If a statistic cannot be verified, remove it from the slide and use a qualitative explanation instead.

### 3.5 Avoid exaggerated marketing claims

Do not use claims such as:

- Zero Screen Addiction.
- Guaranteed 1% daily improvement.
- Every child becomes a genius.
- AI understands every child perfectly.
- Guaranteed academic success.
- No need for private tutors.
- Every learning gap is detected instantly.

Use realistic alternatives:

- Screen-light, teacher-led learning.
- Small steps towards steady progress.
- Learning support matched to children's needs.
- AI-assisted insights reviewed by teachers.
- More opportunities for individual attention.

---

# 4. Presentation Storytelling Strategy

The presentation must feel like one connected story, not nine unrelated slides.

Use three storytelling elements throughout the deck:

### Element 1: A parent's question

Introduce the concern of a parent who wants their child to be prepared for a changing world.

The central question:

**"The world has changed so much. Shouldn't the way our children learn evolve too?"**

Use this question to introduce the need for a balanced approach to education.

Do not suggest that books, teachers, examinations, or traditional learning are worthless.

The message is that children need foundational knowledge as well as opportunities to think, explore, question, and create.

### Element 2: Ayaan's learning journey

Ayaan is the central illustrative child throughout the presentation.

Use the same character consistently in the visual storytelling.

Ayaan represents how a child might experience the Future Thinkers approach.

Important:

- Clearly label Ayaan as an illustrative fictional example.
- Do not present his story as an actual student's testimonial.
- Do not imply that the IKS pilot has already produced this outcome.
- Do not use his story as evidence of programme effectiveness.

### Element 3: The 1% philosophy

Use the idea of small, consistent improvements.

Explain that learning is a continuous process, not something that happens only before examinations.

The 1% growth visual is an illustration of the philosophy—not a measured result, mathematical prediction, or guaranteed improvement rate.

Keep this distinction visible.

---

# 5. The New 9-Slide Architecture

Implement the following exact 9-slide structure.

Every slide must contain complete English and natural Bangla content.

Do not add slides or return to the previous 15-slide structure.

## Slide 1 — Cover: The Promise

Layout: `cover`

Purpose: Establish the school, programme, and central learning philosophy.

English content:

**Eyebrow:**

`Admission Open 2027 · Play to Class 5`

**Title:**

`Future Thinkers: The Next Einzo Project`

**Tagline:**

`Einzo = Einstein × Picasso`

**Subtitle:**

`Give your child a mind that thinks like a scientist and creates like an artist.`

**Partner line:**

`Presented at Ideal Kindergarten School · In partnership with Tablab Research`

Bangla content must communicate the same message naturally to Bangladeshi parents. Do not translate word-for-word if a more natural expression works better.

Visual direction:

- Premium education presentation.
- Large, memorable typography.
- A visually interesting Einstein × Picasso concept.
- Two overlapping circles:
  - Thinks like a scientist.
  - Creates like an artist.
  - Centre: Einzo.
- A child-focused visual identity.
- Optional real IKS school photograph using `TODO(school)`.

The cover must immediately communicate that this is about children's education, not an AI software product.

## Slide 2 — The Problem: The Classroom Challenge

Layout: `problem`

Purpose: Help parents recognise the problem without making them feel that their child's school or teacher is being attacked.

English title:

`Every child is different. But every child doesn't learn in the same way.`

Present three visual problem cards.

### Card 1 — Limited individual attention

Suggested message:

`In a large classroom, it can be difficult for one teacher to understand every child's learning needs every day.`

If using the existing 40–60 student class-size claim, verify it against the project's research and clearly qualify the source.

### Card 2 — Different learning levels

Suggested message:

`Some children understand quickly. Others need more time, practice, or a different explanation.`

If using the existing NSA mathematics statistic, verify the original source, year, grade, and exact finding before displaying it.

### Card 3 — Memorising versus understanding

Suggested message:

`Remembering an answer is not the same as understanding why it works.`

Show the difference between:

- Memorising an answer.
- Understanding a concept.
- Applying knowledge.
- Asking a question.

Bottom message:

`Children need more than answers. They need opportunities to understand, explore, and think.`

Visual direction:

- One dominant classroom illustration.
- Three simple supporting cards.
- Avoid overcrowding the slide with policy numbers or academic citations.
- Avoid blaming teachers.

## Slide 3 — Our Philosophy: A Better Balance

Layout: `solution`

Purpose: Explain the Future Thinkers approach in one memorable visual.

English title:

`Smart support for teachers. More thinking, playing, and creating for children.`

Show three principles:

1. **Paper First, Screen-Light Learning**

   Children learn through printed activities, physical materials, conversation, and hands-on experiences.

2. **Teacher Always in Charge**

   Teachers guide learning, review AI-assisted suggestions, and decide what happens next.

3. **Every Child Has a Next Step**

   Activities and feedback can help teachers identify where children may need further support.

Show a clean three-step process:

**Step 1 — Learn and Explore**

Children work on paper, play, ask questions, and participate in activities.

**Step 2 — Teacher Reviews Learning**

The teacher may use programme tools to review children's work and identify possible learning gaps.

**Step 3 — Personal Next Step**

The teacher plans suitable practice, feedback, or group activities.

Important:

- Do not claim that a two-minute scan is possible unless it has been measured and confirmed.
- Do not show AI independently making educational decisions.
- Do not suggest that children must use smartphones or personal devices.
- Keep the teacher as the central decision-maker.

Visual direction:

A large, simple circular process diagram.

Use a combination of printed worksheets, hands-on classroom learning, teacher guidance, and a subtle digital support element.

## Slide 4 — A Father's Question: Why Change?

Layout: `fatherStory`

Purpose: Create an emotional connection with parents.

English title:

`The world has changed. Shouldn't learning evolve too?`

Use a two-panel visual comparison.

### Left panel — Yesterday

Show a nostalgic classroom environment:

- Textbooks.
- Blackboard.
- Memorising.
- Copying notes.
- Teacher-led lessons.

Caption:

`A familiar way of learning for many parents.`

Do not imply that all traditional education was bad.

### Right panel — Today

Show the changing world:

- Smartphones.
- Computers.
- Artificial intelligence.
- New kinds of work.
- Rapidly changing knowledge.

Caption:

`Children are growing up in a very different world.`

Central parent question:

`"Everything around us has changed. How can we prepare our children for tomorrow while teaching them only to remember yesterday's answers?"`

Bottom bridge:

`A fair question. Our answer begins with how a child learns every day.`

Visual direction:

- Two-panel generational contrast.
- Strong emotional but professional art direction.
- A parent and child can appear in the composition.
- Avoid excessive text.
- Use the same visual world as the cover.

Do not invent a real parent testimonial. If this is a fictional narrative device, present it as an illustrative parent question rather than a documented quotation from an actual IKS parent.

## Slide 5 — Meet Ayaan: Small Steps, Meaningful Growth

Layout: `atomicStory`

Purpose: Demonstrate the programme through a relatable child's learning experience.

English title:

`Meet Ayaan: Every small step matters.`

Subtitle:

`A simple example of how consistent feedback can support a child's learning journey.`

Label the story:

`Illustrative example · Not an actual student result`

Show four connected stages.

### Stage 1 — Try

Ayaan solves a few short mathematics questions on paper.

No pressure to achieve a perfect score.

### Stage 2 — Understand

His teacher reviews the work and notices that he understands tens but needs more practice with ones.

If AI-assisted review is shown, make it clear that AI provides a suggestion and the teacher verifies it.

### Stage 3 — Practise

The teacher gives Ayaan a suitable activity and supportive feedback.

Example feedback:

`You counted the tens correctly! Next, let's check the ones together.`

### Stage 4 — Grow

Ayaan receives more opportunities to practise, ask questions, and build confidence.

Do not show a guaranteed academic transformation.

### Visualisation

Create a custom SVG chart:

- Old approach: last-minute cramming and forgetting.
- Future Thinkers philosophy: small, consistent learning steps.

The chart must be labelled as an illustrative concept, not actual IKS data.

Include a printed feedback-slip mockup.

Use the same Ayaan character from earlier storytelling.

### Honest footnote

`The 1% idea represents our philosophy of small, consistent progress. It is not a guaranteed daily improvement rate or examination result.`

Visual direction:

This is one of the most important slides.

Make it emotional, warm, and memorable.

The parent should be able to understand the entire programme through Ayaan's story.

Avoid excessive technical diagrams.

## Slide 6 — Five Pillars: How Future Thinkers Works

Layout: `pillars`

Purpose: Explain the five educational pillars.

English title:

`Five ways to help children become Future Thinkers`

Use five visually consistent cards.

Each card must have:

- A distinctive Lucide icon.
- A short title.
- Eligible class range.
- One concise benefit.
- A small illustrative visual where appropriate.

### Pillar 1 — Real-Time Check-Ins

Classes: `Class 1–5`

Description:

`Regular short activities help teachers notice learning gaps before examination time.`

### Pillar 2 — Own-Pace Practice

Classes: `Class 2–5`

Description:

`Children receive practice suited to their current understanding and learning needs.`

### Pillar 3 — Learning Through Play

Classes: `Play–Class 1`

Description:

`Children explore counting, sounds, patterns, and focus through enjoyable hands-on activities.`

### Pillar 4 — Creativity and Arts

Classes: `Class 1–5`

Description:

`Children develop original ideas through drawing, storytelling, making, and creative challenges.`

### Pillar 5 — Asking Good Questions

Classes: `Class 2–5`

Description:

`Children practise asking why, how, and what-if questions through guided exploration.`

Use locally meaningful examples:

- A talking rickshaw.
- A new Sundarbans animal.
- A boat that can do something unusual.
- A new use for a gamchha.
- Why a boat floats while a stone sinks.

Do not make all five pillars look like technology features.

They are educational practices supported by teachers.

Visual direction:

- Responsive five-card grid.
- Strong visual differentiation between pillars.
- Simple icons and short text.
- Use illustrations to make each pillar understandable at a glance.
- Avoid dense research details on this slide.

## Slide 7 — Why Ideal Kindergarten School?

Layout: `schoolBenefits`

Purpose: Connect the Future Thinkers programme with practical school and parent benefits.

English title:

`Peace of mind for parents. Care and support for every child.`

Divide the slide into two clear sections.

### Section A — Parent communication and school services

Only show services verified as currently available or formally confirmed for 2027.

Potential items:

- WhatsApp or SMS arrival and departure alerts.
- Guardian CCTV access.
- Online results portal.
- Parent communication and progress updates.

If the service is not confirmed, use a clearly labelled planned-feature treatment or omit it.

### Section B — Learning environment

Potential items:

- Teacher-guided learning.
- Opportunities for individual attention.
- Learning through play.
- Creativity and questioning.
- Screen-light classroom activities.
- Teacher development and programme support.

Only claim that teachers have been trained by Tablab Research if that training has actually occurred. Otherwise use accurate future-facing language.

### Leadership information

If the existing school and programme information confirms the names, include a clean, secondary leadership strip:

- IKS Director: Mohammed Arosh Ali.
- Principal Investigator: Khandokar Rifat Muhtasim.
- Co-Investigators: Rupak Kanti Deb and MD Azizul Hakim Rahi.

Verify names and titles against existing project data before rendering them.

### Visual direction

- Show a realistic parent-facing school environment.
- Use a phone mockup only to demonstrate a confirmed service.
- Optional real IKS photographs and parent testimonials must use `TODO(school)` fields.
- Do not fabricate a school campus or real parent testimonial.

## Slide 8 — Trust, Research, and Parent Questions

Layout: `researchFaq`

Purpose: Build credibility without turning the presentation into a research paper.

English title:

`Built on research. Designed around children.`

Subtitle:

`The IKS pilot begins in 2027. Its progress will be evaluated transparently.`

### Left section — Research foundation

Present four concise research findings with short citations.

1. **Feedback Supports Learning**

   Explain how timely, useful feedback can help children understand and improve.

   Reference: Black & Wiliam (1998).

2. **Learning at the Right Level**

   Explain how matching learning activities to a child's current level can support learning.

   References: Muralidharan, Singh & Ganimian (2019); Banerjee, Duflo et al. (2017).

3. **Small, Regular Practice**

   Explain how distributed practice and low-stakes retrieval can support longer-term learning.

   Reference: Dunlosky et al. (2013).

4. **Guided Play and Questioning**

   Explain how guided play and thoughtful questions can support early learning and curiosity.

   References: Skene et al. (2022); Rosenshine, Meister & Chapman (1996).

Important:

- Verify all references and findings against the research documents.
- Do not exaggerate effect sizes.
- Do not imply that a study from another country is direct proof of IKS results.
- Use short, readable source notes.
- Link to the detailed research page for full references.

### Right section — Parent assurances

Present four short assurances.

1. **Curriculum**

   Explain the relationship between the programme and the school's formal curriculum.

   Only claim full NCTB syllabus coverage after confirmation from IKS.

2. **Teacher Guidance**

   Teachers remain responsible for classroom decisions and children's learning.

3. **Screen-Light Learning**

   The programme prioritises paper, physical activities, conversation, and teacher-led learning.

4. **Child Privacy and Consent**

   Children's participation and information are protected through clear consent and privacy practices.

Do not promise absolute security or confidentiality without explaining the actual safeguards.

### Small evaluation timeline

Show the high-level 2027–2028 evaluation stages:

- Baseline: January–February 2027.
- Midline: June–July 2027.
- Endline: September–November 2027.
- Retention: December 2027–February 2028.

Verify these dates against the current evaluation plan.

Do not imply that every pilot policy follows exactly the same schedule. Detailed policy timelines remain on the research page.

### Visual direction

- Two-column layout.
- Research findings on the left.
- Parent assurances on the right.
- A small timeline at the bottom.
- Keep citations readable but secondary.
- Avoid dense academic tables.

## Slide 9 — Admission: Give Your Child a Future Thinker Start

Layout: `cta`

Purpose: Convert parent interest into an admission enquiry or application.

English title:

`Admission Open: Play to Class 5`

Headline:

`Give your child a Future Thinker start in 2027.`

Show a simple three-step admission process:

1. `Call or Apply Online`
2. `Visit the Campus`
3. `Complete Admission`

Only promise a friendly child interaction or no-test admission process if the school has confirmed it.

### Primary CTA

`Apply Online`

Destination:

`/admission`

### Secondary CTA

`Contact the School`

Use the verified WhatsApp or telephone destination.

### Contact details

Reuse the existing `SCHOOL` constants from:

`src/data/content.ts`

Do not hardcode duplicate contact information.

### QR card

Use the existing `/admission-qr.png` asset if it exists and points to the correct admission page.

English:

`Scan to Apply`

Bangla:

`স্ক্যান করে আবেদন করুন`

### Closing message

End with a warm, child-centred statement.

Example:

`Every child has a unique way of learning. Let's help them discover it.`

The final slide should make the next action obvious.

---

# 6. English and Bangla Content Requirements

Support both:

- `?lang=en`
- `?lang=bn`

Every slide must have complete content in both languages.

### Bangla localisation

Do not translate English word-for-word.

Write natural, parent-friendly Bangla for families in Bangladesh.

Requirements:

- Use familiar educational language.
- Avoid unnecessarily technical English terms.
- Maintain the emotional meaning of the English version.
- Use consistent Bangla numerals or English numerals throughout the interface.
- Keep sentences concise.
- Use appropriate Bangla line-height.
- Do not apply letter-spacing or uppercase transformations to Bangla text.
- Use lighter heading weights where appropriate.
- Set Bangla line-height to at least `1.35`.
- Check wrapping carefully for long Bangla words and phrases.

Do not leave any English-only field in the Bangla version.

The TypeScript structure must make missing translations difficult to introduce.

---

# 7. Visual Design and Art Direction

The presentation must feel like a premium education brand presentation.

Avoid the appearance of a generic SaaS dashboard.

### Overall visual direction

Use a combination of:

- Modern editorial presentation design.
- Premium education branding.
- Warm, human-centred illustrations.
- Clear typography.
- Strong visual storytelling.
- Subtle depth and layering.
- Consistent visual identity.

### Brand colours

Use the existing design tokens from `src/index.css`.

Preserve:

- `brand-50` through `brand-950`.
- Brand primary colours.
- `ink: #1d1e26`.
- `surface: #fafafb`.
- Gold: `#e0a93b`.
- `leaf-700` for appropriate WhatsApp or success UI.

Use `brand-700` or darker for text and controls requiring strong contrast.

Do not introduce a completely unrelated colour palette.

### Typography

Use the existing project fonts and typography system.

Requirements:

- Large, confident slide titles.
- Clear distinction between title, subtitle, body, and footnotes.
- Avoid excessively small body text.
- Use a readable line length.
- Keep English and Bangla typography visually balanced.
- Never sacrifice readability to fit too much content.

### Visual hierarchy

Every slide should have:

1. One main message.
2. One dominant visual.
3. A small number of supporting points.
4. Consistent branding and footer.

Do not use five equally dominant elements on every slide.

### Illustration consistency

Use one consistent visual style throughout the presentation.

Ayaan must look like the same child across relevant slides.

The illustrations should feel appropriate for a primary-school environment in Bangladesh.

Do not use random stock-photo styles mixed with unrelated 3D illustrations and flat icons.

### Images and school assets

Inspect the existing assets before creating replacements.

Use real school images only when they are actually available and approved.

Use `TODO(school)` fields for optional:

- Campus photographs.
- Classroom photographs.
- Teacher photographs.
- Real parent testimonials.

If those fields are empty, use a polished illustration or hide the optional section cleanly.

Do not fabricate a real IKS campus or real people.

---

# 8. Slide Architecture and TypeScript Requirements

Inspect the existing codebase before changing files.

Understand the current types, routes, component architecture, language handling, navigation, and design tokens.

Do not blindly overwrite working code.

### Files to inspect and update where necessary

- `frontend/src/future_thinkers/slides.ts`
- `frontend/src/future_thinkers/outline.ts`
- `frontend/src/future_thinkers/components/layouts.tsx`
- `frontend/src/future_thinkers/components/SlideFrame.tsx`
- `frontend/src/future_thinkers/components/DeckControls.tsx`
- `frontend/src/future_thinkers/components/ProgressBar.tsx`
- `frontend/src/future_thinkers/PresentationPage.tsx`
- `frontend/src/future_thinkers/FutureThinkersPage.tsx`
- `frontend/src/index.css`
- `frontend/src/data/content.ts`

Inspect any additional files that are necessary to understand the existing routing, types, shared components, or tests.

### Slide data

Create a strongly typed discriminated union for exactly these nine slide types:

1. `cover`
2. `problem`
3. `solution`
4. `fatherStory`
5. `atomicStory`
6. `pillars`
7. `schoolBenefits`
8. `researchFaq`
9. `cta`

Use a consistent structure for English and Bangla content.

The TypeScript types must ensure that required fields exist in both languages.

Do not use loosely typed objects or `any` to avoid type errors.

### Outline

Generate the presentation outline dynamically from `slides.ts`.

Do not maintain a second hardcoded slide count.

The displayed slide count must always be derived from:

`slides.length`

### Layout components

Implement reusable layouts for the nine slide types.

Avoid creating nine completely independent components with duplicated markup.

Use shared components for:

- Slide headings.
- Eyebrow labels.
- Supporting cards.
- Section labels.
- Footer.
- Illustration containers.
- Source notes.
- CTA elements.

Keep each slide layout visually distinct while maintaining a consistent design system.

### Icon requirements

Use `lucide-react` icons only.

Do not use emojis as interface icons.

Choose icons that have a clear educational meaning.

---

# 9. Presentation Navigation and Interaction

Preserve and improve the existing presentation functionality.

Required functionality:

- Previous and next slide buttons.
- Keyboard navigation.
- `←` and `→` arrow keys.
- `PageUp` and `PageDown`.
- `Space` for next slide.
- `Home` and `End`.
- `F` for fullscreen, where supported.
- Swipe navigation on touch devices.
- Clickable slide indicators or slide-jump navigation.
- Display current slide number, total slides, and slide title.
- URL synchronisation using `?slide=`.
- Language synchronisation using `?lang=`.
- Preserve unrelated URL parameters.
- Clamp invalid slide numbers to valid values.
- Accessible slide announcements.
- Correct focus handling after navigation.

The presentation should work without a mouse.

Use semantic buttons and accessible labels.

Do not allow navigation controls to obscure slide content.

---

# 10. Animation and Motion Design

Use lightweight CSS animations.

Do not add large animation dependencies unless the existing project already uses them and they are necessary.

### Slide transitions

Use directional transitions:

- `animate-slide-next`
- `animate-slide-prev`

Target duration:

Approximately `320ms`.

Use a smooth easing curve such as:

`cubic-bezier(0.22, 1, 0.36, 1)`

### Staggered content animation

Cards and supporting content can fade and move slightly upward when a slide becomes active.

Use small stagger delays such as:

- 60ms
- 120ms
- 180ms
- 240ms

Keep motion subtle.

### Slide-specific animations

Slide 1:

- Gentle floating or settling movement for the Einzo circles.

Slide 5:

- Animate the illustrative 1% curve using SVG stroke drawing.
- Reveal the feedback slip gently.

Slide 6:

- Reveal the five pillars in a controlled sequence.

Slide 9:

- Use a subtle CTA emphasis.

### Reduced motion

All motion must respect:

`prefers-reduced-motion: reduce`

When reduced motion is enabled:

- Disable unnecessary transitions.
- Disable floating animations.
- Disable staggered movement.
- Render the complete content immediately.
- Preserve navigation and visual feedback.

---

# 11. Responsive Presentation Requirements

The presentation must work on desktop, tablet, and mobile.

### Desktop

Target reference stage:

`1280 × 720`

Test at:

`1440 × 900`

`1280 × 720`

Use a consistent aspect ratio and scaling strategy.

The stage should preserve its proportions without clipping important content.

### Mobile

Test at:

`390 × 844`

`360 × 800`

On mobile:

- Switch to a clean vertical scrolling layout where necessary.
- Do not force a scaled 1280 × 720 slide if the content becomes unreadable.
- Allow content to grow naturally.
- Keep navigation accessible.
- Prevent horizontal overflow.
- Avoid clipped headings and cards.
- Ensure Bangla text wraps correctly.

### Tablet

Use an adaptive layout between desktop and mobile.

Do not simply shrink the desktop layout.

### Technical requirements

Use the existing layout approach where possible.

If using container queries, ensure browser support and graceful fallbacks.

Test all nine slides in both languages.

---

# 12. Keep the Detailed Research on `/future-thinkers`

Do not remove the existing five-policy research work.

The detailed information should remain accessible outside the short presentation.

Keep the following five policies:

- `policy8`
- `policy1`
- `policy2`
- `policy19`
- `policy5`

Preserve their existing policy names, research questions, design, and methodology unless a change is necessary to fix a verified inconsistency.

Keep their NCF 2021 and NEP 2010 policy anchors.

Keep the detailed explanations of:

- What each policy proposes.
- What the AI does.
- What the AI never does.
- Experiment arms.
- Delivery methods.
- Duration and frequency.
- Primary and secondary outcomes.
- Measures.
- Analysis.
- Risks.
- Stop rules.
- Teacher workload.
- Implementation requirements.

### Evaluation timeline

Keep the 2027–2028 evaluation timeline.

Show:

- Baseline.
- Midline.
- Endline.
- Retention.

Preserve the waitlist or comparison-group transparency note.

Do not make all five policies appear to use an identical experiment design or schedule.

### Research references

Keep the research references in an organised, readable section.

Use collapsible sections, tabs, or accordions where appropriate.

The presentation should show only a small selection of research findings.

The detailed page should preserve the full references and methodology.

---

# 13. Child Protection, Consent, and AI Governance

This section is important.

The presentation must not make AI appear to replace teachers or independently decide a child's educational future.

Preserve the safeguards from the detailed pilot-policy documents.

### Consent

- Obtain appropriate written parent or guardian consent for participation in research activities.
- Explain the programme and data use in understandable language.
- Respect a child's willingness to participate.
- Do not treat ordinary school attendance as automatic consent to research.

### AI and student work

- Do not use children's work to train AI models without separate, explicit consent.
- Use appropriate provider settings that prohibit model training and retention where required by the project design.
- Use pseudonymised identifiers where possible.
- Minimise the amount of personal information sent to AI services.

### Teacher responsibility

- Teachers review AI-generated suggestions before using them.
- Teachers remain responsible for educational decisions.
- AI must not independently label, rank, punish, or exclude children.
- AI-generated feedback must be age-appropriate and understandable.

### Fair participation

- Do not exclude children simply because they have weak reading or writing skills.
- Allow suitable alternatives such as pictures, audio, oral responses, or teacher scribing where the policy design supports them.

### Screen time

- Preserve the pilot's screen-time budgets and monitoring requirements.
- Do not describe the programme as completely screen-free if teachers use digital tools.
- Children should not need personal devices to participate in the proposed paper-first classroom activities.

### Research safety

- Preserve the policy-specific pause and stop rules.
- Stop or modify an activity if there are signs of distress, test anxiety, or harmful effects on children's learning or creativity.
- Do not use research dashboards to evaluate or rank teachers.

### Presentation treatment

Do not put the entire governance document on a slide.

On Slide 8, communicate the main parent assurances simply.

Link to the detailed page for the full safeguards.

---

# 14. Performance, Accessibility, and Code Quality

The final implementation must be production-ready.

### Performance

- Avoid unnecessary dependencies.
- Avoid excessive re-renders.
- Avoid expensive animations.
- Use SVG for simple diagrams and charts.
- Lazy-load optional images when appropriate.
- Keep the initial presentation load efficient.

### Accessibility

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Sufficient colour contrast.
- Accessible button labels.
- Appropriate heading hierarchy.
- Screen-reader-friendly slide announcements.
- Reduced-motion support.
- Meaningful image alt text.
- Do not communicate essential information using colour alone.

### Code quality

- Preserve existing project conventions.
- Use TypeScript properly.
- Avoid `any`.
- Avoid duplicate content definitions.
- Avoid hardcoded duplicated contact information.
- Avoid unnecessary new dependencies.
- Keep components maintainable.
- Do not break existing routes or shared application functionality.

---

# 15. Implementation Workflow

Follow this workflow instead of making changes blindly.

### Phase 1 — Inspect

Before editing:

1. Inspect the current Future Thinkers implementation.
2. Read the existing `slides.ts` and `outline.ts`.
3. Inspect all slide layouts.
4. Inspect the presentation navigation.
5. Inspect the detailed research page.
6. Inspect existing language and content structures.
7. Inspect the school constants and admission route.
8. Inspect available images and other assets.
9. Identify existing functionality that must be preserved.

Understand the current architecture before changing it.

### Phase 2 — Plan

Create a concise implementation plan.

Map:

- Existing slides to the new nine slides.
- Existing components to the updated architecture.
- Existing research content to the detailed page.
- Existing services to verified or unconfirmed categories.
- Existing navigation functionality to the new deck.

Do not discard valuable existing work without a reason.

### Phase 3 — Implement

Implement the nine-slide presentation.

Prioritise in this order:

1. Correct content and storytelling.
2. Slide hierarchy and visual design.
3. Responsive layouts.
4. English and Bangla content.
5. Navigation and accessibility.
6. Animations and visual polish.

Do not spend time adding elaborate animations before the content and layout work correctly.

### Phase 4 — Review content

Check every slide.

Ask:

- Can a parent understand the slide in five seconds?
- Is there one clear message?
- Does the slide help explain the programme?
- Is the wording natural?
- Is the claim verified?
- Is the visual relevant?
- Is the text readable?
- Is the Bangla version equally good?
- Is there anything that sounds like an unsupported promise?

Remove content that does not help parents understand, trust, or act.

### Phase 5 — Test and fix

Run the available project checks and fix all errors.

Do not stop after the first successful build.

---

# 16. Final Verification Checklist

### Content

- [ ] Exactly 9 slides.
- [ ] Correct slide order.
- [ ] IKS is the primary school brand.
- [ ] Future Thinkers is the programme.
- [ ] Einzo is the learning philosophy.
- [ ] Tablab Research is the research and technology partner.
- [ ] Ayaan is clearly labelled as illustrative.
- [ ] The 1% chart is not presented as measured data.
- [ ] No invented statistics or testimonials.
- [ ] No unverified school-service claims.
- [ ] Pilot results are not presented as existing results.
- [ ] Research references are accurate.
- [ ] Admission information is correct.

### Language

- [ ] All nine slides have English content.
- [ ] All nine slides have Bangla content.
- [ ] Bangla reads naturally.
- [ ] No missing translation fields.
- [ ] Bangla line-height and wrapping are correct.

### Design

- [ ] Each slide has one dominant message.
- [ ] Visual storytelling is consistent.
- [ ] Ayaan's appearance is consistent.
- [ ] Typography is readable.
- [ ] Colours use the existing brand tokens.
- [ ] Footer is consistent.
- [ ] No overlapping or clipped content.

### Functionality

- [ ] Previous/next navigation works.
- [ ] Keyboard navigation works.
- [ ] Fullscreen works where supported.
- [ ] Swipe navigation works.
- [ ] Slide indicators work.
- [ ] URL slide synchronisation works.
- [ ] Language switching works.
- [ ] Admission links work.
- [ ] QR code points to the correct destination.
- [ ] Reduced-motion mode works.

### Responsive testing

Test both languages at:

- [ ] 1440 × 900.
- [ ] 1280 × 720.
- [ ] 390 × 844.
- [ ] 360 × 800.

Verify:

- [ ] No horizontal overflow.
- [ ] No clipped text.
- [ ] No inaccessible controls.
- [ ] No broken diagrams.
- [ ] No unreadable Bangla text.

### Build checks

From `frontend/`, run:

`npm run lint`

`npm run build`

Fix all TypeScript, ESLint, and build errors.

Verify that the expected presentation and detailed-page routes are generated correctly, including the existing prerender outputs where configured.

---

# 17. Final Expected Result

The completed experience must contain:

1. A polished 9-slide parent-facing presentation.
2. Complete English and Bangla content.
3. A coherent emotional story connecting the slides.
4. A clear explanation of the Future Thinkers programme.
5. A consistent Ayaan illustrative journey.
6. A memorable explanation of the five learning pillars.
7. A credible, accurate research and trust slide.
8. A clear admission call to action.
9. A detailed research page that preserves the five pilot policies and their methodology.
10. Responsive, accessible, production-ready implementation.

Do not merely change the text and keep the old slide design.

Improve the actual presentation experience: visual hierarchy, storytelling, composition, diagrams, typography, transitions, and mobile behaviour.

Do not introduce features or claims simply to make the presentation look impressive.

**The final test of success:**

After viewing the presentation, a parent should be able to say:

"I understand how my child will learn, I can see why this approach matters, I trust that teachers remain responsible, and I want to learn more about admission at Ideal Kindergarten School."

Build the presentation to achieve that outcome.