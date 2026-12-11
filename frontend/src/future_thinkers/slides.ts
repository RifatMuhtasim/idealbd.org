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
  regionLabel: 'Future Thinkers অভিভাবক প্রেজেন্টেশন',
  prev: 'আগের স্লাইড',
  next: 'পরের স্লাইড',
  enterFullscreen: 'Full Screen',
  exitFullscreen: 'Full Screen বন্ধ করুন',
  slideOf: '{total}টির মধ্যে {n}',
  announce: 'স্লাইড {n}/{total}: {title}',
  keyboardHint: 'স্লাইড পরিবর্তন করতে keyboard-এর Left/Right Arrow, Space চাপুন অথবা swipe করুন।',
  back: 'বিস্তারিত তথ্য',
  backLabel: 'Future Thinkers-এর বিস্তারিত Programme ও Research পেজে ফিরে যান',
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
    menuTitle: 'আমাদের প্রতিশ্রুতি',
    eyebrow: '২০২৭ শিক্ষাবর্ষে ভর্তি চলছে · Play থেকে Class 5',
    title: 'Future Thinkers: The Next Einzo Project',
    tagline: 'Einzo = আইনস্টাইন × পিকাসো',
    subtitle: 'আপনার সন্তানকে গড়ে তুলুন এমনভাবে, যেন সে ভাবে একজন Scientist-এর মতো, আর তৈরি করে একজন Artist-এর মতো।',
    partnerLine: 'Ideal Kindergarten School-এ উপস্থাপিত · Research ও Technology Partner: Tablab Research',
    venn: {
      science: 'ভাবে বিজ্ঞানীর মতো',
      art: 'সৃষ্টি করে শিল্পীর মতো',
      center: 'Einzo',
    },
    brandHierarchy: [
      { label: 'School', name: 'আইডিয়াল কিন্ডারগার্টেন স্কুল' },
      { label: 'Programme', name: 'ফিউচার থিংকার্স' },
      { label: 'Learning Philosophy', name: 'Einzo' },
      { label: 'Research Partner', name: 'Tablab Research' },
    ],
    schoolPhoto: null,
  },
  {
    kind: 'problem',
    menuTitle: 'Classroom-এর চ্যালেঞ্জ',
    eyebrow: 'সমস্যা',
    title: 'প্রতিটি শিশু আলাদা—তাই সবার শেখার ধরনও এক নয়।',
    intro: 'শিক্ষকেরা প্রতিদিন আন্তরিকভাবে চেষ্টা করেন। কিন্তু প্রচলিত Classroom-এ প্রতিটি Student-কে তার নিজের গতিতে শেখার জন্য পর্যাপ্ত সময় দেওয়া কঠিন।',
    cards: [
      {
        icon: 'users',
        title: 'প্রতিটি Student-কে আলাদা সময় দেওয়া কঠিন',
        text: 'বড় Class-এ একজন Teacher-এর পক্ষে প্রতিদিন প্রতিটি Student-এর শেখার প্রয়োজন আলাদাভাবে বুঝে ওঠা কঠিন।',
        note: 'বাংলাদেশে ৪০–৬০ জন Student-এর Class-এ প্রতিদিন সবার Progress track করা কঠিন (Pilot Design §3.3)।',
      },
      {
        icon: 'trending',
        title: 'সবার Learning Level এক নয়',
        text: 'কেউ দ্রুত বুঝতে পারে, আবার কারও বেশি সময়, Practice বা অন্যভাবে বুঝিয়ে দেওয়ার প্রয়োজন হয়।',
        note: 'National Student Assessment (NSA) 2022 অনুযায়ী, মূল্যায়নে অংশ নেওয়া Class 3-এর ৬০%-এর বেশি এবং Class 5-এর ৭০% Student গণিতে Grade Level-এর নিচে ছিল।',
      },
      {
        icon: 'book',
        title: 'মুখস্থ করা বনাম সত্যিকারের বোঝা',
        text: 'শুধু উত্তর মনে রাখা আর উত্তরটি কেন বা কীভাবে কাজ করে, তা বোঝা এক বিষয় নয়।',
      },
    ],
    contrastTitle: 'মুখস্থ থেকে বোঝা, প্রয়োগ ও চিন্তার পথে',
    contrastStages: ['উত্তর মুখস্থ করা', 'মূল ধারণা বোঝা', 'বাস্তবে প্রয়োগ করা', 'নিজে প্রশ্ন করা'],
    bottomMessage: 'শিশুদের শুধু উত্তর মুখস্থ করলেই হবে না—তাদের বুঝতে, Explore করতে এবং নিজের মতো করে ভাবতে শেখার সুযোগ দিতে হবে।',
  },
  {
    kind: 'solution',
    menuTitle: 'প্রযুক্তি ও শেখার সঠিক ভারসাম্য',
    eyebrow: 'আমাদের Learning Philosophy',
    title: 'শিক্ষকের জন্য Smart Support; শিশুদের জন্য আরও বেশি চিন্তা, খেলা ও Creativity।',
    intro: 'Technology নীরবে শিক্ষকের কাজ সহজ করে। ফলে শিশুরা Screen-এর সামনে কম সময় দিয়ে কাগজে-কলমে, খেলাধুলায় ও কৌতূহল নিয়ে শেখার বেশি সুযোগ পায়।',
    principles: [
      {
        icon: 'paper',
        title: 'Paper-first Learning, Screen Time সীমিত',
        text: 'শিশুরা Printed Activity Sheet, হাতে-কলমে উপকরণ, আলোচনা ও বাস্তব অভিজ্ঞতার মাধ্যমে শেখে।',
      },
      {
        icon: 'school',
        title: 'শেখার সিদ্ধান্ত নেন Teacher',
        text: 'Teacher-ই Lesson পরিচালনা করেন, AI-এর Suggestion যাচাই করেন এবং পরবর্তী পদক্ষেপ ঠিক করেন।',
      },
      {
        icon: 'target',
        title: 'প্রতিটি Student-এর জন্য Next Step',
        text: 'নিয়মিত Activity ও Feedback দেখে Teacher বুঝতে পারেন, কোন Student-এর কোন বিষয়ে আরও Support দরকার।',
      },
    ],
    processTitle: 'মানবিক Classroom Learning Cycle',
    steps: [
      {
        step: 'ধাপ ১',
        title: 'শেখা ও Explore করা',
        text: 'Students কাগজে কাজ করে, খেলায় অংশ নেয়, প্রশ্ন করে এবং বিভিন্ন Activity-এর মাধ্যমে শেখে।',
        icon: 'pencil',
      },
      {
        step: 'ধাপ ২',
        title: 'Teacher-এর Review',
        text: 'Teacher Programme-এর Tools ব্যবহার করে Students-এর কাজ Review করেন এবং কোথায় শেখার ঘাটতি আছে তা চিহ্নিত করেন।',
        icon: 'scan',
      },
      {
        step: 'ধাপ ৩',
        title: 'প্রতিটি Student-এর Next Step',
        text: 'Student-এর প্রয়োজন অনুযায়ী Teacher Practice, Feedback বা Group Activity-এর পরিকল্পনা করেন।',
        icon: 'sparkles',
      },
    ],
  },
  {
    kind: 'fatherStory',
    menuTitle: 'আয়ানের বাবার গল্প',
    eyebrow: 'কেন পরিবর্তন দরকার?',
    title: 'পৃথিবী বদলেছে। আমাদের শেখানোর পদ্ধতিও কি সময়ের সঙ্গে বদলানো উচিত নয়?',
    narrativeLabel: 'আয়ানের বাবার গল্প · ধারণাগত উদাহরণ',
    storyIntro: 'আয়ানের বাবা যখন School-এ পড়তেন, তখন শেখার লক্ষ্য ছিল মূলত পরীক্ষার প্রস্তুতি—একটি সোজা পথে পড়া, মুখস্থ করা, পরীক্ষা দেওয়া।',
    leftPanel: {
      era: 'আয়ানের বাবার সময়ের Learning Process',
      caption: 'এটি ছিল পরিচিত একটি পদ্ধতি—পরীক্ষার আগের রাতে ভালোভাবে পড়েও ভালো Marks পাওয়া সম্ভব ছিল।',
      linearSteps: [
        {
          step: '০১',
          title: 'শোনা ও Notes লেখা',
          detail: 'Textbook পড়া এবং খাতায় Notes লেখা',
          icon: 'book',
        },
        {
          step: '০২',
          title: 'মুখস্থ করা',
          detail: 'প্রশ্নের নির্দিষ্ট উত্তর বারবার মুখস্থ করা',
          icon: 'layers',
        },
        {
          step: '০৩',
          title: 'Exam-এর আগের রাত',
          detail: 'আগের রাতে অনেকক্ষণ পড়াশোনা করা',
          highlight: 'তবুও ভালো Result সম্ভব',
          icon: 'clock',
        },
        {
          step: '০৪',
          title: 'Exam দেওয়া, তারপর ভুলে যাওয়া',
          detail: 'Exam শেষ হলে পরের Class-এ এগিয়ে যাওয়া',
          icon: 'check',
        },
      ],
      footnote: 'অনেক সময় গভীরভাবে না বুঝেও পরীক্ষার আগের রাতে পড়ে ভালো Result করা যেত।',
    },
    rightPanel: {
      era: 'আজকের Technology-নির্ভর পৃথিবী',
      caption: 'আয়ান বড় হচ্ছে সম্পূর্ণ ভিন্ন এক সময়ে।',
      items: ['স্মার্টফোন', 'কম্পিউটার', 'Artificial Intelligence (AI)', 'নতুন ধরনের কাজ', 'দ্রুত বদলে যাওয়া Knowledge ও Skills'],
      insight: 'আজ অনেক উত্তরই Screen-এ পাওয়া যায়। তাই ভবিষ্যতে এগিয়ে থাকতে দরকার Critical Thinking, প্রশ্ন করার অভ্যাস ও Creativity।',
    },
    centralQuestion:
      '“আজকের এই প্রযুক্তিনির্ভর পৃথিবীতে, আপনার কি মনে হয় আয়ানকেও কি সেভাবে—শুধু পরীক্ষার আগের রাতের পড়াশোনার মতো করে শেখানো উচিত?”',
    bottomBridge: 'এটি খুবই গুরুত্বপূর্ণ প্রশ্ন। আমাদের লক্ষ্য এক রাতের প্রস্তুতি নয়—প্রতিদিন অল্প অল্প করে শেখা ও এগিয়ে যাওয়া।',
  },
  {
    kind: 'atomicStory',
    menuTitle: 'আয়ানের 1% Growth Wheel',
    eyebrow: 'আয়ানের Learning Journey · উদাহরণ',
    title: '1% Growth Wheel',
    subtitle: 'Teacher-এর Guidance, Technology-এর Support এবং আয়ানের প্রতিদিনের শেখা—সব মিলিয়ে একটি Continuous Learning Cycle।',
    illustrativeLabel: 'আয়ানের গল্প (শুধু উদাহরণ) · IKS-এর পরিমাপ করা ফলাফল নয়',
    center: {
      percent: '১%',
      growthLabel: 'GROWTH',
      support: 'প্রতিদিনের ছোট ছোট অগ্রগতি। শেখা চলতে থাকে প্রতিদিন।',
      philosophyNote: 'এটি একটি Learning Philosophy—প্রতিদিন 1% উন্নতির কোনো Guarantee নয়।',
    },
    steps: [
      {
        id: 'teach',
        number: '০১',
        tag: 'TEACH',
        title: 'Teacher Lesson বুঝিয়ে দেন',
        shortText: 'Learning শুরু হয় Teacher-এর কাছ থেকেই।',
        ayaanStory: 'Teacher বোর্ডে Tens ও Ones বুঝিয়ে দেন। আয়ান মনোযোগ দিয়ে শোনে এবং প্রশ্ন করে।',
        vignetteLabel: 'Classroom Lesson · কৌতূহল ও প্রশ্ন',
        icon: 'graduation',
        tint: 'sky',
      },
      {
        id: 'prepare',
        number: '০২',
        tag: 'Prepare',
        title: 'Classwork থেকে Activity তৈরি',
        shortText: 'Teacher প্রথমে Class Select করেন, এরপর Subject Select করে Print-এ Click করেন।',
        ayaanStory: 'Classwork-এ Teacher প্রথমে Class 2 নির্বাচন করেন, এরপর Subject হিসেবে Maths বেছে Print Button-এ Click করেন।',
        vignetteLabel: 'Class 2 · Maths · Print',
        icon: 'clipboardList',
        tint: 'leaf',
      },
      {
        id: 'print',
        number: '০৩',
        tag: 'Print & Distribute',
        title: 'প্রতিটি Student-এর জন্য QR Code Sheet',
        shortText: 'প্রতিটি Student নিজের QR Code-সহ আলাদা Activity Sheet পায়।',
        ayaanStory: 'আয়ান একটি Printed Activity Sheet পায়, যেখানে তার জন্য আলাদা একটি QR Code আছে। এই কাজের জন্য Screen দরকার হয় না।',
        vignetteLabel: 'Sample ID: AYN-02 · Printed Sheet',
        icon: 'printer',
        tint: 'sun',
      },
      {
        id: 'scan',
        number: '০৪',
        tag: 'Complete & Scan',
        title: 'Student-এর কাজ, Teacher-এর Scan',
        shortText: 'Students Activity Sheet-এ কাজ শেষ করে। এরপর Teacher Camera দিয়ে তাদের Answer Sheet Scan করেন।',
        ayaanStory: 'আয়ান Activity Sheet-এ লিখে ও এঁকে কাজ শেষ করে। এরপর Teacher Camera দিয়ে Sheet Scan করেন, আর Software উত্তরগুলো পড়তে সাহায্য করে।',
        vignetteLabel: 'Teacher-এর Camera Scan · Software Support',
        icon: 'scan',
        tint: 'coral',
      },
      {
        id: 'analyse',
        number: '০৫',
        tag: 'Analyse & Next Step',
        title: 'AI ও Machine Learning-এর Analysis',
        shortText: 'AI ও Machine Learning আয়ানের উত্তর Analyze করে। কোন বিষয়গুলোতে তার আরও Practice দরকার, তা Teacher-কে জানায় এবং পরবর্তী Activity-এর Suggestion দেয়।',
        ayaanStory:
          'AI ও Machine Learning আয়ানের উত্তর Analyze করে। কোন জায়গায় তার আরও Practice দরকার, তা চিহ্নিত করে Teacher-এর Review-এর জন্য পরবর্তী Activity Suggest করে।',
        vignetteLabel: 'Teacher Review করেন · Next Activity',
        icon: 'brainCircuit',
        tint: 'accent',
      },
    ],
    repeatLabel: 'এই Cycle চলতে থাকে',
    loopSummary:
      'প্রতিটি Cycle Teacher-কে আয়ানের শেখার অবস্থা আরও ভালোভাবে বুঝতে সাহায্য করে। সেই অনুযায়ী আয়ান পায় তার পরবর্তী ছোট Learning Step—যা তাকে আরও জ্ঞানী, চিন্তাশীল ও সৃজনশীল হতে সাহায্য করে।',
    loopChain: ['Teach', 'Prepare', 'Print & Distribute', 'Complete & Scan', 'Analyse & Next Step', 'Teach Again'],
  },
  {
    kind: 'pillars',
    menuTitle: 'পাঁচটি Learning Pillar',
    eyebrow: 'Future Thinkers যেভাবে কাজ করে',
    title: 'শিশুদের Future Thinker হিসেবে গড়ে তোলার পাঁচটি উপায়',
    subtitle: 'জাতীয় শিক্ষানীতির সঙ্গে সামঞ্জস্য রেখে Teacher-এর নেতৃত্বে পরিচালিত পাঁচটি Classroom Practice—যেখানে গুরুত্ব পায় চিন্তা, খেলা ও Creativity।',
    pillars: [
      {
        id: 'policy8',
        icon: 'check',
        tint: 'sky',
        title: 'নিয়মিত Learning Check-in',
        classes: '১ম–৫ম শ্রেণি',
        benefit: 'নিয়মিত ছোট Activity-এর মাধ্যমে Teacher পরীক্ষার আগেই বুঝতে পারেন, কোথায় Student-এর আরও Support দরকার।',
        exampleLabel: 'Classroom Example',
        example: '৫ মিনিটের Paper Activity · কোনো Marks নয়',
      },
      {
        id: 'policy1',
        icon: 'target',
        tint: 'leaf',
        title: 'নিজের গতিতে Practice',
        classes: '২য়–৫ম শ্রেণি',
        benefit: 'প্রতিটি Student তার বর্তমান বোঝাপড়া ও প্রয়োজন অনুযায়ী Practice করার সুযোগ পায়।',
        exampleLabel: 'Classroom Example',
        example: 'Bangla ও Maths-এ Step-by-step Practice',
      },
      {
        id: 'policy2',
        icon: 'puzzle',
        tint: 'sun',
        title: 'Play-এর মাধ্যমে Learning',
        classes: 'প্লে–১ম শ্রেণি',
        benefit: 'আনন্দময় Hands-on Activity-এর মাধ্যমে শিশুরা Counting, Sounds, Patterns ও মনোযোগের চর্চা করে।',
        exampleLabel: 'Classroom Example',
        example: 'বীজ, পাথর, কাপ ও Teacher-guided Games',
      },
      {
        id: 'policy19',
        icon: 'palette',
        tint: 'coral',
        title: 'Creativity ও Arts',
        classes: '১ম–৫ম শ্রেণি',
        benefit: 'আঁকা, Storytelling, কিছু তৈরি করা ও Creative Challenge-এর মাধ্যমে শিশুরা নিজের নতুন ভাবনা প্রকাশ করে।',
        exampleLabel: 'Local Creative Idea',
        example: 'কথা বলা রিকশা বা সুন্দরবনের কল্পিত নতুন প্রাণী',
      },
      {
        id: 'policy5',
        icon: 'question',
        tint: 'accent',
        title: 'প্রশ্ন করতে শেখা',
        classes: '২য়–৫ম শ্রেণি',
        benefit: 'Teacher-এর Guidance-এ শিশুরা ‘কেন’, ‘কীভাবে’ এবং ‘যদি এমন হতো’—এ ধরনের প্রশ্ন করতে শেখে।',
        exampleLabel: 'Local Exploration',
        example: 'নৌকা ভাসে, কিন্তু পাথর ডুবে যায় কেন?',
      },
    ],
    teacherNote: 'প্রতিটি Pillar হলো Teacher-এর পরিচালনায় বাস্তব Classroom Practice—এগুলো আলাদা কোনো Software Game নয়।',
  },
  {
    kind: 'schoolBenefits',
    menuTitle: 'কেন Ideal Kindergarten School?',
    eyebrow: 'কেন Ideal Kindergarten School?',
    title: 'অভিভাবকদের নিশ্চিন্ততা, প্রতিটি Student-এর জন্য যত্ন ও Support।',
    servicesTitle: 'Parent Communication ও School Services',
    services: [
      {
        icon: 'shield',
        title: 'নিরাপদ ও যত্নশীল তত্ত্বাবধান',
        text: 'School-এ আসা থেকে ছুটি পর্যন্ত শিশুদের প্রতি যত্নশীল নজর রাখা হয়।',
        status: 'available',
        statusLabel: 'Currently Available',
      },
      {
        icon: 'phone',
        title: 'Phone ও WhatsApp-এ যোগাযোগ',
        text: 'প্রয়োজনে School Office-এ Phone বা WhatsApp-এর মাধ্যমে সরাসরি যোগাযোগ করা যায়।',
        status: 'available',
        statusLabel: 'Currently Available',
      },
      {
        icon: 'qr',
        title: 'Online Admission ও মজার Activity',
        text: 'সহজ Online Application Form-এর সঙ্গে শিশুর জন্য একটি ছোট, আনন্দদায়ক Picture Activity।',
        status: 'available',
        statusLabel: 'Currently Available',
      },
      {
        icon: 'message',
        title: 'মাসিক Progress Update ও Learning Note',
        text: 'Marks বা Ranking ছাড়াই Student Class-এ কী শিখছে ও Practice করছে, সে বিষয়ে সংক্ষিপ্ত Update।',
        status: 'planned',
        statusLabel: '২০২৭ সালের Pilot-এ পরিকল্পিত',
      },
    ],
    // TODO(school): স্কুল কর্তৃপক্ষ আনুষ্ঠানিকভাবে নিশ্চিত করলে তবেই হোয়াটসঅ্যাপ আগমন বার্তা, অনলাইন রেজাল্ট বা সিসিটিভি সুবিধা এখানে যুক্ত করুন।
    confirmedExtraServices: [],
    environmentTitle: 'Future Thinkers Learning Environment',
    environment: [
      {
        icon: 'school',
        title: 'Teacher-led Learning',
        text: 'Play থেকে Class 5 পর্যন্ত যত্ন ও শৃঙ্খলার সঙ্গে Teacher-এর নেতৃত্বে Class পরিচালনা।',
      },
      {
        icon: 'target',
        title: 'ব্যক্তিগত Support-এর সুযোগ',
        text: 'কোন Student-এর Support দরকার এবং কে আরও এগিয়ে যাওয়ার জন্য প্রস্তুত—তা বুঝতে সাহায্য করে।',
      },
      {
        icon: 'puzzle',
        title: 'Play, Creativity ও Exploration',
        text: 'ছোটদের জন্য Play-based Learning এবং বড় Class-এর জন্য প্রশ্ন করা ও Creative Practice।',
      },
      {
        icon: 'clock',
        title: 'Screen Time সীমিত',
        text: 'বেশির ভাগ Activity কাগজে হয়। Digital Tool ব্যবহার করা হলে তা সীমিত সময়ের জন্য এবং Teacher-এর তত্ত্বাবধানে।',
      },
      {
        icon: 'graduation',
        title: '২০২৭ সালে Teacher Training ও Support',
        text: 'Pilot Programme-এর অংশ হিসেবে ২০২৭ সালে Tablab Research, Teacher-দের Training ও Support দেবে।',
      },
    ],
    leadershipTitle: 'School ও Research Leadership',
    leaders: [
      { role: 'Director, Ideal Kindergarten School', name: 'মোহাম্মদ আরশ আলী' },
      { role: 'Lead Researcher', name: 'খন্দকার রিফাত মুহতাসিম' },
      { role: 'Co-Researchers', name: 'রুপক কান্তি দেব · মো. আজিজুল হাকিম রাহী' },
    ],
    campusPhoto: null,
    parentTestimonial: null,
  },
  {
    kind: 'researchFaq',
    menuTitle: 'Research ও Trust',
    eyebrow: 'Research, আস্থা ও অভিভাবকদের প্রশ্ন',
    title: 'প্রকাশিত Research-এর ভিত্তিতে, শিশুদের শেখার কথা মাথায় রেখে তৈরি।',
    subtitle: 'প্রকাশিত Education Research-এর ভিত্তিতে Programme-টি তৈরি করা হয়েছে। ২০২৭ সালে Ideal Kindergarten School-এর Pilot Programme-এ এটি স্বচ্ছভাবে মূল্যায়ন করা হবে।',
    researchTitle: 'প্রকাশিত Research-এর ভিত্তি',
    findings: [
      {
        title: 'Feedback শেখার উন্নতিতে সাহায্য করে',
        summary: 'সময়মতো এবং নির্দিষ্ট কাজের ওপর Feedback পেলে শিশুরা বুঝতে পারে পরের ধাপে কী করতে হবে—বিশেষ করে যাদের আরও Support দরকার।',
        reference: 'Black ও Wiliam (১৯৯৮)',
      },
      {
        title: 'শিশুর Learning Level অনুযায়ী শেখা',
        summary: 'শিশু বর্তমানে কতটুকু বুঝেছে, সেই অনুযায়ী Practice সাজালে Maths ও Language Learning-এ উন্নতি হতে পারে।',
        reference: 'Muralidharan, Singh ও Ganimian (২০১৯); Banerjee ও সহকর্মী (২০০৭)',
      },
      {
        title: 'ছোট ছোট নিয়মিত Practice',
        summary: 'চাপমুক্ত ছোট ছোট Practice, শুধু বারবার পড়ার তুলনায়, দীর্ঘ সময় মনে রাখতে এবং ধারণা পরিষ্কার করতে সাহায্য করতে পারে।',
        reference: 'Roediger ও Karpicke (২০০৬)',
      },
      {
        title: 'Guided Play ও প্রশ্ন করার অভ্যাস',
        summary: 'Teacher-এর Guidance-এ খেলা প্রাথমিক গণিত ও Self-regulation-এ সাহায্য করতে পারে। প্রশ্ন করতে শেখাও বিষয়টি ভালোভাবে বুঝতে সাহায্য করে।',
        reference: 'Skene ও সহকর্মী (২০২২); King (১৯৯৪)',
      },
    ],
    assurancesTitle: 'অভিভাবকদের জন্য গুরুত্বপূর্ণ নিশ্চয়তা',
    assurances: [
      {
        icon: 'book',
        title: 'National Curriculum-এর সঙ্গে সামঞ্জস্য',
        text: 'National Curriculum Framework (NCF 2021) ও National Education Policy 2010-এর Competency-এর সঙ্গে মিল রেখে নিয়মিত Class-এর অংশ হিসেবে পরিচালিত হবে।',
      },
      {
        icon: 'school',
        title: 'Teacher-এর পূর্ণ সিদ্ধান্ত',
        text: 'Class-এ কোনো Suggestion ব্যবহার করার আগে Teacher তা Review করেন। চূড়ান্ত সিদ্ধান্ত সবসময় Teacher-এর।',
      },
      {
        icon: 'paper',
        title: 'Paper-first, Screen-light Learning',
        text: 'Paper Activity, Hands-on Play ও আলোচনা শেখার মূল অংশ। শিশুদের নিজস্ব Smartphone-এর প্রয়োজন নেই।',
      },
      {
        icon: 'lock',
        title: 'Student Privacy ও Parent Consent',
        text: 'Pilot Research-এ অংশ নিতে Parent-এর Written Consent প্রয়োজন। Privacy রক্ষায় Pseudonymous ID ব্যবহার করা হবে। স্পষ্ট সম্মতি ছাড়া Student-দের কাজ কোনো AI Model প্রশিক্ষণে ব্যবহার করা হবে না।',
      },
    ],
    timelineTitle: '২০২৭–২০২৮ IKS Pilot Evaluation Timeline',
    timeline: [
      { label: 'Baseline Assessment', when: 'জানু–ফেব্রু ২০২৭' },
      { label: 'Midline Review', when: 'জুন–জুলাই ২০২৭' },
      { label: 'Endline Assessment', when: 'সেপ্টে–নভে ২০২৭' },
      { label: 'Retention Check', when: 'ডিসে ২০২৭–ফেব্রু ২০২৮' },
    ],
    timelineNote: 'প্রতিটি Pilot Policy-এর Timeline আলাদা হতে পারে। বিস্তারিত Research Methodology, Wait-list Plan ও Reference Programme Page-এ দেখুন।',
    researchLinkLabel: 'সম্পূর্ণ Research ও ৫টি Pilot Policy দেখুন',
  },
  {
    kind: 'cta',
    menuTitle: 'Admission 2027',
    eyebrow: '২০২৭ শিক্ষাবর্ষে ভর্তি চলছে · Play থেকে Class 5',
    title: 'Admission Open: Play থেকে Class 5',
    headline: '২০২৭ সালে আপনার সন্তানের Future Thinker হয়ে ওঠার যাত্রা শুরু হোক।',
    closingMessage: 'প্রতিটি শিশুর শেখার ধরন আলাদা। আসুন, একসঙ্গে তার আগ্রহ ও সম্ভাবনা আবিষ্কার করি।',
    stepsTitle: 'Admission-এর তিনটি সহজ ধাপ',
    steps: [
      {
        step: '১',
        title: 'Phone করুন অথবা Online Apply করুন',
        text: 'Online Application Form পূরণ করুন—সঙ্গে থাকবে শিশুর জন্য একটি সহজ Picture Activity। অথবা সরাসরি School Office-এ Phone করুন।',
        icon: 'phone',
      },
      {
        step: '২',
        title: 'Campus Visit',
        text: 'তাজপুর বাজার, ওসমানীনগরে আমাদের Campus-এ আসুন, School ঘুরে দেখুন এবং Teacher-দের সঙ্গে কথা বলুন।',
        icon: 'school',
      },
      {
        step: '৩',
        title: 'Admission Complete করুন',
        text: 'Admission-এর প্রয়োজনীয় ধাপগুলো শেষ করে ২০২৭ শিক্ষাবর্ষের জন্য প্রস্তুত হোন।',
        icon: 'check',
      },
    ],
    primaryCta: 'Apply Online',
    secondaryCta: 'School-এর সঙ্গে যোগাযোগ করুন',
    contactTitle: 'School Office-এ যোগাযোগ করুন',
    qrTitle: 'QR Code Scan করে Apply করুন',
    qrText: 'Online Admission Form খুলতে Phone-এর Camera দিয়ে QR Code Scan করুন।',
    qrAlt: 'Ideal Kindergarten School-এর Online Admission Form-এর QR Code',
    researchLinkLabel: '৫টি Pilot Policy-এর বিস্তারিত Research পড়ুন',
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
