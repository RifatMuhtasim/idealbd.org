// All text for the /future-thinkers presentation, in English and Bangla.
//
// Sources: every fact comes from the two files next to this one:
//   RD = "Future Thinkers - Research Direction.md"
//   PP = "five_priority_policies_detailed.md" (section numbers like §3.8)
// Nothing here is a result: the research starts with baseline testing in Jan–Feb 2027 (PP §2.4),
// so everything is written as a plan or a goal. Items marked [Check] in PP are not used.
//
// TODO convention: anything the files don't give yet is `null`, marked `TODO(research)`.
// The block that shows it stays hidden until it is filled in (same idea as TODO(school) in content.ts).
// The list of open TODO(research) items is in CHANGES.md.
import type { Lang } from '../data/content'
import { SLIDE_COUNT, SLIDE_ORDER, type SlideKey } from './outline'

/** Icons that slides can ask for; mapped to Lucide icons in components/icons.ts. */
export type DeckIcon =
  | 'brain'
  | 'palette'
  | 'question'
  | 'book'
  | 'users'
  | 'scan'
  | 'qr'
  | 'printer'
  | 'phone'
  | 'paper'
  | 'dashboard'
  | 'sparkles'
  | 'mic'
  | 'shield'
  | 'lock'
  | 'clock'
  | 'heart'
  | 'handshake'
  | 'eye'
  | 'puzzle'
  | 'trending'
  | 'target'
  | 'check'
  | 'layers'
  | 'school'
  | 'flask'
  | 'sprout'
  | 'pencil'
  | 'cctv'
  | 'results'

export type IconText = { icon: DeckIcon; title: string; text: string }
/** A point with the document it comes from, shown in small type under the point. */
export type SourcedPoint = IconText & { source: string }

type Base = { eyebrow: string; title: string }

export type CoverSlide = Base & {
  kind: 'cover'
  tagline: string
  taglineSub: string
  partnerA: string
  partnerB: string
  note: string
  /** Labels on the cover's two-circle drawing. */
  venn: { science: string; art: string; child: string }
}

/** One-slide summary: the problem, our solution, and what a child gets from admission to IKS. */
export type OverviewSlide = Base & {
  kind: 'overview'
  problem: { title: string; points: string[] }
  solution: { title: string; text: string; points: string[] }
  /** `services`: school services for guardians (from the school), in a highlighted box above `points`. Points are titles only. */
  benefits: { title: string; services: IconText[]; points: { icon: DeckIcon; title: string }[] }
  /** Short admission line, from the cta slide. */
  admissionNote: string
}

export type PointsSlide = Base & {
  kind: 'points'
  intro: string
  points: SourcedPoint[]
  closing: string
}

export type StatementSlide = Base & {
  kind: 'statement'
  headline: string
  sub: string
  chips: string[]
}

export type EvidenceSlide = Base & {
  kind: 'evidence'
  researchTitle: string
  studies: { finding: string; source: string }[]
  whyTitle: string
  why: string[]
  measureTitle: string
  waves: { label: string; when: string; text: string }[]
  safeguards: string[]
  /** TODO(research): children and sections taking part, once the school roll is known (PP §2.1 [Decide]). */
  participants: string | null
}

export type StorySlide = Base & {
  kind: 'story'
  label: string
  intro: string
  steps: IconText[]
  closing: string
}

export type DiagramSlide = Base & {
  kind: 'diagram'
  flowTitle: string
  flow: IconText[]
  piecesTitle: string
  pieces: (IconText & { todo?: boolean })[]
}

export type PolicySlide = Base & {
  kind: 'policy'
  icon: DeckIcon
  /** Tint used for the slide's accent (soft tints only). */
  tint: 'sky' | 'leaf' | 'sun' | 'coral' | 'accent'
  number: string
  anchor: string
  classes: string
  steps: string[]
  aiDoes: string[]
  aiNever: string[]
  forChild: string[]
}

export type BenefitsSlide = Base & {
  kind: 'benefits'
  intro: string
  points: IconText[]
  goalNote: string
  /** PP §2.2 wait-list rule: comparison groups get the best package after the study. */
  fairNote: string
}

export type TeamSlide = Base & {
  kind: 'team'
  people: { role: string; name: string; position: string }[]
  principlesTitle: string
  principles: { title: string; text: string }[]
}

export type CtaSlide = Base & {
  kind: 'cta'
  headline: string
  sub: string
  button: string
  qrTitle: string
  qrText: string
  qrAlt: string
  contactTitle: string
}

export type Slide =
  | CoverSlide
  | OverviewSlide
  | PointsSlide
  | StatementSlide
  | EvidenceSlide
  | StorySlide
  | DiagramSlide
  | PolicySlide
  | BenefitsSlide
  | TeamSlide
  | CtaSlide

/** Every slide in the deck. Both languages must have every key, with every field. */
export type Deck = {
  cover: CoverSlide
  overview: OverviewSlide
  problem: PointsSlide
  solution: StatementSlide
  evidence: EvidenceSlide
  story: StorySlide
  system: DiagramSlide
  policy8: PolicySlide
  policy1: PolicySlide
  policy2: PolicySlide
  policy19: PolicySlide
  policy5: PolicySlide
  benefits: BenefitsSlide
  team: TeamSlide
  cta: CtaSlide
}

// The order lives in outline.ts (shared with the site footer); this checks it names exactly the Deck's slides.
type SameKeys<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
const orderMatchesDeck: SameKeys<SlideKey, keyof Deck> = true
void orderMatchesDeck
export { SLIDE_COUNT, SLIDE_ORDER }

/** Words used around the slides (controls, header, footer, policy slide labels). */
export type DeckUi = {
  deckLabel: string
  footer: string
  regionLabel: string
  prev: string
  next: string
  enterFullscreen: string
  exitFullscreen: string
  /** "{n} of {total}", used as each slide's aria-label. */
  slideOf: string
  /** Read out by screen readers on every change. */
  announce: string
  keyboardHint: string
  sourceLabel: string
  policy: {
    anchor: string
    classes: string
    how: string
    aiDoes: string
    aiNever: string
    forChild: string
  }
  todoBadge: string
  /** The back button in the presentation (short label, and the full name for screen readers). */
  back: string
  backLabel: string
  /** Text used only on the /future-thinkers web page. */
  page: {
    crumb: string
    viewPresentation: string
    /** "View slide {n}" */
    viewSlide: string
    presentationNote: string
    policiesEyebrow: string
    policiesTitle: string
    policiesSub: string
    outlineEyebrow: string
    outlineTitle: string
    outlineSub: string
  }
}

const enUi: DeckUi = {
  deckLabel: 'Future Thinkers',
  footer: 'Tablab Research × Ideal Kindergarten School',
  regionLabel: 'Future Thinkers presentation',
  prev: 'Previous slide',
  next: 'Next slide',
  enterFullscreen: 'Full screen',
  exitFullscreen: 'Exit full screen',
  slideOf: '{n} of {total}',
  announce: 'Slide {n} of {total}: {title}',
  keyboardHint: 'Use the arrow keys or swipe to move between slides.',
  sourceLabel: 'Source',
  policy: {
    anchor: 'Policy anchor',
    classes: 'Classes',
    how: 'How it works',
    aiDoes: 'The AI does',
    aiNever: 'The AI never does',
    forChild: 'What this means for your child',
  },
  todoBadge: 'Details coming',
  back: 'Back',
  backLabel: 'Back to the Future Thinkers page',
  page: {
    crumb: 'Future Thinkers',
    viewPresentation: 'View the presentation',
    viewSlide: 'View slide {n}',
    presentationNote: '15 slides in English and Bangla, for a phone, laptop or projector.',
    policiesEyebrow: 'Five pilot policies',
    policiesTitle: 'What we will test first',
    policiesSub: 'Five ideas from Bangladesh’s own education policy, each tried carefully and measured fairly at our school.',
    outlineEyebrow: 'The presentation',
    outlineTitle: 'Go to any slide',
    outlineSub: 'Open the full-screen presentation from the start, or go straight to the part you want.',
  },
}

const bnUi: DeckUi = {
  deckLabel: 'ফিউচার থিংকার্স',
  footer: 'ট্যাবল্যাব রিসার্চ × আইডিয়াল কিন্ডারগার্টেন স্কুল',
  regionLabel: 'ফিউচার থিংকার্স উপস্থাপনা',
  prev: 'আগের স্লাইড',
  next: 'পরের স্লাইড',
  enterFullscreen: 'পূর্ণ পর্দা',
  exitFullscreen: 'পূর্ণ পর্দা বন্ধ করুন',
  slideOf: '{total}টির মধ্যে {n}',
  announce: 'স্লাইড {n}/{total}: {title}',
  keyboardHint: 'স্লাইড বদলাতে তীর-চিহ্ন বোতাম চাপুন বা আঙুল দিয়ে সোয়াইপ করুন।',
  sourceLabel: 'সূত্র',
  policy: {
    anchor: 'নীতির ভিত্তি',
    classes: 'শ্রেণি',
    how: 'যেভাবে চলে',
    aiDoes: 'এআই যা করে',
    aiNever: 'এআই যা কখনো করে না',
    forChild: 'আপনার সন্তানের জন্য এর মানে',
  },
  todoBadge: 'বিস্তারিত শিগগিরই',
  back: 'ফিরে যান',
  backLabel: 'ফিউচার থিংকার্স পৃষ্ঠায় ফিরে যান',
  page: {
    crumb: 'ফিউচার থিংকার্স',
    viewPresentation: 'উপস্থাপনা দেখুন',
    viewSlide: 'স্লাইড {n} দেখুন',
    presentationNote: 'বাংলা ও ইংরেজিতে ১৫টি স্লাইড, মোবাইল, ল্যাপটপ বা প্রজেক্টরের জন্য।',
    policiesEyebrow: 'পাঁচটি পাইলট নীতি',
    policiesTitle: 'প্রথমে আমরা যা যাচাই করব',
    policiesSub: 'বাংলাদেশের নিজস্ব শিক্ষানীতির পাঁচটি ভাবনা, আমাদের স্কুলে যত্ন নিয়ে চালানো ও ন্যায্যভাবে মাপা হবে।',
    outlineEyebrow: 'উপস্থাপনা',
    outlineTitle: 'যেকোনো স্লাইডে যান',
    outlineSub: 'শুরু থেকে পূর্ণ পর্দার উপস্থাপনা খুলুন, অথবা সরাসরি যে অংশটি চান সেখানে যান।',
  },
}

const en: Deck = {
  // RD title block.
  cover: {
    kind: 'cover',
    eyebrow: 'A research partnership',
    title: 'Future Thinkers: The Next Einzo Project',
    tagline: 'Einzo = Einstein × Picasso',
    taglineSub: 'A child who thinks like a scientist and creates like an artist.',
    partnerA: 'Tablab Research',
    partnerB: 'Ideal Kindergarten School',
    // RD "Role of Ideal Kindergarten School": first research site (pilot school).
    note: 'Ideal Kindergarten School is the first pilot school of the project.',
    venn: { science: 'Thinks like a scientist', art: 'Creates like an artist', child: 'Einzo' },
  },

  // Summary of the problem, solution and benefits slides below (plus whyUs in content.ts). No new claims.
  overview: {
    kind: 'overview',
    eyebrow: 'At a glance',
    title: 'Problem, solution, and what your child gets',
    problem: {
      title: 'The problem',
      points: [
        'Classes of 40–60 children leave little time for each child.',
        'Over 60% of Class 3 children are below grade level in maths, yet all learn from one book.',
        'Lessons lean on memorising, so children ask few questions.',
      ],
    },
    solution: {
      title: 'Our solution',
      text: 'AI as a personal helper for every teacher, so every child gets the next right step.',
      points: ['Paper first, screen last', 'Teacher reviews everything', 'Fair, measured comparison'],
    },
    benefits: {
      title: 'Admit your child to IKS: what they get',
      // From the school (Dec 2026), not the research files: school services, not part of the study.
      services: [
        { icon: 'phone', title: 'Arrival and leaving alerts', text: 'by WhatsApp or SMS' },
        { icon: 'results', title: 'Results published online', text: 'check them from anywhere' },
        { icon: 'cctv', title: 'CCTV camera access', text: 'for guardians' },
      ],
      points: [
        { icon: 'target', title: 'Attention at your child’s own level' },
        { icon: 'heart', title: 'Progress updates, no labels or ranks' },
        { icon: 'sprout', title: 'Learning through play and questions' },
        { icon: 'school', title: 'Teachers trained by Tablab Research' },
        { icon: 'clock', title: 'Safe, limited screen time' },
        { icon: 'sparkles', title: 'New learning tools first, as pilot school' },
      ],
    },
    admissionNote: 'Admission open for 2027: Play to Class 5',
  },

  // RD §1 Background, H1; PP §3.2, §3.3, §4.3, §7.1, §7.5.
  problem: {
    kind: 'points',
    eyebrow: 'The problem',
    title: 'Good policies on paper. Too little room to think in class.',
    intro: 'Bangladesh’s education policies ask for more than memory, but classrooms find it hard to deliver.',
    points: [
      {
        icon: 'book',
        title: 'Learning by heart',
        text: 'Policy asks schools to discourage rote learning and move away from memorisation-based exams.',
        source: 'NEP 2010 Aim 10; NCF 2021 §2.16',
      },
      {
        icon: 'users',
        title: 'Big classes, one teacher',
        text: 'Teachers with 40–60 children say they cannot keep a continuous record for every child.',
        source: 'Pilot design document §3.3',
      },
      {
        icon: 'trending',
        title: 'Children at very different levels',
        text: 'Over 60% of Grade 3 and 70% of Grade 5 children are below grade level in maths, yet everyone is taught from the same book.',
        source: 'NSA 2022, cited in the pilot design document §4.3',
      },
      {
        icon: 'question',
        title: 'Few questions, little creativity',
        text: 'Children ask very few questions in ordinary classrooms, far fewer than in one-to-one tutoring.',
        source: 'Graesser & Person (1994), cited in §7.5',
      },
    ],
    closing: 'And no one yet knows clearly whether current policy is growing children’s thinking. Our research will test it.',
  },

  // RD §7 Role of AI; PP §1.1, §2.6.
  solution: {
    kind: 'statement',
    eyebrow: 'Our approach',
    title: 'The idea',
    headline: 'AI as a personal helper for every teacher, so every child gets the next right step.',
    sub: 'Tested properly in a real classroom: children work on paper, the teacher stays in charge, and the research compares it fairly with today’s teaching.',
    chips: ['Paper first, screen last', 'Teacher reviews everything', 'Fair, measured comparison'],
  },

  // PP §3.5, §4.5, §5.5, §1.1, §2.2, §2.4.
  evidence: {
    kind: 'evidence',
    eyebrow: 'Data and evidence',
    title: 'Built on research. Measured with care.',
    researchTitle: 'What earlier research found',
    studies: [
      {
        finding: 'Better everyday feedback in class raises achievement, and helps children who are behind most.',
        source: 'Black & Wiliam (1998)',
      },
      {
        finding: 'Matching work to each child’s actual level produced large gains in maths and language.',
        source: 'Muralidharan, Singh & Ganimian (2019)',
      },
      {
        finding: 'Guided play helped early maths and self-control more than direct teaching on some outcomes.',
        source: 'Skene et al. (2022)',
      },
    ],
    whyTitle: 'Why these five policies first',
    why: ['Low cost, low risk', 'Little or no screen time', 'Cover thinking, creativity and learning', 'Each anchored in current policy'],
    measureTitle: 'How the pilot will be measured',
    waves: [
      { label: 'Baseline', when: 'Jan–Feb 2027', text: 'Every child, before anything starts' },
      { label: 'Midline', when: 'Jun–Jul 2027', text: 'Progress and safety check' },
      { label: 'Endline', when: 'Sep–Nov 2027', text: 'Full set of tests again' },
      { label: 'Retention', when: 'Dec 2027–Feb 2028', text: 'Does the learning last?' },
    ],
    safeguards: ['Control groups for a fair comparison', 'Blind assessors who don’t know a child’s group', 'Plans registered before results are seen'],
    participants: null, // TODO(research): number of children and sections in the pilot (PP §2.1 school roll [Decide]).
  },

  // A made-up example built only from PP §3.8 (exit tickets, groups, slip wording) and §6.8 / §6.9 (squiggle task, "what if" questions).
  story: {
    kind: 'story',
    eyebrow: 'A day in the life',
    title: 'Meet Ayaan, 7',
    label: 'Illustration: Ayaan is not a real child. This is how a week could look.',
    intro: 'Ayaan is in Class 2. He is quiet in class and rarely puts his hand up.',
    steps: [
      {
        icon: 'pencil',
        title: 'Five minutes on paper',
        text: 'At the end of maths he answers 3–4 questions on a small printed sheet. No marks, no screen.',
      },
      {
        icon: 'users',
        title: 'The right group tomorrow',
        text: 'His teacher scans the sheets. Next day Ayaan joins the “River” group for a 10-minute activity on the step he missed.',
      },
      {
        icon: 'paper',
        title: 'A slip just for him',
        text: '“You added the tens correctly. Next: check the ones column first.”',
      },
      {
        icon: 'palette',
        title: 'A squiggle becomes an idea',
        text: 'In art he turns a squiggle into his own invention. A printed card asks him: “What if it could…?”',
      },
    ],
    closing: 'Small steps, every day. Over the weeks, Ayaan starts to ask his own questions.',
  },

  // PP §1.2 and §2.6 (technology table), §3.8.
  system: {
    kind: 'diagram',
    eyebrow: 'How it works',
    title: 'One simple loop, from paper to the next lesson',
    flowTitle: 'The print-and-scan loop',
    flow: [
      { icon: 'qr', title: 'Print', text: 'The teacher prints QR worksheets (no names on them)' },
      { icon: 'pencil', title: 'Paper', text: 'Children work on paper, with no screen' },
      { icon: 'phone', title: 'Scan', text: 'The teacher scans the stack with a phone; works offline' },
      { icon: 'sparkles', title: 'Read', text: 'AI reads the answers; the teacher confirms unsure ones' },
      { icon: 'layers', title: 'Record', text: 'Each child’s skills record is updated' },
      { icon: 'target', title: 'Next step', text: 'Feedback slip and small groups for the next lesson' },
    ],
    piecesTitle: 'Five pieces of the system',
    pieces: [
      { icon: 'sparkles', title: 'Teacher Assistant', text: 'Drafts worksheets, play plans and prompts. Teachers review every item before use.' },
      { icon: 'users', title: 'Smart Grouping', text: 'Suggests 3–4 flexible groups for the next lesson, never named by ability.' },
      { icon: 'dashboard', title: 'Progress Dashboard', text: 'Shows the teacher which skill each child has, and who is stuck.' },
      { icon: 'scan', title: 'Answer Card Scanner', text: 'Reads bubbles, digits, circled pictures and short words from a phone scan.' },
      // TODO(research): the files don't describe an oral check tool. Replace this line once Tablab defines it.
      { icon: 'mic', title: 'Oral Check', text: 'Short spoken checks with a child. Details to be confirmed by the research team.', todo: true },
    ],
  },

  // PP §3.1, §3.8, §3.9.
  policy8: {
    kind: 'policy',
    eyebrow: 'Pilot policy 1 of 5',
    title: 'Real-time feedback',
    icon: 'check',
    tint: 'sky',
    number: 'Policy 8',
    anchor: 'NCF 2021 §2.16; NEP 2010 Ch. 21',
    classes: 'Class 1–5 · Bangla and maths',
    steps: [
      '3 times a week, children spend 5 minutes on a short paper “exit ticket”, with no marks',
      'The teacher scans the tickets with a phone after class',
      'Next lesson: a 10-minute activity in small groups, matched to what each child needs',
    ],
    aiDoes: ['Reads and scores closed answers', 'Suggests groups and an activity for each'],
    aiNever: ['Shows a mark, rank or comparison to any child', 'Finalises an unsure score without the teacher'],
    forChild: [
      'Gaps are noticed within days, not at exam time',
      'Help that fits what your child missed today',
      'A short, kind next-step note, never a score',
    ],
  },

  // PP §4.1, §4.8, §4.9.
  policy1: {
    kind: 'policy',
    eyebrow: 'Pilot policy 2 of 5',
    title: 'Personalised learning',
    icon: 'target',
    tint: 'leaf',
    number: 'Policy 1',
    anchor: 'NCF 2021 §2.14; NEP 2010 Aim 12',
    classes: 'Class 2–5 · Bangla and maths',
    steps: [
      'A short placement finds the right step for each child on a learning ladder',
      '15-minute practice, 3 times a week, in class with the teacher present',
      'Each child moves up after mastering a step; hints come only after a first try',
    ],
    aiDoes: ['Picks the next item from a teacher-reviewed bank', 'Gives hints and worked examples in a fixed order'],
    aiNever: ['Chats with the child or answers open questions', 'Runs without the teacher in the room'],
    forChild: [
      'Work at your child’s own level, not too easy, not too hard',
      'Help to fill gaps from earlier classes',
      'Screen time kept short, with a teacher always present',
    ],
  },

  // PP §5.1, §5.8, §5.9.
  policy2: {
    kind: 'policy',
    eyebrow: 'Pilot policy 3 of 5',
    title: 'Learning through play',
    icon: 'puzzle',
    tint: 'sun',
    number: 'Policy 2',
    anchor: 'NEP 2010 Ch. 2A; NCF 2021 §2.14',
    classes: 'Pre-primary: Play and Nursery (and Class 1)',
    steps: [
      'A one-page daily play plan, printed in Bangla, with one learning goal',
      '30–40 minutes of guided play with seeds, stones, cups and leaves',
      'Children share what they made or found; the teacher notices, never grades',
    ],
    aiDoes: ['Drafts each day’s plan from reviewed activity templates', 'Suggests local materials and teacher prompts'],
    aiNever: ['Produces content for children to use directly', 'Scores or ranks children'],
    forChild: [
      'Counting, sounds and patterns learned through joyful play',
      'Builds self-control and focus with simple games',
      'A short monthly note on what your child practised',
    ],
  },

  // PP §6.1, §6.8, §6.9.
  policy19: {
    kind: 'policy',
    eyebrow: 'Pilot policy 4 of 5',
    title: 'Creativity and the arts',
    icon: 'palette',
    tint: 'coral',
    number: 'Policy 19',
    anchor: 'NCF 2021 §2.6 (core competency 6)',
    classes: 'Class 1–5 · Arts and Culture period',
    steps: [
      'The child creates their own idea first, with no AI and no examples',
      'Next week, a printed card asks open “what if” questions about their idea',
      'They extend the idea, and every child’s work is shown in a gallery walk',
    ],
    aiDoes: ['Reads the child’s own title and scanned work', 'Writes 2–3 open questions in simple Bangla'],
    aiNever: ['Draws, writes or completes any part of the child’s work', 'Judges, scores or compares children'],
    forChild: [
      'Your child’s own ideas come first, always',
      'Questions that stretch imagination, not answers to copy',
      'Local tasks: a new Sundarbans animal, a talking rickshaw',
    ],
  },

  // PP §7.1, §7.8, §7.9.
  policy5: {
    kind: 'policy',
    eyebrow: 'Pilot policy 5 of 5',
    title: 'Asking good questions',
    icon: 'question',
    tint: 'accent',
    number: 'Policy 5',
    anchor: 'NCF 2021 §2.14; NEP 2010 Aim 10',
    classes: 'Class 2–5 · Science or Global Studies',
    steps: [
      'A picture from local life: why does a boat float but a stone sink?',
      'Children ask as many questions as they can, then sort and improve them',
      'The class finds out with a quick hands-on test, and the teacher explains',
    ],
    aiDoes: ['Organises the class’s questions on the screen', 'Asks “How could we find out?”'],
    aiNever: ['Answers the question; the class finds out', 'Picks a single “best” child for praise'],
    forChild: [
      'Curiosity treated as a strength, not a disruption',
      'Learns to ask “why” and “what if”, like a scientist',
      'Hands-on finding out, led by the teacher',
    ],
  },

  // RD "Benefits of the Collaboration", §8 Ethics; PP §2.3, §2.6, §5.8, §9.
  benefits: {
    kind: 'benefits',
    eyebrow: 'For parents',
    title: 'What your child gains',
    intro: 'What being a Future Thinkers pilot school means for your family.',
    points: [
      // From the school (Dec 2026), not the research files: a school service, not part of the study.
      { icon: 'phone', title: 'Arrival and leaving alerts', text: 'A WhatsApp or SMS message when your child arrives at school, and again when they leave.' },
      { icon: 'results', title: 'Results published online', text: 'See your child’s results online, from anywhere.' },
      { icon: 'cctv', title: 'CCTV camera access', text: 'Guardians get access to the school’s CCTV cameras.' },
      { icon: 'target', title: 'Personal attention', text: 'Work and help matched to your child’s own level, in every lesson.' },
      { icon: 'heart', title: 'Regular progress updates', text: 'What your child is practising and how they are growing, without labels, scores or ranks.' },
      { icon: 'clock', title: 'Safe, limited screen time', text: 'Most activities use paper only. Any screen use is short, capped, logged and supervised.' },
      { icon: 'school', title: 'A research partner school', text: 'Early access to new learning tools, and teachers trained by Tablab Research.' },
      { icon: 'trending', title: 'A 1%-a-day mindset', text: 'Small steps every day: 1% better. Our guiding goal for every child.' },
    ],
    goalNote: '“1% better every day” is the project’s guiding goal, not a measured result or a promise.',
    fairNote:
      'To compare fairly, some classes or children keep today’s teaching during the study year. Afterwards, every child is offered the approach that worked best.',
  },

  // RD "Research Team" and "Collaboration Principles".
  team: {
    kind: 'team',
    eyebrow: 'Our team and principles',
    title: 'Who is behind Future Thinkers',
    people: [
      { role: 'Principal Investigator', name: 'Khandokar Rifat Muhtasim', position: 'CEO, Tablab Research' },
      { role: 'Co-Investigator', name: 'Rupak Kanti Deb', position: 'CEO, StudyInfo.app' },
      { role: 'Co-Investigator', name: 'Mohammed Arosh Ali', position: 'Director, Ideal Kindergarten School' },
      { role: 'Co-Investigator', name: 'MD Azizul Hakim Rahi', position: 'CEO, Blue Skye International' },
    ],
    principlesTitle: 'Our five promises',
    principles: [
      { title: 'Children first', text: 'Safety and wellbeing come before everything else.' },
      { title: 'Parents’ consent', text: 'No child takes part without written permission.' },
      { title: 'Data privacy', text: 'Children’s data stays confidential and is used only for this research.' },
      { title: 'Shared credit', text: 'Both partners are recognised in publications.' },
      { title: 'Transparency', text: 'Plans, problems and results are shared openly.' },
    ],
  },

  cta: {
    kind: 'cta',
    eyebrow: 'Session 2027',
    title: 'Admission open: Play to Class 5',
    headline: 'Give your child a head start as a Future Thinker.',
    sub: 'Apply online in a few minutes, or call the school office.',
    button: 'Apply online',
    qrTitle: 'Scan to apply',
    qrText: 'Point your phone camera at the code.',
    qrAlt: 'QR code that opens the online admission form',
    contactTitle: 'Talk to us',
  },
}

const bn: Deck = {
  cover: {
    kind: 'cover',
    eyebrow: 'একটি গবেষণা অংশীদারত্ব',
    title: 'Future Thinkers: The Next Einzo Project',
    tagline: 'Einzo = আইনস্টাইন × পিকাসো',
    taglineSub: 'যে শিশু ভাবে বিজ্ঞানীর মতো, আর সৃষ্টি করে শিল্পীর মতো।',
    partnerA: 'ট্যাবল্যাব রিসার্চ',
    partnerB: 'আইডিয়াল কিন্ডারগার্টেন স্কুল',
    note: 'এই প্রকল্পের প্রথম পাইলট স্কুল আইডিয়াল কিন্ডারগার্টেন স্কুল।',
    venn: { science: 'ভাবে বিজ্ঞানীর মতো', art: 'সৃষ্টি করে শিল্পীর মতো', child: 'Einzo' },
  },

  overview: {
    kind: 'overview',
    eyebrow: 'এক নজরে',
    title: 'সমস্যা, সমাধান আর আপনার সন্তান যা পাবে',
    problem: {
      title: 'সমস্যা',
      points: [
        '৪০–৬০ জন শিশুর ক্লাসে প্রতিটি শিশুর জন্য সময় খুব কম।',
        'তৃতীয় শ্রেণির ৬০%-এর বেশি শিশু গণিতে শ্রেণি-মানের নিচে, অথচ সবাই একই বই থেকে পড়ে।',
        'পাঠ মুখস্থনির্ভর, তাই শিশুরা খুব কম প্রশ্ন করে।',
      ],
    },
    solution: {
      title: 'আমাদের সমাধান',
      text: 'প্রত্যেক শিক্ষকের পাশে ব্যক্তিগত সহকারী হিসেবে এআই, যাতে প্রতিটি শিশু পায় তার সঠিক পরের ধাপ।',
      points: ['আগে কাগজ, পর্দা শেষে', 'সবকিছু শিক্ষক যাচাই করেন', 'ন্যায্য ও পরিমাপযোগ্য তুলনা'],
    },
    benefits: {
      title: 'আইডিয়াল কিন্ডারগার্টেনে ভর্তির সুবিধা',
      services: [
        { icon: 'phone', title: 'স্কুলে পৌঁছানো ও ছুটির বার্তা', text: 'হোয়াটসঅ্যাপ বা এসএমএসে' },
        { icon: 'results', title: 'অনলাইনে ফলাফল প্রকাশ', text: 'যেকোনো জায়গা থেকে দেখুন' },
        { icon: 'cctv', title: 'সিসিটিভি ক্যামেরা দেখার সুযোগ', text: 'অভিভাবকদের জন্য' },
      ],
      points: [
        { icon: 'target', title: 'সন্তানের নিজের স্তর অনুযায়ী মনোযোগ' },
        { icon: 'heart', title: 'তকমা বা স্থান ছাড়া অগ্রগতির খবর' },
        { icon: 'sprout', title: 'খেলা ও প্রশ্নের মাধ্যমে শেখা' },
        { icon: 'school', title: 'ট্যাবল্যাব রিসার্চের প্রশিক্ষিত শিক্ষক' },
        { icon: 'clock', title: 'নিরাপদ ও সীমিত পর্দার সময়' },
        { icon: 'sparkles', title: 'পাইলট স্কুল হিসেবে নতুন সরঞ্জাম আগে' },
      ],
    },
    admissionNote: 'শিক্ষাবর্ষ ২০২৭-এ ভর্তি চলছে: প্লে থেকে পঞ্চম শ্রেণি',
  },

  problem: {
    kind: 'points',
    eyebrow: 'সমস্যা',
    title: 'কাগজে ভালো নীতি, ক্লাসে ভাবার সুযোগ কম',
    intro: 'বাংলাদেশের শিক্ষানীতি মুখস্থের চেয়ে বেশি কিছু চায়, কিন্তু ক্লাসে তা বাস্তবায়ন করা কঠিন।',
    points: [
      {
        icon: 'book',
        title: 'মুখস্থনির্ভর শেখা',
        text: 'নীতিতে মুখস্থবিদ্যা নিরুৎসাহিত করতে এবং মুখস্থনির্ভর পরীক্ষা থেকে সরে আসতে বলা হয়েছে।',
        source: 'জাতীয় শিক্ষানীতি ২০১০, লক্ষ্য ১০; জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.১৬',
      },
      {
        icon: 'users',
        title: 'বড় ক্লাস, একজন শিক্ষক',
        text: '৪০–৬০ জন শিশুর ক্লাসে শিক্ষকেরা বলেন, প্রতিটি শিশুর ধারাবাহিক রেকর্ড রাখা সম্ভব হয় না।',
        source: 'পাইলট নকশা দলিল §৩.৩',
      },
      {
        icon: 'trending',
        title: 'শিশুরা ভিন্ন ভিন্ন স্তরে',
        text: 'তৃতীয় শ্রেণির ৬০%-এর বেশি এবং পঞ্চম শ্রেণির ৭০% শিশু গণিতে শ্রেণি-মানের নিচে, অথচ সবাইকে একই বই থেকে পড়ানো হয়।',
        source: 'জাতীয় শিক্ষার্থী মূল্যায়ন (NSA) ২০২২, পাইলট নকশা দলিল §৪.৩-এ উদ্ধৃত',
      },
      {
        icon: 'question',
        title: 'প্রশ্ন কম, সৃজনশীলতা কম',
        text: 'সাধারণ ক্লাসে শিশুরা খুব কম প্রশ্ন করে, একক টিউটরিংয়ের চেয়ে অনেক কম।',
        source: 'Graesser ও Person (১৯৯৪), §৭.৫-এ উদ্ধৃত',
      },
    ],
    closing: 'আর বর্তমান নীতি শিশুদের চিন্তাশক্তি বাড়াচ্ছে কি না, তা এখনো স্পষ্ট জানা নেই। আমাদের গবেষণা সেটাই যাচাই করবে।',
  },

  solution: {
    kind: 'statement',
    eyebrow: 'আমাদের পথ',
    title: 'মূল ভাবনা',
    headline: 'প্রত্যেক শিক্ষকের পাশে ব্যক্তিগত সহকারী হিসেবে এআই, যাতে প্রতিটি শিশু পায় তার সঠিক পরের ধাপ।',
    sub: 'সত্যিকারের ক্লাসে যথাযথভাবে যাচাই করা: শিশুরা কাজ করে কাগজে, নিয়ন্ত্রণ থাকে শিক্ষকের হাতে, আর গবেষণা একে আজকের পাঠদানের সঙ্গে ন্যায্যভাবে তুলনা করে।',
    chips: ['আগে কাগজ, পর্দা শেষে', 'সবকিছু শিক্ষক যাচাই করেন', 'ন্যায্য ও পরিমাপযোগ্য তুলনা'],
  },

  evidence: {
    kind: 'evidence',
    eyebrow: 'তথ্য ও প্রমাণ',
    title: 'গবেষণার ওপর দাঁড়ানো, যত্ন নিয়ে মাপা',
    researchTitle: 'আগের গবেষণা যা পেয়েছে',
    studies: [
      {
        finding: 'ক্লাসে প্রতিদিনের ভালো ফিডব্যাক অর্জন বাড়ায়, আর যারা পিছিয়ে তাদের সবচেয়ে বেশি সাহায্য করে।',
        source: 'Black ও Wiliam (১৯৯৮)',
      },
      {
        finding: 'প্রতিটি শিশুর প্রকৃত স্তর অনুযায়ী কাজ দেওয়ায় গণিত ও ভাষায় বড় অগ্রগতি হয়েছে।',
        source: 'Muralidharan, Singh ও Ganimian (২০১৯)',
      },
      {
        finding: 'কিছু ক্ষেত্রে সরাসরি পড়ানোর চেয়ে নির্দেশিত খেলা প্রাথমিক গণিত ও আত্মনিয়ন্ত্রণে বেশি সাহায্য করেছে।',
        source: 'Skene ও সহকর্মী (২০২২)',
      },
    ],
    whyTitle: 'কেন প্রথমে এই পাঁচটি নীতি',
    why: ['কম খরচ, কম ঝুঁকি', 'পর্দার সময় খুব কম বা শূন্য', 'চিন্তা, সৃজনশীলতা ও শেখা—তিনটিই', 'প্রতিটি চলমান নীতির ওপর ভিত্তি করে'],
    measureTitle: 'পাইলট যেভাবে মাপা হবে',
    waves: [
      { label: 'শুরুর মূল্যায়ন', when: 'জানু–ফেব্রু ২০২৭', text: 'কিছু শুরুর আগে প্রতিটি শিশু' },
      { label: 'মধ্যবর্তী', when: 'জুন–জুলাই ২০২৭', text: 'অগ্রগতি ও নিরাপত্তা যাচাই' },
      { label: 'শেষ মূল্যায়ন', when: 'সেপ্টে–নভে ২০২৭', text: 'আবার পূর্ণ পরীক্ষা' },
      { label: 'স্থায়িত্ব', when: 'ডিসে ২০২৭–ফেব্রু ২০২৮', text: 'শেখা কি টিকে থাকে?' },
    ],
    safeguards: ['ন্যায্য তুলনার জন্য নিয়ন্ত্রণ দল', 'মূল্যায়নকারী জানেন না শিশু কোন দলে', 'ফল দেখার আগেই পরিকল্পনা নিবন্ধিত'],
    participants: null, // TODO(research): see the English entry.
  },

  story: {
    kind: 'story',
    eyebrow: 'একটি দিনের গল্প',
    title: 'পরিচয় করুন আয়ানের সাথে, বয়স ৭',
    label: 'উদাহরণ: আয়ান কোনো বাস্তব শিশু নয়। একটি সপ্তাহ এমন হতে পারে।',
    intro: 'আয়ান দ্বিতীয় শ্রেণিতে পড়ে। ক্লাসে সে চুপচাপ, খুব কমই হাত তোলে।',
    steps: [
      {
        icon: 'pencil',
        title: 'কাগজে পাঁচ মিনিট',
        text: 'গণিত ক্লাসের শেষে ছোট একটি ছাপা কাগজে সে ৩–৪টি প্রশ্নের উত্তর দেয়। কোনো নম্বর নেই, কোনো পর্দা নেই।',
      },
      {
        icon: 'users',
        title: 'পরদিন সঠিক দলে',
        text: 'শিক্ষক কাগজগুলো স্ক্যান করেন। পরদিন আয়ান “নদী” দলে যোগ দেয়, যে ধাপটি সে ভুল করেছিল তা নিয়ে ১০ মিনিটের একটি কাজে।',
      },
      {
        icon: 'paper',
        title: 'শুধু তার জন্য একটি চিরকুট',
        text: '“তুমি দশকগুলো ঠিকভাবে যোগ করেছ। এরপর: আগে এককের ঘরটি দেখো।”',
      },
      {
        icon: 'palette',
        title: 'আঁকিবুঁকি থেকে নতুন ভাবনা',
        text: 'আঁকার ক্লাসে সে একটি আঁকিবুঁকিকে নিজের আবিষ্কারে বদলে দেয়। একটি ছাপা কার্ড তাকে জিজ্ঞেস করে: “যদি এটা… পারত?”',
      },
    ],
    closing: 'প্রতিদিন ছোট ছোট পদক্ষেপ। কয়েক সপ্তাহে আয়ান নিজেই প্রশ্ন করতে শুরু করে।',
  },

  system: {
    kind: 'diagram',
    eyebrow: 'যেভাবে কাজ করে',
    title: 'কাগজ থেকে পরের ক্লাস পর্যন্ত একটি সহজ চক্র',
    flowTitle: 'ছাপা ও স্ক্যানের চক্র',
    flow: [
      { icon: 'qr', title: 'ছাপা', text: 'শিক্ষক কিউআর কোডসহ কাজের কাগজ ছাপেন (কোনো নাম ছাড়া)' },
      { icon: 'pencil', title: 'কাগজে কাজ', text: 'শিশুরা কাগজে কাজ করে, কোনো পর্দা নেই' },
      { icon: 'phone', title: 'স্ক্যান', text: 'শিক্ষক ফোনে কাগজগুলো স্ক্যান করেন; ইন্টারনেট ছাড়াও চলে' },
      { icon: 'sparkles', title: 'পড়া', text: 'এআই উত্তর পড়ে; অনিশ্চিত উত্তর শিক্ষক নিশ্চিত করেন' },
      { icon: 'layers', title: 'রেকর্ড', text: 'প্রতিটি শিশুর দক্ষতার রেকর্ড হালনাগাদ হয়' },
      { icon: 'target', title: 'পরের ধাপ', text: 'ফিডব্যাক চিরকুট ও পরের ক্লাসের ছোট দল' },
    ],
    piecesTitle: 'ব্যবস্থার পাঁচটি অংশ',
    pieces: [
      { icon: 'sparkles', title: 'শিক্ষক সহকারী', text: 'কাজের কাগজ, খেলার পরিকল্পনা ও প্রশ্ন তৈরি করে। ব্যবহারের আগে শিক্ষকেরা প্রতিটি যাচাই করেন।' },
      { icon: 'users', title: 'স্মার্ট গ্রুপিং', text: 'পরের ক্লাসের জন্য ৩–৪টি নমনীয় দল প্রস্তাব করে, কখনো দক্ষতা অনুযায়ী নাম দেয় না।' },
      { icon: 'dashboard', title: 'অগ্রগতি ড্যাশবোর্ড', text: 'শিক্ষককে দেখায় কোন শিশু কোন দক্ষতা অর্জন করেছে, আর কে আটকে আছে।' },
      { icon: 'scan', title: 'উত্তরপত্র স্ক্যানার', text: 'ফোনের স্ক্যান থেকে বৃত্ত, অঙ্ক, চিহ্নিত ছবি ও ছোট শব্দ পড়ে।' },
      // TODO(research): see the English entry.
      { icon: 'mic', title: 'মৌখিক যাচাই', text: 'শিশুর সাথে ছোট মৌখিক যাচাই। বিস্তারিত গবেষণা দল নিশ্চিত করবে।', todo: true },
    ],
  },

  policy8: {
    kind: 'policy',
    eyebrow: 'পাইলট নীতি ৫টির ১ম',
    title: 'তাৎক্ষণিক ফিডব্যাক',
    icon: 'check',
    tint: 'sky',
    number: 'নীতি ৮',
    anchor: 'জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.১৬; শিক্ষানীতি ২০১০ অধ্যায় ২১',
    classes: '১ম–৫ম শ্রেণি · বাংলা ও গণিত',
    steps: [
      'সপ্তাহে ৩ দিন, শিশুরা ৫ মিনিট একটি ছোট কাগজের “এক্সিট টিকিটে” কাজ করে, কোনো নম্বর ছাড়া',
      'ক্লাসের পর শিক্ষক ফোনে টিকিটগুলো স্ক্যান করেন',
      'পরের ক্লাসে: প্রতিটি শিশুর প্রয়োজন অনুযায়ী ছোট দলে ১০ মিনিটের একটি কাজ',
    ],
    aiDoes: ['বন্ধ প্রশ্নের উত্তর পড়ে ও যাচাই করে', 'দল ও প্রতিটি দলের জন্য একটি কাজ প্রস্তাব করে'],
    aiNever: ['কোনো শিশুকে নম্বর, স্থান বা তুলনা দেখায় না', 'শিক্ষক ছাড়া অনিশ্চিত নম্বর চূড়ান্ত করে না'],
    forChild: [
      'ঘাটতি ধরা পড়ে কয়েক দিনের মধ্যেই, পরীক্ষার সময় নয়',
      'আজ যা বোঝেনি, ঠিক সেই বিষয়ে সাহায্য',
      'ছোট ও সদয় পরের-ধাপের চিরকুট, কখনো নম্বর নয়',
    ],
  },

  policy1: {
    kind: 'policy',
    eyebrow: 'পাইলট নীতি ৫টির ২য়',
    title: 'ব্যক্তিগত মাপে শেখা',
    icon: 'target',
    tint: 'leaf',
    number: 'নীতি ১',
    anchor: 'জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.১৪; শিক্ষানীতি ২০১০ লক্ষ্য ১২',
    classes: '২য়–৫ম শ্রেণি · বাংলা ও গণিত',
    steps: [
      'ছোট একটি যাচাই শেখার সিঁড়িতে প্রতিটি শিশুর সঠিক ধাপ খুঁজে দেয়',
      'সপ্তাহে ৩ দিন ১৫ মিনিটের অনুশীলন, ক্লাসে শিক্ষকের উপস্থিতিতে',
      'একটি ধাপ আয়ত্ত হলে শিশু ওপরে ওঠে; প্রথমবার চেষ্টার পরই কেবল ইঙ্গিত মেলে',
    ],
    aiDoes: ['শিক্ষক-যাচাইকৃত প্রশ্নভান্ডার থেকে পরের প্রশ্ন বাছাই করে', 'নির্দিষ্ট ক্রমে ইঙ্গিত ও সমাধান করা উদাহরণ দেয়'],
    aiNever: ['শিশুর সাথে চ্যাট করে না বা খোলা প্রশ্নের উত্তর দেয় না', 'ক্লাসে শিক্ষক না থাকলে চলে না'],
    forChild: [
      'আপনার সন্তানের নিজের স্তরে কাজ: খুব সহজও নয়, খুব কঠিনও নয়',
      'আগের ক্লাসের ঘাটতি পূরণে সাহায্য',
      'পর্দার সময় সংক্ষিপ্ত, সবসময় শিক্ষকের উপস্থিতিতে',
    ],
  },

  policy2: {
    kind: 'policy',
    eyebrow: 'পাইলট নীতি ৫টির ৩য়',
    title: 'খেলার মাধ্যমে শেখা',
    icon: 'puzzle',
    tint: 'sun',
    number: 'নীতি ২',
    anchor: 'শিক্ষানীতি ২০১০ অধ্যায় ২ক; জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.১৪',
    classes: 'প্রাক-প্রাথমিক: প্লে ও নার্সারি (এবং ১ম শ্রেণি)',
    steps: [
      'বাংলায় ছাপা এক পাতার দৈনিক খেলার পরিকল্পনা, একটি শেখার লক্ষ্যসহ',
      'বীজ, পাথর, কাপ ও পাতা দিয়ে ৩০–৪০ মিনিটের নির্দেশিত খেলা',
      'শিশুরা যা বানিয়েছে বা পেয়েছে তা দেখায়; শিক্ষক লক্ষ করেন, কখনো নম্বর দেন না',
    ],
    aiDoes: ['যাচাই করা কার্যক্রমের নমুনা থেকে প্রতিদিনের পরিকল্পনা তৈরি করে', 'স্থানীয় উপকরণ ও শিক্ষকের প্রশ্ন প্রস্তাব করে'],
    aiNever: ['শিশুদের সরাসরি ব্যবহারের জন্য কিছু তৈরি করে না', 'শিশুদের নম্বর বা স্থান দেয় না'],
    forChild: [
      'আনন্দের খেলায় গোনা, ধ্বনি ও নকশা শেখা',
      'সহজ খেলায় আত্মনিয়ন্ত্রণ ও মনোযোগ গড়ে ওঠে',
      'আপনার সন্তান কী অনুশীলন করল, প্রতি মাসে একটি ছোট নোট',
    ],
  },

  policy19: {
    kind: 'policy',
    eyebrow: 'পাইলট নীতি ৫টির ৪র্থ',
    title: 'সৃজনশীলতা ও শিল্পকলা',
    icon: 'palette',
    tint: 'coral',
    number: 'নীতি ১৯',
    anchor: 'জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.৬ (মূল যোগ্যতা ৬)',
    classes: '১ম–৫ম শ্রেণি · শিল্প ও সংস্কৃতি ক্লাস',
    steps: [
      'শিশু প্রথমে নিজের ভাবনা তৈরি করে, এআই বা কোনো নমুনা ছাড়াই',
      'পরের সপ্তাহে একটি ছাপা কার্ড তার ভাবনা নিয়ে খোলা “যদি…” প্রশ্ন করে',
      'সে ভাবনাটি আরও বাড়ায়, আর প্রদর্শনীতে প্রতিটি শিশুর কাজ দেখানো হয়',
    ],
    aiDoes: ['শিশুর দেওয়া শিরোনাম ও স্ক্যান করা কাজ পড়ে', 'সহজ বাংলায় ২–৩টি খোলা প্রশ্ন লেখে'],
    aiNever: ['শিশুর কাজের কোনো অংশ আঁকে, লেখে বা শেষ করে না', 'শিশুদের বিচার, নম্বর বা তুলনা করে না'],
    forChild: [
      'আপনার সন্তানের নিজের ভাবনাই সবসময় আগে',
      'কল্পনা বাড়ানোর প্রশ্ন, নকল করার উত্তর নয়',
      'স্থানীয় কাজ: সুন্দরবনের নতুন প্রাণী, কথা বলা রিকশা',
    ],
  },

  policy5: {
    kind: 'policy',
    eyebrow: 'পাইলট নীতি ৫টির ৫ম',
    title: 'ভালো প্রশ্ন করতে শেখা',
    icon: 'question',
    tint: 'accent',
    number: 'নীতি ৫',
    anchor: 'জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.১৪; শিক্ষানীতি ২০১০ লক্ষ্য ১০',
    classes: '২য়–৫ম শ্রেণি · বিজ্ঞান বা বাংলাদেশ ও বিশ্বপরিচয়',
    steps: [
      'স্থানীয় জীবনের একটি ছবি: নৌকা ভাসে কিন্তু পাথর ডোবে কেন?',
      'শিশুরা যত পারে প্রশ্ন করে, তারপর সেগুলো সাজায় ও আরও ভালো করে',
      'ক্লাস হাতে-কলমে ছোট পরীক্ষায় উত্তর খোঁজে, আর শিক্ষক ব্যাখ্যা করেন',
    ],
    aiDoes: ['পর্দায় ক্লাসের প্রশ্নগুলো গুছিয়ে দেখায়', 'জিজ্ঞেস করে, “আমরা কীভাবে জানতে পারি?”'],
    aiNever: ['প্রশ্নের উত্তর দেয় না; ক্লাস নিজেই খুঁজে বের করে', 'প্রশংসার জন্য একজন “সেরা” শিশু বাছাই করে না'],
    forChild: [
      'কৌতূহলকে শক্তি হিসেবে দেখা হয়, বিঘ্ন হিসেবে নয়',
      'বিজ্ঞানীর মতো “কেন” আর “যদি” জিজ্ঞেস করতে শেখে',
      'শিক্ষকের নেতৃত্বে হাতে-কলমে খুঁজে বের করা',
    ],
  },

  benefits: {
    kind: 'benefits',
    eyebrow: 'অভিভাবকদের জন্য',
    title: 'আপনার সন্তান যা পাবে',
    intro: 'ফিউচার থিংকার্স পাইলট স্কুল হওয়ার মানে আপনার পরিবারের জন্য কী।',
    points: [
      { icon: 'phone', title: 'স্কুলে পৌঁছানো ও ছুটির বার্তা', text: 'সন্তান স্কুলে পৌঁছালে ও ছুটির পর বের হলে হোয়াটসঅ্যাপ বা এসএমএসে বার্তা।' },
      { icon: 'results', title: 'অনলাইনে ফলাফল প্রকাশ', text: 'সন্তানের ফলাফল অনলাইনে, যেকোনো জায়গা থেকে দেখুন।' },
      { icon: 'cctv', title: 'সিসিটিভি ক্যামেরা দেখার সুযোগ', text: 'অভিভাবকেরা স্কুলের সিসিটিভি ক্যামেরা দেখার সুযোগ পাবেন।' },
      { icon: 'target', title: 'ব্যক্তিগত মনোযোগ', text: 'প্রতিটি ক্লাসে আপনার সন্তানের নিজের স্তর অনুযায়ী কাজ ও সাহায্য।' },
      { icon: 'heart', title: 'নিয়মিত অগ্রগতির খবর', text: 'আপনার সন্তান কী অনুশীলন করছে ও কীভাবে বেড়ে উঠছে, কোনো তকমা, নম্বর বা স্থান ছাড়া।' },
      { icon: 'clock', title: 'নিরাপদ ও সীমিত পর্দার সময়', text: 'বেশির ভাগ কাজ শুধু কাগজে। পর্দার ব্যবহার সংক্ষিপ্ত, সীমিত, লিপিবদ্ধ ও তত্ত্বাবধানে।' },
      { icon: 'school', title: 'গবেষণা অংশীদার স্কুল', text: 'নতুন শেখার সরঞ্জাম আগেভাগে, আর ট্যাবল্যাব রিসার্চের প্রশিক্ষণ পাওয়া শিক্ষক।' },
      { icon: 'trending', title: 'প্রতিদিন ১% মানসিকতা', text: 'প্রতিদিন ছোট পদক্ষেপ: ১% ভালো। প্রতিটি শিশুর জন্য আমাদের পথনির্দেশক লক্ষ্য।' },
    ],
    goalNote: '“প্রতিদিন ১% ভালো” প্রকল্পের পথনির্দেশক লক্ষ্য, কোনো মাপা ফল বা প্রতিশ্রুতি নয়।',
    fairNote:
      'ন্যায্য তুলনার জন্য গবেষণার বছরে কিছু শ্রেণি বা শিশু আজকের পদ্ধতিতেই পড়বে। পরে প্রতিটি শিশুকে সবচেয়ে কার্যকর পদ্ধতিটি দেওয়া হবে।',
  },

  team: {
    kind: 'team',
    eyebrow: 'আমাদের দল ও নীতি',
    title: 'ফিউচার থিংকার্সের পেছনে যাঁরা',
    people: [
      { role: 'প্রধান গবেষক', name: 'খন্দকার রিফাত মুহতাসিম', position: 'সিইও, ট্যাবল্যাব রিসার্চ' },
      { role: 'সহ-গবেষক', name: 'রুপক কান্তি দেব', position: 'সিইও, StudyInfo.app' },
      { role: 'সহ-গবেষক', name: 'মোহাম্মদ আরশ আলী', position: 'পরিচালক, আইডিয়াল কিন্ডারগার্টেন স্কুল' },
      { role: 'সহ-গবেষক', name: 'মো. আজিজুল হাকিম রাহী', position: 'সিইও, ব্লু স্কাই ইন্টারন্যাশনাল' },
    ],
    principlesTitle: 'আমাদের পাঁচটি অঙ্গীকার',
    principles: [
      { title: 'শিশুরাই প্রথম', text: 'শিশুদের নিরাপত্তা ও কল্যাণ সবকিছুর আগে।' },
      { title: 'অভিভাবকের সম্মতি', text: 'লিখিত অনুমতি ছাড়া কোনো শিশু অংশ নেয় না।' },
      { title: 'তথ্যের গোপনীয়তা', text: 'শিশুদের তথ্য গোপন থাকে এবং শুধু এই গবেষণায় ব্যবহৃত হয়।' },
      { title: 'যৌথ স্বীকৃতি', text: 'প্রকাশনায় দুই অংশীদারই স্বীকৃতি পায়।' },
      { title: 'স্বচ্ছতা', text: 'পরিকল্পনা, সমস্যা ও ফলাফল খোলাখুলি জানানো হয়।' },
    ],
  },

  cta: {
    kind: 'cta',
    eyebrow: 'শিক্ষাবর্ষ ২০২৭',
    title: 'ভর্তি চলছে: প্লে থেকে পঞ্চম শ্রেণি',
    headline: 'আপনার সন্তানকে ফিউচার থিংকার হিসেবে এগিয়ে দিন।',
    sub: 'কয়েক মিনিটে অনলাইনে আবেদন করুন, অথবা স্কুল অফিসে ফোন করুন।',
    button: 'অনলাইনে আবেদন করুন',
    qrTitle: 'স্ক্যান করে আবেদন করুন',
    qrText: 'মোবাইলের ক্যামেরা কোডটির দিকে ধরুন।',
    qrAlt: 'অনলাইন ভর্তি ফরম খোলার কিউআর কোড',
    contactTitle: 'যোগাযোগ করুন',
  },
}

export const deck: Record<Lang, Deck> = { en, bn }
export const deckUi: Record<Lang, DeckUi> = { en: enUi, bn: bnUi }
