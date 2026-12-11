// Bilingual content and strict TypeScript schema for the 9-slide parent presentation
// at /future-thinkers/presentation.
//
// Accuracy rules:
// - Primary school brand: Ideal Kindergarten School (IKS).
// - Programme: Future Thinkers; Learning philosophy: Einzo = Einstein × Picasso.
// - Research & tech partner: Tablab Research.
// - All statistics & academic citations are verified against `five_priority_policies_detailed.md`.
// - The IKS pilot begins in 2027; never imply pilot outcomes already exist.
// - Optional real school photos, testimonials, or unconfirmed school services stay behind
//   explicit `TODO(school)` fields and remain hidden when empty.
import type { Lang, Photo, Testimonial } from '../data/content'

export type DeckIcon =
  | 'book'
  | 'brain'
  | 'brainCircuit'
  | 'camera'
  | 'chart'
  | 'check'
  | 'clipboardList'
  | 'clock'
  | 'compass'
  | 'eye'
  | 'flask'
  | 'graduation'
  | 'heart'
  | 'layers'
  | 'lightbulb'
  | 'lock'
  | 'message'
  | 'palette'
  | 'paper'
  | 'pencil'
  | 'phone'
  | 'printer'
  | 'puzzle'
  | 'qr'
  | 'question'
  | 'scan'
  | 'school'
  | 'shield'
  | 'sparkles'
  | 'sprout'
  | 'target'
  | 'trending'
  | 'users'

export type SlideTint = 'sky' | 'leaf' | 'sun' | 'coral' | 'accent'

export type IconPoint = {
  icon: DeckIcon
  title: string
  text: string
  note?: string
}

type SlideBase = {
  eyebrow: string
  title: string
  menuTitle: string
}

export type CoverSlide = SlideBase & {
  kind: 'cover'
  tagline: string
  subtitle: string
  partnerLine: string
  venn: {
    science: string
    art: string
    center: string
  }
  brandHierarchy: {
    label: string
    name: string
  }[]
  /** TODO(school): optional verified school front/classroom photo (never stock photos). */
  schoolPhoto: Photo | null
}

export type ProblemSlide = SlideBase & {
  kind: 'problem'
  intro: string
  cards: [IconPoint, IconPoint, IconPoint]
  contrastTitle: string
  contrastStages: [string, string, string, string]
  bottomMessage: string
}

export type SolutionSlide = SlideBase & {
  kind: 'solution'
  intro: string
  principles: [IconPoint, IconPoint, IconPoint]
  processTitle: string
  steps: [
    { step: string; title: string; text: string; icon: DeckIcon },
    { step: string; title: string; text: string; icon: DeckIcon },
    { step: string; title: string; text: string; icon: DeckIcon },
  ]
}

export type FatherLinearStep = {
  step: string
  title: string
  detail: string
  highlight?: string
  icon: DeckIcon
}

export type FatherStorySlide = SlideBase & {
  kind: 'fatherStory'
  narrativeLabel: string
  storyIntro: string
  leftPanel: {
    era: string
    caption: string
    linearSteps: [FatherLinearStep, FatherLinearStep, FatherLinearStep, FatherLinearStep]
    footnote: string
  }
  rightPanel: {
    era: string
    caption: string
    items: string[]
    insight: string
  }
  centralQuestion: string
  bottomBridge: string
}

export type WheelStepId = 'teach' | 'prepare' | 'print' | 'scan' | 'analyse'

export type WheelStep = {
  id: WheelStepId
  number: string
  tag: string
  title: string
  shortText: string
  ayaanStory: string
  vignetteLabel: string
  icon: DeckIcon
  tint: SlideTint
}

export type AtomicStorySlide = SlideBase & {
  kind: 'atomicStory'
  subtitle: string
  illustrativeLabel: string
  center: {
    percent: string
    growthLabel: string
    support: string
    philosophyNote: string
  }
  steps: [WheelStep, WheelStep, WheelStep, WheelStep, WheelStep]
  repeatLabel: string
  loopSummary: string
  loopChain: [string, string, string, string, string, string]
}

export type PillarItem = {
  id: 'policy8' | 'policy1' | 'policy2' | 'policy19' | 'policy5'
  icon: DeckIcon
  tint: SlideTint
  title: string
  classes: string
  benefit: string
  exampleLabel: string
  example: string
}

export type PillarsSlide = SlideBase & {
  kind: 'pillars'
  subtitle: string
  pillars: [PillarItem, PillarItem, PillarItem, PillarItem, PillarItem]
  teacherNote: string
}

export type SchoolServiceItem = {
  icon: DeckIcon
  title: string
  text: string
  status: 'available' | 'planned'
  statusLabel: string
}

export type SchoolBenefitsSlide = SlideBase & {
  kind: 'schoolBenefits'
  servicesTitle: string
  services: SchoolServiceItem[]
  /** TODO(school): add WhatsApp arrival alerts, online results portal, or CCTV access here ONLY once confirmed by IKS. */
  confirmedExtraServices: SchoolServiceItem[]
  environmentTitle: string
  environment: IconPoint[]
  leadershipTitle: string
  leaders: { role: string; name: string }[]
  /** TODO(school): optional verified school campus photo and guardian quote. */
  campusPhoto: Photo | null
  parentTestimonial: Testimonial | null
}

export type ResearchFaqSlide = SlideBase & {
  kind: 'researchFaq'
  subtitle: string
  researchTitle: string
  findings: [
    { title: string; summary: string; reference: string },
    { title: string; summary: string; reference: string },
    { title: string; summary: string; reference: string },
    { title: string; summary: string; reference: string },
  ]
  assurancesTitle: string
  assurances: [IconPoint, IconPoint, IconPoint, IconPoint]
  timelineTitle: string
  timeline: [
    { label: string; when: string },
    { label: string; when: string },
    { label: string; when: string },
    { label: string; when: string },
  ]
  timelineNote: string
  researchLinkLabel: string
}

export type CtaSlide = SlideBase & {
  kind: 'cta'
  headline: string
  closingMessage: string
  stepsTitle: string
  steps: [
    { step: string; title: string; text: string; icon: DeckIcon },
    { step: string; title: string; text: string; icon: DeckIcon },
    { step: string; title: string; text: string; icon: DeckIcon },
  ]
  primaryCta: string
  secondaryCta: string
  contactTitle: string
  qrTitle: string
  qrText: string
  qrAlt: string
  researchLinkLabel: string
}

export type Slide =
  | CoverSlide
  | ProblemSlide
  | SolutionSlide
  | FatherStorySlide
  | AtomicStorySlide
  | PillarsSlide
  | SchoolBenefitsSlide
  | ResearchFaqSlide
  | CtaSlide

export type SlideKey = Slide['kind']

export type SlideTuple = readonly [
  CoverSlide,
  ProblemSlide,
  SolutionSlide,
  FatherStorySlide,
  AtomicStorySlide,
  PillarsSlide,
  SchoolBenefitsSlide,
  ResearchFaqSlide,
  CtaSlide,
]

export type DeckUi = {
  deckLabel: string
  footer: string
  regionLabel: string
  prev: string
  next: string
  enterFullscreen: string
  exitFullscreen: string
  slideOf: string
  announce: string
  keyboardHint: string
  back: string
  backLabel: string
  jumpMenuLabel: string
  jumpToSlide: string
  closeMenu: string
}

const enUi: DeckUi = {
  deckLabel: 'Future Thinkers',
  footer: 'Ideal Kindergarten School × Tablab Research',
  regionLabel: 'Future Thinkers parent presentation',
  prev: 'Previous slide',
  next: 'Next slide',
  enterFullscreen: 'Full screen',
  exitFullscreen: 'Exit full screen',
  slideOf: '{n} of {total}',
  announce: 'Slide {n} of {total}: {title}',
  keyboardHint: 'Use the left and right arrow keys, Space, or swipe to move between slides.',
  back: 'Programme details',
  backLabel: 'Back to the Future Thinkers programme and research page',
  jumpMenuLabel: 'Choose a slide',
  jumpToSlide: 'Go to slide {n}: {title}',
  closeMenu: 'Close slide list',
}

const bnUi: DeckUi = {
  deckLabel: 'ফিউচার থিংকার্স',
  footer: 'আইডিয়াল কিন্ডারগার্টেন স্কুল × Tablab Research',
  regionLabel: 'ফিউচার থিংকার্স অভিভাবক উপস্থাপনা',
  prev: 'আগের স্লাইড',
  next: 'পরের স্লাইড',
  enterFullscreen: 'পূর্ণ পর্দা',
  exitFullscreen: 'পূর্ণ পর্দা বন্ধ করুন',
  slideOf: '{total}টির মধ্যে {n}',
  announce: 'স্লাইড {n}/{total}: {title}',
  keyboardHint: 'স্লাইড বদলাতে বাম-ডান তীর বোতাম, স্পেস চাপুন অথবা আঙুল দিয়ে সোয়াইপ করুন।',
  back: 'বিস্তারিত তথ্য',
  backLabel: 'ফিউচার থিংকার্স বিস্তারিত গবেষণা ও কর্মসূচি পৃষ্ঠায় ফিরে যান',
  jumpMenuLabel: 'স্লাইড বেছে নিন',
  jumpToSlide: 'স্লাইড {n}-এ যান: {title}',
  closeMenu: 'স্লাইড তালিকা বন্ধ করুন',
}

const enSlides: SlideTuple = [
  {
    kind: 'cover',
    menuTitle: 'The Promise',
    eyebrow: 'Admission Open 2027 · Play to Class 5',
    title: 'Future Thinkers: The Next Einzo Project',
    tagline: 'Einzo = Einstein × Picasso',
    subtitle: 'Give your child a mind that thinks like a scientist and creates like an artist.',
    partnerLine: 'Presented at Ideal Kindergarten School · In partnership with Tablab Research',
    venn: {
      science: 'Thinks like a scientist',
      art: 'Creates like an artist',
      center: 'Einzo',
    },
    brandHierarchy: [
      { label: 'School', name: 'Ideal Kindergarten School' },
      { label: 'Programme', name: 'Future Thinkers' },
      { label: 'Philosophy', name: 'Einzo' },
      { label: 'Research Partner', name: 'Tablab Research' },
    ],
    schoolPhoto: null, // TODO(school): real photo of IKS campus or classroom when supplied.
  },
  {
    kind: 'problem',
    menuTitle: 'The Classroom Challenge',
    eyebrow: 'The problem',
    title: "Every child is different. But every child doesn't learn in the same way.",
    intro: 'Caring teachers work hard every day, yet traditional classroom routines leave little room for individual pace.',
    cards: [
      {
        icon: 'users',
        title: 'Limited individual attention',
        text: "In a large classroom, it can be difficult for one teacher to understand every child's learning needs every day.",
        note: 'Across Bangladesh, classes of 40–60 pupils make daily tracking difficult (Pilot Design §3.3).',
      },
      {
        icon: 'trending',
        title: 'Different learning levels',
        text: 'Some children understand quickly. Others need more time, practice, or a different explanation.',
        note: 'NSA 2022 found over 60% of Grade 3 and 70% of Grade 5 pupils assessed were below grade level in maths.',
      },
      {
        icon: 'book',
        title: 'Memorising versus understanding',
        text: 'Remembering an answer is not the same as understanding why it works.',
      },
    ],
    contrastTitle: 'From memorising to true thinking',
    contrastStages: ['Memorising an answer', 'Understanding a concept', 'Applying knowledge', 'Asking a question'],
    bottomMessage: 'Children need more than answers. They need opportunities to understand, explore, and think.',
  },
  {
    kind: 'solution',
    menuTitle: 'A Better Balance',
    eyebrow: 'Our philosophy',
    title: 'Smart support for teachers. More thinking, playing, and creating for children.',
    intro: 'Technology stays quietly behind the scenes to assist teachers—so children spend their energy on paper, play, and curiosity.',
    principles: [
      {
        icon: 'paper',
        title: 'Paper First, Screen-Light Learning',
        text: 'Children learn through printed activities, physical materials, conversation, and hands-on experiences.',
      },
      {
        icon: 'school',
        title: 'Teacher Always in Charge',
        text: 'Teachers guide learning, review AI-assisted suggestions, and decide what happens next.',
      },
      {
        icon: 'target',
        title: 'Every Child Has a Next Step',
        text: 'Activities and feedback can help teachers identify where children may need further support.',
      },
    ],
    processTitle: 'How the classroom loop stays human',
    steps: [
      {
        step: 'Step 1',
        title: 'Learn and Explore',
        text: 'Children work on paper, play, ask questions, and participate in activities.',
        icon: 'pencil',
      },
      {
        step: 'Step 2',
        title: 'Teacher Reviews Learning',
        text: "The teacher may use programme tools to review children's work and identify possible learning gaps.",
        icon: 'scan',
      },
      {
        step: 'Step 3',
        title: 'Personal Next Step',
        text: 'The teacher plans suitable practice, feedback, or group activities.',
        icon: 'sparkles',
      },
    ],
  },
  {
    kind: 'fatherStory',
    menuTitle: "Ayaan's Father's Story",
    eyebrow: 'Why change?',
    title: "The world has changed. Shouldn't learning evolve too?",
    narrativeLabel: "Ayaan's father's story · Illustrative example",
    storyIntro: "When Ayaan's father was in school, learning followed one straight line to the examination hall.",
    leftPanel: {
      era: "Ayaan's father's linear path",
      caption: 'A familiar system where last-minute memory could still bring good marks.',
      linearSteps: [
        {
          step: '01',
          title: 'Listen & copy',
          detail: 'Read textbook & copy teacher notes',
          icon: 'book',
        },
        {
          step: '02',
          title: 'Memorise',
          detail: 'Repeat fixed answers by heart',
          icon: 'layers',
        },
        {
          step: '03',
          title: 'Night before exam',
          detail: 'Study hard the night before',
          highlight: 'Can still score well',
          icon: 'clock',
        },
        {
          step: '04',
          title: 'Exam & forget',
          detail: 'Pass the test, then move on',
          icon: 'check',
        },
      ],
      footnote: 'One could do well in exams by studying the night before—without deep understanding.',
    },
    rightPanel: {
      era: "Ayaan's technological world today",
      caption: 'Children are growing up in a very different era.',
      items: ['Smartphones', 'Computers', 'Artificial intelligence', 'New kinds of work', 'Rapidly changing knowledge'],
      insight: 'Today, memorised answers are on every screen—what sets a child apart is thinking, questioning, and creating.',
    },
    centralQuestion:
      '“In today’s technological world, do you think Ayaan should be taught like that—studying just the night before an exam?”',
    bottomBridge: 'A fair question. Our answer replaces the one-night sprint with steady daily growth.',
  },
  {
    kind: 'atomicStory',
    menuTitle: "Ayaan's 1% Growth Wheel",
    eyebrow: "Ayaan's learning journey · Illustrative example",
    title: 'The 1% Growth Wheel',
    subtitle: 'A continuous cycle where teachers guide, technology supports, and Ayaan keeps growing.',
    illustrativeLabel: "Ayaan's story (illustrative) · Not measured IKS data",
    center: {
      percent: '1%',
      growthLabel: 'GROWTH',
      support: 'Small steps. Every day. Continuous learning.',
      philosophyNote: 'Learning philosophy — not a guaranteed daily rate.',
    },
    steps: [
      {
        id: 'teach',
        number: '01',
        tag: 'TEACH',
        title: 'Teacher teaches the lesson',
        shortText: 'Learning begins with the teacher.',
        ayaanStory: 'Teacher explains tens & ones on the board; Ayaan listens and asks questions.',
        vignetteLabel: 'Classroom lesson · Question & curiosity',
        icon: 'graduation',
        tint: 'sky',
      },
      {
        id: 'prepare',
        number: '02',
        tag: 'PREPARE',
        title: 'Prepare class activities',
        shortText: 'Choose the class. Select the subject. Print the activities.',
        ayaanStory: 'In Classwork, the teacher picks Class 2, selects Maths, and clicks Print.',
        vignetteLabel: 'Class 2 · Maths · Print',
        icon: 'clipboardList',
        tint: 'leaf',
      },
      {
        id: 'print',
        number: '03',
        tag: 'PRINT & DISTRIBUTE',
        title: 'Individual QR sheets',
        shortText: 'Every child receives an activity sheet with their own QR code.',
        ayaanStory: 'Ayaan gets a printed sheet with a fictional QR tag—no screen required.',
        vignetteLabel: 'Fictional ID: AYN-02 · Paper sheet',
        icon: 'printer',
        tint: 'sun',
      },
      {
        id: 'scan',
        number: '04',
        tag: 'COMPLETE & SCAN',
        title: 'Complete & teacher scans',
        shortText: 'Students complete the work. The teacher scans their responses.',
        ayaanStory: 'Ayaan writes & draws on paper; his teacher scans sheets with a camera.',
        vignetteLabel: 'Teacher camera scan · Software-assisted',
        icon: 'scan',
        tint: 'coral',
      },
      {
        id: 'analyse',
        number: '05',
        tag: 'ANALYSE & PERSONALISE',
        title: 'AI & Machine Learning insights',
        shortText: 'AI & ML collect Ayaan’s data, prepare the next activity, and show the teacher what the student is missing.',
        ayaanStory:
          'AI & ML collect Ayaan’s responses, highlight what he is missing, and prepare the next activity for the teacher to review.',
        vignetteLabel: 'Teacher reviews · Next activity',
        icon: 'brainCircuit',
        tint: 'accent',
      },
    ],
    repeatLabel: 'Repeats continuously',
    loopSummary:
      'Every learning cycle helps the teacher understand Ayaan better, and helps Ayaan take the next small step towards becoming more knowledgeable, thoughtful, and creative.',
    loopChain: ['Teach', 'Prepare', 'Print & Distribute', 'Complete & Scan', 'Analyse & Personalise', 'Teach Again'],
  },
  {
    kind: 'pillars',
    menuTitle: 'Five Learning Pillars',
    eyebrow: 'How Future Thinkers works',
    title: 'Five ways to help children become Future Thinkers',
    subtitle: 'Five teacher-led educational practices anchored in national education policy—designed around thinking, play, and creativity.',
    pillars: [
      {
        id: 'policy8',
        icon: 'check',
        tint: 'sky',
        title: 'Real-Time Check-Ins',
        classes: 'Class 1–5',
        benefit: 'Regular short activities help teachers notice learning gaps before examination time.',
        exampleLabel: 'In class',
        example: '5-minute paper check-in, no marks',
      },
      {
        id: 'policy1',
        icon: 'target',
        tint: 'leaf',
        title: 'Own-Pace Practice',
        classes: 'Class 2–5',
        benefit: 'Children receive practice suited to their current understanding and learning needs.',
        exampleLabel: 'In class',
        example: 'Step-by-step ladder in Bangla & maths',
      },
      {
        id: 'policy2',
        icon: 'puzzle',
        tint: 'sun',
        title: 'Learning Through Play',
        classes: 'Play–Class 1',
        benefit: 'Children explore counting, sounds, patterns, and focus through enjoyable hands-on activities.',
        exampleLabel: 'In class',
        example: 'Seeds, stones, cups & guided games',
      },
      {
        id: 'policy19',
        icon: 'palette',
        tint: 'coral',
        title: 'Creativity and Arts',
        classes: 'Class 1–5',
        benefit: 'Children develop original ideas through drawing, storytelling, making, and creative challenges.',
        exampleLabel: 'Local prompt',
        example: 'A talking rickshaw or new Sundarbans animal',
      },
      {
        id: 'policy5',
        icon: 'question',
        tint: 'accent',
        title: 'Asking Good Questions',
        classes: 'Class 2–5',
        benefit: 'Children practise asking why, how, and what-if questions through guided exploration.',
        exampleLabel: 'Local inquiry',
        example: 'Why does a boat float while a stone sinks?',
      },
    ],
    teacherNote: 'Every pillar is a classroom teaching practice led by your child’s teacher—never an unsupervised app.',
  },
  {
    kind: 'schoolBenefits',
    menuTitle: 'Why IKS',
    eyebrow: 'Why Ideal Kindergarten School?',
    title: 'Peace of mind for parents. Care and support for every child.',
    servicesTitle: 'Parent communication & school services',
    services: [
      {
        icon: 'shield',
        title: 'Caring supervision all day',
        text: 'Children are looked after at every step of the school day, from arrival to pick-up.',
        status: 'available',
        statusLabel: 'Available now',
      },
      {
        icon: 'phone',
        title: 'Direct office & WhatsApp contact',
        text: 'Reach the school office directly by phone or WhatsApp for any parent enquiry.',
        status: 'available',
        statusLabel: 'Available now',
      },
      {
        icon: 'qr',
        title: 'Online admission & activity',
        text: 'Simple online admission form with a playful, stress-free picture activity.',
        status: 'available',
        statusLabel: 'Available now',
      },
      {
        icon: 'message',
        title: 'Monthly play & progress updates',
        text: 'Short notes sharing what your child practised—without marks, ranks, or labels.',
        status: 'planned',
        statusLabel: 'Planned for 2027 pilot',
      },
    ],
    // TODO(school): Add WhatsApp arrival/departure alerts, guardian CCTV access, or online results portal here once formally confirmed by IKS.
    confirmedExtraServices: [],
    environmentTitle: 'The Future Thinkers learning environment',
    environment: [
      {
        icon: 'school',
        title: 'Teacher-guided learning',
        text: 'Warm, disciplined classrooms from Play to Class 5 with teachers in charge.',
      },
      {
        icon: 'target',
        title: 'Individual attention',
        text: 'More opportunities to spot who needs help or an extra challenge.',
      },
      {
        icon: 'puzzle',
        title: 'Play, creativity & inquiry',
        text: 'Hands-on play in early years alongside questioning and arts across primary.',
      },
      {
        icon: 'clock',
        title: 'Screen-light activities',
        text: 'Paper-first daily tasks; any classroom screen time is brief, capped, and supervised.',
      },
      {
        icon: 'graduation',
        title: '2027 teacher training & support',
        text: 'Participating IKS teachers are scheduled to receive Tablab Research training in 2027.',
      },
    ],
    leadershipTitle: 'Programme & school leadership',
    leaders: [
      { role: 'IKS Director', name: 'Mohammed Arosh Ali' },
      { role: 'Principal Investigator', name: 'Khandokar Rifat Muhtasim' },
      { role: 'Co-Investigators', name: 'Rupak Kanti Deb · MD Azizul Hakim Rahi' },
    ],
    campusPhoto: null, // TODO(school): real verified IKS campus photo.
    parentTestimonial: null, // TODO(school): verified parent testimonial with permission.
  },
  {
    kind: 'researchFaq',
    menuTitle: 'Research & Trust',
    eyebrow: 'Trust, research, and parent questions',
    title: 'Built on research. Designed around children.',
    subtitle: 'Built on published educational research. Evaluated through the IKS pilot starting in 2027.',
    researchTitle: 'Published research foundation',
    findings: [
      {
        title: 'Feedback Supports Learning',
        summary: 'Timely, task-focused feedback helps children understand what to improve next, especially those needing extra support.',
        reference: 'Black & Wiliam (1998)',
      },
      {
        title: 'Learning at the Right Level',
        summary: "Matching practice to a child's actual understanding produced significant gains in maths and language.",
        reference: 'Muralidharan, Singh & Ganimian (2019); Banerjee et al. (2007)',
      },
      {
        title: 'Small, Regular Practice',
        summary: 'Brief, low-stakes retrieval practice builds stronger long-term memory than passive re-reading.',
        reference: 'Roediger & Karpicke (2006)',
      },
      {
        title: 'Guided Play and Questioning',
        summary: 'Guided play supports early maths and self-control, while teaching question-asking strengthens reasoning.',
        reference: 'Skene et al. (2022); King (1994)',
      },
    ],
    assurancesTitle: 'Clear assurances for parents',
    assurances: [
      {
        icon: 'book',
        title: 'Curriculum Alignment',
        text: 'Mapped to national competencies (NCF 2021 & NEP 2010) and integrated into school periods alongside core subjects.',
      },
      {
        icon: 'school',
        title: 'Teacher Guidance',
        text: 'Teachers review suggestions before class and remain responsible for every educational decision.',
      },
      {
        icon: 'paper',
        title: 'Screen-Light Learning',
        text: 'Prioritises paper, physical materials, and conversation; children never need personal smartphones.',
      },
      {
        icon: 'lock',
        title: 'Child Privacy and Consent',
        text: 'Written parent consent is required for pilot data; pseudonymised IDs protect privacy, and children’s work never trains AI models without explicit consent.',
      },
    ],
    timelineTitle: '2027–2028 IKS pilot evaluation stages',
    timeline: [
      { label: 'Baseline', when: 'Jan–Feb 2027' },
      { label: 'Midline', when: 'Jun–Jul 2027' },
      { label: 'Endline', when: 'Sep–Nov 2027' },
      { label: 'Retention', when: 'Dec 2027–Feb 2028' },
    ],
    timelineNote: 'Individual pilot policies follow distinct schedules. See the full methodology, wait-list plan, and references on the programme page.',
    researchLinkLabel: 'Explore full research & 5 pilot policies',
  },
  {
    kind: 'cta',
    menuTitle: 'Admission 2027',
    eyebrow: 'Admission Open 2027 · Play to Class 5',
    title: 'Admission Open: Play to Class 5',
    headline: 'Give your child a Future Thinker start in 2027.',
    closingMessage: "Every child has a unique way of learning. Let's help them discover it.",
    stepsTitle: 'Three simple steps to join IKS',
    steps: [
      {
        step: '1',
        title: 'Call or Apply Online',
        text: 'Fill in the online form (including a friendly picture activity) or call our office.',
        icon: 'phone',
      },
      {
        step: '2',
        title: 'Visit the Campus',
        text: 'Meet our teachers and visit Ideal Kindergarten School at Tajpur Bazar, Osmaninagar.',
        icon: 'school',
      },
      {
        step: '3',
        title: 'Complete Admission',
        text: 'Finish enrolment and prepare for a confident start to the 2027 session.',
        icon: 'check',
      },
    ],
    primaryCta: 'Apply Online',
    secondaryCta: 'Contact the School',
    contactTitle: 'Speak with our school office',
    qrTitle: 'Scan to Apply',
    qrText: 'Point your phone camera at the QR code to open the online admission form.',
    qrAlt: 'QR code linking to the Ideal Kindergarten School online admission form',
    researchLinkLabel: 'Read the full 5-policy research plan',
  },
] as const

const bnSlides: SlideTuple = [
  {
    kind: 'cover',
    menuTitle: 'মূল প্রতিশ্রুতি',
    eyebrow: 'ভর্তি চলছে ২০২৭ · প্লে থেকে পঞ্চম শ্রেণি',
    title: 'Future Thinkers: The Next Einzo Project',
    tagline: 'Einzo = আইনস্টাইন × পিকাসো',
    subtitle: 'আপনার সন্তানকে দিন এমন এক মন—যা ভাবে বিজ্ঞানীর মতো, আর সৃষ্টি করে শিল্পীর মতো।',
    partnerLine: 'আইডিয়াল কিন্ডারগার্টেন স্কুলে পরিচালিত · গবেষণা ও প্রযুক্তি সহযোগিতায় Tablab Research',
    venn: {
      science: 'ভাবে বিজ্ঞানীর মতো',
      art: 'সৃষ্টি করে শিল্পীর মতো',
      center: 'Einzo',
    },
    brandHierarchy: [
      { label: 'বিদ্যালয়', name: 'আইডিয়াল কিন্ডারগার্টেন স্কুল' },
      { label: 'কর্মসূচি', name: 'ফিউচার থিংকার্স' },
      { label: 'শিক্ষা দর্শন', name: 'Einzo' },
      { label: 'গবেষণা সহযোগী', name: 'Tablab Research' },
    ],
    schoolPhoto: null,
  },
  {
    kind: 'problem',
    menuTitle: 'শ্রেণিকক্ষের বাস্তবতা',
    eyebrow: 'সমস্যা',
    title: 'প্রতিটি শিশু আলাদা। কিন্তু সবাই একইভাবে শেখে না।',
    intro: 'আমাদের শিক্ষকেরা প্রতিদিন আন্তরিকভাবে চেষ্টা করেন, তবু প্রচলিত শ্রেণিকক্ষের কাঠামোয় প্রতিটি শিশুর আলাদা গতি অনুযায়ী সময় দেওয়া কঠিন হয়ে পড়ে।',
    cards: [
      {
        icon: 'users',
        title: 'ব্যক্তিগত মনোযোগের সীমাবদ্ধতা',
        text: 'বড় ক্লাসে একজন শিক্ষকের পক্ষে প্রতিদিন প্রতিটি শিশুর শেখার প্রয়োজন আলাদাভাবে বোঝা কঠিন হয়ে পড়ে।',
        note: 'বাংলাদেশে ৪০–৬০ শিক্ষার্থীর ক্লাসে প্রতিদিন সবার অগ্রগতি নথিভুক্ত করা কঠিন (পাইলট নকশা §৩.৩)।',
      },
      {
        icon: 'trending',
        title: 'শেখার স্তরে ভিন্নতা',
        text: 'কোনো শিশু দ্রুত বুঝে ফেলে, আবার কারও একটু বেশি সময়, অনুশীলন বা ভিন্নভাবে বোঝানোর প্রয়োজন হয়।',
        note: 'জাতীয় শিক্ষার্থী মূল্যায়ন (NSA) ২০২২-এ তৃতীয় শ্রেণির ৬০%-এর বেশি ও পঞ্চম শ্রেণির ৭০% শিক্ষার্থী গণিতে শ্রেণি-মানের নিচে ছিল।',
      },
      {
        icon: 'book',
        title: 'মুখস্থ বনাম সত্যিকারের বোঝাপড়া',
        text: 'উত্তর মনে রাখা আর সেটি কীভাবে কাজ করে তা বোঝা এক জিনিস নয়।',
      },
    ],
    contrastTitle: 'মুখস্থ থেকে বোঝা ও ভাবনার পথে',
    contrastStages: ['উত্তর মুখস্থ করা', 'মূল ধারণা বোঝা', 'বাস্তবে প্রয়োগ করা', 'নিজে প্রশ্ন করা'],
    bottomMessage: 'শিশুদের শুধু উত্তর জানা নয়—বোঝার, খুঁজে দেখার এবং ভাবার সুযোগ দরকার।',
  },
  {
    kind: 'solution',
    menuTitle: 'সুন্দর ভারসাম্য',
    eyebrow: 'আমাদের শিক্ষা দর্শন',
    title: 'শিক্ষকের জন্য বুদ্ধিদীপ্ত সহায়তা। শিশুদের জন্য বেশি ভাবনা, খেলা ও সৃজনশীলতা।',
    intro: 'প্রযুক্তি পর্দার আড়ালে থেকে শিক্ষককে সাহায্য করে—যাতে শিশুরা কাগজে-কলমে, খেলায় ও কৌতূহলে বেশি সময় দিতে পারে।',
    principles: [
      {
        icon: 'paper',
        title: 'আগে কাগজ-কলম, পর্দা সীমিত',
        text: 'শিশুরা ছাপা কাগজের কাজ, হাতের উপকরণ, কথোপকথন ও হাতে-কলমে অভিজ্ঞতার মাধ্যমে শেখে।',
      },
      {
        icon: 'school',
        title: 'সিদ্ধান্তে সবসময় শিক্ষকই প্রধান',
        text: 'শিক্ষকেরাই পাঠ পরিচালনা করেন, এআই-সহায়তার পরামর্শ যাচাই করেন এবং পরের পদক্ষেপ ঠিক করেন।',
      },
      {
        icon: 'target',
        title: 'প্রতিটি শিশুর জন্য পরের সঠিক ধাপ',
        text: 'নিয়মিত কাজ ও ফিডব্যাক শিক্ষককে বুঝতে সাহায্য করে কোন শিশুর কোথায় বাড়তি সহায়তা প্রয়োজন।',
      },
    ],
    processTitle: 'শ্রেণিকক্ষের সহজ ও মানবিক চক্র',
    steps: [
      {
        step: 'ধাপ ১',
        title: 'শেখা ও খুঁজে দেখা',
        text: 'শিশুরা কাগজে কাজ করে, খেলে, প্রশ্ন করে এবং বিভিন্ন কার্যক্রমে অংশ নেয়।',
        icon: 'pencil',
      },
      {
        step: 'ধাপ ২',
        title: 'শিক্ষকের পর্যালোচনা',
        text: 'শিক্ষক প্রয়োজনে কর্মসূচির টুল ব্যবহার করে শিশুদের কাজ দেখেন ও শেখার ঘাটতি চিহ্নিত করেন।',
        icon: 'scan',
      },
      {
        step: 'ধাপ ৩',
        title: 'ব্যক্তিগত পরের ধাপ',
        text: 'শিশুর প্রয়োজন অনুযায়ী শিক্ষক উপযুক্ত অনুশীলন, ফিডব্যাক বা দলগত কাজের পরিকল্পনা করেন।',
        icon: 'sparkles',
      },
    ],
  },
  {
    kind: 'fatherStory',
    menuTitle: 'আয়ানের বাবার গল্প',
    eyebrow: 'কেন এই পরিবর্তন?',
    title: 'পৃথিবী বদলে গেছে। শেখার ধরনও কি বদলানো উচিত নয়?',
    narrativeLabel: 'আয়ানের বাবার গল্প · ধারণাগত উদাহরণ',
    storyIntro: 'আয়ানের বাবা যখন স্কুলে পড়তেন, তখন শেখা ছিল পরীক্ষার হলমুখী একটি সরলরৈখিক পথ।',
    leftPanel: {
      era: 'আয়ানের বাবার সরলরৈখিক শেখার ধাপ',
      caption: 'একটি চেনা ব্যবস্থা—যেখানে পরীক্ষার আগের রাতে পড়েও ভালো নম্বর পাওয়া যেত।',
      linearSteps: [
        {
          step: '০১',
          title: 'শোনা ও নোট তোলা',
          detail: 'পাঠ্যবই পড়া ও খাতায় নোট লেখা',
          icon: 'book',
        },
        {
          step: '০২',
          title: 'মুখস্থ করা',
          detail: 'নির্দিষ্ট উত্তর বারবার মুখস্থ করা',
          icon: 'layers',
        },
        {
          step: '০৩',
          title: 'পরীক্ষার আগের রাত',
          detail: 'আগের রাতে জোরেশোরে পড়া',
          highlight: 'তবুও ভালো ফল সম্ভব',
          icon: 'clock',
        },
        {
          step: '০৪',
          title: 'পরীক্ষা ও ভুলে যাওয়া',
          detail: 'পরীক্ষা শেষে পরের ধাপে যাওয়া',
          icon: 'check',
        },
      ],
      footnote: 'আগের রাতে ভালো করে পড়ে পরীক্ষায় ভালো করা যেত—গভীর বোঝাপড়া ছাড়াই।',
    },
    rightPanel: {
      era: 'আজকের প্রযুক্তিনির্ভর পৃথিবী',
      caption: 'আয়ান বেড়ে উঠছে সম্পূর্ণ ভিন্ন এক যুগে।',
      items: ['স্মার্টফোন', 'কম্পিউটার', 'কৃত্রিম বুদ্ধিমত্তা', 'নতুন ধরনের কাজ', 'দ্রুত বদলে যাওয়া জ্ঞান'],
      insight: 'আজ মুখস্থ উত্তর সব পর্দায় মেলে—ভবিষ্যতের জন্য দরকার ভাবনা, প্রশ্ন করা ও সৃজনশীলতা।',
    },
    centralQuestion:
      '“আজকের এই প্রযুক্তিনির্ভর পৃথিবীতে, আপনার কি মনে হয় আয়ানকেও কি সেভাবে—শুধু পরীক্ষার আগের রাতের পড়াশোনার মতো করে শেখানো উচিত?”',
    bottomBridge: 'খুবই ন্যায্য প্রশ্ন। তাই এক রাতের দৌড় নয়, দরকার প্রতিদিনের ধাপে ধাপে শেখা।',
  },
  {
    kind: 'atomicStory',
    menuTitle: 'আয়ানের ১% গ্রোথ হুইল',
    eyebrow: 'আয়ানের শেখার গল্প · ধারণাগত উদাহরণ',
    title: '১% গ্রোথ হুইল',
    subtitle: 'শিক্ষকের নির্দেশনা, প্রযুক্তির সহায়তা এবং আয়ানের প্রতিদিনের শেখার অবিরাম চক্র।',
    illustrativeLabel: 'আয়ানের গল্প (ধারণাগত উদাহরণ) · পরিমাপকৃত তথ্য নয়',
    center: {
      percent: '১%',
      growthLabel: 'গ্রোথ',
      support: 'প্রতিদিন ছোট ছোট অগ্রগতি। শেখার অবিরাম যাত্রা।',
      philosophyNote: 'শেখার দর্শন — এটি কোনো নিশ্চিত দৈনিক হার নয়।',
    },
    steps: [
      {
        id: 'teach',
        number: '০১',
        tag: 'শিক্ষক শেখান',
        title: 'শিক্ষক পাঠ পরিচালনা করেন',
        shortText: 'শেখার শুরু শিক্ষকের হাতেই।',
        ayaanStory: 'শিক্ষক বোর্ডে দশক ও একক বোঝান; আয়ান মনোযোগ দিয়ে শোনে ও প্রশ্ন করে।',
        vignetteLabel: 'ক্লাসরুম পাঠ · কৌতূহল ও প্রশ্ন',
        icon: 'graduation',
        tint: 'sky',
      },
      {
        id: 'prepare',
        number: '০২',
        tag: 'প্রস্তুতি',
        title: 'অনুশীলন কার্যক্রম তৈরি',
        shortText: 'শ্রেণি বাছাই, বিষয় নির্বাচন ও কাগজ প্রস্তুত।',
        ayaanStory: 'ক্লাসওয়ার্ক পর্দায় শিক্ষক ২য় শ্রেণি ও গণিত বেছে ‘প্রিন্ট’ বোতামে চাপ দেন।',
        vignetteLabel: '২য় শ্রেণি · গণিত · প্রিন্ট',
        icon: 'clipboardList',
        tint: 'leaf',
      },
      {
        id: 'print',
        number: '০৩',
        tag: 'মুদ্রণ ও বিতরণ',
        title: 'আলাদা কিউআর কাগজ বিতরণ',
        shortText: 'প্রতিটি শিশু নিজস্ব কিউআর কোডসহ কাজের কাগজ পায়।',
        ayaanStory: 'আয়ান পায় কাল্পনিক কিউআর ট্যাগযুক্ত ছাপা কাগজ—কোনো পর্দার প্রয়োজন নেই।',
        vignetteLabel: 'কাল্পনিক কোড: AYN-02 · ছাপা কাগজ',
        icon: 'printer',
        tint: 'sun',
      },
      {
        id: 'scan',
        number: '০৪',
        tag: 'কাজ ও স্ক্যান',
        title: 'শিশুর কাজ ও শিক্ষকের স্ক্যান',
        shortText: 'শিশুরা কাগজে কাজ করে, শিক্ষক ক্যামেরায় উত্তর স্ক্যান করেন।',
        ayaanStory: 'আয়ান কাগজে লিখে ও এঁকে জমা দেয়; শিক্ষক ক্যামেরায় স্ক্যান করলে সফটওয়্যার ধরতে সাহায্য করে।',
        vignetteLabel: 'শিক্ষকের ক্যামেরা স্ক্যান · সফটওয়্যার সহায়তা',
        icon: 'scan',
        tint: 'coral',
      },
      {
        id: 'analyse',
        number: '০৫',
        tag: 'বিশ্লেষণ ও পরবর্তী ধাপ',
        title: 'এআই ও মেশিন লার্নিং বিশ্লেষণ',
        shortText: 'এআই ও মেশিন লার্নিং আয়ানের তথ্য সংগ্রহ করে, পরের কাজ প্রস্তুত করে এবং শিক্ষার্থী কী মিস করছে তা শিক্ষককে জানায়।',
        ayaanStory:
          'এআই ও মেশিন লার্নিং আয়ানের তথ্য সংগ্রহ করে, সে কী মিস করছে তা দেখায় এবং পরের অনুশীলন সাজিয়ে শিক্ষককে দেয়।',
        vignetteLabel: 'শিক্ষক যাচাই করেন · পরবর্তী কাজ',
        icon: 'brainCircuit',
        tint: 'accent',
      },
    ],
    repeatLabel: 'অবিরাম পুনরাবৃত্তি',
    loopSummary:
      'প্রতিটি চক্র শিক্ষককে আয়ানকে আরও ভালোভাবে বুঝতে সাহায্য করে—আর আয়ানকে এগিয়ে দেয় আরও জ্ঞানী, চিন্তাশীল ও সৃজনশীল হওয়ার পরের ছোট পদক্ষেপে।',
    loopChain: ['শেখানো', 'প্রস্তুতি', 'মুদ্রণ ও বিতরণ', 'কাজ ও স্ক্যান', 'বিশ্লেষণ ও পরবর্তী ধাপ', 'আবার শেখানো'],
  },
  {
    kind: 'pillars',
    menuTitle: 'পাঁচটি স্তম্ভ',
    eyebrow: 'যেভাবে কাজ করে ফিউচার থিংকার্স',
    title: 'শিশুদের ফিউচার থিংকার হয়ে ওঠার পাঁচটি পথ',
    subtitle: 'জাতীয় শিক্ষানীতির ওপর ভিত্তি করে শিক্ষকের নেতৃত্বে পরিচালিত পাঁচটি ক্লাসরুম অনুশীলন।',
    pillars: [
      {
        id: 'policy8',
        icon: 'check',
        tint: 'sky',
        title: 'তাৎক্ষণিক খোঁজখবর',
        classes: '১ম–৫ম শ্রেণি',
        benefit: 'নিয়মিত ছোট কাজ শিক্ষককে পরীক্ষার আগেই শেখার ঘাটতি ধরতে সাহায্য করে।',
        exampleLabel: 'ক্লাসে',
        example: 'নম্বরহীন ৫ মিনিটের কাগজের কাজ',
      },
      {
        id: 'policy1',
        icon: 'target',
        tint: 'leaf',
        title: 'নিজের গতিতে অনুশীলন',
        classes: '২য়–৫ম শ্রেণি',
        benefit: 'শিশুরা তাদের বর্তমান বোঝাপড়া ও প্রয়োজন অনুযায়ী উপযুক্ত অনুশীলন পায়।',
        exampleLabel: 'ক্লাসে',
        example: 'বাংলা ও গণিতে ধাপে ধাপে অনুশীলন',
      },
      {
        id: 'policy2',
        icon: 'puzzle',
        tint: 'sun',
        title: 'খেলার মাধ্যমে শেখা',
        classes: 'প্লে–১ম শ্রেণি',
        benefit: 'আনন্দময় হাতে-কলমে খেলার মাধ্যমে শিশুরা গণনা, ধ্বনি, নকশা ও মনোযোগ শেখে।',
        exampleLabel: 'ক্লাসে',
        example: 'বীজ, পাথর, কাগজের কাপ ও নির্দেশিত খেলা',
      },
      {
        id: 'policy19',
        icon: 'palette',
        tint: 'coral',
        title: 'সৃজনশীলতা ও শিল্পকলা',
        classes: '১ম–৫ম শ্রেণি',
        benefit: 'আঁকা, গল্প বলা, তৈরি করা ও সৃজনশীল চ্যালেঞ্জের মাধ্যমে শিশুরা মৌলিক ভাবনা গড়ে তোলে।',
        exampleLabel: 'স্থানীয় ভাবনা',
        example: 'কথা বলা রিকশা বা সুন্দরবনের নতুন প্রাণী',
      },
      {
        id: 'policy5',
        icon: 'question',
        tint: 'accent',
        title: 'ভালো প্রশ্ন করতে শেখা',
        classes: '২য়–৫ম শ্রেণি',
        benefit: 'নির্দেশিত অনুসন্ধানের মাধ্যমে শিশুরা ‘কেন’, ‘কীভাবে’ ও ‘যদি এমন হতো’ প্রশ্ন করতে শেখে।',
        exampleLabel: 'স্থানীয় অনুসন্ধান',
        example: 'নৌকা ভাসে কিন্তু পাথর ডোবে কেন?',
      },
    ],
    teacherNote: 'প্রতিটি স্তম্ভ শিক্ষকের পরিচালনায় ক্লাসের বাস্তব অনুশীলন—এগুলো কোনো আলাদা সফটওয়্যার গেম নয়।',
  },
  {
    kind: 'schoolBenefits',
    menuTitle: 'কেন আইডিয়াল স্কুল',
    eyebrow: 'কেন আইডিয়াল কিন্ডারগার্টেন স্কুল?',
    title: 'অভিভাবকদের জন্য স্বস্তি। প্রতিটি শিশুর জন্য যত্ন ও সহায়তা।',
    servicesTitle: 'অভিভাবক যোগাযোগ ও বিদ্যালয়ের সেবা',
    services: [
      {
        icon: 'shield',
        title: 'সারাদিন নিরাপদ ও যত্নশীল তত্ত্বাবধান',
        text: 'স্কুলে আসা থেকে ছুটি পর্যন্ত প্রতিটি ধাপে শিশুদের প্রতি যত্নশীল নজর রাখা হয়।',
        status: 'available',
        statusLabel: 'বর্তমানে চালু',
      },
      {
        icon: 'phone',
        title: 'ফোন ও হোয়াটসঅ্যাপে সরাসরি যোগাযোগ',
        text: 'যেকোনো প্রয়োজনে সরাসরি স্কুল অফিসে ফোন বা হোয়াটসঅ্যাপে যোগাযোগের সুযোগ।',
        status: 'available',
        statusLabel: 'বর্তমানে চালু',
      },
      {
        icon: 'qr',
        title: 'অনলাইন ভর্তি ও আনন্দময় কাজ',
        text: 'সহজ অনলাইন আবেদন ফরম, সাথে শিশুর জন্য চাপমুক্ত ছবিভিত্তিক একটি ছোট খেলা।',
        status: 'available',
        statusLabel: 'বর্তমানে চালু',
      },
      {
        icon: 'message',
        title: 'মাসিক অগ্রগতি ও খেলাভিত্তিক নোট',
        text: 'নম্বর বা র‍্যাংকিং ছাড়া সন্তান ক্লাসে কী অনুশীলন করছে সে বিষয়ে সংক্ষিপ্ত বার্তা।',
        status: 'planned',
        statusLabel: '২০২৭ পাইলটে পরিকল্পনাধীন',
      },
    ],
    // TODO(school): স্কুল কর্তৃপক্ষ আনুষ্ঠানিকভাবে নিশ্চিত করলে তবেই হোয়াটসঅ্যাপ আগমন বার্তা, অনলাইন রেজাল্ট বা সিসিটিভি সুবিধা এখানে যুক্ত করুন।
    confirmedExtraServices: [],
    environmentTitle: 'ফিউচার থিংকার্স শিক্ষার পরিবেশ',
    environment: [
      {
        icon: 'school',
        title: 'শিক্ষক-পরিচালিত পাঠদান',
        text: 'প্লে থেকে পঞ্চম শ্রেণি পর্যন্ত স্নেহ ও শৃঙ্খলার সমন্বয়ে শিক্ষকের নেতৃত্বে ক্লাস।',
      },
      {
        icon: 'target',
        title: 'ব্যক্তিগত যত্নের বেশি সুযোগ',
        text: 'কোন শিশুর সাহায্য দরকার আর কে এগিয়ে আছে—তা দ্রুত বোঝার ব্যবস্থা।',
      },
      {
        icon: 'puzzle',
        title: 'খেলা, সৃজনশীলতা ও অনুসন্ধান',
        text: 'ছোটদের জন্য খেলাভিত্তিক শেখা এবং বড় শ্রেণিতে প্রশ্ন ও সৃজনশীল চর্চা।',
      },
      {
        icon: 'clock',
        title: 'সীমিত পর্দার সময়',
        text: 'বেশির ভাগ কাজ কাগজে; যেকোনো ডিজিটাল ব্যবহার সংক্ষিপ্ত ও শিক্ষকের তত্ত্বাবধানে।',
      },
      {
        icon: 'graduation',
        title: '২০২৭ শিক্ষক প্রশিক্ষণ ও সহায়তা',
        text: 'পাইলট কার্যক্রমের অংশ হিসেবে ২০২৭ সালে Tablab Research শিক্ষকদের প্রশিক্ষণ দেবে।',
      },
    ],
    leadershipTitle: 'বিদ্যালয় ও গবেষণা নেতৃত্ব',
    leaders: [
      { role: 'পরিচালক, আইডিয়াল কিন্ডারগার্টেন স্কুল', name: 'মোহাম্মদ আরশ আলী' },
      { role: 'প্রধান গবেষক', name: 'খন্দকার রিফাত মুহতাসিম' },
      { role: 'সহ-গবেষকবৃন্দ', name: 'রুপক কান্তি দেব · মো. আজিজুল হাকিম রাহী' },
    ],
    campusPhoto: null,
    parentTestimonial: null,
  },
  {
    kind: 'researchFaq',
    menuTitle: 'গবেষণা ও আস্থা',
    eyebrow: 'আস্থা, গবেষণা ও অভিভাবকদের প্রশ্ন',
    title: 'গবেষণার ওপর ভিত্তি করে। শিশুদের ঘিরে সাজানো।',
    subtitle: 'প্রকাশিত শিক্ষা-গবেষণার ওপর ভিত্তি করে তৈরি। ২০২৭ সালে আইডিয়াল কিন্ডারগার্টেন স্কুলের পাইলটের মাধ্যমে স্বচ্ছভাবে মূল্যায়িত হবে।',
    researchTitle: 'প্রকাশিত গবেষণার ভিত্তি',
    findings: [
      {
        title: 'ফিডব্যাক শেখাকে এগিয়ে নেয়',
        summary: 'সময়োপযোগী ও কাজকেন্দ্রিক ফিডব্যাক শিশুদের বুঝতে সাহায্য করে পরের ধাপে কী করতে হবে—বিশেষ করে যারা পিছিয়ে থাকে।',
        reference: 'Black ও Wiliam (১৯৯৮)',
      },
      {
        title: 'শিশুর স্তর অনুযায়ী শেখা',
        summary: 'শিশুর প্রকৃত বোঝাপড়ার স্তর অনুযায়ী অনুশীলন সাজালে গণিত ও ভাষায় উল্লেখযোগ্য উন্নতি দেখা গেছে।',
        reference: 'Muralidharan, Singh ও Ganimian (২০১৯); Banerjee ও সহকর্মী (২০০৭)',
      },
      {
        title: 'ছোট, নিয়মিত অনুশীলন',
        summary: 'চাপহীন ছোট ছোট অনুশীলন শুধু বারবার পড়ার চেয়ে দীর্ঘমেয়াদি স্মৃতি ও ধারণা মজবুত করে।',
        reference: 'Roediger ও Karpicke (২০০৬)',
      },
      {
        title: 'নির্দেশিত খেলা ও প্রশ্ন করা',
        summary: 'নির্দেশিত খেলা প্রাথমিক গণিত ও আত্মনিয়ন্ত্রণে সাহায্য করে এবং প্রশ্ন করতে শেখা বোঝাপড়া বাড়ায়।',
        reference: 'Skene ও সহকর্মী (২০২২); King (১৯৯৪)',
      },
    ],
    assurancesTitle: 'অভিভাবকদের জন্য স্পষ্ট নিশ্চয়তা',
    assurances: [
      {
        icon: 'book',
        title: 'পাঠ্যক্রমের সাথে সামঞ্জস্য',
        text: 'জাতীয় শিক্ষাক্রমের (NCF ২০২১ ও শিক্ষানীতি ২০১০) যোগ্যতার সাথে মিল রেখে নিয়মিত ক্লাসের মধ্যেই পরিচালিত।',
      },
      {
        icon: 'school',
        title: 'শিক্ষকের পূর্ণ নিয়ন্ত্রণ',
        text: 'যেকোনো পরামর্শ ক্লাসে ব্যবহারের আগে শিক্ষকেরা যাচাই করেন এবং চূড়ান্ত সিদ্ধান্ত শিক্ষকের হাতেই থাকে।',
      },
      {
        icon: 'paper',
        title: 'কাগজ-প্রধান ও পর্দা-সীমিত',
        text: 'কাগজের কাজ, হাতে-কলমে খেলা ও কথোপকথনই প্রধান; শিশুদের নিজস্ব স্মার্টফোনের কোনো প্রয়োজন নেই।',
      },
      {
        icon: 'lock',
        title: 'শিশুর গোপনীয়তা ও অভিভাবকের সম্মতি',
        text: 'গবেষণায় অংশগ্রহণে অভিভাবকের লিখিত সম্মতি বাধ্যতামূলক; ছদ্মনামকৃত আইডি ব্যবহৃত হয় এবং সম্মতি ছাড়া শিশুদের কাজ কোনো এআই মডেল প্রশিক্ষণে ব্যবহৃত হয় না।',
      },
    ],
    timelineTitle: '২০২৭–২০২৮ আইকেএস পাইলট মূল্যায়ন ধাপসমূহ',
    timeline: [
      { label: 'শুরুর মূল্যায়ন', when: 'জানু–ফেব্রু ২০২৭' },
      { label: 'মধ্যবর্তী যাচাই', when: 'জুন–জুলাই ২০২৭' },
      { label: 'শেষ মূল্যায়ন', when: 'সেপ্টে–নভে ২০২৭' },
      { label: 'স্থায়িত্ব যাচাই', when: 'ডিসে ২০২৭–ফেব্রু ২০২৮' },
    ],
    timelineNote: 'পাঁচটি পাইলট নীতির সময়সূচি আলাদা হতে পারে। বিস্তারিত গবেষণা পদ্ধতি ও নীতি-ভিত্তিক সময়সূচি মূল পাতায় দেখুন।',
    researchLinkLabel: 'সম্পূর্ণ গবেষণা ও ৫টি পাইলট নীতি দেখুন',
  },
  {
    kind: 'cta',
    menuTitle: 'ভর্তি ২০২৭',
    eyebrow: 'ভর্তি চলছে ২০২৭ · প্লে থেকে পঞ্চম শ্রেণি',
    title: 'ভর্তি চলছে: প্লে থেকে পঞ্চম শ্রেণি',
    headline: '২০২৭ সালে আপনার সন্তানকে দিন ফিউচার থিংকার হওয়ার সূচনা।',
    closingMessage: 'প্রতিটি শিশুর শেখার নিজস্ব ধরন আছে। আসুন, একসাথে তা আবিষ্কার করতে সাহায্য করি।',
    stepsTitle: 'ভর্তির তিনটি সহজ ধাপ',
    steps: [
      {
        step: '১',
        title: 'ফোন বা অনলাইনে আবেদন',
        text: 'ছোট অনলাইন ফরম পূরণ করুন (শিশুর জন্য সহজ ছবিভিত্তিক কাজসহ) অথবা অফিসে ফোন করুন।',
        icon: 'phone',
      },
      {
        step: '২',
        title: 'ক্যাম্পাস পরিদর্শন',
        text: 'তাজপুর বাজার, ওসমানীনগরে আমাদের স্কুলে আসুন এবং শিক্ষকদের সাথে কথা বলুন।',
        icon: 'school',
      },
      {
        step: '৩',
        title: 'ভর্তি সম্পন্ন করুন',
        text: 'ভর্তির আনুষ্ঠানিকতা শেষ করে ২০২৭ শিক্ষাবর্ষের আত্মবিশ্বাসী শুরুর জন্য প্রস্তুত হোন।',
        icon: 'check',
      },
    ],
    primaryCta: 'অনলাইনে আবেদন করুন',
    secondaryCta: 'স্কুলের সাথে যোগাযোগ করুন',
    contactTitle: 'স্কুল অফিসের সাথে কথা বলুন',
    qrTitle: 'স্ক্যান করে আবেদন করুন',
    qrText: 'অনলাইন ভর্তি ফরম খুলতে আপনার ফোনের ক্যামেরা কিউআর কোডের দিকে ধরুন।',
    qrAlt: 'আইডিয়াল কিন্ডারগার্টেন স্কুলের অনলাইন ভর্তি ফরমের কিউআর কোড',
    researchLinkLabel: '৫টি পাইলট নীতির বিস্তারিত গবেষণা পড়ুন',
  },
] as const

export const deckSlides: Record<Lang, SlideTuple> = {
  en: enSlides,
  bn: bnSlides,
}

export const deckUi: Record<Lang, DeckUi> = {
  en: enUi,
  bn: bnUi,
}
