// All site text, in English and Bangla. Update wording here without touching layout code.
//
// TODO convention: anything we don't know yet is an empty string, empty list or null, marked
// `TODO(school)`. Components hide a block while its content is empty, so nothing fake is ever shown.
// The full checklist of what the school needs to provide is in CHANGES.md.
import { CLASS_IDS, type ClassId } from '../../shared/classes'
import type { DistrictId } from '../../shared/districts'
import type { Lang } from '../../shared/i18n'
import type { Skill } from '../../shared/skills'
import { formatNumber } from '../format'

export type { Lang }

/** School details and links that are the same in both languages. */
export const SCHOOL = {
  established: 1997,
  registrationNo: 450,
  url: 'https://www.idealbd.org',
  phoneE164: '+8801728112030',
  phoneHref: 'tel:+8801728112030',
  whatsappUrl: 'https://wa.me/8801728112030',
  mapsUrl: 'https://maps.app.goo.gl/KH61Q5RTuHHZ7yhf9',
  geo: { lat: 24.7082688, lng: 91.7328227 },
  facebookUrl: 'https://www.facebook.com/profile.php?id=100064254477050',
  /** TODO(school): official email address. The Email row stays hidden while this is empty. */
  email: '',
} as const

/** Google Maps embed for the school's pin (loaded only when a visitor asks for the map). */
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${SCHOOL.geo.lat},${SCHOOL.geo.lng}&z=17&output=embed`

const years = new Date().getFullYear() - SCHOOL.established

/** A photo in public/images/. `alt` is written per language. */
export type Photo = { src: string; width: number; height: number; alt: string }

/** Icons that content can ask for; mapped to Lucide icons in src/components/icons.ts. */
export type IconId =
  | 'shield'
  | 'heart'
  | 'sprout'
  | 'book'
  | 'palette'
  | 'users'
  | 'camera'
  | 'trees'
  | 'library'
  | 'school'
  | 'bus'
  | 'apple'
  | 'clock'
  | 'star'

export type Feature = { icon: IconId; title: string; text: string }
export type Facility = Feature & { photo: Photo | null }
export type RoutineItem = { time: string; title: string; text: string }
export type Testimonial = { quote: string; name: string; relation: string }
export type FaqItem = { q: string; a: string }
/** Picks the icon shown next to a subject; mapped to Lucide icons in src/pages/ClassPage.tsx. */
export type SubjectIcon = 'bangla' | 'english' | 'math' | 'science' | 'world' | 'values' | 'art' | 'play' | 'rhymes' | 'general'
export type Subject = { icon: SubjectIcon; name: string; text: string }
export type ClassInfo = {
  age: string
  description: string
  overview: string
  bullets: string[]
  subjects: Subject[]
}
export type Stat = { value: string; label: string }

type ClassLabels = Record<ClassId, { label: string; age: string }>
type SkillLabels = Record<Skill, string>
type DistrictLabels = Record<DistrictId, string>

const en = {
  meta: {
    title: 'Ideal Kindergarten School | Play to Class 5 in Osmaninagar, Sylhet',
    description:
      'Ideal Kindergarten School, Tajpur Bazar, Osmaninagar, Sylhet. Since 1997, teaching children from Play to Class 5. Apply online or call 01728-112-030.',
    admissionTitle: 'Online admission | Ideal Kindergarten School',
    notFoundTitle: 'Page not found | Ideal Kindergarten School',
    aboutTitle: 'About us | Ideal Kindergarten School',
    contactTitle: 'Contact us | Ideal Kindergarten School',
    classesTitle: 'Classes, Play to Class 5 | Ideal Kindergarten School',
    classTitle: '{class} | Ideal Kindergarten School',
    aboutDescription:
      'About Ideal Kindergarten School in Tajpur Bazar, Osmaninagar, Sylhet: our story since 1997, our mission and vision, and why families choose us.',
    contactDescription:
      'Contact Ideal Kindergarten School, Ratan Mansion, Tajpur Bazar, Osmaninagar, Sylhet. Call or WhatsApp 01728-112-030, message us on Facebook, or find us on the map.',
    classesDescription:
      'Seven classes from Play to Class 5 at Ideal Kindergarten School, Osmaninagar, Sylhet. See what children learn in each class and apply online.',
    classDescription:
      '{class} ({age}) at Ideal Kindergarten School, Osmaninagar, Sylhet. {description} See the subjects, how we teach and how to apply.',
    futureThinkersTitle: 'Future Thinkers: The Next Einzo Project | Ideal Kindergarten School',
    futureThinkersDescription:
      'Ideal Kindergarten School × Tablab Research: how Future Thinkers helps children think like scientists and create like artists. Explore the 2027 pilot policies and admission for Play to Class 5.',
    futureThinkersDeckTitle: 'Presentation | Future Thinkers | Ideal Kindergarten School',
    futureThinkersDeckDescription:
      'The Future Thinkers parent presentation in 9 slides: why learning needs balance, Ayaan’s journey, the five pillars, research foundations, and 2027 admission at Ideal Kindergarten School.',
  },
  school: {
    name: 'Ideal Kindergarten School',
    shortName: 'Ideal KG School',
    tagline: 'Nurturing young minds since 1997',
    // Printed on the shareable admission images.
    website: 'www.idealbd.org',
    phone: '01728-112-030',
    address: 'Ratan Mansion, Tajpur Bazar, Osmaninagar, Sylhet',
    area: 'Osmaninagar, Sylhet',
    established: 'Est. 1997',
    registration: 'Reg. No. 450',
  },
  common: {
    skipToContent: 'Skip to main content',
    applyOnline: 'Apply online',
    callOffice: 'Call the office',
    call: 'Call',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    backToTop: 'Back to top',
    opensInNewTab: '(opens in a new tab)',
  },
  nav: {
    label: 'Main',
    links: [
      { id: 'home', label: 'Home', href: '/' },
      { id: 'about', label: 'About us', href: '/about' },
      { id: 'classes', label: 'Classes', href: '/classes' },
      { id: 'facilities', label: 'Facilities', href: '/#facilities' },
      { id: 'admission', label: 'Admission', href: '/#admission' },
      { id: 'contact', label: 'Contact', href: '/contact' },
    ],
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    callLine: 'Call {phone}',
    language: 'Language',
    english: 'English',
    bangla: 'Bangla',
  },
  notice: {
    session: '2027',
    /** TODO(school): last date to apply, e.g. "31 December 2026". Hidden while empty. */
    deadline: '',
    badge: 'Admissions open – Session {session}',
    badgeNoSession: 'Admissions open',
    deadlineText: 'Apply by {deadline}',
  },
  hero: {
    titleBefore: 'Ideal ',
    titleHighlight: 'Kindergarten',
    titleAfter: ' School',
    lead: 'A caring, disciplined start to school life, from Play to Class 5.',
    text: `For ${years} years, families in Osmaninagar have trusted us with their children’s first years of school. We build strong foundations in Bangla, English and mathematics, in a safe place where every child is known and encouraged.`,
    trust: ['Est. 1997', 'Tajpur Bazar, Osmaninagar, Sylhet', 'Reg. No. 450'],
    cardSinceLabel: 'Teaching children since',
    cardClassesValue: 'Play – Class 5',
    cardClassesLabel: 'Seven classes',
  },
  /** TODO(school): a real photo of the school (public/images/…). Falls back to the illustration. */
  heroImage: null as Photo | null,
  stats: {
    label: 'The school at a glance',
    items: [
      { value: `${years}+`, label: 'Years of teaching' },
      { value: String(CLASS_IDS.length), label: 'Classes, Play to Class 5' },
      // TODO(school): fill these in; each one stays hidden while its value is empty.
      { value: '', label: 'Students' },
      { value: '', label: 'Teachers' },
      { value: '', label: 'Students per teacher' },
    ] as Stat[],
  },
  about: {
    eyebrow: 'About the school',
    title: 'A trusted school in Osmaninagar since 1997',
    story: [
      `Ideal Kindergarten School was founded in 1997 at Tajpur Bazar, Osmaninagar. For more than ${years} years we have helped children in our community take their first, most important steps in education.`,
      'We teach children from Play to Class 5. Our teachers combine warmth with good discipline, so that children feel safe, enjoy coming to school and make steady progress in reading, writing and mathematics.',
    ],
    registration: 'Registered school · Reg. No. 450',
    principal: {
      heading: 'Message from the principal',
      // TODO(school): principal's name, title, photo and message. The card stays hidden until `message` is filled.
      name: '',
      title: '',
      photo: null as Photo | null,
      message: '',
    },
    missionTitle: 'Our mission',
    mission: 'To give every child a caring, well-organised start to school, and the confidence, character and skills to keep learning.',
    visionTitle: 'Our vision',
    vision: 'Children who leave us ready for the next stage of school, and ready for life, with a lasting love of learning.',
  },
  classes: {
    eyebrow: 'Classes',
    title: 'From Play to Class 5',
    subtitle: 'Seven classes in two stages, each planned around what children need at that age.',
    apply: 'Apply for this class',
    viewDetails: 'View class details',
    groups: [
      {
        id: 'early',
        title: 'Early Years',
        range: 'Play – Nursery',
        text: 'Learning through play, routine and friendship, with a gentle start to letters and numbers.',
        classes: ['play', 'nursery'] as ClassId[],
        // TODO(school): confirm how the early years are taught and assessed.
        approach: [
          'Short, playful activities that change often, to suit young attention spans',
          'Rhymes, songs, stories and picture cards every day',
          'Lots of drawing, colouring, cutting and building to train little hands',
          'A calm, predictable routine so children feel safe and settle quickly',
        ],
        assessment: 'Teachers watch each child’s progress day by day and share it with parents. There are no formal exams at this stage.',
        assessmentShort: 'Daily observation, no exams',
      },
      {
        id: 'primary',
        title: 'Primary',
        range: 'Class 1 – Class 5',
        text: 'Steady progress in Bangla, English, mathematics and the world around us, step by step to secondary school.',
        classes: ['class1', 'class2', 'class3', 'class4', 'class5'] as ClassId[],
        // TODO(school): confirm how the primary classes are taught and assessed.
        approach: [
          'Clear lessons with plenty of practice in class',
          'Regular reading aloud and handwriting practice',
          'Homework that matches what was taught that day',
          'Extra help for children who need more time with a topic',
        ],
        assessment: 'Class tests during the term and term examinations, with a progress report for parents after each term.',
        assessmentShort: 'Class tests and term exams',
      },
    ],
    // TODO(school): confirm the descriptions, overviews and subjects taught in each class.
    classes: {
      play: {
        age: 'Ages 3 – 4',
        description: 'A gentle first step into school life.',
        overview:
          'Play is many children’s first time at school. The focus is on feeling happy and safe away from home, following a simple routine, making friends and enjoying rhymes, stories, colours and shapes.',
        bullets: ['Daily routines and making friends', 'Rhymes, stories and songs', 'Colours, shapes and early drawing'],
        subjects: [
          { icon: 'bangla', name: 'Bangla', text: 'Rhymes, stories and first recognition of letters.' },
          { icon: 'english', name: 'English', text: 'Rhymes, songs and the sounds of the alphabet.' },
          { icon: 'math', name: 'Numbers', text: 'Counting objects and recognising numbers 1 to 10.' },
          { icon: 'art', name: 'Drawing and colouring', text: 'Holding a crayon, colouring shapes and free drawing.' },
          { icon: 'play', name: 'Play and movement', text: 'Games, action songs and play that build confidence.' },
        ],
      },
      nursery: {
        age: 'Ages 4 – 5',
        description: 'Getting ready to read, write and count.',
        overview:
          'In Nursery children move from recognising letters and numbers to writing them. They learn to sit for short lessons, listen to instructions and work on their own for a little while.',
        bullets: ['Letters and sounds in Bangla and English', 'Counting and early number sense', 'Hands-on activities and crafts'],
        subjects: [
          { icon: 'bangla', name: 'Bangla', text: 'The full Bangla alphabet, writing letters and reading small words.' },
          { icon: 'english', name: 'English', text: 'A to Z, letter sounds and simple words.' },
          { icon: 'math', name: 'Mathematics', text: 'Counting and writing numbers, more and less, simple shapes.' },
          { icon: 'art', name: 'Drawing and crafts', text: 'Colouring, cutting, pasting and making things by hand.' },
          { icon: 'rhymes', name: 'Rhymes and general knowledge', text: 'Rhymes in both languages, and learning about family, animals and nature.' },
        ],
      },
      class1: {
        age: 'Around age 6',
        description: 'The start of primary school.',
        overview:
          'Class 1 is the start of primary school. Children begin to read and write simple sentences, add and take away, and build good habits for classwork and homework.',
        bullets: ['Reading and writing simple sentences', 'Adding and taking away', 'Family, home and nature'],
        subjects: [
          { icon: 'bangla', name: 'Bangla', text: 'Reading and writing words and short sentences.' },
          { icon: 'english', name: 'English', text: 'Reading simple words and sentences, and neat handwriting.' },
          { icon: 'math', name: 'Mathematics', text: 'Numbers to 100, adding and taking away.' },
          { icon: 'general', name: 'General knowledge', text: 'Family, home, our neighbourhood and nature.' },
          { icon: 'values', name: 'Religion and moral education', text: 'Good manners, kindness and first lessons in faith.' },
          { icon: 'art', name: 'Drawing', text: 'Drawing and colouring to build fine motor skills.' },
        ],
      },
      class2: {
        age: 'Around age 7',
        description: 'Building confident readers.',
        overview:
          'In Class 2 children read short stories and understand them, write a few sentences on their own, and become more confident with numbers and measuring.',
        bullets: ['Reading short stories with understanding', 'Number skills and simple measurement', 'Neat handwriting and spelling'],
        subjects: [
          { icon: 'bangla', name: 'Bangla', text: 'Reading stories and poems, spelling and short writing.' },
          { icon: 'english', name: 'English', text: 'Reading short passages, simple grammar and spelling.' },
          { icon: 'math', name: 'Mathematics', text: 'Adding and taking away bigger numbers, time, money and measuring.' },
          { icon: 'general', name: 'General knowledge', text: 'Our country, seasons, plants and animals.' },
          { icon: 'values', name: 'Religion and moral education', text: 'Good behaviour, honesty and lessons in faith.' },
          { icon: 'art', name: 'Drawing', text: 'Drawing, colouring and handwriting practice.' },
        ],
      },
      class3: {
        age: 'Around age 8',
        description: 'Broader subjects, deeper understanding.',
        overview:
          'Class 3 brings new subjects, science and Bangladesh and global studies, alongside Bangla, English and mathematics. Children start to explain their answers and solve problems on their own.',
        bullets: ['Comprehension and writing in both languages', 'Multiplication, division and problem solving', 'Science and the world around us'],
        subjects: [
          { icon: 'bangla', name: 'Bangla', text: 'Comprehension, grammar and paragraph writing.' },
          { icon: 'english', name: 'English', text: 'Reading comprehension, grammar and short compositions.' },
          { icon: 'math', name: 'Mathematics', text: 'Multiplication, division and word problems.' },
          { icon: 'science', name: 'Science', text: 'Living things, our body, water, air and the environment.' },
          { icon: 'world', name: 'Bangladesh and global studies', text: 'Our family, community and country.' },
          { icon: 'values', name: 'Religion and moral education', text: 'Values, good conduct and lessons in faith.' },
        ],
      },
      class4: {
        age: 'Around age 9',
        description: 'Growing independence in learning.',
        overview:
          'In Class 4 children read longer texts, write compositions and letters, and work with fractions and word problems. They learn to study more independently and to prepare for tests.',
        bullets: ['Longer reading and composition', 'Fractions and word problems', 'Bangladesh and global studies'],
        subjects: [
          { icon: 'bangla', name: 'Bangla', text: 'Longer reading, grammar, compositions and letters.' },
          { icon: 'english', name: 'English', text: 'Comprehension, grammar, paragraphs and letters.' },
          { icon: 'math', name: 'Mathematics', text: 'Fractions, factors, measurement and word problems.' },
          { icon: 'science', name: 'Science', text: 'Plants, animals, matter, energy and good health.' },
          { icon: 'world', name: 'Bangladesh and global studies', text: 'History, geography and people of Bangladesh and the world.' },
          { icon: 'values', name: 'Religion and moral education', text: 'Values, good conduct and lessons in faith.' },
        ],
      },
      class5: {
        age: 'Around age 10',
        description: 'Ready for the next stage.',
        overview:
          'Class 5 is the last year of primary school. Children consolidate everything they have learned, practise and revise carefully, and get ready to move confidently to secondary school.',
        bullets: ['Confident reading and writing', 'Mathematics practice and revision', 'Preparation for secondary school'],
        subjects: [
          { icon: 'bangla', name: 'Bangla', text: 'Literature, grammar and creative writing.' },
          { icon: 'english', name: 'English', text: 'Comprehension, grammar and free writing.' },
          { icon: 'math', name: 'Mathematics', text: 'Fractions, decimals, percentages, averages and revision.' },
          { icon: 'science', name: 'Science', text: 'Our body, environment, energy and simple experiments.' },
          { icon: 'world', name: 'Bangladesh and global studies', text: 'Our history, government, culture and the wider world.' },
          { icon: 'values', name: 'Religion and moral education', text: 'Values, good conduct and lessons in faith.' },
        ],
      },
    } satisfies Record<ClassId, ClassInfo> as Record<ClassId, ClassInfo>,
    coaching: {
      // TODO(school): details of the coaching / after-school support. Hidden while `title` is empty.
      title: '',
      text: '',
      bullets: [] as string[],
    },
  },
  classPage: {
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    stage: 'Stage',
    learnTitle: 'What your child will learn',
    subjectsTitle: 'Subjects',
    approachTitle: 'How we teach',
    assessmentTitle: 'How progress is checked',
    admissionTitle: 'Admission to {class}',
    admissionText:
      'Children joining {class} are usually {age}. Apply online in about ten minutes. It includes a short, friendly activity for your child, with no wrong answers.',
    prev: 'Previous class',
    next: 'Next class',
    allClasses: 'All classes',
    glanceTitle: 'At a glance',
    ageLabel: 'Age',
    subjectsLabel: 'Subjects',
    subjectsCount: '{n} subjects',
    assessmentLabel: 'Assessment',
    admissionLabel: 'Admission',
    learnSubtitle: 'The main goals for the year.',
    subjectsSubtitle: 'What children study this year.',
  },
  pages: {
    readMore: 'More about the school',
    facts: {
      label: 'The school in numbers',
      founded: 'Founded in Osmaninagar',
      years: 'Years of teaching',
      classes: 'Classes, Play to Class 5',
      registration: 'Registration number',
    },
    about: {
      eyebrow: 'About us',
      title: 'About Ideal Kindergarten School',
      subtitle: 'A caring, disciplined start to school life in Osmaninagar, Sylhet, since 1997.',
    },
    contact: {
      eyebrow: 'Contact us',
      title: 'We’d love to hear from you',
      subtitle: 'Call, message or visit us at Tajpur Bazar. The office is happy to help with admission and any other question.',
    },
    classes: {
      eyebrow: 'Our classes',
      title: 'Classes from Play to Class 5',
      subtitle: 'Choose a class to see what children learn, the subjects taught and how to apply.',
    },
    cta: {
      title: 'Ready to join Ideal Kindergarten?',
      text: 'Apply online in about ten minutes, or call the office to talk to us first.',
      contact: 'Contact us',
    },
  },
  whyUs: {
    eyebrow: 'Why families choose us',
    title: 'What makes Ideal Kindergarten different',
    subtitle: 'The things parents tell us matter most, and what we work on every day.',
    items: [
      { icon: 'shield', title: 'A safe, caring campus', text: 'Children are looked after at every step of the school day, from arrival to pick-up.' },
      { icon: 'heart', title: 'Teachers who know each child', text: 'Caring teachers who get to know every child, how they learn and what they need.' },
      { icon: 'sprout', title: 'Learning through play', text: 'Activity-based lessons in the early years make learning enjoyable and lasting.' },
      { icon: 'book', title: 'Strong foundations', text: 'Careful attention to reading, writing and numbers prepares children for each next class.' },
      { icon: 'palette', title: 'Creativity and confidence', text: 'Drawing, crafts and rhymes help children express themselves and speak up.' },
      { icon: 'users', title: 'Partnership with parents', text: 'Regular contact with families, so parents always know how their child is doing.' },
    ] as Feature[],
  },
  facilities: {
    eyebrow: 'Facilities',
    title: 'Our campus',
    subtitle: 'Spaces designed for young children to learn, play and grow safely.',
    // TODO(school): confirm and fill in, e.g.
    // { icon: 'school', title: 'Bright classrooms', text: '…', photo: null },
    // { icon: 'camera', title: 'CCTV on campus', text: '…', photo: null },
    // { icon: 'trees', title: 'Play area', text: '…', photo: null },
    // { icon: 'library', title: 'Reading corner', text: '…', photo: null },
    items: [] as Facility[],
  },
  routine: {
    eyebrow: 'A day at school',
    title: 'The school day',
    subtitle: 'A calm, predictable routine helps young children feel secure.',
    // TODO(school): the daily timetable, e.g. { time: '8:00 AM', title: 'Assembly', text: '…' }.
    items: [] as RoutineItem[],
  },
  gallery: {
    eyebrow: 'Gallery',
    title: 'Life at Ideal Kindergarten',
    // TODO(school): photos in public/images/gallery/ (never stock photos of other children).
    items: [] as Photo[],
    open: 'Open photo {n} of {total}',
    close: 'Close',
    previous: 'Previous photo',
    next: 'Next photo',
    counter: '{n} of {total}',
  },
  testimonials: {
    eyebrow: 'Parents',
    title: 'What parents say',
    // TODO(school): real quotes from parents, with their permission.
    items: [] as Testimonial[],
  },
  admission: {
    eyebrow: 'Admission',
    title: 'How to apply',
    subtitle: 'Four simple steps to begin your child’s journey with us.',
    steps: [
      { title: 'Apply online or visit', text: 'Fill in the online form on your phone, or collect a form from the school office.' },
      { title: 'A short activity', text: 'Your child completes a short, friendly picture activity. There are no wrong answers.' },
      { title: 'Meet the school', text: 'We invite you and your child to meet the teachers and see the school.' },
      { title: 'Confirm enrolment', text: 'Complete the admission formalities and get ready for the first day.' },
    ],
    qrAlt: 'QR code that opens the online admission form',
    qrTitle: 'Scan to apply',
    qrText: 'Point your phone camera at the code to open the admission form.',
    onPhone: 'Already on your phone?',
    onPhoneText: 'The online form takes about ten minutes, including a short picture activity for your child. Your progress is saved if you need to pause.',
    startOnline: 'Start online admission',
    documentsTitle: 'Documents to bring',
    // TODO(school): the list of documents needed for admission. Hidden while empty.
    documents: [] as string[],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Which ages do you admit?',
        a: 'We admit children to Play (ages 3–4) and Nursery (ages 4–5), and to Class 1 to Class 5 (around ages 6–10). If you are not sure which class suits your child, the office will help you decide.',
      },
      {
        q: 'How do I apply?',
        a: 'Apply online from this website, which takes about ten minutes on a phone, or scan the QR code on our posters. You are also welcome to visit the school office at Tajpur Bazar.',
      },
      {
        q: 'Which documents are needed?',
        a: 'Please call the office on 01728-112-030 for the current list of documents needed for admission.',
      },
      {
        q: 'What are the fees?',
        a: 'Fees depend on the class. Please call the office on 01728-112-030 or message us on WhatsApp, and we will explain them in full.',
      },
      {
        q: 'What about school hours, uniform and transport?',
        a: 'The office can tell you the current timetable, uniform requirements and transport arrangements. Call 01728-112-030 or send us a WhatsApp message.',
      },
    ] as FaqItem[],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Visit or get in touch',
    subtitle: 'We are happy to answer questions about admission, classes or anything else.',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    whatsappLabel: 'WhatsApp',
    facebookLabel: 'Facebook',
    facebookValue: 'Ideal Kindergarten School',
    hoursLabel: 'Office hours',
    // TODO(school): office hours, e.g. "Sunday – Thursday, 8:00 AM – 2:00 PM". Hidden while empty.
    hours: '',
    emailLabel: 'Email',
    callNow: 'Call now',
    whatsappUs: 'WhatsApp us',
    facebookUs: 'Message on Facebook',
    mapTitle: 'Map showing the location of Ideal Kindergarten School',
    showMap: 'Show map',
    mapNote: 'The map loads from Google Maps when you press the button.',
    openMap: 'Open in Google Maps',
  },
  footer: {
    quickLinks: 'Quick links',
    classes: 'Classes',
    contact: 'Contact',
    rights: 'All rights reserved.',
    futureThinkers: 'Future Thinkers',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you were looking for does not exist or has moved.',
    home: 'Go to the home page',
    apply: 'Start online admission',
  },
  errorPage: {
    title: 'Something went wrong',
    text: 'Please reload the page. If the problem continues, call the office on 01728-112-030.',
    reload: 'Reload the page',
  },
  mobileBar: {
    label: 'Quick actions',
    call: 'Call',
    apply: 'Apply online',
  },
  admissionFlow: {
    steps: ['Details', 'Get ready', 'Activity', 'Results', 'Form', 'Done'],
    stepProgress: 'Step {current} of {total}',
    common: {
      back: 'Back',
      retry: 'Try again',
      loading: 'Loading…',
      optional: 'optional',
      offline: "You're offline. Your progress is saved. Connect to the internet and try again.",
      errors: {
        network: "We couldn't reach the school. Please check your internet connection and try again.",
        timeout: 'This is taking too long. Please try again.',
        rateLimited: 'Too many tries for now. Please wait a little and try again.',
        server: 'Something went wrong on our side. Please try again.',
        offline: "You're offline. Please connect to the internet and try again.",
      },
    },
    classes: {
      play: { label: 'Play', age: '3–4 yrs' },
      nursery: { label: 'Nursery', age: '4–5 yrs' },
      class1: { label: 'Class 1', age: '~6 yrs' },
      class2: { label: 'Class 2', age: '~7 yrs' },
      class3: { label: 'Class 3', age: '~8 yrs' },
      class4: { label: 'Class 4', age: '~9 yrs' },
      class5: { label: 'Class 5', age: '~10 yrs' },
    } satisfies ClassLabels as ClassLabels,
    skills: {
      math: 'Numbers & maths',
      language: 'Words & reading',
      logic: 'Puzzles & thinking',
      memory: 'Memory',
      science: 'Science & nature',
      generalKnowledge: 'World around us',
      colorsShapes: 'Colours & shapes',
    } satisfies SkillLabels as SkillLabels,
    student: {
      eyebrow: 'Online admission',
      title: "Let's start with your child",
      subtitle: 'A few quick details, then a fun 2-minute activity for your child.',
      nameLabel: "Student's name",
      namePlaceholder: 'e.g. Ayaan Rahman',
      nameError: 'Please enter a name using letters (2–60 characters).',
      classLabel: 'Class for admission',
      classError: 'Please choose a class.',
      phoneLabel: "Parent's mobile number",
      phonePlaceholder: '01XXXXXXXXX',
      phoneHint: '11-digit Bangladeshi mobile number',
      phoneError: 'Please enter a valid mobile number, for example 018XXXXXXXX.',
      photo: {
        title: "Student's photo",
        hint: 'Upload or take a clear photo of your child.',
        upload: 'Upload from gallery',
        camera: 'Take a photo',
        retake: 'Retake',
        remove: 'Remove',
        previewAlt: 'Preview of the student photo',
        processing: 'Uploading photo…',
        readError: "We couldn't read this image. Please try another photo.",
        uploadError: "The photo didn't upload. Please try again.",
        requiredError: 'Please upload or take a photo of the student.',
      },
      camera: {
        title: 'Take a photo',
        hint: 'Face the camera in good light.',
        capture: 'Take photo',
        switch: 'Switch camera',
        cancel: 'Cancel',
        starting: 'Starting camera…',
        unavailable: "We can't open the camera here. Please upload a photo instead.",
      },
      submit: 'Start the activity',
      submitting: 'Getting ready…',
      privacy: 'We only use these details for your admission request.',
    },
    handoff: {
      title: 'Please give the phone to your child',
      text: 'A short, silent picture activity. There are no wrong answers. Just tap what feels right!',
      tips: ['About 2 minutes', 'Tap to answer', 'Swipe up to skip'],
      ready: "I'm ready!",
      back: 'Edit details',
      go: 'Go!',
    },
    test: {
      label: 'Activity',
      progress: 'Question {current} of {total}',
      timeLabel: 'Time',
      skipHint: 'Swipe up to skip',
      skip: 'Skip',
      lookCarefully: 'Look carefully!',
      cheers: ['Yay!', 'Super!', 'Nice!', 'Wow!', 'Great!'],
      doneTitle: 'All done!',
      doneText: 'You did a great job!',
      timeUpTitle: "Time's up!",
    },
    result: {
      kidTitle: 'Great job!',
      kidText: 'Please give the phone to your parent.',
      parentButton: "I'm the parent, show results",
      title: "{name}'s learning journey",
      subtitle: 'What we noticed during the activity, and how we will help your child grow.',
      strengthsTitle: 'Shining strengths',
      growTitle: "Areas we'll grow together",
      allRound: 'A wonderful all-round start!',
      gettingStarted: "Every child starts somewhere. We'll discover strengths together in class.",
      roadmap: {
        title: '12-month learning roadmap',
        subtitle: 'What we teach in class each month, with a simple activity for home.',
        loading: 'Preparing a personal learning plan…',
        month: 'Month {n}',
        inClass: 'In class',
        atHome: 'At home',
        milestone: 'Milestone',
        showAll: 'Show all 12 months',
        showLess: 'Show fewer months',
      },
      images: {
        title: 'Save and share',
        subtitle: 'Download or share the learning roadmap!',
        roadmap: 'Learning roadmap',
        download: 'Download',
        share: 'Share',
        rendering: 'Creating image…',
        renderError: "We couldn't create this image.",
        shareTitle: '{name} at {school}',
        shareText: "{name}'s learning journey at {school}",
      },
      admitTitle: 'Ready to join us?',
      admitText: 'Complete a short form to request admission.',
      admitNow: 'Admit Now',
    },
    render: {
      roadmapTitle: '12-Month Learning Roadmap',
      month: 'Month',
    },
    form: {
      title: 'Admission form',
      subtitle: "Just a few more details. We've filled in what you already told us.",
      student: 'Student',
      fields: {
        dateOfBirth: {
          label: 'Date of birth',
          placeholder: 'DD/MM/YYYY',
          hint: 'Type the date, for example 15/03/2020 or 15 March 2020.',
          understood: 'We read this as {date}.',
          error: 'Please type a real date, for example 15/03/2020 or 15 March 2020.',
          errorAge: 'This date gives an age outside 2–13 years. Please check the year.',
        },
        gender: { label: 'Gender', boy: 'Boy', girl: 'Girl', error: 'Please choose one.' },
        fatherName: { label: "Father's name", error: 'Please enter a name using letters (2–60 characters).' },
        motherName: { label: "Mother's name", error: 'Please enter a name using letters (2–60 characters).' },
        applicant: {
          label: 'Who is filling in this form?',
          father: 'Father',
          mother: 'Mother',
          other: 'Other guardian',
          error: 'Please choose one.',
        },
        guardianRelation: {
          label: 'Relationship to the student',
          placeholder: 'e.g. Uncle, Grandmother',
          error: 'Please tell us your relationship to the student.',
        },
        area: { label: 'Area / Thana', placeholder: 'e.g. Mirpur', error: 'Please enter your area or thana.' },
        district: { label: 'District', placeholder: 'Choose a district', error: 'Please choose a district.' },
        altPhone: {
          label: 'Alternative phone',
          error: 'Please enter a valid mobile number, for example 018XXXXXXXX.',
        },
        previousSchool: { label: 'Previous school', error: 'Please keep this under 100 characters.' },
        notes: {
          label: 'Anything we should know?',
          placeholder: 'Allergies, special needs or questions',
          error: 'Please keep this under 500 characters.',
        },
      },
      documents: {
        title: 'Documents',
        hint: 'All optional. A clear photo or a PDF, up to 5 MB each. You can also bring them to the school later.',
        nid: { label: 'NID card (Father / Mother)', hint: "Either parent's national ID card" },
        birthCertificate: { label: 'Birth certificate', hint: "The student's birth registration certificate" },
        transferCertificate: { label: 'Transfer certificate', hint: 'Only if the student is coming from another school' },
        upload: 'Upload',
        replace: 'Replace',
        remove: 'Remove',
        uploading: 'Uploading…',
        uploaded: 'Uploaded',
        tooLarge: 'This file is larger than 5 MB. Please choose a smaller file.',
        wrongType: 'Please choose a photo (JPEG, PNG) or a PDF.',
        failed: "We couldn't upload this file. Please try again.",
        waitUploads: 'Please wait until the documents finish uploading.',
      },
      fixErrors: 'Please check the highlighted fields.',
      turnstile: 'Security check',
      turnstileError: "The security check didn't load. Please try again.",
      turnstilePending: 'Please complete the security check.',
      submit: 'Confirm Application',
      submitting: 'Sending your application…',
    },
    success: {
      title: 'Application sent!',
      refLabel: 'Your reference number',
      message: 'Your admission request has been sent to the school. We will contact you very soon.',
      keepRef: 'Please keep this number if you call the school.',
      copy: 'Copy',
      copied: 'Copied!',
      imagesTitle: 'Your learning roadmap',
      home: 'Back to home',
      startNew: 'Start a new application',
    },
  },
  districts: {
    bagerhat: 'Bagerhat', bandarban: 'Bandarban', barguna: 'Barguna', barishal: 'Barishal', bhola: 'Bhola',
    bogura: 'Bogura', brahmanbaria: 'Brahmanbaria', chandpur: 'Chandpur', chapainawabganj: 'Chapai Nawabganj',
    chattogram: 'Chattogram', chuadanga: 'Chuadanga', coxsbazar: "Cox's Bazar", cumilla: 'Cumilla', dhaka: 'Dhaka',
    dinajpur: 'Dinajpur', faridpur: 'Faridpur', feni: 'Feni', gaibandha: 'Gaibandha', gazipur: 'Gazipur',
    gopalganj: 'Gopalganj', habiganj: 'Habiganj', jamalpur: 'Jamalpur', jashore: 'Jashore', jhalokati: 'Jhalokati',
    jhenaidah: 'Jhenaidah', joypurhat: 'Joypurhat', khagrachhari: 'Khagrachhari', khulna: 'Khulna',
    kishoreganj: 'Kishoreganj', kurigram: 'Kurigram', kushtia: 'Kushtia', lakshmipur: 'Lakshmipur',
    lalmonirhat: 'Lalmonirhat', madaripur: 'Madaripur', magura: 'Magura', manikganj: 'Manikganj', meherpur: 'Meherpur',
    moulvibazar: 'Moulvibazar', munshiganj: 'Munshiganj', mymensingh: 'Mymensingh', naogaon: 'Naogaon', narail: 'Narail',
    narayanganj: 'Narayanganj', narsingdi: 'Narsingdi', natore: 'Natore', netrokona: 'Netrokona', nilphamari: 'Nilphamari',
    noakhali: 'Noakhali', pabna: 'Pabna', panchagarh: 'Panchagarh', patuakhali: 'Patuakhali', pirojpur: 'Pirojpur',
    rajbari: 'Rajbari', rajshahi: 'Rajshahi', rangamati: 'Rangamati', rangpur: 'Rangpur', satkhira: 'Satkhira',
    shariatpur: 'Shariatpur', sherpur: 'Sherpur', sirajganj: 'Sirajganj', sunamganj: 'Sunamganj', sylhet: 'Sylhet',
    tangail: 'Tangail', thakurgaon: 'Thakurgaon',
  } satisfies DistrictLabels as DistrictLabels,
}

export type Content = typeof en

const bn: Content = {
  meta: {
    title: 'আইডিয়াল কিন্ডারগার্টেন স্কুল | প্লে থেকে পঞ্চম শ্রেণি, ওসমানীনগর, সিলেট',
    description:
      'আইডিয়াল কিন্ডারগার্টেন স্কুল, তাজপুর বাজার, ওসমানীনগর, সিলেট। ১৯৯৭ সাল থেকে প্লে থেকে পঞ্চম শ্রেণি পর্যন্ত পাঠদান। অনলাইনে আবেদন করুন অথবা ফোন করুন ০১৭২৮-১১২-০৩০।',
    admissionTitle: 'Online Admission | আইডিয়াল কিন্ডারগার্টেন স্কুল',
    notFoundTitle: 'Page Not Found | আইডিয়াল কিন্ডারগার্টেন স্কুল',
    aboutTitle: 'আমাদের কথা | আইডিয়াল কিন্ডারগার্টেন স্কুল',
    contactTitle: 'Contact | আইডিয়াল কিন্ডারগার্টেন স্কুল',
    classesTitle: 'ক্লাসসমূহ, Play থেকে Class 5 | আইডিয়াল কিন্ডারগার্টেন স্কুল',
    classTitle: '{class} | আইডিয়াল কিন্ডারগার্টেন স্কুল',
    aboutDescription:
      'তাজপুর বাজার, ওসমানীনগর, সিলেটের আইডিয়াল কিন্ডারগার্টেন স্কুল সম্পর্কে: ১৯৯৭ সাল থেকে আমাদের পথচলা, লক্ষ্য ও স্বপ্ন, এবং কেন পরিবারগুলো আমাদের বেছে নেয়।',
    contactDescription:
      'আইডিয়াল কিন্ডারগার্টেন স্কুল, রতন ম্যানশন, তাজপুর বাজার, ওসমানীনগর, সিলেট। ফোন বা হোয়াটসঅ্যাপ করুন ০১৭২৮-১১২-০৩০ নম্বরে, ফেসবুকে মেসেজ দিন অথবা মানচিত্রে আমাদের খুঁজে নিন।',
    classesDescription:
      'আইডিয়াল কিন্ডারগার্টেন স্কুল, ওসমানীনগর, সিলেটে প্লে থেকে পঞ্চম পর্যন্ত সাতটি শ্রেণি। প্রতিটি শ্রেণিতে শিশুরা কী শেখে দেখুন এবং অনলাইনে আবেদন করুন।',
    classDescription:
      'আইডিয়াল কিন্ডারগার্টেন স্কুল, ওসমানীনগর, সিলেটে {class} ({age})। {description} বিষয়সমূহ, পাঠদান পদ্ধতি ও আবেদনের নিয়ম দেখুন।',
    futureThinkersTitle: 'Future Thinkers: The Next Einzo Project | আইডিয়াল কিন্ডারগার্টেন স্কুল',
    futureThinkersDescription:
      'আইডিয়াল কিন্ডারগার্টেন স্কুল × Tablab Research: প্রতিটি শিশু যেন বিজ্ঞানীর মতো ভাবে আর শিল্পীর মতো সৃষ্টি করে। জানুন ২০২৭ সালের পাইলট কর্মসূচি ও প্লে থেকে পঞ্চম শ্রেণিতে ভর্তির তথ্য।',
    futureThinkersDeckTitle: 'উপস্থাপনা | ফিউচার থিংকার্স | আইডিয়াল কিন্ডারগার্টেন স্কুল',
    futureThinkersDeckDescription:
      'অভিভাবকদের জন্য ৯টি স্লাইডে ফিউচার থিংকার্স উপস্থাপনা: শেখায় ভারসাম্যের প্রয়োজন, আয়ানের গল্প, পাঁচটি স্তম্ভ, গবেষণার ভিত্তি ও ২০২৭ শিক্ষাবর্ষে ভর্তি।',
  },
  school: {
    name: 'আইডিয়াল কিন্ডারগার্টেন স্কুল',
    shortName: 'আইডিয়াল কেজি স্কুল',
    tagline: '১৯৯৭ সাল থেকে শিশুদের যত্নে ও শিক্ষায়',
    website: 'www.idealbd.org',
    phone: '০১৭২৮-১১২-০৩০',
    address: 'রতন ম্যানশন, তাজপুর বাজার, ওসমানীনগর, সিলেট',
    area: 'ওসমানীনগর, সিলেট',
    established: '১৯৯৭ সালে প্রতিষ্ঠিত',
    registration: 'Registration No. 450',
  },
  common: {
    skipToContent: 'মূল অংশে যান',
    applyOnline: 'Online-এ Apply করুন',
    callOffice: 'অফিসে Call করুন',
    call: 'ফোন',
    whatsapp: 'WhatsApp',
    facebook: 'Facebook',
    backToTop: 'ওপরে যান',
    opensInNewTab: '(নতুন ট্যাবে খুলবে)',
  },
  nav: {
    label: 'Main Menu',
    links: [
      { id: 'home', label: 'হোম', href: '/' },
      { id: 'about', label: 'আমাদের কথা', href: '/about' },
      { id: 'classes', label: 'ক্লাসসমূহ', href: '/classes' },
      { id: 'facilities', label: 'Facilities', href: '/#facilities' },
      { id: 'admission', label: 'Admission', href: '/#admission' },
      { id: 'contact', label: 'যোগাযোগ', href: '/contact' },
    ],
    openMenu: 'মেনু খুলুন',
    closeMenu: 'মেনু বন্ধ করুন',
    callLine: 'ফোন করুন {phone}',
    language: 'ভাষা',
    english: 'ইংরেজি',
    bangla: 'বাংলা',
  },
  notice: {
    session: '২০২৭',
    deadline: '',
    badge: '{session} শিক্ষাবর্ষে ভর্তি চলছে',
    badgeNoSession: 'ভর্তি চলছে',
    deadlineText: 'আবেদনের শেষ তারিখ {deadline}',
  },
  hero: {
    titleBefore: 'আইডিয়াল ',
    titleHighlight: 'কিন্ডারগার্টেন',
    titleAfter: ' স্কুল',
    lead: 'প্লে থেকে পঞ্চম শ্রেণি পর্যন্ত যত্ন ও শৃঙ্খলার সাথে স্কুলজীবনের শুরু।',
    text: `${formatNumber(years, 'bn')} বছর ধরে ওসমানীনগরের পরিবারগুলো তাদের সন্তানের স্কুলজীবনের প্রথম বছরগুলোর জন্য আমাদের ওপর আস্থা রেখেছে। নিরাপদ পরিবেশে, প্রতিটি শিশুকে আলাদাভাবে চিনে ও উৎসাহ দিয়ে আমরা বাংলা, ইংরেজি ও গণিতের মজবুত ভিত গড়ে তুলি।`,
    trust: ['১৯৯৭ সালে প্রতিষ্ঠিত', 'তাজপুর বাজার, ওসমানীনগর, সিলেট', 'Registration No. 450'],
    cardSinceLabel: 'প্রতিষ্ঠাকাল',
    cardClassesValue: 'Play – Class 5',
    cardClassesLabel: '৭টি ক্লাস',
  },
  heroImage: null,
  stats: {
    label: 'এক নজরে স্কুল',
    items: [
      { value: formatNumber(`${years}+`, 'bn'), label: 'বছরের পাঠদান' },
      { value: formatNumber(CLASS_IDS.length, 'bn'), label: 'শ্রেণি, প্লে থেকে পঞ্চম' },
      { value: '', label: 'শিক্ষার্থী' },
      { value: '', label: 'শিক্ষক' },
      { value: '', label: 'প্রতি শিক্ষকে শিক্ষার্থী' },
    ],
  },
  about: {
    eyebrow: 'আমাদের কথা',
    title: '১৯৯৭ সাল থেকে ওসমানীনগরের আস্থার স্কুল',
    story: [
      `আইডিয়াল কিন্ডারগার্টেন স্কুল ১৯৯৭ সালে ওসমানীনগরের তাজপুর বাজারে প্রতিষ্ঠিত হয়। ${formatNumber(years, 'bn')} বছরেরও বেশি সময় ধরে আমরা এলাকার শিশুদের শিক্ষাজীবনের প্রথম ও সবচেয়ে গুরুত্বপূর্ণ ধাপগুলোতে পাশে থেকেছি।`,
      'আমরা প্লে থেকে পঞ্চম শ্রেণি পর্যন্ত পাঠদান করি। আমাদের শিক্ষকেরা স্নেহ ও শৃঙ্খলার সমন্বয়ে শিশুদের গড়ে তোলেন, যাতে তারা নিরাপদ বোধ করে, আনন্দ নিয়ে স্কুলে আসে এবং পড়া, লেখা ও গণিতে ধাপে ধাপে এগিয়ে যায়।',
    ],
    registration: 'নিবন্ধিত বিদ্যালয় · রেজি. নং ৪৫০',
    principal: {
      heading: 'প্রধান শিক্ষকের বাণী',
      name: '',
      title: '',
      photo: null,
      message: '',
    },
    missionTitle: 'আমাদের লক্ষ্য',
    mission: 'প্রতিটি শিশুকে যত্নশীল ও সুশৃঙ্খল পরিবেশে স্কুলজীবন শুরু করার সুযোগ দেওয়া, এবং শেখার পথে এগিয়ে যাওয়ার আত্মবিশ্বাস, চরিত্র ও দক্ষতা গড়ে তোলা।',
    visionTitle: 'আমাদের স্বপ্ন',
    vision: 'আমাদের শিক্ষার্থীরা পরের ধাপের পড়াশোনা ও জীবনের জন্য প্রস্তুত হয়ে, শেখার প্রতি স্থায়ী ভালোবাসা নিয়ে এগিয়ে যাবে।',
  },
  classes: {
    eyebrow: 'ক্লাসসমূহ',
    title: 'Play থেকে Class 5',
    subtitle: 'দুটি স্তরে সাতটি শ্রেণি, প্রতিটি সাজানো হয়েছে সেই বয়সের শিশুর প্রয়োজন অনুযায়ী।',
    apply: 'এই শ্রেণিতে আবেদন করুন',
    viewDetails: 'শ্রেণির বিস্তারিত দেখুন',
    groups: [
      {
        id: 'early',
        title: 'Pre-Primary',
        range: 'প্লে – নার্সারি',
        text: 'খেলা, নিয়মিত রুটিন ও বন্ধুত্বের মাধ্যমে শেখা, সাথে বর্ণ ও সংখ্যার সাথে কোমল পরিচয়।',
        classes: ['play', 'nursery'],
        approach: [
          'ছোট ছোট আনন্দময় কাজ, যা ঘন ঘন বদলায়, ছোটদের মনোযোগের উপযোগী করে',
          'প্রতিদিন ছড়া, গান, গল্প ও ছবির কার্ড',
          'ছোট হাতের দক্ষতা বাড়াতে প্রচুর আঁকা, রং করা, কাটা ও গড়া',
          'শান্ত ও নিয়মিত রুটিন, যাতে শিশুরা নিরাপদ বোধ করে ও দ্রুত মানিয়ে নেয়',
        ],
        assessment: 'শিক্ষকেরা প্রতিদিন প্রতিটি শিশুর অগ্রগতি লক্ষ করেন এবং অভিভাবকদের জানান। এই স্তরে কোনো আনুষ্ঠানিক পরীক্ষা নেই।',
        assessmentShort: 'প্রতিদিনের পর্যবেক্ষণ, পরীক্ষা নেই',
      },
      {
        id: 'primary',
        title: 'Primary',
        range: 'Class 1 – Class 5',
        text: 'বাংলা, ইংরেজি, গণিত ও চারপাশের জগৎ সম্পর্কে ধাপে ধাপে অগ্রগতি, মাধ্যমিকের প্রস্তুতি পর্যন্ত।',
        classes: ['class1', 'class2', 'class3', 'class4', 'class5'],
        approach: [
          'পরিষ্কার পাঠদান ও ক্লাসেই প্রচুর অনুশীলন',
          'নিয়মিত জোরে পড়া ও হাতের লেখার চর্চা',
          'সেদিনের পড়ার সাথে মিল রেখে বাড়ির কাজ',
          'যাদের কোনো বিষয়ে বেশি সময় লাগে, তাদের জন্য বাড়তি সহায়তা',
        ],
        assessment: 'Term চলাকালে Class Test ও Term Exam হয়। প্রতি Term শেষে অভিভাবকদের জন্য Progress Report দেওয়া হয়।',
        assessmentShort: 'Class Test ও Term Exam',
      },
    ],
    classes: {
      play: {
        age: 'বয়স ৩ – ৪ বছর',
        description: 'স্কুলজীবনের প্রথম কোমল পদক্ষেপ।',
        overview:
          'অনেক শিশুর জন্য প্লে-ই স্কুলে প্রথম আসা। এখানে মূল লক্ষ্য হলো বাড়ি থেকে দূরে আনন্দে ও নিরাপদে থাকা, সহজ রুটিন মেনে চলা, বন্ধু বানানো এবং ছড়া, গল্প, রং ও আকৃতি উপভোগ করা।',
        bullets: ['প্রতিদিনের রুটিন ও নতুন বন্ধু', 'ছড়া, গল্প ও গান', 'রং, আকৃতি ও আঁকাআঁকির শুরু'],
        subjects: [
          { icon: 'bangla', name: 'বাংলা', text: 'ছড়া, গল্প ও বর্ণের সাথে প্রথম পরিচয়।' },
          { icon: 'english', name: 'ইংরেজি', text: 'ছড়া, গান ও বর্ণমালার ধ্বনি।' },
          { icon: 'math', name: 'সংখ্যা', text: 'জিনিস গুনে দেখা এবং ১ থেকে ১০ পর্যন্ত সংখ্যা চেনা।' },
          { icon: 'art', name: 'আঁকা ও রং করা', text: 'রং-পেন্সিল ধরা, আকৃতিতে রং করা ও মুক্ত আঁকা।' },
          { icon: 'play', name: 'খেলা ও চলাফেরা', text: 'খেলা, অভিনয়-গান ও আত্মবিশ্বাস বাড়ানোর খেলাধুলা।' },
        ],
      },
      nursery: {
        age: 'বয়স ৪ – ৫ বছর',
        description: 'পড়া, লেখা ও গোনার প্রস্তুতি।',
        overview:
          'নার্সারিতে শিশুরা বর্ণ ও সংখ্যা চেনা থেকে লেখার দিকে এগোয়। তারা অল্প সময়ের পাঠে বসে থাকা, নির্দেশনা শোনা এবং কিছুক্ষণ নিজে নিজে কাজ করা শেখে।',
        bullets: ['বাংলা ও ইংরেজি বর্ণ ও ধ্বনি', 'গণনা ও সংখ্যার ধারণা', 'হাতে-কলমে কাজ ও কারুকাজ'],
        subjects: [
          { icon: 'bangla', name: 'বাংলা', text: 'সম্পূর্ণ বাংলা বর্ণমালা, বর্ণ লেখা ও ছোট শব্দ পড়া।' },
          { icon: 'english', name: 'ইংরেজি', text: 'A থেকে Z, বর্ণের ধ্বনি ও সহজ শব্দ।' },
          { icon: 'math', name: 'গণিত', text: 'সংখ্যা গোনা ও লেখা, বেশি-কম, সহজ আকৃতি।' },
          { icon: 'art', name: 'আঁকা ও কারুকাজ', text: 'রং করা, কাটা, আঠা লাগানো ও হাতে জিনিস বানানো।' },
          { icon: 'rhymes', name: 'ছড়া ও সাধারণ জ্ঞান', text: 'দুই ভাষায় ছড়া, এবং পরিবার, প্রাণী ও প্রকৃতি সম্পর্কে জানা।' },
        ],
      },
      class1: {
        age: 'বয়স প্রায় ৬ বছর',
        description: 'প্রাথমিক শিক্ষার শুরু।',
        overview:
          'প্রথম শ্রেণি থেকে প্রাথমিক শিক্ষা শুরু। শিশুরা সহজ বাক্য পড়তে ও লিখতে শেখে, যোগ-বিয়োগ করে, এবং ক্লাসের কাজ ও বাড়ির কাজের ভালো অভ্যাস গড়ে তোলে।',
        bullets: ['সহজ বাক্য পড়া ও লেখা', 'যোগ ও বিয়োগ', 'পরিবার, ঘর ও প্রকৃতি'],
        subjects: [
          { icon: 'bangla', name: 'বাংলা', text: 'শব্দ ও ছোট বাক্য পড়া ও লেখা।' },
          { icon: 'english', name: 'ইংরেজি', text: 'সহজ শব্দ ও বাক্য পড়া, এবং সুন্দর হাতের লেখা।' },
          { icon: 'math', name: 'গণিত', text: '১০০ পর্যন্ত সংখ্যা, যোগ ও বিয়োগ।' },
          { icon: 'general', name: 'সাধারণ জ্ঞান', text: 'পরিবার, ঘর, আমাদের পাড়া ও প্রকৃতি।' },
          { icon: 'values', name: 'ধর্ম ও নৈতিক শিক্ষা', text: 'ভালো আচরণ, দয়া ও ধর্মের প্রথম পাঠ।' },
          { icon: 'art', name: 'আঁকা', text: 'হাতের সূক্ষ্ম দক্ষতা বাড়াতে আঁকা ও রং করা।' },
        ],
      },
      class2: {
        age: 'বয়স প্রায় ৭ বছর',
        description: 'আত্মবিশ্বাসী পাঠক গড়ে তোলা।',
        overview:
          'দ্বিতীয় শ্রেণিতে শিশুরা ছোট গল্প পড়ে বুঝতে শেখে, নিজে কয়েকটি বাক্য লেখে, এবং সংখ্যা ও পরিমাপে আরও আত্মবিশ্বাসী হয়।',
        bullets: ['ছোট গল্প পড়ে বোঝা', 'সংখ্যার দক্ষতা ও সহজ পরিমাপ', 'সুন্দর হাতের লেখা ও বানান'],
        subjects: [
          { icon: 'bangla', name: 'বাংলা', text: 'গল্প ও কবিতা পড়া, বানান ও ছোট লেখা।' },
          { icon: 'english', name: 'ইংরেজি', text: 'ছোট অনুচ্ছেদ পড়া, সহজ ব্যাকরণ ও বানান।' },
          { icon: 'math', name: 'গণিত', text: 'বড় সংখ্যার যোগ-বিয়োগ, সময়, টাকা ও পরিমাপ।' },
          { icon: 'general', name: 'সাধারণ জ্ঞান', text: 'আমাদের দেশ, ঋতু, গাছপালা ও প্রাণী।' },
          { icon: 'values', name: 'ধর্ম ও নৈতিক শিক্ষা', text: 'ভালো আচরণ, সততা ও ধর্মীয় শিক্ষা।' },
          { icon: 'art', name: 'আঁকা', text: 'আঁকা, রং করা ও হাতের লেখার চর্চা।' },
        ],
      },
      class3: {
        age: 'বয়স প্রায় ৮ বছর',
        description: 'বিষয়ের পরিধি বাড়ে, বোঝাপড়া গভীর হয়।',
        overview:
          'তৃতীয় শ্রেণিতে বাংলা, ইংরেজি ও গণিতের সাথে নতুন বিষয় যোগ হয়: বিজ্ঞান এবং বাংলাদেশ ও বিশ্বপরিচয়। শিশুরা নিজের উত্তর ব্যাখ্যা করতে ও নিজে সমস্যা সমাধান করতে শুরু করে।',
        bullets: ['দুই ভাষায় পড়ে বোঝা ও লেখা', 'গুণ, ভাগ ও সমস্যা সমাধান', 'বিজ্ঞান ও চারপাশের জগৎ'],
        subjects: [
          { icon: 'bangla', name: 'বাংলা', text: 'পাঠ বোঝা, ব্যাকরণ ও অনুচ্ছেদ লেখা।' },
          { icon: 'english', name: 'ইংরেজি', text: 'পাঠ বোঝা, ব্যাকরণ ও ছোট রচনা।' },
          { icon: 'math', name: 'গণিত', text: 'গুণ, ভাগ ও কথার অঙ্ক।' },
          { icon: 'science', name: 'বিজ্ঞান', text: 'জীবজগৎ, আমাদের শরীর, পানি, বাতাস ও পরিবেশ।' },
          { icon: 'world', name: 'বাংলাদেশ ও বিশ্বপরিচয়', text: 'আমাদের পরিবার, সমাজ ও দেশ।' },
          { icon: 'values', name: 'ধর্ম ও নৈতিক শিক্ষা', text: 'মূল্যবোধ, ভালো আচরণ ও ধর্মীয় শিক্ষা।' },
        ],
      },
      class4: {
        age: 'বয়স প্রায় ৯ বছর',
        description: 'নিজে নিজে শেখার অভ্যাস।',
        overview:
          'চতুর্থ শ্রেণিতে শিশুরা দীর্ঘ পাঠ পড়ে, রচনা ও চিঠি লেখে, এবং ভগ্নাংশ ও কথার অঙ্ক করে। তারা আরও স্বাধীনভাবে পড়াশোনা করতে ও পরীক্ষার প্রস্তুতি নিতে শেখে।',
        bullets: ['দীর্ঘ পাঠ ও রচনা', 'ভগ্নাংশ ও কথার অঙ্ক', 'বাংলাদেশ ও বিশ্বপরিচয়'],
        subjects: [
          { icon: 'bangla', name: 'বাংলা', text: 'দীর্ঘ পাঠ, ব্যাকরণ, রচনা ও চিঠি।' },
          { icon: 'english', name: 'ইংরেজি', text: 'পাঠ বোঝা, ব্যাকরণ, অনুচ্ছেদ ও চিঠি।' },
          { icon: 'math', name: 'গণিত', text: 'ভগ্নাংশ, গুণনীয়ক, পরিমাপ ও কথার অঙ্ক।' },
          { icon: 'science', name: 'বিজ্ঞান', text: 'উদ্ভিদ, প্রাণী, পদার্থ, শক্তি ও সুস্বাস্থ্য।' },
          { icon: 'world', name: 'বাংলাদেশ ও বিশ্বপরিচয়', text: 'বাংলাদেশ ও বিশ্বের ইতিহাস, ভূগোল ও মানুষ।' },
          { icon: 'values', name: 'ধর্ম ও নৈতিক শিক্ষা', text: 'মূল্যবোধ, ভালো আচরণ ও ধর্মীয় শিক্ষা।' },
        ],
      },
      class5: {
        age: 'বয়স প্রায় ১০ বছর',
        description: 'পরের ধাপের জন্য প্রস্তুতি।',
        overview:
          'পঞ্চম শ্রেণি প্রাথমিক শিক্ষার শেষ বছর। শিশুরা যা শিখেছে তা মজবুত করে, যত্ন নিয়ে অনুশীলন ও পুনরালোচনা করে, এবং আত্মবিশ্বাসের সাথে মাধ্যমিকে যাওয়ার জন্য প্রস্তুত হয়।',
        bullets: ['আত্মবিশ্বাসের সাথে পড়া ও লেখা', 'গণিতের অনুশীলন ও পুনরালোচনা', 'মাধ্যমিক বিদ্যালয়ের প্রস্তুতি'],
        subjects: [
          { icon: 'bangla', name: 'বাংলা', text: 'সাহিত্য, ব্যাকরণ ও সৃজনশীল লেখা।' },
          { icon: 'english', name: 'ইংরেজি', text: 'পাঠ বোঝা, ব্যাকরণ ও মুক্ত লেখা।' },
          { icon: 'math', name: 'গণিত', text: 'ভগ্নাংশ, দশমিক, শতকরা, গড় ও পুনরালোচনা।' },
          { icon: 'science', name: 'বিজ্ঞান', text: 'আমাদের শরীর, পরিবেশ, শক্তি ও সহজ পরীক্ষা-নিরীক্ষা।' },
          { icon: 'world', name: 'বাংলাদেশ ও বিশ্বপরিচয়', text: 'আমাদের ইতিহাস, সরকার, সংস্কৃতি ও বৃহত্তর বিশ্ব।' },
          { icon: 'values', name: 'ধর্ম ও নৈতিক শিক্ষা', text: 'মূল্যবোধ, ভালো আচরণ ও ধর্মীয় শিক্ষা।' },
        ],
      },
    },
    coaching: {
      title: '',
      text: '',
      bullets: [],
    },
  },
  classPage: {
    breadcrumb: 'আপনি এখন এখানে',
    home: 'হোম',
    stage: 'স্তর',
    learnTitle: 'আপনার সন্তান যা শিখবে',
    subjectsTitle: 'Subjects',
    approachTitle: 'আমরা যেভাবে পড়াই',
    assessmentTitle: 'অগ্রগতি যেভাবে যাচাই করা হয়',
    admissionTitle: '{class}-এ ভর্তি',
    admissionText:
      '{class}-এ ভর্তি হওয়া শিশুদের বয়স সাধারণত {age}। প্রায় দশ মিনিটে অনলাইনে আবেদন করুন। এতে আপনার সন্তানের জন্য একটি ছোট, আনন্দময় কাজ আছে, যার কোনো ভুল উত্তর নেই।',
    prev: 'আগের শ্রেণি',
    next: 'পরের শ্রেণি',
    allClasses: 'সব শ্রেণি',
    glanceTitle: 'এক নজরে',
    ageLabel: 'বয়স',
    subjectsLabel: 'Subject',
    subjectsCount: '{n}টি বিষয়',
    assessmentLabel: 'Assessment',
    admissionLabel: 'Admission',
    learnSubtitle: 'বছরের প্রধান লক্ষ্যগুলো।',
    subjectsSubtitle: 'এ বছর শিশুরা যা পড়বে।',
  },
  pages: {
    readMore: 'স্কুল সম্পর্কে আরও জানুন',
    facts: {
      label: 'সংখ্যায় স্কুল',
      founded: 'ওসমানীনগরে প্রতিষ্ঠা',
      years: 'বছরের পাঠদান',
      classes: 'শ্রেণি, প্লে থেকে পঞ্চম',
      registration: 'নিবন্ধন নম্বর',
    },
    about: {
      eyebrow: 'আমাদের কথা',
      title: 'আইডিয়াল কিন্ডারগার্টেন স্কুল সম্পর্কে',
      subtitle: '১৯৯৭ সাল থেকে ওসমানীনগর, সিলেটে যত্ন ও শৃঙ্খলার সাথে স্কুলজীবনের শুরু।',
    },
    contact: {
      eyebrow: 'যোগাযোগ',
      title: 'আমরা আপনার কথা শুনতে চাই',
      subtitle: 'ফোন করুন, মেসেজ দিন অথবা তাজপুর বাজারে আমাদের সাথে দেখা করুন। ভর্তি বা অন্য যেকোনো প্রশ্নে অফিস আপনাকে সাহায্য করবে।',
    },
    classes: {
      eyebrow: 'আমাদের শ্রেণিসমূহ',
      title: 'Play থেকে Class 5',
      subtitle: 'কোনো শ্রেণি বেছে নিয়ে দেখুন শিশুরা কী শেখে, কোন বিষয় পড়ানো হয় এবং কীভাবে আবেদন করবেন।',
    },
    cta: {
      title: 'আইডিয়াল কিন্ডারগার্টেনে যোগ দিতে প্রস্তুত?',
      text: 'প্রায় দশ মিনিটে অনলাইনে আবেদন করুন, অথবা আগে কথা বলতে অফিসে ফোন করুন।',
      contact: 'যোগাযোগ করুন',
    },
  },
  whyUs: {
    eyebrow: 'কেন অভিভাবকেরা আমাদের বেছে নেন',
    title: 'আইডিয়াল কিন্ডারগার্টেনের বিশেষত্ব',
    subtitle: 'অভিভাবকেরা যেসব বিষয়কে সবচেয়ে গুরুত্ব দেন, আমরা প্রতিদিন সেগুলো নিয়েই কাজ করি।',
    items: [
      { icon: 'shield', title: 'নিরাপদ ও যত্নশীল পরিবেশ', text: 'স্কুলে আসা থেকে বাড়ি ফেরা পর্যন্ত সারাদিন শিশুদের প্রতি সতর্ক নজর রাখা হয়।' },
      { icon: 'heart', title: 'প্রতিটি শিশুকে চেনেন এমন শিক্ষক', text: 'যত্নশীল শিক্ষকেরা প্রতিটি শিশুকে, তার শেখার ধরন ও প্রয়োজন আলাদাভাবে বোঝেন।' },
      { icon: 'sprout', title: 'খেলার মাধ্যমে শেখা', text: 'প্রাক-প্রাথমিকে কার্যক্রমভিত্তিক পাঠ শেখাকে আনন্দময় ও দীর্ঘস্থায়ী করে।' },
      { icon: 'book', title: 'মজবুত ভিত', text: 'পড়া, লেখা ও সংখ্যায় যত্নশীল মনোযোগ শিশুকে প্রতিটি পরের শ্রেণির জন্য প্রস্তুত করে।' },
      { icon: 'palette', title: 'সৃজনশীলতা ও আত্মবিশ্বাস', text: 'ছবি আঁকা, হাতের কাজ ও ছড়া শিশুকে নিজেকে প্রকাশ করতে ও কথা বলতে সাহায্য করে।' },
      { icon: 'users', title: 'অভিভাবকদের সাথে অংশীদারত্ব', text: 'পরিবারের সাথে নিয়মিত যোগাযোগ, যাতে অভিভাবকেরা সবসময় সন্তানের অগ্রগতি জানতে পারেন।' },
    ],
  },
  facilities: {
    eyebrow: 'Facilities',
    title: 'আমাদের ক্যাম্পাস',
    subtitle: 'ছোট শিশুদের নিরাপদে শেখা, খেলা ও বেড়ে ওঠার জন্য সাজানো পরিবেশ।',
    items: [],
  },
  routine: {
    eyebrow: 'স্কুলের একটি দিন',
    title: 'দৈনিক রুটিন',
    subtitle: 'শান্ত ও নিয়মিত রুটিন ছোট শিশুদের নিরাপদ বোধ করতে সাহায্য করে।',
    items: [],
  },
  gallery: {
    eyebrow: 'গ্যালারি',
    title: 'আইডিয়াল কিন্ডারগার্টেনের দিনগুলো',
    items: [],
    open: 'ছবি {n} খুলুন, মোট {total}টি',
    close: 'বন্ধ করুন',
    previous: 'আগের ছবি',
    next: 'পরের ছবি',
    counter: '{total}টির মধ্যে {n}',
  },
  testimonials: {
    eyebrow: 'অভিভাবকদের কথা',
    title: 'অভিভাবকেরা যা বলেন',
    items: [],
  },
  admission: {
    eyebrow: 'Admission',
    title: 'কীভাবে আবেদন করবেন',
    subtitle: 'চারটি সহজ ধাপে শুরু করুন আপনার সন্তানের পথচলা।',
    steps: [
      { title: 'Online-এ Apply করুন অথবা সরাসরি স্কুলে আসুন', text: 'মোবাইলে অনলাইন ফরম পূরণ করুন, অথবা স্কুল অফিস থেকে ফরম সংগ্রহ করুন।' },
      { title: 'ছোট একটি খেলা', text: 'আপনার সন্তান ছবি দেখে ছোট ও মজার একটি খেলা খেলবে। কোনো উত্তরই ভুল নয়।' },
      { title: 'স্কুলের সাথে পরিচয়', text: 'আপনাকে ও আপনার সন্তানকে শিক্ষকদের সাথে দেখা করতে ও স্কুল ঘুরে দেখতে আমন্ত্রণ জানাই।' },
      { title: 'ভর্তি নিশ্চিত করুন', text: 'ভর্তির আনুষ্ঠানিকতা সম্পন্ন করে প্রথম দিনের জন্য প্রস্তুত হোন।' },
    ],
    qrAlt: 'অনলাইন ভর্তি ফরম খোলার কিউআর কোড',
    qrTitle: 'QR Code Scan করে Apply করুন',
    qrText: 'মোবাইলের ক্যামেরা কোডটির দিকে ধরলেই ভর্তি ফরম খুলবে।',
    onPhone: 'এখনই মোবাইলে আছেন?',
    onPhoneText: 'অনলাইন ফরম পূরণ করতে প্রায় দশ মিনিট লাগে, এর মধ্যে আপনার সন্তানের জন্য ছবি দেখে ছোট একটি খেলা আছে। মাঝে থামতে হলে আপনার অগ্রগতি সংরক্ষিত থাকবে।',
    startOnline: 'Online Admission শুরু করুন',
    documentsTitle: 'যেসব কাগজপত্র লাগবে',
    documents: [],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'সাধারণ কিছু প্রশ্ন',
    items: [
      {
        q: 'কোন বয়সের শিশুদের ভর্তি নেওয়া হয়?',
        a: 'প্লে (৩–৪ বছর) ও নার্সারিতে (৪–৫ বছর), এবং প্রথম থেকে পঞ্চম শ্রেণিতে (প্রায় ৬–১০ বছর) ভর্তি নেওয়া হয়। কোন শ্রেণি আপনার সন্তানের জন্য উপযুক্ত তা নিয়ে নিশ্চিত না হলে অফিস আপনাকে সাহায্য করবে।',
      },
      {
        q: 'কীভাবে আবেদন করব?',
        a: 'এই ওয়েবসাইট থেকে অনলাইনে আবেদন করুন, মোবাইলে প্রায় দশ মিনিট লাগে। আমাদের পোস্টারের কিউআর কোড স্ক্যান করেও আবেদন করা যায়। চাইলে তাজপুর বাজারে স্কুল অফিসেও আসতে পারেন।',
      },
      {
        q: 'কী কী কাগজপত্র লাগবে?',
        a: 'ভর্তির জন্য প্রয়োজনীয় কাগজপত্রের বর্তমান তালিকা জানতে অনুগ্রহ করে অফিসে ফোন করুন: ০১৭২৮-১১২-০৩০।',
      },
      {
        q: 'বেতন ও ফি কত?',
        a: 'ফি শ্রেণিভেদে আলাদা। অনুগ্রহ করে ০১৭২৮-১১২-০৩০ নম্বরে ফোন করুন বা হোয়াটসঅ্যাপে মেসেজ দিন, আমরা বিস্তারিত জানাব।',
      },
      {
        q: 'স্কুলের সময়, ইউনিফর্ম ও যাতায়াত সম্পর্কে জানতে চাই।',
        a: 'বর্তমান সময়সূচি, ইউনিফর্ম ও যাতায়াতের ব্যবস্থা সম্পর্কে অফিস আপনাকে জানাবে। ফোন করুন ০১৭২৮-১১২-০৩০ নম্বরে অথবা হোয়াটসঅ্যাপে মেসেজ দিন।',
      },
    ],
  },
  contact: {
    eyebrow: 'যোগাযোগ',
    title: 'আসুন বা যোগাযোগ করুন',
    subtitle: 'ভর্তি, শ্রেণি বা অন্য যেকোনো বিষয়ে আপনার প্রশ্নের উত্তর দিতে আমরা প্রস্তুত।',
    addressLabel: 'ঠিকানা',
    phoneLabel: 'ফোন',
    whatsappLabel: 'WhatsApp',
    facebookLabel: 'Facebook',
    facebookValue: 'আইডিয়াল কিন্ডারগার্টেন স্কুল',
    hoursLabel: 'অফিসের সময়',
    hours: '',
    emailLabel: 'ইমেইল',
    callNow: 'এখনই ফোন করুন',
    whatsappUs: 'WhatsApp-এ Message দিন',
    facebookUs: 'Facebook-এ Message দিন',
    mapTitle: 'আইডিয়াল কিন্ডারগার্টেন স্কুলের অবস্থান দেখানো মানচিত্র',
    showMap: 'Map দেখুন',
    mapNote: 'বোতাম চাপলে গুগল ম্যাপস থেকে মানচিত্রটি লোড হবে।',
    openMap: 'Google Maps-এ খুলুন',
  },
  footer: {
    quickLinks: 'Quick Links',
    classes: 'ক্লাসসমূহ',
    contact: 'যোগাযোগ',
    rights: 'সর্বস্বত্ব সংরক্ষিত।',
    futureThinkers: 'ফিউচার থিংকার্স',
  },
  notFound: {
    title: 'পৃষ্ঠাটি পাওয়া যায়নি',
    text: 'আপনি যে পৃষ্ঠাটি খুঁজছেন সেটি নেই অথবা সরিয়ে নেওয়া হয়েছে।',
    home: 'Home Page-এ যান',
    apply: 'Online Admission শুরু করুন',
  },
  errorPage: {
    title: 'একটি সমস্যা হয়েছে',
    text: 'অনুগ্রহ করে পৃষ্ঠাটি আবার লোড করুন। সমস্যা থেকে গেলে অফিসে ফোন করুন: ০১৭২৮-১১২-০৩০।',
    reload: 'Reload করুন',
  },
  mobileBar: {
    label: 'দ্রুত কাজ',
    call: 'ফোন',
    apply: 'Online-এ Apply করুন',
  },
  admissionFlow: {
    steps: ['তথ্য', 'প্রস্তুতি', 'খেলা', 'ফলাফল', 'Form', 'সম্পন্ন'],
    stepProgress: 'ধাপ {current} / {total}',
    common: {
      back: 'পেছনে',
      retry: 'আবার চেষ্টা করুন',
      loading: 'Loading হচ্ছে…',
      optional: 'ঐচ্ছিক',
      offline: 'আপনি Offline-এ আছেন। আপনার Progress Save করা আছে। Internet-এ Connect হয়ে আবার চেষ্টা করুন।',
      errors: {
        network: 'স্কুলের Server-এ Connect করা যাচ্ছে না। Internet Connection দেখে আবার চেষ্টা করুন।',
        timeout: 'অনেক সময় লাগছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
        rateLimited: 'এখন অনেকবার চেষ্টা হয়েছে। একটু অপেক্ষা করে আবার চেষ্টা করুন।',
        server: 'আমাদের দিক থেকে একটি সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
        offline: 'আপনি অফলাইনে আছেন। ইন্টারনেটে যুক্ত হয়ে আবার চেষ্টা করুন।',
      },
    },
    classes: {
      play: { label: 'প্লে', age: '৩–৪ বছর' },
      nursery: { label: 'নার্সারি', age: '৪–৫ বছর' },
      class1: { label: 'Class 1', age: 'প্রায় ৬ বছর' },
      class2: { label: 'Class 2', age: 'প্রায় ৭ বছর' },
      class3: { label: 'Class 3', age: 'প্রায় ৮ বছর' },
      class4: { label: 'Class 4', age: 'প্রায় ৯ বছর' },
      class5: { label: 'Class 5', age: 'প্রায় ১০ বছর' },
    },
    skills: {
      math: 'সংখ্যা ও গণিত',
      language: 'ভাষা ও পড়া',
      logic: 'ধাঁধা ও চিন্তা',
      memory: 'স্মৃতিশক্তি',
      science: 'বিজ্ঞান ও প্রকৃতি',
      generalKnowledge: 'চারপাশের জগৎ',
      colorsShapes: 'রং ও আকৃতি',
    },
    student: {
      eyebrow: 'অনলাইন ভর্তি',
      title: 'চলুন, আপনার সন্তানকে দিয়ে শুরু করি',
      subtitle: 'কয়েকটি সহজ তথ্য, তারপর সন্তানের জন্য ২ মিনিটের একটি মজার খেলা।',
      nameLabel: 'Student-এর নাম',
      namePlaceholder: 'যেমন: আয়ান রহমান',
      nameError: 'অক্ষর ব্যবহার করে নাম লিখুন (২–৬০ অক্ষর)।',
      classLabel: 'যে Class-এ ভর্তি হতে চায়',
      classError: 'একটি Class Select করুন।',
      phoneLabel: 'অভিভাবকের মোবাইল নম্বর',
      phonePlaceholder: '01XXXXXXXXX',
      phoneHint: '১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর',
      phoneError: 'সঠিক মোবাইল নম্বর লিখুন, যেমন 018XXXXXXXX।',
      photo: {
        title: 'Student-এর ছবি',
        hint: 'সন্তানের একটি পরিষ্কার ছবি আপলোড করুন বা তুলুন।',
        upload: 'Gallery থেকে ছবি দিন',
        camera: 'ছবি তুলুন',
        retake: 'আবার তুলুন',
        remove: 'মুছে ফেলুন',
        previewAlt: 'Student-এর ছবির Preview',
        processing: 'ছবি আপলোড হচ্ছে…',
        readError: 'এই ছবিটি পড়া যায়নি। অন্য একটি ছবি দিন।',
        uploadError: 'ছবিটি আপলোড হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
        requiredError: 'অনুগ্রহ করে শিক্ষার্থীর একটি ছবি আপলোড করুন বা তুলুন।',
      },
      camera: {
        title: 'ছবি তুলুন',
        hint: 'ভালো আলোতে ক্যামেরার দিকে তাকান।',
        capture: 'ছবি তুলুন',
        switch: 'ক্যামেরা বদলান',
        cancel: 'বাতিল',
        starting: 'ক্যামেরা চালু হচ্ছে…',
        unavailable: 'এখানে ক্যামেরা খোলা যাচ্ছে না। অনুগ্রহ করে গ্যালারি থেকে ছবি দিন।',
      },
      submit: 'খেলা শুরু করুন',
      submitting: 'প্রস্তুত হচ্ছে…',
      privacy: 'এই তথ্য শুধু ভর্তির আবেদনের জন্য ব্যবহার করা হবে।',
    },
    handoff: {
      title: 'এবার ফোনটি আপনার সন্তানের হাতে দিন',
      text: 'ছবি দেখে খেলার ছোট্ট একটি নিঃশব্দ খেলা। কোনো ভুল উত্তর নেই, যেটা ঠিক মনে হয় সেটাতেই চাপ দাও!',
      tips: ['প্রায় ২ মিনিট', 'চাপ দিয়ে উত্তর', 'ওপরে সোয়াইপ করে বাদ'],
      ready: 'আমি প্রস্তুত!',
      back: 'তথ্য বদলান',
      go: 'শুরু!',
    },
    test: {
      label: 'খেলা',
      progress: 'প্রশ্ন {current} / {total}',
      timeLabel: 'সময়',
      skipHint: 'বাদ দিতে ওপরে সোয়াইপ করো',
      skip: 'বাদ দাও',
      lookCarefully: 'ভালো করে দেখো!',
      cheers: ['দারুণ!', 'বাহ!', 'চমৎকার!', 'সাবাশ!', 'খুব ভালো!'],
      doneTitle: 'শেষ!',
      doneText: 'তুমি দারুণ করেছ!',
      timeUpTitle: 'সময় শেষ!',
    },
    result: {
      kidTitle: 'দারুণ করেছ!',
      kidText: 'এবার ফোনটি তোমার আব্বু-আম্মুর হাতে দাও।',
      parentButton: 'আমি অভিভাবক, ফলাফল দেখান',
      title: '{name}-এর শেখার যাত্রা',
      subtitle: 'খেলার সময় আমরা যা দেখেছি, আর কীভাবে আমরা আপনার সন্তানকে এগিয়ে নেব।',
      strengthsTitle: 'উজ্জ্বল দিকগুলো',
      growTitle: 'যেসব দিক আমরা একসাথে গড়ে তুলব',
      allRound: 'সব দিকেই চমৎকার শুরু!',
      gettingStarted: 'প্রতিটি শিশুর শুরু আলাদা। ক্লাসে আমরা একসাথে তার শক্তির দিক খুঁজে নেব।',
      roadmap: {
        title: '১২ মাসের Learning Roadmap',
        subtitle: 'প্রতি মাসে ক্লাসে আমরা যা শেখাব, সঙ্গে বাড়ির জন্য একটি সহজ কাজ।',
        loading: 'আপনার সন্তানের Personal Learning Plan তৈরি হচ্ছে…',
        month: 'মাস {n}',
        inClass: 'ক্লাসে',
        atHome: 'বাড়িতে',
        milestone: 'লক্ষ্য',
        showAll: '১২ মাসই দেখুন',
        showLess: 'কম দেখুন',
      },
      images: {
        title: 'সংরক্ষণ ও শেয়ার করুন',
        subtitle: 'Learning Roadmap-টি Download বা Share করুন!',
        roadmap: 'Learning Roadmap',
        download: 'Download',
        share: 'Share',
        rendering: 'ছবি তৈরি হচ্ছে…',
        renderError: 'ছবিটি তৈরি করা যায়নি।',
        shareTitle: '{school}-এ {name}',
        shareText: '{school}-এ {name}-এর শেখার যাত্রা',
      },
      admitTitle: 'আমাদের সাথে যোগ দিতে প্রস্তুত?',
      admitText: 'ভর্তির আবেদন করতে ছোট একটি ফরম পূরণ করুন।',
      admitNow: 'এখনই ভর্তি করুন',
    },
    render: {
      roadmapTitle: '১২ মাসের Learning Roadmap',
      month: 'মাস',
    },
    form: {
      title: 'Admission Form',
      subtitle: 'আর মাত্র কয়েকটি তথ্য। আগে যা দিয়েছেন তা আমরা পূরণ করে রেখেছি।',
      student: 'শিক্ষার্থী',
      fields: {
        dateOfBirth: {
          label: 'জন্মতারিখ',
          placeholder: 'দিন/মাস/বছর',
          hint: 'তারিখটি লিখুন, যেমন 15/03/2020 বা ১৫ মার্চ ২০২০।',
          understood: 'আমরা পড়েছি: {date}।',
          error: 'সঠিক তারিখ লিখুন, যেমন 15/03/2020 বা ১৫ মার্চ ২০২০।',
          errorAge: 'এই তারিখে বয়স ২–১৩ বছরের মধ্যে পড়ছে না। সালটি একবার দেখে নিন।',
        },
        gender: { label: 'লিঙ্গ', boy: 'ছেলে', girl: 'মেয়ে', error: 'একটি বেছে নিন।' },
        fatherName: { label: 'বাবার নাম', error: 'অক্ষর ব্যবহার করে নাম লিখুন (২–৬০ অক্ষর)।' },
        motherName: { label: 'মায়ের নাম', error: 'অক্ষর ব্যবহার করে নাম লিখুন (২–৬০ অক্ষর)।' },
        applicant: {
          label: 'কে এই ফরম পূরণ করছেন?',
          father: 'বাবা',
          mother: 'মা',
          other: 'অন্য অভিভাবক',
          error: 'একটি বেছে নিন।',
        },
        guardianRelation: {
          label: 'শিক্ষার্থীর সাথে সম্পর্ক',
          placeholder: 'যেমন: চাচা, নানি',
          error: 'শিক্ষার্থীর সাথে আপনার সম্পর্ক লিখুন।',
        },
        area: { label: 'এলাকা / থানা', placeholder: 'যেমন: মিরপুর', error: 'আপনার এলাকা বা থানার নাম লিখুন।' },
        district: { label: 'জেলা', placeholder: 'জেলা বেছে নিন', error: 'একটি জেলা বেছে নিন।' },
        altPhone: {
          label: 'বিকল্প ফোন নম্বর',
          error: 'সঠিক মোবাইল নম্বর লিখুন, যেমন 018XXXXXXXX।',
        },
        previousSchool: { label: 'আগের স্কুল', error: '১০০ অক্ষরের মধ্যে লিখুন।' },
        notes: {
          label: 'আমাদের কিছু জানাতে চান?',
          placeholder: 'অ্যালার্জি, বিশেষ প্রয়োজন বা কোনো প্রশ্ন',
          error: '৫০০ অক্ষরের মধ্যে লিখুন।',
        },
      },
      fixErrors: 'চিহ্নিত ঘরগুলো একবার দেখে নিন।',
      turnstile: 'নিরাপত্তা যাচাই',
      turnstileError: 'নিরাপত্তা যাচাই লোড হয়নি। আবার চেষ্টা করুন।',
      turnstilePending: 'নিরাপত্তা যাচাইটি সম্পন্ন করুন।',
      documents: {
        title: 'কাগজপত্র',
        hint: 'সবগুলোই ঐচ্ছিক। পরিষ্কার ছবি বা PDF, প্রতিটি ৫ MB পর্যন্ত। চাইলে পরে স্কুলেও নিয়ে আসতে পারেন।',
        nid: { label: 'এনআইডি কার্ড (বাবা / মা)', hint: 'বাবা বা মায়ের জাতীয় পরিচয়পত্র' },
        birthCertificate: { label: 'জন্ম নিবন্ধন সনদ', hint: 'শিক্ষার্থীর জন্ম নিবন্ধন সনদ' },
        transferCertificate: { label: 'ছাড়পত্র (টিসি)', hint: 'শুধু অন্য স্কুল থেকে এলে' },
        upload: 'Upload',
        replace: 'বদলান',
        remove: 'মুছুন',
        uploading: 'Upload হচ্ছে…',
        uploaded: 'Upload হয়েছে',
        tooLarge: 'ফাইলটি ৫ MB-এর বেশি। ছোট একটি ফাইল দিন।',
        wrongType: 'ছবি (JPEG, PNG) বা PDF দিন।',
        failed: 'File Upload করা যায়নি। আবার চেষ্টা করুন।',
        waitUploads: 'কাগজপত্র আপলোড শেষ হওয়া পর্যন্ত অপেক্ষা করুন।',
      },
      submit: 'Application Submit করুন',
      submitting: 'আপনার Application Submit হচ্ছে…',
    },
    success: {
      title: 'Application Submit হয়েছে!',
      refLabel: 'আপনার Reference Number',
      message: 'আপনার ভর্তির আবেদন স্কুলে পাঠানো হয়েছে। খুব শিগগিরই আমরা আপনার সাথে যোগাযোগ করব।',
      keepRef: 'স্কুলে ফোন করলে এই নম্বরটি বলবেন।',
      copy: 'Copy',
      copied: 'Copy হয়েছে!',
      imagesTitle: 'আপনার Learning Roadmap',
      home: 'Home-এ ফিরে যান',
      startNew: 'নতুন Application শুরু করুন',
    },
  },
  districts: {
    bagerhat: 'বাগেরহাট', bandarban: 'বান্দরবান', barguna: 'বরগুনা', barishal: 'বরিশাল', bhola: 'ভোলা',
    bogura: 'বগুড়া', brahmanbaria: 'ব্রাহ্মণবাড়িয়া', chandpur: 'চাঁদপুর', chapainawabganj: 'চাঁপাইনবাবগঞ্জ',
    chattogram: 'চট্টগ্রাম', chuadanga: 'চুয়াডাঙ্গা', coxsbazar: 'কক্সবাজার', cumilla: 'কুমিল্লা', dhaka: 'ঢাকা',
    dinajpur: 'দিনাজপুর', faridpur: 'ফরিদপুর', feni: 'ফেনী', gaibandha: 'গাইবান্ধা', gazipur: 'গাজীপুর',
    gopalganj: 'গোপালগঞ্জ', habiganj: 'হবিগঞ্জ', jamalpur: 'জামালপুর', jashore: 'যশোর', jhalokati: 'ঝালকাঠি',
    jhenaidah: 'ঝিনাইদহ', joypurhat: 'জয়পুরহাট', khagrachhari: 'খাগড়াছড়ি', khulna: 'খুলনা',
    kishoreganj: 'কিশোরগঞ্জ', kurigram: 'কুড়িগ্রাম', kushtia: 'কুষ্টিয়া', lakshmipur: 'লক্ষ্মীপুর',
    lalmonirhat: 'লালমনিরহাট', madaripur: 'মাদারীপুর', magura: 'মাগুরা', manikganj: 'মানিকগঞ্জ', meherpur: 'মেহেরপুর',
    moulvibazar: 'মৌলভীবাজার', munshiganj: 'মুন্সিগঞ্জ', mymensingh: 'ময়মনসিংহ', naogaon: 'নওগাঁ', narail: 'নড়াইল',
    narayanganj: 'নারায়ণগঞ্জ', narsingdi: 'নরসিংদী', natore: 'নাটোর', netrokona: 'নেত্রকোণা', nilphamari: 'নীলফামারী',
    noakhali: 'নোয়াখালী', pabna: 'পাবনা', panchagarh: 'পঞ্চগড়', patuakhali: 'পটুয়াখালী', pirojpur: 'পিরোজপুর',
    rajbari: 'রাজবাড়ী', rajshahi: 'রাজশাহী', rangamati: 'রাঙ্গামাটি', rangpur: 'রংপুর', satkhira: 'সাতক্ষীরা',
    shariatpur: 'শরীয়তপুর', sherpur: 'শেরপুর', sirajganj: 'সিরাজগঞ্জ', sunamganj: 'সুনামগঞ্জ', sylhet: 'সিলেট',
    tangail: 'টাঙ্গাইল', thakurgaon: 'ঠাকুরগাঁও',
  },
}

export const content: Record<Lang, Content> = { en, bn }