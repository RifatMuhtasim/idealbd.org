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
  | 'bell'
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
  /** TODO(school): optional verified school front/classroom photo (never stock photos). */
  schoolPhoto: Photo | null
}

export type ProblemSlide = SlideBase & {
  kind: 'problem'
  intro: string
  cards: [IconPoint, IconPoint, IconPoint]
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
  sakibStory: string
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
  }
  steps: [WheelStep, WheelStep, WheelStep, WheelStep, WheelStep]
  repeatLabel: string
  loopChain: [string, string, string, string, string, string]
}

export type PillarItem = {
  id: 'policy8' | 'policy1' | 'policy2' | 'policy19' | 'policy5'
  icon: DeckIcon
  tint: SlideTint
  title: string
  policyRef: string
  benefit: string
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
  /** TODO(school): add online results portal here once confirmed by IKS. */
  confirmedExtraServices: SchoolServiceItem[]
  environmentTitle: string
  environment: IconPoint[]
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
  researchLinkLabel: string
}

export type CtaSlide = SlideBase & {
  kind: 'cta'
  headline: string
  closingMessage: string
  primaryCta: string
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
        title: 'AI Helps Teachers Support Every Child',
        text: 'AI helps teachers understand each student better and suggests the next activity for their learning.',
      },
    ],
    processTitle: 'How the classroom loop stays human',
    steps: [
      {
        step: 'Step 1',
        title: 'Learn & Explore',
        text: 'Children work on paper, play, and ask questions.',
        icon: 'pencil',
      },
      {
        step: 'Step 2',
        title: 'Teachers Review',
        text: 'Tools help spot learning gaps from classwork.',
        icon: 'scan',
      },
      {
        step: 'Step 3',
        title: 'Plan Next Step',
        text: 'Teachers choose tailored practice or support.',
        icon: 'sparkles',
      },
    ],
  },
  {
    kind: 'fatherStory',
    menuTitle: "Sakib's Father's Story",
    eyebrow: 'Why change?',
    title: "The world has changed. Shouldn't learning evolve too?",
    narrativeLabel: "Sakib's father's story · Illustrative example",
    storyIntro: "When Sakib's father was in school, learning followed one straight line to the examination hall.",
    leftPanel: {
      era: "Sakib's father's linear path",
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
      era: "Sakib's technological world today",
      caption: 'Children are growing up in a very different era.',
      items: ['Smartphones', 'Computers', 'Artificial intelligence', 'New kinds of work', 'Rapidly changing knowledge'],
      insight: 'Today, memorised answers are on every screen—what sets a child apart is thinking, questioning, and creating.',
    },
    centralQuestion:
      '“In today’s technological world, do you think Sakib should be taught like that—studying just the night before an exam?”',
    bottomBridge: 'A fair question. Our answer replaces the one-night sprint with steady daily growth.',
  },
  {
    kind: 'atomicStory',
    menuTitle: "Sakib's 1% Growth Wheel",
    eyebrow: "Sakib's learning journey · Illustrative example",
    title: 'The 1% Growth Wheel',
    subtitle: 'A continuous cycle where teachers guide, technology supports, and Sakib keeps growing.',
    illustrativeLabel: "Sakib's story (illustrative) · Not measured IKS data",
    center: {
      percent: '1%',
      growthLabel: 'GROWTH',
      support: 'Small steps. Every day. Continuous learning.',
    },
    steps: [
      {
        id: 'teach',
        number: '01',
        tag: 'TEACH',
        title: 'Teacher teaches the lesson',
        shortText: 'Learning begins with the teacher.',
        sakibStory: 'Teacher explains tens & ones on the board; Sakib listens and asks questions.',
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
        sakibStory: 'In Classwork, the teacher picks Class 2, selects Maths, and clicks Print.',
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
        sakibStory: 'Sakib gets a printed sheet with a sample QR tag—no screen required.',
        vignetteLabel: 'Sample ID: SKB-02 · Paper sheet',
        icon: 'printer',
        tint: 'sun',
      },
      {
        id: 'scan',
        number: '04',
        tag: 'COMPLETE & SCAN',
        title: 'Complete & teacher scans',
        shortText: 'Students complete the work. The teacher scans their responses.',
        sakibStory: 'Sakib writes & draws on paper; his teacher scans sheets with a camera.',
        vignetteLabel: 'Teacher camera scan · Software-assisted',
        icon: 'scan',
        tint: 'coral',
      },
      {
        id: 'analyse',
        number: '05',
        tag: 'ANALYSE & PERSONALISE',
        title: 'AI & Machine Learning insights',
        shortText: 'AI & ML collect Sakib’s data, prepare the next activity, and show the teacher what the student is missing.',
        sakibStory:
          'AI & ML collect Sakib’s responses, highlight what he is missing, and suggest the next activity for the teacher to review.',
        vignetteLabel: 'Teacher reviews · Next activity',
        icon: 'brainCircuit',
        tint: 'accent',
      },
    ],
    repeatLabel: 'Repeats continuously',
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
        policyRef: 'Govt. Policy: NCF 2021 (§2.16) · NEP 2010',
        benefit: 'Short paper check-ins help teachers spot gaps before exams.',
      },
      {
        id: 'policy1',
        icon: 'target',
        tint: 'leaf',
        title: 'Own-Pace Practice',
        policyRef: 'Govt. Policy: NCF 2021 (§2.14) · NEP 2010',
        benefit: 'Practice tailored to each child’s current understanding.',
      },
      {
        id: 'policy2',
        icon: 'puzzle',
        tint: 'sun',
        title: 'Learning Through Play',
        policyRef: 'Govt. Policy: NEP 2010 · NCF 2021 (§2.14)',
        benefit: 'Hands-on play builds early maths, language, and focus.',
      },
      {
        id: 'policy19',
        icon: 'palette',
        tint: 'coral',
        title: 'Creativity and Arts',
        policyRef: 'Govt. Policy: NCF 2021 (§2.6) · NEP 2010',
        benefit: 'Drawing, stories, and making nurture original ideas.',
      },
      {
        id: 'policy5',
        icon: 'question',
        tint: 'accent',
        title: 'Asking Good Questions',
        policyRef: 'Govt. Policy: NCF 2021 (§2.14) · NEP 2010',
        benefit: 'Guided inquiry builds curiosity and deeper reasoning.',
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
        text: 'Attentive care from arrival to pick-up.',
        status: 'available',
        statusLabel: 'Available now',
      },
      {
        icon: 'phone',
        title: 'Direct office & WhatsApp contact',
        text: 'Reach the school office directly for any enquiry.',
        status: 'available',
        statusLabel: 'Available now',
      },
      {
        icon: 'qr',
        title: 'Online admission & activity',
        text: 'Simple online form with a playful picture activity.',
        status: 'available',
        statusLabel: 'Available now',
      },
      {
        icon: 'bell',
        title: 'WhatsApp & SMS arrival/departure alerts',
        text: 'Parents receive a WhatsApp and message notification when their child arrives at and leaves school.',
        status: 'planned',
        statusLabel: 'Proposed',
      },
      {
        icon: 'camera',
        title: 'Online CC Camera access for parents',
        text: 'Authorised online CC Camera access for parents to check on their child and the classroom.',
        status: 'planned',
        statusLabel: 'Proposed',
      },
    ],
    // TODO(school): Add online results portal here once formally confirmed by IKS.
    confirmedExtraServices: [],
    environmentTitle: 'The Future Thinkers learning environment',
    environment: [
      {
        icon: 'school',
        title: 'Teacher-guided learning',
        text: 'Warm, disciplined classrooms from Play to Class 5.',
      },
      {
        icon: 'target',
        title: 'Individual attention',
        text: 'Spot who needs support or an extra challenge early.',
      },
      {
        icon: 'puzzle',
        title: 'Play, creativity & inquiry',
        text: 'Hands-on play in early years; questioning and arts across primary.',
      },
      {
        icon: 'clock',
        title: 'Screen-light activities',
        text: 'Paper-first tasks; any screen use is brief and supervised.',
      },
      {
        icon: 'graduation',
        title: '2027 teacher training & support',
        text: 'IKS teachers receive Tablab Research training in 2027.',
      },
    ],
    campusPhoto: null, // TODO(school): real verified IKS campus photo.
    parentTestimonial: null, // TODO(school): verified parent testimonial with permission.
  },
  {
    kind: 'researchFaq',
    menuTitle: 'Research & Trust',
    eyebrow: 'Trust, research, and parent questions',
    title: 'Built on research. Designed around children.',
    subtitle: 'Grounded in published education research and evaluated transparently in the 2027 IKS pilot.',
    researchTitle: 'Published research foundation',
    findings: [
      {
        title: 'Feedback Supports Learning',
        summary: 'Timely, task-focused feedback helps children see what to improve next.',
        reference: 'Black & Wiliam (1998)',
      },
      {
        title: 'Learning at the Right Level',
        summary: 'Matching practice to current understanding improves maths and language gains.',
        reference: 'Muralidharan, Singh & Ganimian (2019); Banerjee et al. (2007)',
      },
      {
        title: 'Small, Regular Practice',
        summary: 'Brief, low-stakes practice builds stronger memory than passive re-reading.',
        reference: 'Roediger & Karpicke (2006)',
      },
      {
        title: 'Guided Play and Questioning',
        summary: 'Guided play builds early self-control; questioning strengthens reasoning.',
        reference: 'Skene et al. (2022); King (1994)',
      },
    ],
    assurancesTitle: 'Clear assurances for parents',
    assurances: [
      {
        icon: 'book',
        title: 'Curriculum Alignment',
        text: 'Aligned with NCF 2021 & NEP 2010 competencies alongside core subjects.',
      },
      {
        icon: 'school',
        title: 'Teacher Guidance',
        text: 'Teachers review every suggestion and decide what happens in class.',
      },
      {
        icon: 'paper',
        title: 'Screen-Light Learning',
        text: 'Paper, play, and conversation first—no personal smartphones needed.',
      },
      {
        icon: 'lock',
        title: 'Child Privacy and Consent',
        text: 'Written parent consent required; pseudonymised IDs protect every child.',
      },
    ],
    researchLinkLabel: 'Explore full research & 5 pilot policies',
  },
  {
    kind: 'cta',
    menuTitle: 'Admission 2027',
    eyebrow: 'Admission Open 2027 · Play to Class 5',
    title: 'Admission Open: Play to Class 5',
    headline: 'Give your child a Future Thinker start in 2027.',
    closingMessage: "Every child has a unique way of learning. Let's help them discover it.",
    primaryCta: 'Apply Online',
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
        title: 'Paper-first Learning, Less Screen Time',
        text: 'শিশুরা Printed Activity Sheet, হাতে-কলমে উপকরণ, আলোচনা ও বাস্তব অভিজ্ঞতার মাধ্যমে শেখে।',
      },
      {
        icon: 'school',
        title: 'শেখার সিদ্ধান্ত নেন Teacher',
        text: 'Teacher-ই Lesson পরিচালনা করেন, AI-এর Suggestion যাচাই করেন এবং পরবর্তী পদক্ষেপ ঠিক করেন।',
      },
      {
        icon: 'target',
        title: 'প্রতিটি শিক্ষার্থীর জন্য AI-সহায়ক পরবর্তী ধাপ',
        text: 'AI শিক্ষককে প্রতিটি শিক্ষার্থীকে আরও ভালোভাবে বুঝতে সাহায্য করে এবং পরবর্তী উপযুক্ত কার্যক্রমের পরামর্শ দেয়।',
      },
    ],
    processTitle: 'মানবিক Classroom Learning Cycle',
    steps: [
      {
        step: 'ধাপ ১',
        title: 'শেখা ও Explore',
        text: 'শিশুরা কাগজে কাজ করে, খেলে ও প্রশ্ন করে।',
        icon: 'pencil',
      },
      {
        step: 'ধাপ ২',
        title: 'Teacher-এর Review',
        text: 'Tools দেখে শেখার ঘাটতিগুলো চিহ্নিত করা হয়।',
        icon: 'scan',
      },
      {
        step: 'ধাপ ৩',
        title: 'সঠিক Next Step',
        text: 'প্রয়োজন অনুযায়ী Practice ও Support ঠিক করেন।',
        icon: 'sparkles',
      },
    ],
  },
  {
    kind: 'fatherStory',
    menuTitle: 'সাকিবের বাবার গল্প',
    eyebrow: 'কেন পরিবর্তন দরকার?',
    title: 'পৃথিবী বদলেছে। আমাদের শেখানোর পদ্ধতিও কি সময়ের সঙ্গে বদলানো উচিত নয়?',
    narrativeLabel: 'সাকিবের বাবার গল্প · ধারণাগত উদাহরণ',
    storyIntro: 'সাকিবের বাবা যখন School-এ পড়তেন, তখন শেখার লক্ষ্য ছিল মূলত পরীক্ষার প্রস্তুতি—একটি সোজা পথে পড়া, মুখস্থ করা, পরীক্ষা দেওয়া।',
    leftPanel: {
      era: 'সাকিবের বাবার সময়ের Learning Process',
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
      caption: 'সাকিব বড় হচ্ছে সম্পূর্ণ ভিন্ন এক সময়ে।',
      items: ['স্মার্টফোন', 'কম্পিউটার', 'Artificial Intelligence (AI)', 'নতুন ধরনের কাজ', 'দ্রুত বদলে যাওয়া Knowledge ও Skills'],
      insight: 'আজ অনেক উত্তরই Screen-এ পাওয়া যায়। তাই ভবিষ্যতে এগিয়ে থাকতে দরকার Critical Thinking, প্রশ্ন করার অভ্যাস ও Creativity।',
    },
    centralQuestion:
      '“আজকের এই প্রযুক্তিনির্ভর পৃথিবীতে, আপনার কি মনে হয় সাকিবকেও কি সেভাবে—শুধু পরীক্ষার আগের রাতের পড়াশোনার মতো করে শেখানো উচিত?”',
    bottomBridge: 'এটি খুবই গুরুত্বপূর্ণ প্রশ্ন। আমাদের লক্ষ্য এক রাতের প্রস্তুতি নয়—প্রতিদিন অল্প অল্প করে শেখা ও এগিয়ে যাওয়া।',
  },
  {
    kind: 'atomicStory',
    menuTitle: 'সাকিবের 1% Growth Wheel',
    eyebrow: 'সাকিবের Learning Journey · উদাহরণ',
    title: 'Daily 1% Growth Wheel',
    subtitle: 'Teacher-এর Guidance, Technology-এর Support এবং সাকিবের প্রতিদিনের শেখা—সব মিলিয়ে একটি Continuous Learning Cycle।',
    illustrativeLabel: 'সাকিবের গল্প (শুধু উদাহরণ) · IKS-এর পরিমাপ করা ফলাফল নয়',
    center: {
      percent: '১%',
      growthLabel: 'GROWTH',
      support: 'প্রতিদিনের ছোট ছোট অগ্রগতি। শেখা চলতে থাকে প্রতিদিন।',
    },
    steps: [
      {
        id: 'teach',
        number: '০১',
        tag: 'TEACH',
        title: 'Teacher Lesson বুঝিয়ে দেন',
        shortText: 'Learning শুরু হয় Teacher-এর কাছ থেকেই।',
        sakibStory: 'Teacher বোর্ডে Tens ও Ones বুঝিয়ে দেন। সাকিব মনোযোগ দিয়ে শোনে এবং প্রশ্ন করে।',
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
        sakibStory: 'Classwork-এ Teacher প্রথমে Class 2 নির্বাচন করেন, এরপর Subject হিসেবে Maths বেছে Print Button-এ Click করেন।',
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
        sakibStory: 'সাকিব একটি Printed Activity Sheet পায়, যেখানে তার জন্য আলাদা একটি QR Code আছে। এই কাজের জন্য Screen দরকার হয় না।',
        vignetteLabel: 'Sample ID: SKB-02 · Printed Sheet',
        icon: 'printer',
        tint: 'sun',
      },
      {
        id: 'scan',
        number: '০৪',
        tag: 'Complete & Scan',
        title: 'Student-এর কাজ, Teacher-এর Scan',
        shortText: 'Students Activity Sheet-এ কাজ শেষ করে। এরপর Teacher Camera দিয়ে তাদের Answer Sheet Scan করেন।',
        sakibStory: 'সাকিব Activity Sheet-এ লিখে ও এঁকে কাজ শেষ করে। এরপর Teacher Camera দিয়ে Sheet Scan করেন, আর Software উত্তরগুলো পড়তে সাহায্য করে।',
        vignetteLabel: 'Teacher-এর Camera Scan · Software Support',
        icon: 'scan',
        tint: 'coral',
      },
      {
        id: 'analyse',
        number: '০৫',
        tag: 'Analyse & Next Step',
        title: 'AI ও Machine Learning-এর Analysis',
        shortText: 'AI ও Machine Learning সাকিবের উত্তর Analyze করে। কোন বিষয়গুলোতে তার আরও Practice দরকার, তা Teacher-কে জানায় এবং পরবর্তী Activity-এর Suggestion দেয়।',
        sakibStory:
          'AI ও Machine Learning সাকিবের উত্তর Analyze করে। কোন জায়গায় তার আরও Practice দরকার, তা চিহ্নিত করে Teacher-এর Review-এর জন্য পরবর্তী Activity Suggest করে।',
        vignetteLabel: 'Teacher Review করেন · Next Activity',
        icon: 'brainCircuit',
        tint: 'accent',
      },
    ],
    repeatLabel: 'এই Cycle চলতে থাকে',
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
        title: 'Regular Learning Check-in',
        policyRef: 'সরকারি নীতি: NCF 2021 (§2.16) · NEP 2010',
        benefit: 'ছোট Paper Activity-তে Teacher পরীক্ষার আগেই ঘাটতি বুঝতে পারেন।',
      },
      {
        id: 'policy1',
        icon: 'target',
        tint: 'leaf',
        title: 'Own-Pace Practice',
        policyRef: 'সরকারি নীতি: NCF 2021 (§2.14) · NEP 2010',
        benefit: 'প্রতিটি Student তার বর্তমান বোঝাপড়া অনুযায়ী Practice পায়।',
      },
      {
        id: 'policy2',
        icon: 'puzzle',
        tint: 'sun',
        title: 'Play-এর মাধ্যমে Learning',
        policyRef: 'সরকারি নীতি: NEP 2010 · NCF 2021 (§2.14)',
        benefit: 'আনন্দময় Hands-on খেলায় Counting, ভাষা ও মনোযোগ গড়ে ওঠে।',
      },
      {
        id: 'policy19',
        icon: 'palette',
        tint: 'coral',
        title: 'Creativity ও Arts',
        policyRef: 'সরকারি নীতি: NCF 2021 (§2.6) · NEP 2010',
        benefit: 'আঁকা, গল্প বলা ও কিছু তৈরির মাধ্যমে নতুন ভাবনা প্রকাশ পায়।',
      },
      {
        id: 'policy5',
        icon: 'question',
        tint: 'accent',
        title: 'প্রশ্ন করতে শেখা',
        policyRef: 'সরকারি নীতি: NCF 2021 (§2.14) · NEP 2010',
        benefit: 'Guided প্রশ্নের চর্চায় কৌতূহল ও যৌক্তিক চিন্তাশক্তি বাড়ে।',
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
        text: 'School-এ আসা থেকে ছুটি পর্যন্ত যত্নশীল নজর রাখা হয়।',
        status: 'available',
        statusLabel: 'Available now',
      },
      {
        icon: 'phone',
        title: 'Phone ও WhatsApp-এ যোগাযোগ',
        text: 'প্রয়োজনে School Office-এ সরাসরি যোগাযোগ করা যায়।',
        status: 'available',
        statusLabel: 'Available now',
      },
      {
        icon: 'qr',
        title: 'Online Admission ও মজার Activity',
        text: 'সহজ Online Form-এর সঙ্গে শিশুর জন্য আনন্দদায়ক Picture Activity।',
        status: 'available',
        statusLabel: 'Available now',
      },
      {
        icon: 'bell',
        title: 'WhatsApp ও Message-এ আসা-যাওয়ার Notification',
        text: 'সন্তান School-এ পৌঁছালে ও ছুটি শেষে বের হলে অভিভাবকের ফোনে WhatsApp ও Message পাঠানো হবে।',
        status: 'planned',
        statusLabel: 'প্রস্তাবিত',
      },
      {
        icon: 'camera',
        title: 'অভিভাবকদের জন্য Online CC Camera Access',
        text: 'অনুমোদিত অভিভাবকেরা Online-এ CC Camera-র মাধ্যমে সন্তান ও Class পরিবেশ দেখে নিতে পারবেন।',
        status: 'planned',
        statusLabel: 'প্রস্তাবিত',
      },
    ],
    // TODO(school): স্কুল কর্তৃপক্ষ আনুষ্ঠানিকভাবে নিশ্চিত করলে অনলাইন রেজাল্ট সুবিধা এখানে যুক্ত করুন।
    confirmedExtraServices: [],
    environmentTitle: 'Future Thinkers Learning Environment',
    environment: [
      {
        icon: 'school',
        title: 'Teacher-led Learning',
        text: 'Play থেকে Class 5 পর্যন্ত যত্ন ও শৃঙ্খলায় Class পরিচালনা।',
      },
      {
        icon: 'target',
        title: 'ব্যক্তিগত Support-এর সুযোগ',
        text: 'কার Support বা বাড়তি চ্যালেঞ্জ দরকার তা দ্রুত বোঝা যায়।',
      },
      {
        icon: 'puzzle',
        title: 'Play, Creativity ও Exploration',
        text: 'ছোটদের Play-based Learning; বড়দের প্রশ্ন ও Creative চর্চা।',
      },
      {
        icon: 'clock',
        title: 'Screen Time সীমিত',
        text: 'বেশির ভাগ কাজ কাগজে; Digital Tool সীমিত ও তত্ত্বাবধানে।',
      },
      {
        icon: 'graduation',
        title: '২০২৭ সালে Teacher Training ও Support',
        text: '২০২৭ সালে Tablab Research শিক্ষকদের Training ও Support দেবে।',
      },
    ],
    campusPhoto: null,
    parentTestimonial: null,
  },
  {
    kind: 'researchFaq',
    menuTitle: 'Research ও Trust',
    eyebrow: 'Research, আস্থা ও অভিভাবকদের প্রশ্ন',
    title: 'প্রকাশিত Research-এর ভিত্তিতে, শিশুদের শেখার কথা মাথায় রেখে তৈরি।',
    subtitle: 'প্রকাশিত Education Research-এর ভিত্তিতে তৈরি; ২০২৭ সালে IKS Pilot Programme-এ স্বচ্ছভাবে মূল্যায়ন হবে।',
    researchTitle: 'প্রকাশিত Research-এর ভিত্তি',
    findings: [
      {
        title: 'Feedback শেখার উন্নতিতে সাহায্য করে',
        summary: 'সময়মতো কাজের ওপর Feedback পেলে শিশুরা বুঝতে পারে পরের ধাপে কী করতে হবে।',
        reference: 'Black & Wiliam (1998)',
      },
      {
        title: 'শিশুর Learning Level অনুযায়ী শেখা',
        summary: 'বর্তমান বোঝাপড়া অনুযায়ী Practice দিলে Maths ও ভাষায় দ্রুত উন্নতি হয়।',
        reference: 'Muralidharan, Singh & Ganimian (2019); Banerjee et al. (2007)',
      },
      {
        title: 'ছোট ছোট নিয়মিত Practice',
        summary: 'চাপমুক্ত নিয়মিত Practice শুধু মুখস্থ পড়ার চেয়ে দীর্ঘস্থায়ী স্মৃতি গড়তে সাহায্য করে।',
        reference: 'Roediger & Karpicke (2006)',
      },
      {
        title: 'Guided Play ও প্রশ্ন করার অভ্যাস',
        summary: 'Guided Play গণিত ও Self-regulation বাড়ায়; প্রশ্ন করা যুক্তিবোধ শক্তিশালী করে।',
        reference: 'Skene et al. (2022); King (1994)',
      },
    ],
    assurancesTitle: 'অভিভাবকদের জন্য গুরুত্বপূর্ণ নিশ্চয়তা',
    assurances: [
      {
        icon: 'book',
        title: 'National Curriculum-এর সঙ্গে সামঞ্জস্য',
        text: 'NCF 2021 ও NEP 2010-এর মূল দক্ষতার সঙ্গে মিল রেখে নিয়মিত Class-এ পরিচালিত।',
      },
      {
        icon: 'school',
        title: 'Teacher-এর পূর্ণ সিদ্ধান্ত',
        text: 'প্রতিটি Suggestion আগে Teacher Review করেন; চূড়ান্ত সিদ্ধান্ত Teacher-এর।',
      },
      {
        icon: 'paper',
        title: 'Paper-first, Screen-light Learning',
        text: 'কাগজ, খেলা ও আলোচনাই মূল; শিশুদের নিজস্ব Smartphone প্রয়োজন নেই।',
      },
      {
        icon: 'lock',
        title: 'Student Privacy ও Parent Consent',
        text: 'লিখিত Parent Consent বাধ্যতামূলক; Pseudonymous ID প্রতিটি শিশুর সুরক্ষা নিশ্চিত করে।',
      },
    ],
    researchLinkLabel: 'সম্পূর্ণ Research ও ৫টি Pilot Policy দেখুন',
  },
  {
    kind: 'cta',
    menuTitle: 'Admission 2027',
    eyebrow: '২০২৭ শিক্ষাবর্ষে ভর্তি চলছে · Play থেকে Class 5',
    title: 'Admission Open: Play থেকে Class 5',
    headline: '২০২৭ সালে আপনার সন্তানের Future Thinker হয়ে ওঠার যাত্রা শুরু হোক।',
    closingMessage: 'প্রতিটি শিশুর শেখার ধরন আলাদা। আসুন, একসঙ্গে তার আগ্রহ ও সম্ভাবনা আবিষ্কার করি।',
    primaryCta: 'Apply Online',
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
