// Detailed bilingual programme, five-policy experiment designs, evaluation timeline,
// child-protection & AI governance rules, and verified academic references for /future-thinkers.
// Sources: "Future Thinkers - Research Direction.md" and "five_priority_policies_detailed.md".
import type { Lang } from '../data/content'
import type { DeckIcon, SlideTint } from './slides'

export type PolicyId = 'policy8' | 'policy1' | 'policy2' | 'policy19' | 'policy5'

export type DetailedPolicy = {
  id: PolicyId
  order: number
  number: string
  title: string
  tag: string
  icon: DeckIcon
  tint: SlideTint
  policyAnchors: string
  classesAndSubjects: string
  proposalSummary: string
  experimentArms: { arm: string; name: string; assignment: string; description: string }[]
  deliveryMethod: string
  durationAndFrequency: string
  primaryOutcome: string
  secondaryOutcomes: string[]
  measures: string[]
  analysisApproach: string
  researchQuestions: string[]
  aiDoes: string[]
  aiNever: string[]
  risksAndMitigations: { risk: string; mitigation: string }[]
  stopRules: string
  teacherWorkload: string
  implementationRequirements: string
}

export type EvaluationWave = {
  wave: string
  timing: string
  perPolicyNote: string
  scope: string
}

export type ScreenBudgetRow = {
  experiment: string
  deviceType: string
  weeklyBudget: string
}

export type ReferenceGroup = {
  id: string
  title: string
  items: string[]
}

export type ResearchPageData = {
  hero: {
    crumb: string
    eyebrow: string
    title: string
    tagline: string
    subtitle: string
    partnerLabel: string
    viewPresentation: string
    presentationNote: string
    applyOnline: string
    jumpNavTitle: string
  }
  partnership: {
    eyebrow: string
    title: string
    subtitle: string
    iksRoleTitle: string
    iksRoles: string[]
    tablabRoleTitle: string
    tablabRoles: string[]
    teamTitle: string
    team: { role: string; name: string; position: string }[]
    principlesTitle: string
    principles: { title: string; text: string }[]
  }
  policiesSection: {
    eyebrow: string
    title: string
    subtitle: string
    selectPrompt: string
    labels: {
      anchors: string
      classes: string
      proposal: string
      arms: string
      delivery: string
      duration: string
      primaryOutcome: string
      secondaryOutcomes: string
      measures: string
      analysis: string
      researchQuestions: string
      aiDoes: string
      aiNever: string
      risks: string
      stopRules: string
      workload: string
      requirements: string
    }
    policies: DetailedPolicy[]
  }
  evaluation: {
    eyebrow: string
    title: string
    subtitle: string
    designHighlights: { title: string; text: string }[]
    wavesTitle: string
    waves: EvaluationWave[]
    waitlistNote: string
    /** TODO(research): exact count of enrolled sections & children once school roll is confirmed (PP §2.1). */
    participantsRoll: string | null
    participantsPendingNote: string
  }
  governance: {
    eyebrow: string
    title: string
    subtitle: string
    safeguards: { icon: DeckIcon; title: string; points: string[] }[]
    screenBudgetTitle: string
    screenBudgetSubtitle: string
    screenBudgetRows: ScreenBudgetRow[]
    limitationsTitle: string
    limitations: { title: string; text: string }[]
  }
  references: {
    eyebrow: string
    title: string
    subtitle: string
    groups: ReferenceGroup[]
  }
  outlineSection: {
    eyebrow: string
    title: string
    subtitle: string
    slideLabel: string
  }
}

const en: ResearchPageData = {
  hero: {
    crumb: 'Future Thinkers',
    eyebrow: 'Ideal Kindergarten School × Tablab Research',
    title: 'Future Thinkers: The Next Einzo Project',
    tagline: 'Einzo = Einstein × Picasso · Thinks like a scientist, creates like an artist',
    subtitle:
      'Programme overview, five pilot policy designs, 2027–2028 evaluation methodology, and child-protection safeguards for our upcoming pilot at Ideal Kindergarten School.',
    partnerLabel: 'Pilot school: Ideal Kindergarten School · Research & technology partner: Tablab Research',
    viewPresentation: 'View parent presentation (9 slides)',
    presentationNote: 'A 9-slide parent introduction in English and Bangla, optimised for phones, laptops, and projectors.',
    applyOnline: 'Apply Online',
    jumpNavTitle: 'On this page',
  },
  partnership: {
    eyebrow: 'Programme & partnership',
    title: 'Connecting real classrooms with careful educational research',
    subtitle:
      'Ideal Kindergarten School serves as the primary learning environment and first pilot site; Tablab Research leads the study design, teacher training, and supporting tools under a formal Memorandum of Understanding (MoU).',
    iksRoleTitle: 'Ideal Kindergarten School (The School)',
    iksRoles: [
      'Provides the primary learning environment, classrooms, and practical kindergarten experience from Play to Class 5.',
      'Leads parent communication and gathers written opt-in guardian consent.',
      'Teachers remain in charge of daily lessons and give regular feedback on practicality.',
      'Shares classroom realities so findings can inform practical national policy.',
    ],
    tablabRoleTitle: 'Tablab Research (Research & Technology Partner)',
    tablabRoles: [
      'Leads research design, measurement instruments, pre-registration, and statistical analysis.',
      'Trains and coaches participating IKS teachers starting before baseline (January 2027).',
      'Builds and maintains the teacher-reviewed SaaS, print-and-scan, and classroom panel tools.',
      'Protects data privacy using pseudonymised IDs and publishes transparent findings with IKS.',
    ],
    teamTitle: 'Leadership & Research Team',
    team: [
      { role: 'Principal Investigator', name: 'Khandokar Rifat Muhtasim', position: 'CEO, Tablab Research' },
      { role: 'Co-Investigator', name: 'Mohammed Arosh Ali', position: 'Director, Ideal Kindergarten School' },
      { role: 'Co-Investigator', name: 'Rupak Kanti Deb', position: 'CEO, StudyInfo.app' },
      { role: 'Co-Investigator', name: 'MD Azizul Hakim Rahi', position: 'CEO, Blue Skye International' },
    ],
    principlesTitle: 'Five Collaboration Principles',
    principles: [
      { title: 'Children first', text: 'Safety, emotional wellbeing, and zero test pressure come before data.' },
      { title: 'Written parent consent', text: 'No child joins research activities or data collection without written guardian permission.' },
      { title: 'Data privacy', text: 'Pseudonymised IDs separate names from records; data is never used to train external AI models without explicit consent.' },
      { title: 'Shared credit', text: 'Both Ideal Kindergarten School and Tablab Research are recognised in publications.' },
      { title: 'Transparency', text: 'Plans, schedules, limitations, and final findings are shared openly.' },
    ],
  },
  policiesSection: {
    eyebrow: 'Detailed Pilot Designs',
    title: 'The Five Pilot Policies',
    subtitle:
      'Five methods anchored in Bangladesh’s NCF 2021 and NEP 2010, tested across distinct periods with tailored experiment designs, stop rules, and independent evaluations.',
    selectPrompt: 'Select a policy to inspect its full experiment design, AI boundaries, outcomes, risks, and workload:',
    labels: {
      anchors: 'Policy anchors',
      classes: 'Eligible classes & subjects',
      proposal: 'What the policy proposes',
      arms: 'Experiment arms & randomisation',
      delivery: 'Delivery method',
      duration: 'Duration & frequency',
      primaryOutcome: 'Primary outcome',
      secondaryOutcomes: 'Secondary outcomes',
      measures: 'Measures & instruments',
      analysis: 'Analysis plan',
      researchQuestions: 'Research questions & hypotheses',
      aiDoes: 'What the AI does',
      aiNever: 'What the AI never does',
      risks: 'Risks & mitigations',
      stopRules: 'Pause & stop rules',
      workload: 'Teacher workload',
      requirements: 'Implementation requirements',
    },
    policies: [
      {
        id: 'policy8',
        order: 1,
        number: 'Policy 8',
        title: 'Real-time formative assessment and feedback',
        tag: 'Implementation gap · Shared data engine',
        icon: 'check',
        tint: 'sky',
        policyAnchors:
          'NCF 2021 §2.16 (real-time assessment for/as learning, informal formative assessment, technology-assisted impartial evaluation, positive feedback); NCF §2.14; NEP 2010 Ch. 21 Strategy 4; 2026 NCCC assessment rules (50% continuous assessment in Class 1–2, 30% in Class 3–5).',
        classesAndSubjects: 'Class 1–5 · Bangla and mathematics (English optional from Term 3)',
        proposalSummary:
          'Replaces guesswork record-keeping in large classes with mark-free, 5-minute printed QR "exit tickets" scanned by the teacher’s phone to produce flexible weekly small-group activities and constructive next-step slips.',
        experimentArms: [
          {
            arm: 'Arm A',
            name: 'Current continuous assessment',
            assignment: 'Section-level randomisation',
            description: 'Teacher keeps continuous records as usual; final 5 minutes used at teacher’s discretion (time-matched).',
          },
          {
            arm: 'Arm B',
            name: 'Exit tickets + child feedback slip',
            assignment: 'Child-level inside exit-ticket sections',
            description: '3 mark-free tickets/week, competency record updated, regrouping plan for teacher, plus a 1-line next-step printed slip for the child.',
          },
          {
            arm: 'Arm C',
            name: 'Exit tickets + teacher-only feedback',
            assignment: 'Child-level inside exit-ticket sections',
            description: 'Identical tickets, AI-assisted scoring, and teacher regrouping plan, without the child-facing printed slip (isolates slip value).',
          },
        ],
        deliveryMethod: 'Mode C (paper print-and-scan QR sheets) for children; Mode B (teacher phone scanner & dashboard) for teachers. Zero child screen time.',
        durationAndFrequency: 'Full school year (2-week tryout in February 2027; main phase March–November 2027). 3 tickets/week × 5 minutes + 10-minute regrouped activity next lesson.',
        primaryOutcome: 'Bangla and mathematics achievement at endline (study-made NSA-style competency test administered by blind assessors).',
        secondaryOutcomes: ['3-month retention', 'School term-exam results', 'Pictorial test anxiety scale', 'Teacher time on assessment', 'AI scoring agreement (weighted kappa)'],
        measures: [
          'Study-made NSA-style competency test + EGRA/EGMA subtasks (Baseline, Endline, Retention)',
          'Pictorial child test anxiety scale (Baseline, Midline, Endline)',
          'Monthly random 10% double-scoring audit by teacher & second rater (target weighted kappa ≥ 0.80)',
          'Weekly teacher time log, scanning timestamps, and Class 3–5 child feedback-use interviews',
        ],
        analysisApproach:
          'Child-level ANCOVA with section fixed effects for B vs C (highest-powered comparison). Exploratory section-level comparison (A vs B+C) using randomisation inference. Subgroup check by baseline tercile and Class 1–2 vs 3–5.',
        researchQuestions: [
          'RQ8.1: Do print-and-scan exit tickets with regrouping raise Bangla and maths learning vs usual practice?',
          'RQ8.2: Does a child-facing next-step slip add value beyond teacher-only feedback (B > C)?',
          'RQ8.3: Does AI closed-item scoring reach weighted kappa ≥ 0.80 against teacher scoring?',
          'RQ8.4: Does batch phone scanning reduce teacher assessment-record time?',
        ],
        aiDoes: [
          'Reads and scores closed scan-friendly items (bubbles, digits, circled pictures, matching).',
          'Routes low-confidence reads to a teacher confirmation screen.',
          'Suggests 3–4 neutrally named flexible groups (rivers, colours, birds) and a 10-minute activity.',
          'Drafts structured task-based feedback lines from a fixed template.',
        ],
        aiNever: [
          'Shows a mark, grade, rank, or comparison to any child.',
          'Finalises an unsure score or open answer without teacher confirmation.',
          'Names groups by ability or locks children into permanent tracks.',
          'Writes free-form judgements about character or sends messages directly to parents.',
        ],
        risksAndMitigations: [
          { risk: 'Low OCR accuracy on young Bangla digits/letters', mitigation: 'Scan-friendly boxes/bubbles; teacher confirmation queue for unsure reads; monthly kappa audit.' },
          { risk: 'Exit tickets create exam anxiety', mitigation: 'Zero marks/ranks; framed as "practice tickets"; anxiety monitored at midline.' },
          { risk: 'Extra teacher workload', mitigation: 'Batch offline phone scanning targeting ≤ 15 min/week extra time.' },
        ],
        stopRules: 'Review/pause if extra teacher time exceeds 30 minutes/week, test anxiety rises relative to control, or repeated distress is observed. Automated scoring only allowed for item types achieving weighted kappa ≥ 0.80.',
        teacherWorkload: '~15 minutes/week to scan stacks and confirm uncertain answers; 10-minute grouped activity fits inside regular lesson time; half-day workshop + 2-week tryout.',
        implementationRequirements: 'One shared laser printer, ~90 half-page tickets per child/year, one smartphone per teacher with offline batch-scanning app, NCF competency-mapped Bangla item bank.',
      },
      {
        id: 'policy1',
        order: 2,
        number: 'Policy 1',
        title: 'Personalised learning through digital technology',
        tag: 'Core H2 test · Tablet vs Paper adaptive practice',
        icon: 'target',
        tint: 'leaf',
        policyAnchors:
          'NCF 2021 §2.14 (learning tailored to individual pace & competencies via learning platforms; explicit mention of AI & verification); NEP 2010 Aim 12 (ICT); PEDP5 (technology-based teaching).',
        classesAndSubjects: 'Class 2–5 · Bangla and mathematics (kept to ages ~7+ per screen-time ethics)',
        proposalSummary:
          'Diagnostic placement puts each child on a skill ladder independent of grade level, offering 15-minute targeted practice 3 times a week—directly testing whether gains come from personalisation itself (paper) or instant on-screen interaction (tablet).',
        experimentArms: [
          {
            arm: 'Arm A',
            name: 'Time-matched usual practice',
            assignment: 'Child-level within class (stratified by class & baseline)',
            description: 'Textbook or workbook exercises chosen by the teacher during the exact same 3 × 15-minute classroom slot.',
          },
          {
            arm: 'Arm B',
            name: 'AI adaptive practice on tablet (Mode A)',
            assignment: 'Child-level within class',
            description: 'Kiosk-mode shared school tablet with headphones, Bangla audio instructions, rule-based adaptive ladder, and hints only after an attempt.',
          },
          {
            arm: 'Arm C',
            name: 'Print-and-scan adaptive worksheets (Mode C)',
            assignment: 'Child-level within class',
            description: 'Personalised paper worksheet from the same ladder and item bank, scanned after class so the next sheet adapts.',
          },
        ],
        deliveryMethod: 'Mode A (kiosk-mode offline-first tablets with headphones) vs Mode C (print-and-scan sheets) powered by the same rule-based adaptive engine and two-teacher-reviewed item bank.',
        durationAndFrequency: 'Full school year (March–November 2027), midline check in June–July. 3 × 15-minute in-class sessions per week with teacher present (alternating maths & Bangla focus).',
        primaryOutcome: 'Mathematics (EGMA-Bangla + NSA-style items) and Bangla (EGRA-Bangla oral reading fluency and comprehension).',
        secondaryOutcomes: ['Reasoning (Raven’s CPM, research only)', 'Executive function (DCCS, backward digit span)', 'Term exams', 'Enjoyment & anxiety scales', 'Cost per 0.1 SD gain'],
        measures: [
          'EGMA-Bangla & NSA-style maths items; EGRA-Bangla reading & comprehension (Baseline, Midline short, Endline, Retention)',
          'Raven’s CPM, DCCS, backward digit span, and pictorial attitude scale (Baseline, Endline)',
          'Platform exposure logs: minutes, steps gained, hint requests, rapid-guessing alerts',
        ],
        analysisApproach:
          'Child-level ANCOVA with section fixed effects and robust standard errors; Holm correction across primary outcomes (B vs A, C vs A); difference & CI for B vs C; novelty comparison between Term 1 and Term 3.',
        researchQuestions: [
          'RQ1.1: Does tablet adaptive practice (B) outperform time-matched usual practice (A)?',
          'RQ1.2: Does paper print-and-scan adaptive practice (C) outperform usual practice (A)?',
          'RQ1.3: Does benefit stem from personalisation itself or from screen interaction (B vs C)?',
          'RQ1.4: Do children starting below grade level gain the most?',
        ],
        aiDoes: [
          'Pre-drafts candidate items, hints, and worked examples for mandatory two-teacher review.',
          'Sequences the next item using transparent, auditable rule-based mastery criteria (4/5 correct).',
          'Provides graduated hints only after a child submits a first attempt.',
          'Reads Bangla instructions aloud (Arm B) and flags stuck or rapid-guessing learners on the teacher dashboard.',
        ],
        aiNever: [
          'Chats openly with children or acts as an unguarded generative answer bot.',
          'Gives away the answer before the child tries.',
          'Displays peer rankings, speed rewards, or unreviewed items.',
          'Runs outside the classroom without the teacher present.',
        ],
        risksAndMitigations: [
          { risk: 'Rapid guessing or over-reliance on hints', mitigation: 'Hints locked until first try; fast-wrong detection prompts child to raise hand and alerts teacher.' },
          { risk: 'Screen-time exceedance', mitigation: 'Hard 45-min/week Arm B tablet cap enforced by platform logs; Arm C uses 0 screen minutes.' },
          { risk: 'Tablet hardware or charging failure', mitigation: '10% spare tablets, offline mode, and printed worksheet fallback.' },
        ],
        stopRules: 'Pause arm for review if rapid guessing exceeds 10% of items persistently, test anxiety rises relative to control, or device uptime drops below threshold.',
        teacherWorkload: 'Supervision occurs during the regular 15-min slot; ~10 minutes/week reviewing dashboard flags; Arm C scanning combined with Policy 8.',
        implementationRequirements: 'Shared tablets for max one-third of a section + 10% spares in kiosk mode (no browser, ads, or camera), headphones, charging cabinet, shared printer, two-teacher-reviewed NCF item bank.',
      },
      {
        id: 'policy2',
        order: 3,
        number: 'Policy 2',
        title: 'Learning through play (guided play)',
        tag: 'Pre-primary & Class 1 · Mostly screen-free',
        icon: 'puzzle',
        tint: 'sun',
        policyAnchors:
          'NEP 2010 Ch. 2A (nurture wonder, curiosity, joy via pictures, games & handiwork in love and care); NCF 2021 §2.14–2.15 (pre-primary to Grade 3 mainly play- and activity-based; local materials); 2026 rules (no assessment in pre-primary); 2028 curriculum.',
        classesAndSubjects: 'Pre-primary (Play, Nursery) and Class 1 (if ≥ 2 sections)',
        proposalSummary:
          'Bridges the gap between Bangladesh’s play-based policy and classroom reality by giving teachers a reviewed one-page daily Bangla guided-play plan using low-cost local materials (seeds, stones, cups, leaves) to build self-control, counting, and early literacy.',
        experimentArms: [
          {
            arm: 'Arm A',
            name: 'Usual routine',
            assignment: 'Section-level randomisation',
            description: 'Current pre-primary or Class 1 classroom routine during the same 30–40-minute block.',
          },
          {
            arm: 'Arm B',
            name: 'Guided-play kit (screen-free)',
            assignment: 'Section-level randomisation',
            description: 'Teacher follows a reviewed one-page printed Bangla play plan daily using local materials and open prompts.',
          },
          {
            arm: 'Arm C',
            name: 'Guided-play kit + short panel game',
            assignment: 'Section-level randomisation',
            description: 'Same daily play kit plus a 5–10-minute whole-class collaborative panel game 3 days/week (time-matched, ≤ 30 min/week total).',
          },
        ],
        deliveryMethod: 'One-page printed Bangla daily play guides + local physical kit (0 min screen in Arm B; ≤ 10 min/day shared whole-class panel in Arm C).',
        durationAndFrequency: '6 months (24 weeks, March–August 2027). Daily 30–40-minute block Sunday–Thursday replacing an equal block of the usual schedule.',
        primaryOutcome: 'Executive function measured via Head-Toes-Knees-Shoulders (HTKS).',
        secondaryOutcomes: ['DCCS cognitive flexibility', 'Early literacy (EGRA pre-reading)', 'Early numeracy (EGMA early tasks)', 'Creativity (TCT-DP)', 'Child enjoyment (smiley scale)', 'Observed play quality & parent views'],
        measures: [
          'HTKS & DCCS game-based one-to-one assessments (≤ 20 min sittings, zero grades recorded)',
          'Early EGRA/EGMA subtasks and TCT-DP drawing (Baseline, Endline)',
          'Twice-monthly classroom observation checklist based on Zosh et al.’s 5 play features',
          'Parent orientation & Baseline/Endline views survey; panel screen-time logs (Arm C)',
        ],
        analysisApproach:
          'Section-level comparison using randomisation inference and effect sizes with 95% CIs; exploratory mediation checking whether observed play quality explains executive-function gains. (Single-school section counts yield feasibility & effect-size estimates.)',
        researchQuestions: [
          'RQ2.1: Does AI-planned, screen-free guided play improve executive function (HTKS) vs usual routine?',
          'RQ2.2: Does guided play protect or strengthen early literacy and numeracy (no academic loss)?',
          'RQ2.3: Does a short whole-class panel game add value beyond physical play?',
          'RQ2.4: Can teachers deliver quality guided play when supported by one-page daily plans?',
        ],
        aiDoes: [
          'Drafts structured daily Bangla plans from specialist-reviewed templates.',
          'Suggests free/local materials (seeds, pebbles, paper cups, leaves) and open teacher prompts.',
          'Scales challenge gradually across weeks while allowing teachers to swap activities.',
        ],
        aiNever: [
          'Produces content for pre-primary children to tap solo on personal screens.',
          'Scores, ranks, or grades pre-primary children.',
          'Exceeds the 10-minute panel cap in Arm C or overrides teacher judgement.',
        ],
        risksAndMitigations: [
          { risk: 'Noisy or chaotic classrooms in large sections', mitigation: 'Station rotations, clear signal songs, materials prepped the day before, and twice-monthly coaching.' },
          { risk: 'Parents worry play means "not learning"', mitigation: 'Start-of-year parent orientation + monthly parent notes highlighting literacy/numeracy practised.' },
          { risk: 'Class 1 teachers revert to exam drilling', mitigation: 'Pause during exam weeks; embed curriculum goals explicitly inside each play plan.' },
        ],
        stopRules: 'Intervention review if classroom observation repeatedly shows chaotic/unsafe sessions, Class 1 teachers abandon play for drilling, screen cap (>10 min/day) is breached, or literacy/numeracy drops.',
        teacherWorkload: '~10 minutes/day to review the one-page plan and set out materials box; 2-day initial workshop + weekly 20-min check-in + twice-monthly supportive coaching.',
        implementationRequirements: 'Shared printer, one reusable local-materials kit box per section, optional shared classroom panel for Arm C only.',
      },
      {
        id: 'policy19',
        order: 4,
        number: 'Policy 19',
        title: 'Creativity and the arts',
        tag: 'Picasso goal · Child creates first, AI asks only',
        icon: 'palette',
        tint: 'coral',
        policyAnchors:
          'NCF 2021 §2.6 Core Competency 6 (artistically present and contribute by creating new ways and possibilities) & Competency 1; NCF Learning Area 10 (Arts & Culture); NEP 2010 Aims 5–6, 2B item 26, Ch. 26.',
        classesAndSubjects: 'Class 1–5 · Arts and Culture period',
        proposalSummary:
          'Protects original thinking under an explicit "child first, AI asks only" rule: children spend Week 1 inventing their own drawing/concept with zero AI or examples, then receive open printed "what if" cards in Week 2 to stretch imagination—testing whether personalised prompts enhance elaboration without making ideas uniform.',
        experimentArms: [
          {
            arm: 'Arm A',
            name: 'Usual arts lesson',
            assignment: 'Section-level randomisation',
            description: 'Ordinary weekly Arts and Culture period as currently taught.',
          },
          {
            arm: 'Arm B',
            name: 'Structured creativity training (generic prompts)',
            assignment: 'Child-level inside programme sections',
            description: 'Two-week 12-task cycle; in Week 2 the child receives a generic printed "what if" card.',
          },
          {
            arm: 'Arm C',
            name: 'Creativity training + AI "what if" questions',
            assignment: 'Child-level inside programme sections',
            description: 'Same 12 local tasks; in Week 2 the child receives 2–3 teacher-reviewed Bangla "what if" questions tailored to their own Week 1 title & drawing.',
          },
        ],
        deliveryMethod: 'Paper task sheets in Part 1 & Part 2; teacher scans Week 1 drawings for Arm C prompts, reviews all questions, and prints cards. Zero child screen time.',
        durationAndFrequency: '24 weeks (12 two-week tasks, March–September 2027). One 40-minute Arts and Culture session per week.',
        primaryOutcome: 'Figural originality on TTCT-Figural or TCT-DP (Form A baseline, Form B endline, scored by blind raters).',
        secondaryOutcomes: ['Fluency, flexibility & elaboration', 'Child Alternate Uses Task', 'Class-level idea diversity (non-inferiority C vs B)', 'Blind expert ratings (CAT)', 'Independent Part 1 first-idea originality'],
        measures: [
          'TTCT-Figural or TCT-DP parallel forms (Baseline, Endline, Retention)',
          'Human-coded & computational idea diversity across every task (checking C does not homogenise ideas)',
          'Consensual Assessment Technique: ≥ 3 blind judges rating photos of Tasks 1, 6, and 12 (ICC ≥ 0.70)',
          'Pictorial enjoyment & creative self-belief scale',
        ],
        analysisApproach:
          'Child-level ANCOVA with section fixed effects for B vs C; paired class-level diversity comparison across 12 tasks; blind scoring with ICC ≥ 0.70; exploratory A vs programme section check.',
        researchQuestions: [
          'RQ19.1: Does structured creativity training improve originality compared with usual arts lessons?',
          'RQ19.2: Do personalised AI "what if" questions increase elaboration beyond generic prompts?',
          'RQ19.3: Does AI questioning preserve class-wide diversity of ideas (non-inferiority H19.3)?',
          'RQ19.4: Do children maintain independent first-idea originality on AI-free post-tests?',
        ],
        aiDoes: [
          'Reads the child’s own given title and scanned Week 1 drawing.',
          'Drafts 2–3 open, age-appropriate Bangla questions ("What if it could…?", "Who would use it?").',
          'Varies question angles (elaborate, shift perspective, combine, add a constraint).',
        ],
        aiNever: [
          'Draws, writes, edits, or completes any part of a child’s artwork or story.',
          'Suggests concrete answers ("Draw a dragon") or shows other children’s ideas.',
          'Scores, ranks, praises, or judges a child’s creativity.',
        ],
        risksAndMitigations: [
          { risk: 'AI homogenises children’s creative ideas', mitigation: 'Part 1 is strictly AI-free; diversity tracked on every task; explicit stop rule if diversity drops.' },
          { risk: 'Misreading a child’s drawing hurts confidence', mitigation: 'Questions anchor to the child’s own title; teacher reviews every printed prompt; no scores, gallery walk displays all work.' },
        ],
        stopRules: 'Mandatory pause/stop for Arm C if midline shows lower class-level idea diversity or lower Part 1 first-idea originality than Arm B beyond the pre-registered margin, or if arts periods are repeatedly cancelled.',
        teacherWorkload: '~15 minutes every two weeks to scan Week 1 sheets, review drafted prompts, and print Week 2 cards; half-day workshop on running divergent-thinking sessions without giving copyable examples.',
        implementationRequirements: 'Shared printer & teacher scanner phone, task sheets, simple art supplies, content filter, TTCT-Figural or TCT-DP licence & blind raters.',
      },
      {
        id: 'policy5',
        order: 5,
        number: 'Policy 5',
        title: 'Inquiry-based learning (asking good questions)',
        tag: 'Einstein goal · Structured question coaching',
        icon: 'question',
        tint: 'accent',
        policyAnchors:
          'NCF 2021 §2.14 (inquiry-based investigative learning; teacher as facilitator & co-learner; real-life problems) & Core Competencies 2 & 4; NEP 2010 Aim 10, Ch. 2A, 2B Objective 3, Ch. 26 (nurture curiosity & inquisitiveness).',
        classesAndSubjects: 'Class 2–5 · Science or Bangladesh and Global Studies period',
        proposalSummary:
          'Uses local phenomena ("Why does a boat float while a stone sinks?") inside a structured Question Formulation routine so children learn to ask, classify, and test "why" and "what if" questions—followed by a hands-on check and clear teacher explanation.',
        experimentArms: [
          {
            arm: 'Arm A',
            name: 'Usual Science / Global Studies lesson',
            assignment: 'Section-level randomisation (stratified by class)',
            description: 'Usual syllabus lesson using the same weekly 40-minute period.',
          },
          {
            arm: 'Arm B',
            name: 'AI Question Coach on classroom panel',
            assignment: 'Section-level randomisation',
            description: 'Whole-class panel acts as shared whiteboard; AI tags open/closed questions for children to audit and asks "How could we find out?" while the teacher leads the hands-on test and explanation.',
          },
          {
            arm: 'Arm C',
            name: 'Question Wonder Sheet (paper-only)',
            assignment: 'Section-level randomisation',
            description: 'Same routine on paper sheets (no panel), scanned afterwards so each child receives a 1-line next-step prompt the following week and rotated "Question Wall" display.',
          },
        ],
        deliveryMethod: 'Arm B: shared classroom panel (~10–15 min active viewing, controlled by teacher). Arm C: printed Wonder Sheet + phone scan (0 min child screen time).',
        durationAndFrequency: '24 weeks (March–September 2027). One 40-minute weekly session linked directly to current syllabus topics.',
        primaryOutcome: 'Quality of children’s questions (proportion/count of Level 2–4 explanatory, hypothetical, and investigable questions on an individual 3-minute object task).',
        secondaryOutcomes: ['Total question count', 'Behavioural & teacher-rated curiosity', 'Transfer: child-initiated questions in ordinary lessons', 'Science reasoning', 'Originality (Alternate Uses)'],
        measures: [
          'Individual 3-minute unfamiliar-object question-asking task coded blind by human raters (kappa ≥ 0.70)',
          'Classroom observers counting child-initiated questions per 30 minutes in ordinary non-study lessons (Baseline, Midline, Endline)',
          'Curriculum science reasoning items & adapted behavioural curiosity choice task',
        ],
        analysisApproach:
          'Section-level comparison with randomisation inference and effect sizes with 95% CIs; exploratory interaction check with Policy 19. Only human-coded scores used for research outcomes.',
        researchQuestions: [
          'RQ5.1: Does a weekly structured question routine raise the quality and depth of children’s questions?',
          'RQ5.2: Does the paper-only Question Wonder Sheet (Arm C) match the panel version (Arm B)?',
          'RQ5.3: Do children transfer curiosity by asking more questions in ordinary lessons?',
          'RQ5.4: Does questioning improve science reasoning and curiosity?',
        ],
        aiDoes: [
          'Displays the local stimulus and organises class questions cleanly on the panel.',
          'Suggests "open" vs "closed" tags so children actively check and correct the AI.',
          'Offers question stems ("Why…?", "What if…?") and prompts "How could we find out?".',
          'Codes scanned Wonder Sheets (Arm C) and drafts 1-line teacher-reviewed encouragement.',
        ],
        aiNever: [
          'Answers the content question (children investigate; the teacher explains).',
          'Chats with individual children or displays individual names/scores on the panel.',
          'Picks one "best" student for praise or sends feedback without teacher review.',
        ],
        risksAndMitigations: [
          { risk: 'A few vocal children dominate', mitigation: 'Structured pair-share ("ask your partner first"), turn rounds, and individual Arm C sheets.' },
          { risk: 'Teachers feel anxious when asked unexpected questions', mitigation: 'Co-learner training and scripts ("Great question—let’s find out together").' },
          { risk: 'Question Wall becomes competitive', mitigation: 'Rotates wide variety of questions with zero winners or rankings.' },
        ],
        stopRules: 'Intervention review/fix if a few students consistently dominate, teachers skip the hands-on "find out" and explanation step, or session completion drops below 80%.',
        teacherWorkload: '~10 minutes/week preparing simple local hands-on materials; ~5 minutes/week scanning Arm C sheets; half-day practical workshop.',
        implementationRequirements: '24 syllabus-linked local photo/video stimuli, classroom panel (Arm B sections), shared printer & scanner phone (Arm C sections).',
      },
    ],
  },
  evaluation: {
    eyebrow: 'Methodology & 2027–2028 Timeline',
    title: 'How the Pilot Will Be Evaluated',
    subtitle:
      'Because the Ideal Kindergarten School pilot starts in 2027, nothing presented here is a past result. Every policy is tested against time-matched comparison groups using independent assessors.',
    designHighlights: [
      {
        title: 'Time-Matched Comparison Groups & Wait-List Rule',
        text: 'Comparison (Arm A) classes or students spend the exact same minutes on usual classroom work so gains are not caused simply by extra lesson time. After retention testing concludes, comparison groups are offered the most effective programme package.',
      },
      {
        title: 'Blind Assessors & Pre-Registration',
        text: 'Trained independent research assessors—blind to which arm a child belongs to—administer baseline, endline, and retention tests. Study hypotheses and primary outcomes are pre-registered before baseline data are analysed.',
      },
      {
        title: 'Child-Level vs Section-Level Crossed Design',
        text: 'Each policy runs in its own subject slot (crossed factorial design) to avoid crowding lessons. Child-level comparisons (Policies 1, 8 B vs C, 19 B vs C) have the strongest statistical power in one school; section-level pilots (Policies 2 & 5) provide feasibility and effect-size estimates.',
      },
    ],
    wavesTitle: '2027–2028 Evaluation Schedule (Showing Per-Policy Differences)',
    waves: [
      {
        wave: '1. Baseline',
        timing: 'Mid-January – Early February 2027',
        perPolicyNote: 'All 5 policies (before Ramadan/Eid closures and interventions)',
        scope: 'Full assessment battery, classroom observation, teacher & parent surveys; short sittings (≤ 20 min pre-primary, ≤ 30 min Class 1–2, ≤ 40 min Class 3–5).',
      },
      {
        wave: '2. Midline',
        timing: 'June – July 2027',
        perPolicyNote: 'All active policies (fidelity & safety focus)',
        scope: 'Short outcome forms (Policies 1 & 8), test anxiety check, play observation, Policy 19 diversity check, and teacher workload review. No early stopping for benefit.',
      },
      {
        wave: '3. Endline',
        timing: 'Sep–Oct 2027 (Policies 2, 19, 5) · Nov 2027 (Policies 1, 8)',
        perPolicyNote: 'Distinct end dates reflect 6-month / 24-week vs full-year designs',
        scope: 'Full outcome battery administered by blind assessors outside school term-exam weeks.',
      },
      {
        wave: '4. Retention & Wait-List Rollout',
        timing: 'Dec 2027 (Policy 2) · Jan 2028 (Policies 19, 5) · Feb 2028 (Policies 1, 8)',
        perPolicyNote: '3-month follow-up per policy; wait-list package offered from March 2028 (subject to ethics timing)',
        scope: 'Checks whether learning gains endure after the intervention year, followed by offering proven approaches to comparison classes.',
      },
    ],
    waitlistNote:
      'Wait-list transparency: No child is permanently denied beneficial practices. Comparison classes continue normal schooling during the evaluation year and receive the best-performing package afterwards (targeted March 2028, or earlier if the ethics committee adjusts retention testing).',
    participantsRoll: null, // TODO(research): populate once IKS confirms exact 2027 section & enrolment roll (PP §2.1).
    participantsPendingNote:
      'Exact participating section counts and student numbers will be finalised from Ideal Kindergarten School’s 2027 enrolment roll before randomisation (TODO(research)).',
  },
  governance: {
    eyebrow: 'Child Protection, Consent & AI Governance',
    title: 'Strict Boundaries Protecting Every Child',
    subtitle:
      'The programme is built around non-negotiable ethical rules derived from the pilot design and international child-AI guidance (UNESCO 2023; UNICEF 2021).',
    safeguards: [
      {
        icon: 'heart',
        title: 'Informed Parent Consent & Voluntary Participation',
        points: [
          'School enrolment or ordinary attendance is never treated as automatic research consent.',
          'Parents receive a plain-language one-page summary per experiment and give separate written opt-in permission.',
          'Children’s willingness is respected every day; any child or parent may opt out of data collection while continuing regular class.',
        ],
      },
      {
        icon: 'lock',
        title: 'AI Data Privacy & Zero Unconsented Model Training',
        points: [
          'Worksheets and scans use pseudonymised IDs (child ID + item ID) with no student names printed on QR tickets.',
          'The name-to-ID key is stored separately from research data under access controls.',
          'Children’s drawings, questions, and answers are never used to train third-party AI models without separate, explicit consent; provider zero-retention terms require ethics approval prior to baseline.',
        ],
      },
      {
        icon: 'school',
        title: 'Teacher Authority & No Student Labelling',
        points: [
          'Every AI-drafted question, hint, or feedback item passes through a mandatory teacher review queue before reaching any child.',
          'AI never assigns grades, ranks, punishes, or excludes a child, and research dashboards are never used to evaluate or rank teachers.',
          'No child is excluded for weak reading or writing—Bangla audio, picture items, and teacher scribing are built in.',
        ],
      },
    ],
    screenBudgetTitle: 'Weekly Screen-Time Budget Per Child',
    screenBudgetSubtitle:
      'Three of five policies require zero child screen time. Where screens are used (Policy 1 Arm B, Policy 2 Arm C, Policy 5 Arm B), platform logs enforce strict weekly limits and never require personal smartphones.',
    screenBudgetRows: [
      { experiment: 'Policies 8 & 19 (all arms) & Policy 1 Arm C / Policy 2 Arm B / Policy 5 Arm C', deviceType: 'None for children (teacher scans paper offline)', weeklyBudget: '0 minutes / week' },
      { experiment: 'Policy 1, Arm B (Class 2–5 only)', deviceType: 'Shared school tablet in kiosk mode (teacher present)', weeklyBudget: 'Max 45 min / week (3 × 15 min)' },
      { experiment: 'Policy 2, Arm C (Pre-primary & Class 1)', deviceType: 'Shared classroom panel (whole-class social play)', weeklyBudget: 'Max 30 min / week (≤ 10 min / day)' },
      { experiment: 'Policy 5, Arm B (Class 2–5)', deviceType: 'Shared classroom panel as inquiry whiteboard', weeklyBudget: '~10–15 min / week active viewing' },
    ],
    limitationsTitle: 'Honest Limitations & Implementation Risks',
    limitations: [
      {
        title: 'Single-school sample power (Policies 2 & 5)',
        text: 'Section-level comparisons in one school estimate feasibility and effect size rather than serving as standalone national proof; confirmatory trials of section-level policies will require partner schools.',
      },
      {
        title: 'Bangla handwriting OCR verification',
        text: 'Automated scoring is restricted to scan-friendly closed items reaching weighted kappa ≥ 0.80 against human raters; all uncertain reads and open responses go to the teacher.',
      },
      {
        title: 'School calendar & infrastructure contingencies',
        text: 'Ramadan/Eid closures and term-exam weeks are built into the timeline, alongside 10% spare tablets, offline scanning, and printed fallbacks if power or printers fail.',
      },
      {
        title: 'No premature effectiveness claims',
        text: 'No outcome improvements will be claimed until independent blind-assessed endline and retention data from 2027–2028 are analysed.',
      },
    ],
  },
  references: {
    eyebrow: 'Verified References',
    title: 'Research & Policy Bibliography',
    subtitle: 'Peer-reviewed studies and official policy frameworks underpinning the five pilot designs.',
    groups: [
      {
        id: 'policy-docs',
        title: 'National Policy Anchors (Bangladesh)',
        items: [
          'National Education Policy (NEP) 2010 — Aim 10 (discourage rote learning, nurture curiosity), Aim 12 (ICT), Ch. 2A (play, wonder, love & care), 2B Objective 3 & Item 26, Ch. 21 Strategy 4 (continuous evaluation), Ch. 26.',
          'National Curriculum Framework (NCF) 2021 — §1.1, §2.6 Core Competencies 1, 2, 4, 6 (creativity, critical thinking, problem-solving), §2.10.1 (Arts & Culture), §2.13–2.16 (play-based learning, digital personalisation, real-time informal formative assessment).',
          'PEDP5 (2026–2031) technology-based teaching priorities & 2026 NCCC continuous assessment rules (50% in Class 1–2, 30% in Class 3–5; no pre-primary exams).',
          'Directorate of Primary Education — National Student Assessment (NSA) 2022 findings cited in Pilot Design §4.3.',
        ],
      },
      {
        id: 'ref-p8',
        title: 'Policy 8: Formative Assessment & Feedback',
        items: [
          'Black, P., & Wiliam, D. (1998). Assessment and classroom learning. Assessment in Education, 5(1), 7–74.',
          'Wiliam, D. (2011). Embedded Formative Assessment. Solution Tree Press.',
          'Hattie, J., & Timperley, H. (2007). The power of feedback. Review of Educational Research, 77(1), 81–112.',
          'Kluger, A. N., & DeNisi, A. (1996). The effects of feedback interventions on performance. Psychological Bulletin, 119(2), 254–284.',
          'Butler, R. (1988). Enhancing and undermining intrinsic motivation: task-involving vs ego-involving evaluation. British Journal of Educational Psychology, 58(1), 1–14.',
          'Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.',
          'Duflo, E., Dupas, P., & Kremer, M. (2011). Peer effects, teacher incentives, and the impact of tracking in Kenya. American Economic Review, 101(5), 1739–1774.',
        ],
      },
      {
        id: 'ref-p1',
        title: 'Policy 1: Personalised & Adaptive Learning',
        items: [
          'Muralidharan, K., Singh, A., & Ganimian, A. J. (2019). Disrupting education? Experimental evidence on technology-aided instruction in India. American Economic Review, 109(4), 1426–1460.',
          'Banerjee, A. V., Cole, S., Duflo, E., & Linden, L. (2007). Remedying education: evidence from two randomized experiments in India. Quarterly Journal of Economics, 122(3), 1235–1264.',
          'Bloom, B. S. (1984). The 2 sigma problem. Educational Researcher, 13(6), 4–16.',
          'Ma, W., Adesope, O. O., Nesbit, J. C., & Liu, Q. (2014). Intelligent tutoring systems and learning outcomes: a meta-analysis. Journal of Educational Psychology, 106(4), 901–918.',
          'Escueta, M., Nickow, A. J., Oreopoulos, P., & Quan, V. (2020). Upgrading education with technology. Journal of Economic Literature, 58(4), 897–996.',
          'Rodriguez-Segura, D. (2022). EdTech in developing countries: a review of the evidence. World Bank Research Observer, 37(2), 171–203.',
          'Bastani, H., Bastani, O., Sungu, A., et al. (2025). Generative AI without guardrails can harm learning: evidence from high school mathematics. PNAS.',
        ],
      },
      {
        id: 'ref-p2',
        title: 'Policy 2: Guided Play & Early Childhood',
        items: [
          'Weisberg, D. S., Hirsh-Pasek, K., & Golinkoff, R. M. (2013). Guided play: where curricular goals meet a playful pedagogy. Mind, Brain, and Education, 7(2), 104–112.',
          'Skene, K., O’Farrelly, C. M., Byrne, E. M., et al. (2022). Can guidance during play enhance children’s learning and development? Child Development, 93(4), 1162–1180.',
          'Fisher, K. R., Hirsh-Pasek, K., Newcombe, N., & Golinkoff, R. M. (2013). Taking shape through guided play. Child Development, 84(6), 1872–1878.',
          'Zosh, J. M., et al. (2017). Learning through Play: A Review of the Evidence. LEGO Foundation.',
          'Diamond, A., Barnett, W. S., Thomas, J., & Munro, S. (2007). Preschool program improves cognitive control. Science, 318(5855), 1387–1388.',
          'Aboud, F. E., & Hossain, K. (2011). Impact of preprimary school on primary achievement in Bangladesh. Early Childhood Research Quarterly, 26(2), 237–246.',
          'World Health Organization (2019). Guidelines on Physical Activity, Sedentary Behaviour and Sleep for Children under 5 Years of Age.',
        ],
      },
      {
        id: 'ref-p19',
        title: 'Policy 19: Creativity & Arts',
        items: [
          'Scott, G., Leritz, L. E., & Mumford, M. D. (2004). The effectiveness of creativity training: a quantitative review. Creativity Research Journal, 16(4), 361–388.',
          'Kim, K. H. (2011). The creativity crisis: decrease in creative thinking scores on TTCT. Creativity Research Journal, 23(4), 285–295.',
          'Beghetto, R. A., & Kaufman, J. C. (2007). Toward a broader conception of creativity: "mini-c" creativity. Psychology of Aesthetics, Creativity, and the Arts, 1(2), 73–79.',
          'Doshi, A. R., & Hauser, O. P. (2024). Generative AI enhances individual creativity but reduces collective diversity of novel content. Science Advances, 10(28).',
          'Amabile, T. M. (1982). Social psychology of creativity: a consensual assessment technique. Journal of Personality and Social Psychology, 43(5), 997–1013.',
        ],
      },
      {
        id: 'ref-p5',
        title: 'Policy 5: Inquiry, Questions & Curiosity',
        items: [
          'Chouinard, M. M. (2007). Children’s questions: a mechanism for cognitive development. Monographs of the Society for Research in Child Development, 72(1).',
          'Graesser, A. C., & Person, N. K. (1994). Question asking during tutoring. American Educational Research Journal, 31(1), 104–137.',
          'King, A. (1994). Effects of teaching children how to question and how to explain. American Educational Research Journal, 31(2), 338–368.',
          'Rothstein, D., & Santana, L. (2011). Make Just One Change: Teach Students to Ask Their Own Questions. Harvard Education Press.',
          'Jirout, J., & Klahr, D. (2012). Children’s scientific curiosity. Developmental Review, 32(2), 125–160.',
          'Engel, S. (2011). Children’s need to know: curiosity in schools. Harvard Educational Review, 81(4), 625–645.',
          'Gruber, M. J., Gelman, B. D., & Ranganath, C. (2014). States of curiosity modulate hippocampus-dependent learning. Neuron, 84(2), 486–496.',
          'Kirschner, P. A., Sweller, J., & Clark, R. E. (2006). Why minimal guidance during instruction does not work. Educational Psychologist, 41(2), 75–86.',
        ],
      },
      {
        id: 'ref-tools',
        title: 'Measurement Instruments & Child AI Guidance',
        items: [
          'McClelland, M. M., Cameron, C. E., Duncan, R., et al. (2014). Head-toes-knees-shoulders task. Frontiers in Psychology, 5, 599.',
          'Zelazo, P. D. (2006). The Dimensional Change Card Sort (DCCS). Nature Protocols, 1(1), 297–301.',
          'RTI International. Early Grade Reading Assessment (EGRA) & Early Grade Mathematics Assessment (EGMA).',
          'Raven, J. C. Coloured Progressive Matrices (CPM); Torrance, E. P. TTCT-Figural; Urban, K. K., & Jellen, H. G. TCT-DP.',
          'UNESCO (2023). Guidance for Generative AI in Education and Research.',
          'UNICEF (2021). Policy Guidance on AI for Children.',
        ],
      },
    ],
  },
  outlineSection: {
    eyebrow: 'Parent Presentation (9 Slides)',
    title: 'Jump straight to any slide',
    subtitle: 'Open the full parent presentation from slide 1 or jump directly to any topic.',
    slideLabel: 'Slide {n}',
  },
}

const bn: ResearchPageData = {
  hero: {
    crumb: 'ফিউচার থিংকার্স',
    eyebrow: 'আইডিয়াল কিন্ডারগার্টেন স্কুল × Tablab Research',
    title: 'Future Thinkers: The Next Einzo Project',
    tagline: 'Einzo = আইনস্টাইন × পিকাসো · বিজ্ঞানীর মতো ভাবনা, শিল্পীর মতো সৃষ্টি',
    subtitle:
      'আইডিয়াল কিন্ডারগার্টেন স্কুলে ২০২৭ সালে শুরু হতে যাওয়া পাইলট কর্মসূচির বিস্তারিত বিবরণ, পাঁচটি পাইলট নীতির গবেষণা নকশা, মূল্যায়ন সময়সূচি এবং শিশু-সুরক্ষা নীতিমালা।',
    partnerLabel: 'পাইলট বিদ্যালয়: আইডিয়াল কিন্ডারগার্টেন স্কুল · গবেষণা ও প্রযুক্তি সহযোগী: Tablab Research',
    viewPresentation: 'অভিভাবক উপস্থাপনা দেখুন (৯টি স্লাইড)',
    presentationNote: 'মোবাইল, ল্যাপটপ ও প্রজেক্টরের উপযোগী বাংলা ও ইংরেজিতে ৯টি স্লাইডের উপস্থাপনা।',
    applyOnline: 'অনলাইনে আবেদন',
    jumpNavTitle: 'এই পৃষ্ঠায় যা রয়েছে',
  },
  partnership: {
    eyebrow: 'কর্মসূচি ও অংশীদারত্ব',
    title: 'বাস্তব শ্রেণিকক্ষের সাথে যত্নশীল শিক্ষা-গবেষণার মেলবন্ধন',
    subtitle:
      'আইডিয়াল কিন্ডারগার্টেন স্কুল এই কর্মসূচির মূল শিক্ষা পরিবেশ ও প্রথম পাইলট বিদ্যালয়; আনুষ্ঠানিক সমঝোতা স্মারকের (MoU) আওতায় Tablab Research গবেষণা নকশা, শিক্ষক প্রশিক্ষণ ও সহায়ক টুলে সহযোগিতা করছে।',
    iksRoleTitle: 'আইডিয়াল কিন্ডারগার্টেন স্কুল (মূল বিদ্যালয়)',
    iksRoles: [
      'প্লে থেকে পঞ্চম শ্রেণি পর্যন্ত বাস্তব শ্রেণিকক্ষ, পাঠদানের পরিবেশ ও প্রাথমিক শিক্ষার অভিজ্ঞতা প্রদান করে।',
      'অভিভাবকদের সাথে যোগাযোগ ও লিখিত সম্মতি সংগ্রহের নেতৃত্ব দেয়।',
      'দৈনন্দিন ক্লাসে শিক্ষকেরা চূড়ান্ত সিদ্ধান্ত গ্রহণ করেন এবং বাস্তবসম্মত মতামত দেন।',
      'বাস্তব অভিজ্ঞতা ভাগাভাগি করে জাতীয় পর্যায়ের নীতিনির্ধারণে অবদান রাখে।',
    ],
    tablabRoleTitle: 'Tablab Research (গবেষণা ও প্রযুক্তি সহযোগী)',
    tablabRoles: [
      'গবেষণা পদ্ধতি, পরিমাপক পরীক্ষা, প্রি-রেজিস্ট্রেশন ও পরিসংখ্যানগত বিশ্লেষণ পরিচালনা করে।',
      'বেসলাইন শুরু হওয়ার আগে (জানুয়ারি ২০২৭) থেকে অংশগ্রহণকারী শিক্ষকদের প্রশিক্ষণ ও সহায়তা প্রদান করে।',
      'শিক্ষক-যাচাইকৃত কাগজ-স্ক্যানিং ও ক্লাসরুম সহায়ক সফটওয়্যার তৈরি ও রক্ষণাবেক্ষণ করে।',
      'ছদ্মনামকৃত আইডি ব্যবহার করে তথ্যের গোপনীয়তা রক্ষা করে এবং স্বচ্ছভাবে ফলাফল প্রকাশ করে।',
    ],
    teamTitle: 'নেতৃত্ব ও গবেষক দল',
    team: [
      { role: 'প্রধান গবেষক', name: 'খন্দকার রিফাত মুহতাসিম', position: 'সিইও, Tablab Research' },
      { role: 'সহ-গবেষক', name: 'মোহাম্মদ আরশ আলী', position: 'পরিচালক, আইডিয়াল কিন্ডারগার্টেন স্কুল' },
      { role: 'সহ-গবেষক', name: 'রুপক কান্তি দেব', position: 'সিইও, StudyInfo.app' },
      { role: 'সহ-গবেষক', name: 'মো. আজিজুল হাকিম রাহী', position: 'সিইও, ব্লু স্কাই ইন্টারন্যাশনাল' },
    ],
    principlesTitle: 'অংশীদারত্বের পাঁচটি মূল নীতি',
    principles: [
      { title: 'শিশুরাই সর্বাগ্রে', text: 'যেকোনো তথ্যের চেয়ে শিশুর নিরাপত্তা ও মানসিক স্বস্তি সবচেয়ে গুরুত্বপূর্ণ।' },
      { title: 'লিখিত অভিভাবক সম্মতি', text: 'অভিভাবকের লিখিত অনুমতি ছাড়া কোনো শিশু গবেষণার তথ্য সংগ্রহে যুক্ত হয় না।' },
      { title: 'তথ্যের গোপনীয়তা', text: 'নাম ও পরিচয় আলাদা রাখা হয়; আলাদা অনুমতি ছাড়া শিশুদের কাজ কোনো এআই মডেল প্রশিক্ষণে ব্যবহৃত হয় না।' },
      { title: 'যৌথ স্বীকৃতি', text: 'গবেষণা প্রকাশনায় বিদ্যালয় ও গবেষণা প্রতিষ্ঠান উভয়েই স্বীকৃতি পায়।' },
      { title: 'পূর্ণ স্বচ্ছতা', text: 'পরিকল্পনা, সীমাবদ্ধতা ও ফলাফল সবার কাছে স্পষ্টভাবে তুলে ধরা হয়।' },
    ],
  },
  policiesSection: {
    eyebrow: 'বিস্তারিত পাইলট নকশা',
    title: 'পাঁচটি পাইলট নীতি',
    subtitle:
      'বাংলাদেশের জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ ও শিক্ষানীতি ২০১০-এর ওপর ভিত্তি করে পাঁচটি আলাদা পরীক্ষা—প্রতিটির নিজস্ব গবেষণা নকশা, স্টপ-রুল ও স্বাধীন মূল্যায়ন রয়েছে।',
    selectPrompt: 'যেকোনো নীতি বেছে নিয়ে তার সম্পূর্ণ পরীক্ষা নকশা, এআই সীমাবদ্ধতা, ফলাফল, ঝুঁকি ও শিক্ষকের কাজের চাপ দেখুন:',
    labels: {
      anchors: 'নীতির ভিত্তি',
      classes: 'শ্রেণি ও বিষয়',
      proposal: 'নীতিতে যা প্রস্তাব করা হয়েছে',
      arms: 'পরীক্ষার দল (Arms) ও বিন্যাস',
      delivery: 'পরিচালনা পদ্ধতি',
      duration: 'সময়কাল ও পুনরাবৃত্তি',
      primaryOutcome: 'প্রধান ফলাফল পরিমাপ',
      secondaryOutcomes: 'সহায়ক ফলাফলসমূহ',
      measures: 'পরিমাপক যন্ত্র ও পদ্ধতি',
      analysis: 'বিশ্লেষণ পদ্ধতি',
      researchQuestions: 'গবেষণা প্রশ্ন ও অনুমান',
      aiDoes: 'এআই যা করে',
      aiNever: 'এআই যা কখনো করে না',
      risks: 'ঝুঁকি ও সুরক্ষা ব্যবস্থা',
      stopRules: 'বিরতি ও বন্ধ করার নিয়ম (Stop Rules)',
      workload: 'শিক্ষকের কাজের চাপ',
      requirements: 'বাস্তবায়নের প্রয়োজনীয় উপকরণ',
    },
    policies: [
      {
        id: 'policy8',
        order: 1,
        number: 'নীতি ৮',
        title: 'তাৎক্ষণিক গঠনমূলক মূল্যায়ন ও ফিডব্যাক',
        tag: 'বাস্তবায়ন ঘাটতি · কেন্দ্রীয় তথ্য ব্যবস্থা',
        icon: 'check',
        tint: 'sky',
        policyAnchors:
          'জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.১৬ (তাৎক্ষণিক মূল্যায়ন, আনুষ্ঠানিক চাপহীন গঠনমূলক মূল্যায়ন, প্রযুক্তির মাধ্যমে নিরপেক্ষ মূল্যায়ন, ইতিবাচক ফিডব্যাক); §২.১৪; শিক্ষানীতি ২০১০ অধ্যায় ২১ কৌশল ৪; ২০২৬ NCCC নিয়ম (১ম–২য় শ্রেণিতে ৫০%, ৩য়–৫ম শ্রেণিতে ৩০% ধারাবাহিক মূল্যায়ন)।',
        classesAndSubjects: '১ম–৫ম শ্রেণি · বাংলা ও গণিত (৩য় টার্ম থেকে ঐচ্ছিক ইংরেজি)',
        proposalSummary:
          'বড় ক্লাসে অনুমাননির্ভর নম্বর দেওয়ার বদলে সপ্তাহে ৩ দিন ৫ মিনিটের নম্বরহীন ছাপা “এক্সিট টিকিট” ফোনে স্ক্যান করে শিক্ষককে পরের ক্লাসের জন্য ছোট দল ও শিশুর জন্য পরবর্তী ধাপের সহায়ক চিরকুট তৈরি করে দেয়।',
        experimentArms: [
          {
            arm: 'দল A',
            name: 'প্রচলিত ধারাবাহিক মূল্যায়ন',
            assignment: 'সেকশনভিত্তিক নির্ধারণ',
            description: 'শিক্ষক প্রচলিত নিয়মেই রেকর্ড রাখেন; ক্লাসের শেষ ৫ মিনিট নিজের মতো ব্যবহার করেন (সময় সমান রাখা হয়)।',
          },
          {
            arm: 'দল B',
            name: 'এক্সিট টিকিট + শিশুর জন্য ফিডব্যাক চিরকুট',
            assignment: 'টিকিট-সেকশনের ভেতর শিশুভিত্তিক দৈবচয়ন',
            description: 'সপ্তাহে ৩টি নম্বরহীন টিকিট, দক্ষতা হালনাগাদ, শিক্ষকের জন্য দল গঠনের পরিকল্পনা এবং শিশুর জন্য ১ লাইনের সহায়ক চিরকুট।',
          },
          {
            arm: 'দল C',
            name: 'এক্সিট টিকিট + শুধু শিক্ষকের জন্য ফিডব্যাক',
            assignment: 'টিকিট-সেকশনের ভেতর শিশুভিত্তিক দৈবচয়ন',
            description: 'একই টিকিট, স্কোরিং ও দল গঠন—তবে শিশুর জন্য ছাপা চিরকুট থাকে না (চিরকুটের প্রভাব আলাদাভাবে যাচাই করে)।',
          },
        ],
        deliveryMethod: 'শিশুদের জন্য মোড C (নামবিহীন কিউআর কাগজ); শিক্ষকের জন্য মোড B (অফলাইন ফোন স্ক্যানার ও ড্যাশবোর্ড)। শিশুদের কোনো পর্দার ব্যবহার নেই।',
        durationAndFrequency: 'পূর্ণ শিক্ষাবর্ষ (ফেব্রুয়ারি ২০২৭-এ ২ সপ্তাহের ট্রায়াল; মূল ধাপ মার্চ–নভেম্বর ২০২৭)। সপ্তাহে ৩ × ৫ মিনিটের টিকিট ও পরের ক্লাসে ১০ মিনিটের দলগত কাজ।',
        primaryOutcome: 'বছর শেষে বাংলা ও গণিতের অর্জন (নিরপেক্ষ মূল্যায়নকারীদের দ্বারা নেওয়া NSA-মানের পরীক্ষা)।',
        secondaryOutcomes: ['৩ মাস পর স্থায়িত্ব', 'টার্ম পরীক্ষার ফল', 'পরীক্ষার উদ্বেগ পরিমাপ', 'মূল্যায়নে শিক্ষকের ব্যয়িত সময়', 'এআই স্কোরিং নির্ভুলতা (weighted kappa)'],
        measures: [
          'বাংলা ও গণিতের NSA-ধাঁচের পরীক্ষা এবং EGRA/EGMA অংশ (বেসলাইন, এন্ডলাইন, রিটেনশন)',
          'শিশুদের ছবিনির্ভর পরীক্ষার উদ্বেগ পরিমাপ (বেসলাইন, মিডলাইন, এন্ডলাইন)',
          'প্রতি মাসে দৈবচয়িত ১০% কাগজে শিক্ষক ও দ্বিতীয় মূল্যায়নকারীর পুনঃযাচাই (লক্ষ্য kappa ≥ ০.৮০)',
          'সাপ্তাহিক সময় লগ ও ৩য়–৫ম শ্রেণির শিশুদের সাথে সংক্ষিপ্ত সাক্ষাৎকার',
        ],
        analysisApproach:
          'B বনাম C তুলনায় সেকশন ফিক্সড ইফেক্টসহ শিশুভিত্তিক ANCOVA; A বনাম B+C তুলনায় সেকশনভিত্তিক randomisation inference। বেসলাইন স্তর ও শ্রেণিভেদে বিশ্লেষণ।',
        researchQuestions: [
          'RQ8.1: ছাপা ও স্ক্যান করা এক্সিট টিকিট কি প্রচলিত মূল্যায়নের চেয়ে বাংলা ও গণিতে শেখা বাড়ায়?',
          'RQ8.2: শিশুর হাতে দেওয়া এক লাইনের চিরকুট কি বাড়তি সুফল আনে (B > C)?',
          'RQ8.3: বন্ধ প্রশ্নে এআই স্কোরিং কি শিক্ষকের সাথে kappa ≥ ০.৮০ সমঝোতায় পৌঁছায়?',
          'RQ8.4: ব্যাচ স্ক্যানিং কি শিক্ষকের মূল্যায়ন-সংক্রান্ত কাজের সময় কমায়?',
        ],
        aiDoes: [
          'স্ক্যান-উপযোগী বৃত্ত, সংখ্যা, ছবি ও সংক্ষিপ্ত উত্তর পড়ে ও যাচাই করে।',
          'অনিশ্চিত উত্তরগুলো শিক্ষকের নিশ্চিতকরণ পর্দায় পাঠায়।',
          'দক্ষতা অনুযায়ী নয়, বরং নদী বা রঙের নামে ৩–৪টি নমনীয় দল ও ১০ মিনিটের কাজ প্রস্তাব করে।',
          'নির্দিষ্ট কাঠামো মেনে কাজকেন্দ্রিক পরবর্তী ধাপের নোট খসড়া করে।',
        ],
        aiNever: [
          'কোনো শিশুকে নম্বর, গ্রেড, র‍্যাংক বা অন্যের সাথে তুলনা দেখায় না।',
          'শিক্ষকের অনুমোদন ছাড়া কোনো অনিশ্চিত বা খোলা উত্তর চূড়ান্ত করে না।',
          'দলগুলোকে মেধা বা স্তর অনুযায়ী নামকরণ করে না।',
          'শিশুর চরিত্র নিয়ে মন্তব্য লেখে না বা অভিভাবককে সরাসরি কিছু পাঠায় না।',
        ],
        risksAndMitigations: [
          { risk: 'ছোটদের বাংলা হাতের লেখা বা সংখ্যা স্ক্যানে ভুল পড়া', mitigation: 'স্ক্যান-বান্ধব ঘর ও বৃত্ত ব্যবহার; কম আত্মবিশ্বাসের উত্তর শিক্ষক যাচাই করবেন; মাসিক kappa নিরীক্ষা।' },
          { risk: 'টিকিট নিয়ে শিশুদের মাঝে পরীক্ষার ভয় তৈরি হওয়া', mitigation: 'কোনো নম্বর বা র‍্যাংক নেই; নাম “অনুশীলন কার্ড”; মিডলাইনে উদ্বেগ যাচাই।' },
          { risk: 'শিক্ষকের বাড়তি কাজের চাপ', mitigation: 'অফলাইন ব্যাচ স্ক্যানিং; সপ্তাহে ≤ ১৫ মিনিটের মধ্যে রাখার লক্ষ্য।' },
        ],
        stopRules: 'শিক্ষকের বাড়তি সময় সপ্তাহে ৩০ মিনিট ছাড়ালে, নিয়ন্ত্রিত দলের তুলনায় পরীক্ষার উদ্বেগ বাড়লে বা কষ্ট দেখা দিলে কার্যক্রম বিরতি/সংশোধন করা হবে। weighted kappa ≥ ০.৮০ না হলে স্বয়ংক্রিয় স্কোরিং বন্ধ থাকবে।',
        teacherWorkload: 'কাগজ স্ক্যান ও অনিশ্চিত উত্তর যাচাইয়ে সপ্তাহে ~১৫ মিনিট; ১০ মিনিটের দলগত কাজ নিয়মিত ক্লাসের মধ্যেই হবে; অর্ধ-দিনের প্রশিক্ষণ।',
        implementationRequirements: 'একটি লেজার প্রিন্টার, প্রতি শিশুর জন্য বছরে ~৯০টি অর্ধ-পৃষ্ঠার কাগজ, শিক্ষকের একটি স্মার্টফোন (অফলাইন স্ক্যানার অ্যাপসহ) এবং NCF-ভিত্তিক বাংলা প্রশ্নভান্ডার।',
      },
      {
        id: 'policy1',
        order: 2,
        number: 'নীতি ১',
        title: 'ডিজিটাল প্রযুক্তির মাধ্যমে ব্যক্তিগত মাপে শেখা',
        tag: 'মূল H2 পরীক্ষা · ট্যাবলেট বনাম কাগজ',
        icon: 'target',
        tint: 'leaf',
        policyAnchors:
          'জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.১৪ (শিক্ষার্থীর নিজস্ব গতি ও প্রবণতা অনুযায়ী নমনীয় ডিজিটাল শিক্ষা ও এআই-এর উল্লেখ); শিক্ষানীতি ২০১০ লক্ষ্য ১২ (তথ্যপ্রযুক্তি); PEDP5 (প্রযুক্তিনির্ভর পাঠদান)।',
        classesAndSubjects: '২য়–৫ম শ্রেণি · বাংলা ও গণিত (পর্দা ব্যবহারের নীতিমালা অনুযায়ী ~৭+ বছর বয়স)',
        proposalSummary:
          'প্রাথমিক যাচাইয়ের মাধ্যমে শ্রেণি নয়, শিশুর প্রকৃত বোঝাপড়া অনুযায়ী শেখার সিঁড়িতে অবস্থান নির্ধারণ করে সপ্তাহে ৩ দিন ১৫ মিনিট অনুশীলন—যা পরীক্ষা করে উন্নতি কি ব্যক্তিগত মাপের কারণে হয় (কাগজ) নাকি তাৎক্ষণিক পর্দার কারণে (ট্যাবলেট)।',
        experimentArms: [
          {
            arm: 'দল A',
            name: 'সম-সময় প্রচলিত অনুশীলন',
            assignment: 'ক্লাসের ভেতর শিশুভিত্তিক দৈবচয়ন',
            description: 'একই ৩ × ১৫ মিনিটের ক্লাস সময়ে শিক্ষক নির্বাচিত পাঠ্যবই বা খাতার অনুশীলন।',
          },
          {
            arm: 'দল B',
            name: 'ট্যাবলেটে এআই অ্যাডাপ্টিভ অনুশীলন (মোড A)',
            assignment: 'ক্লাসের ভেতর শিশুভিত্তিক দৈবচয়ন',
            description: 'কিয়স্ক-মোড স্কুল ট্যাবলেট ও হেডফোনে বাংলা অডিও নির্দেশনাসহ অনুশীলন; চেষ্টার পর ধাপে ধাপে ইঙ্গিত; শিক্ষকের উপস্থিতিতে।',
          },
          {
            arm: 'দল C',
            name: 'ছাপা ও স্ক্যান অ্যাডাপ্টিভ কাগজ (মোড C)',
            assignment: 'ক্লাসের ভেতর শিশুভিত্তিক দৈবচয়ন',
            description: 'একই শেখার সিঁড়ি থেকে শিশুর স্তর অনুযায়ী ছাপা কাগজে অনুশীলন; ক্লাস শেষে স্ক্যান অনুযায়ী পরের কাগজ পরিবর্তিত হয়।',
          },
        ],
        deliveryMethod: 'মোড A (অফলাইন কিয়স্ক ট্যাবলেট + হেডফোন) বনাম মোড C (কাগজ ও স্ক্যান), উভয় ক্ষেত্রেই একই নিয়মভিত্তিক অনুক্রম ও দুই শিক্ষকের যাচাইকৃত প্রশ্নভান্ডার।',
        durationAndFrequency: 'পূর্ণ শিক্ষাবর্ষ (মার্চ–নভেম্বর ২০২৭), জুন–জুলাইয়ে মধ্যবর্তী যাচাই। সপ্তাহে ৩ দিন × ১৫ মিনিট ক্লাসে শিক্ষকের উপস্থিতিতে।',
        primaryOutcome: 'গণিত (EGMA-বাংলা ও NSA-মানের প্রশ্ন) এবং বাংলা (EGRA-বাংলা পঠন ও বোধগম্যতা)।',
        secondaryOutcomes: ['যুক্তি-চিন্তা (Raven’s CPM, শুধু গবেষণার জন্য)', 'নির্বাহী দক্ষতা (DCCS, ব্যাকওয়ার্ড ডিজিট স্প্যান)', 'টার্ম পরীক্ষা', 'আনন্দ ও উদ্বেগ স্কেল', 'প্রতি ০.১ SD অগ্রগতির খরচ'],
        measures: [
          'EGMA-বাংলা ও EGRA-বাংলা (বেসলাইন, মিডলাইন সংক্ষিপ্ত, এন্ডলাইন, রিটেনশন)',
          'Raven’s CPM, DCCS ও ছবিনির্ভর মনোভাব পরিমাপ (বেসলাইন, এন্ডলাইন)',
          'সফটওয়্যার লগ: ব্যয়িত মিনিট, ধাপ উত্তীর্ণ, ইঙ্গিত ব্যবহার ও দ্রুত অনুমানের সতর্কতা',
        ],
        analysisApproach:
          'সেকশন ফিক্সড ইফেক্টসহ শিশুভিত্তিক ANCOVA ও Holm সংশোধন; B বনাম C পার্থক্য ও আস্থা সীমা; প্রথম ও শেষ টার্মের মধ্যে নভেলটি প্রভাব যাচাই।',
        researchQuestions: [
          'RQ1.1: ট্যাবলেটভিত্তিক ব্যক্তিগত অনুশীলন (B) কি সম-সময় প্রচলিত অনুশীলনের (A) চেয়ে ভালো ফল দেয়?',
          'RQ1.2: কাগজের ব্যক্তিগত অনুশীলন (C) কি প্রচলিত অনুশীলনের (A) চেয়ে ভালো ফল দেয়?',
          'RQ1.3: মূল সুফল কি পর্দা থেকে আসে নাকি স্তর অনুযায়ী কাজ দেওয়া থেকে (B বনাম C)?',
          'RQ1.4: শুরুতে যারা শ্রেণি-মানের নিচে ছিল, তারা কি সবচেয়ে বেশি উপকৃত হয়?',
        ],
        aiDoes: [
          'আগে থেকে প্রশ্ন, ইঙ্গিত ও সমাধানকৃত উদাহরণ খসড়া করে (দুইজন শিক্ষকের যাচাই বাধ্যতামূলক)।',
          'সুনির্দিষ্ট নিয়ম অনুযায়ী (শেষ ৫টির ৪টি সঠিক) পরের ধাপের প্রশ্ন নির্ধারণ করে।',
          'প্রথমবার চেষ্টার পরই কেবল ধাপে ধাপে ইঙ্গিত দেয় এবং বাংলায় নির্দেশনা পড়ে শোনায়।',
          'কোন শিশু আটকে আছে বা দ্রুত আন্দাজে উত্তর দিচ্ছে তা শিক্ষককে সতর্ক করে।',
        ],
        aiNever: [
          'শিশুর সাথে উন্মুক্ত চ্যাট করে না বা খোলা প্রশ্নের উত্তর দেয় না।',
          'শিশুর চেষ্টার আগেই সরাসরি উত্তর দেখায় না।',
          'সহপাঠীদের র‍্যাংকিং, গতি-পুরস্কার বা অযাচাইকৃত প্রশ্ন দেখায় না।',
          'ক্লাসে শিক্ষক ছাড়া একা চলে না।',
        ],
        risksAndMitigations: [
          { risk: 'দ্রুত আন্দাজে ক্লিক বা ইঙ্গিতের ওপর অতি-নির্ভরতা', mitigation: 'প্রথম চেষ্টার আগে ইঙ্গিত বন্ধ; দ্রুত ভুল উত্তরে হাত তোলার পর্দা ও শিক্ষক সতর্কবার্তা।' },
          { risk: 'পর্দার সময়সীমা অতিক্রম', mitigation: 'সপ্তাহে ৪৫ মিনিটের কঠোর সীমা লগ দ্বারা নিয়ন্ত্রিত; দল C সম্পূর্ণ কাগজভিত্তিক।' },
          { risk: 'যন্ত্র বা চার্জিং সমস্যা', mitigation: '১০% অতিরিক্ত ট্যাবলেট, অফলাইন মোড এবং ছাপা কাগজের বিকল্প ব্যবস্থা।' },
        ],
        stopRules: 'দ্রুত অনুমান ১০%-এর বেশি থাকলে, দল B-তে উদ্বেগ বাড়লে বা ৯৫% সেশনে যন্ত্র সচল না থাকলে দলটি পর্যালোচনার জন্য থামানো হবে।',
        teacherWorkload: 'ক্লাসের নিয়মিত ১৫ মিনিটের মধ্যেই তদারকি; ড্যাশবোর্ড দেখতে সপ্তাহে ~১০ মিনিট; দল C স্ক্যানিং নীতি ৮-এর সাথেই সম্পন্ন হয়।',
        implementationRequirements: 'একটি সেকশনে সর্বোচ্চ এক-তৃতীয়াংশ শিশুর জন্য শেয়ার্ড ট্যাবলেট (+১০% অতিরিক্ত), কিয়স্ক মোড (ব্রাউজার/বিজ্ঞাপন/ক্যামেরা বন্ধ), হেডফোন, চার্জিং স্টেশন ও প্রিন্টার।',
      },
      {
        id: 'policy2',
        order: 3,
        number: 'নীতি ২',
        title: 'খেলার মাধ্যমে শেখা (নির্দেশিত খেলা)',
        tag: 'প্রাক-প্রাথমিক ও ১ম শ্রেণি · প্রায় সম্পূর্ণ পর্দাহীন',
        icon: 'puzzle',
        tint: 'sun',
        policyAnchors:
          'শিক্ষানীতি ২০১০ অধ্যায় ২ক (স্নেহ-মমতার পরিবেশে ছবি, রং, গান, খেলা ও হাতের কাজের মাধ্যমে বিস্ময় ও আনন্দ জাগানো); জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.১৪–২.১৫ (খেলা ও কার্যক্রমের মাধ্যমে শেখা, স্থানীয় উপকরণ); ২০২৬ নিয়ম (প্রাক-প্রাথমিকে পরীক্ষা নয়); ২০২৮ শিক্ষাক্রম।',
        classesAndSubjects: 'প্রাক-প্রাথমিক (প্লে, নার্সারি) ও ১ম শ্রেণি (২ বা ততোধিক সেকশন থাকলে)',
        proposalSummary:
          'শিক্ষানীতির “খেলার মাধ্যমে শেখা” ভাবনাকে বাস্তবে রূপ দিতে বাংলায় ছাপা এক পাতার দৈনিক নির্দেশিত খেলার পরিকল্পনা ও স্থানীয় উপকরণ (বীজ, পাথর, কাগজের কাপ, পাতা) ব্যবহার করে মনোযোগ, আত্মনিয়ন্ত্রণ ও প্রাথমিক গণনা-ধ্বনি গড়ে তোলে।',
        experimentArms: [
          {
            arm: 'দল A',
            name: 'প্রচলিত রুটিন',
            assignment: 'সেকশনভিত্তিক দৈবচয়ন',
            description: 'প্রতিদিন একই ৩০–৪০ মিনিটের সময়ে প্রচলিত প্রাক-প্রাথমিক বা ১ম শ্রেণির রুটিন।',
          },
          {
            arm: 'দল B',
            name: 'নির্দেশিত খেলার কিট (পর্দাহীন)',
            assignment: 'সেকশনভিত্তিক দৈবচয়ন',
            description: 'শিক্ষক বাংলায় ছাপা এক পাতার দৈনিক পরিকল্পনা ও স্থানীয় উপকরণ নিয়ে শিশুদের সাথে খেলা পরিচালনা করেন।',
          },
          {
            arm: 'দল C',
            name: 'খেলার কিট + সংক্ষিপ্ত দলীয় প্যানেল খেলা',
            assignment: 'সেকশনভিত্তিক দৈবচয়ন',
            description: 'দল B-এর মতোই খেলা, সাথে সপ্তাহে ৩ দিন ৫–১০ মিনিটের পুরো ক্লাসের প্যানেল খেলা (সর্বোচ্চ ৩০ মিনিট/সপ্তাহ)।',
          },
        ],
        deliveryMethod: 'এক পাতার ছাপা বাংলা খেলার পরিকল্পনা ও স্থানীয় খেলার বাক্স (দল B-তে পর্দা ০ মিনিট; দল C-তে দিনে ≤ ১০ মিনিট পুরো ক্লাসের প্যানেল)।',
        durationAndFrequency: '৬ মাস (২৪ সপ্তাহ, মার্চ–আগস্ট ২০২৭)। প্রতি কর্মদিবসে (রবি–বৃহঃ) ৩০–৪০ মিনিটের খেলার সময়।',
        primaryOutcome: 'নির্বাহী দক্ষতা ও আত্মনিয়ন্ত্রণ (HTKS — Head-Toes-Knees-Shoulders)।',
        secondaryOutcomes: ['DCCS', 'প্রাথমিক সাক্ষরতা (ধ্বনি, ছড়া)', 'প্রাথমিক গণনা ও পরিমাণ তুলনা', 'সৃজনশীলতা (TCT-DP)', 'আনন্দ স্কেল', 'খেলার মান ও অভিভাবকের মতামত'],
        measures: [
          'খেলার ছলে এককভাবে নেওয়া HTKS ও DCCS মূল্যায়ন (≤ ২০ মিনিট, কোনো গ্রেড নেই)',
          'প্রাথমিক EGRA/EGMA অংশ ও TCT-DP অঙ্কন (বেসলাইন, এন্ডলাইন)',
          'মাসে ২ বার Zosh ও সহকর্মীদের ৫টি বৈশিষ্ট্যের ওপর ভিত্তি করে শ্রেণিকক্ষ পর্যবেক্ষণ',
          'অভিভাবক পরিচিতি সভা, জরিপ এবং প্যানেল সময়ের লগ (দল C)',
        ],
        analysisApproach:
          'সেকশনভিত্তিক randomisation inference ও ৯৫% আস্থা সীমাসহ ইফেক্ট সাইজ; খেলার মান কীভাবে নির্বাহী দক্ষতা বাড়ায় তা বিশ্লেষণ।',
        researchQuestions: [
          'RQ2.1: এক পাতার পরিকল্পিত পর্দাহীন নির্দেশিত খেলা কি প্রচলিত রুটিনের চেয়ে আত্মনিয়ন্ত্রণ (HTKS) বাড়ায়?',
          'RQ2.2: খেলার মাধ্যমে কি প্রাথমিক পড়া ও গণনার ভিত্তি অক্ষুণ্ণ থাকে?',
          'RQ2.3: সংক্ষিপ্ত দলীয় প্যানেল খেলা কি বাড়তি কোনো সুফল যোগ করে?',
          'RQ2.4: দৈনিক সহজ পরিকল্পনা পেলে শিক্ষকেরা কি মানসম্মত খেলা পরিচালনা করতে পারেন?',
        ],
        aiDoes: [
          'বিশেষজ্ঞ-যাচাইকৃত নমুনা থেকে প্রতিদিনের এক পাতার বাংলা পরিকল্পনা তৈরি করে।',
          'স্থানীয় সহজলভ্য উপকরণ ও শিক্ষকের জন্য উন্মুক্ত প্রশ্ন প্রস্তাব করে।',
          'সপ্তাহের সাথে তাল মিলিয়ে খেলার জটিলতা ধীরে ধীরে বাড়ায়।',
        ],
        aiNever: [
          'প্রাক-প্রাথমিক শিশুদের একা পর্দায় ট্যাপ করার কোনো উপকরণ তৈরি করে না।',
          'শিশুদের নম্বর, গ্রেড বা স্থান দেয় না।',
          'দল C-তে দিনে ১০ মিনিটের বেশি প্যানেল চালায় না বা শিক্ষকের সিদ্ধান্ত অতিক্রম করে না।',
        ],
        risksAndMitigations: [
          { risk: 'বড় ক্লাসে কোলাহল বা বিশৃঙ্খলা', mitigation: 'স্টেশন ঘূর্ণন, সংকেত-গান, আগের দিন উপকরণ গোছানো ও মাসে ২ বার কোচিং সহায়তা।' },
          { risk: 'অভিভাবকেরা খেলাকে “পড়াশোনা নয়” মনে করলে', mitigation: 'শুরুতে অভিভাবক সভা ও প্রতি মাসে খেলার মাধ্যমে কী শেখা হলো তার সংক্ষিপ্ত নোট।' },
          { risk: '১ম শ্রেণির পরীক্ষার চাপে খেলা বাদ পড়া', mitigation: 'পরীক্ষার সপ্তাহে বিরতি ও প্রতিটি খেলায় স্পষ্ট সাক্ষরতা-গণনা লক্ষ্য যুক্ত রাখা।' },
        ],
        stopRules: 'ক্লাস বারবার বিশৃঙ্খল দেখালে, ১ম শ্রেণির শিক্ষকেরা পরীক্ষার প্রস্তুতির জন্য খেলা বন্ধ করলে, দিনে ১০ মিনিটের প্যানেল সীমা ভাঙলে বা প্রাথমিক গণনা-পঠনে অবনতি হলে পর্যালোচনা ও বিরতি।',
        teacherWorkload: 'পরিকল্পনা পড়া ও উপকরণ সাজাতে দিনে ~১০ মিনিট; ২ দিনের কর্মশালা, সাপ্তাহিক ২০ মিনিটের আলোচনা ও মাসে ২ বার পরামর্শমূলক পরিদর্শন।',
        implementationRequirements: 'শেয়ার্ড প্রিন্টার, প্রতি সেকশনের জন্য স্থানীয় উপকরণের একটি বাক্স, এবং কেবল দল C-এর জন্য শ্রেণিকক্ষ প্যানেল।',
      },
      {
        id: 'policy19',
        order: 4,
        number: 'নীতি ১৯',
        title: 'সৃজনশীলতা ও শিল্পকলা',
        tag: 'পিকাসো লক্ষ্য · আগে শিশু, এআই শুধু প্রশ্ন করে',
        icon: 'palette',
        tint: 'coral',
        policyAnchors:
          'জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.৬ মূল যোগ্যতা ৬ (নতুন উপায় ও সম্ভাবনা সৃষ্টি করে শৈল্পিকভাবে উপস্থাপন) ও যোগ্যতা ১; শিখন ক্ষেত্র ১০ (শিল্প ও সংস্কৃতি); শিক্ষানীতি ২০১০ লক্ষ্য ৫–৬, ২খ-২৬ ও অধ্যায় ২৬।',
        classesAndSubjects: '১ম–৫ম শ্রেণি · শিল্প ও সংস্কৃতি ক্লাস',
        proposalSummary:
          '“আগে শিশু, এআই শুধু প্রশ্ন করে”—এই কঠোর নীতিতে প্রথম সপ্তাহে শিশু এআই বা নমুনা ছাড়াই নিজের মৌলিক ধারণা আঁকে/তৈরি করে; দ্বিতীয় সপ্তাহে তার নিজের কাজের ওপর ভিত্তি করে ছাপা খোলা “যদি…” প্রশ্ন পেয়ে ভাবনাটি আরও প্রসারিত করে।',
        experimentArms: [
          {
            arm: 'দল A',
            name: 'প্রচলিত শিল্প ও সংস্কৃতি ক্লাস',
            assignment: 'সেকশনভিত্তিক নির্ধারণ',
            description: 'বর্তমানে যেভাবে শিল্প ও সংস্কৃতি ক্লাস হয় সেভাবেই পাঠদান।',
          },
          {
            arm: 'দল B',
            name: 'কাঠামোবদ্ধ সৃজনশীলতা চর্চা (সাধারণ প্রশ্ন)',
            assignment: 'কর্মসূচি-সেকশনের ভেতর শিশুভিত্তিক দৈবচয়ন',
            description: 'দুই-সপ্তাহব্যাপী ১২টি কাজ; দ্বিতীয় সপ্তাহে শিশু সাধারণ একটি ছাপা “যদি…” প্রশ্ন-কার্ড পায়।',
          },
          {
            arm: 'দল C',
            name: 'সৃজনশীলতা চর্চা + এআই “যদি…” প্রশ্ন',
            assignment: 'কর্মসূচি-সেকশনের ভেতর শিশুভিত্তিক দৈবচয়ন',
            description: 'একই ১২টি স্থানীয় কাজ; দ্বিতীয় সপ্তাহে শিশু নিজের প্রথম সপ্তাহের শিরোনাম ও আঁকা নিয়ে শিক্ষক-যাচাইকৃত ২–৩টি ব্যক্তিগত প্রশ্ন পায়।',
          },
        ],
        deliveryMethod: 'উভয় সপ্তাহেই কাগজের কাজের শিট; শিক্ষক প্রথম সপ্তাহের কাজ স্ক্যান করেন, এআই-এর প্রশ্ন যাচাই করে ছাপেন। শিশুদের পর্দা সময় ০ মিনিট।',
        durationAndFrequency: '২৪ সপ্তাহ (প্রতি দুই সপ্তাহে ১টি কাজ হিসেবে ১২টি কাজ, মার্চ–সেপ্টেম্বর ২০২৭)। সপ্তাহে ১টি ৪০ মিনিটের শিল্প ও সংস্কৃতি ক্লাস।',
        primaryOutcome: 'চিত্রভিত্তিক মৌলিকত্ব (TTCT-Figural বা TCT-DP — আগে Form A, পরে Form B, নিরপেক্ষ মূল্যায়নকারী)।',
        secondaryOutcomes: ['সাবলীলতা, নমনীয়তা ও সম্প্রসারণ', 'শিশুদের বিকল্প ব্যবহার (Alternate Uses)', 'শ্রেণি-পর্যায়ে ভাবনার বৈচিত্র্য (C বনাম B)', 'নিরপেক্ষ বিশেষজ্ঞ রেটিং (CAT)', 'প্রথম সপ্তাহের স্বাধীন মৌলিকত্ব'],
        measures: [
          'TTCT-Figural বা TCT-DP সমান্তরাল ফর্ম (বেসলাইন, এন্ডলাইন, রিটেনশন)',
          'প্রতিটি কাজে শ্রেণি-পর্যায়ে ভাবনার বৈচিত্র্য পরিমাপ (এআই ভাবনাকে একরকম করে ফেলে কি না)',
          'Consensual Assessment Technique: ৩+ নিরপেক্ষ বিচারকের মূল্যায়ন (লক্ষ্য ICC ≥ ০.৭০)',
          'ছবিনির্ভর আনন্দ ও সৃজনশীল আত্মবিশ্বাস স্কেল',
        ],
        analysisApproach:
          'B বনাম C তুলনায় সেকশন ফিক্সড ইফেক্টসহ শিশুভিত্তিক ANCOVA; ১২টি কাজে জোড়া বৈচিত্র্য তুলনা (non-inferiority পরীক্ষা); অন্ধ বিচারক স্কোরিং।',
        researchQuestions: [
          'RQ19.1: কাঠামোবদ্ধ সৃজনশীল চর্চা কি সাধারণ ক্লাসের চেয়ে মৌলিকত্ব বাড়ায়?',
          'RQ19.2: ব্যক্তিগত “যদি…” প্রশ্ন কি সাধারণ প্রশ্নের তুলনায় ভাবনার বিস্তার (elaboration) বাড়ায়?',
          'RQ19.3: এআই-এর প্রশ্ন কি শিশুদের ভাবনার বৈচিত্র্য কমিয়ে দেয় না (অ-হীনতা যাচাই)?',
          'RQ19.4: এআই-মুক্ত চূড়ান্ত পরীক্ষায় কি শিশুরা স্বাধীন মৌলিকত্ব ধরে রাখে?',
        ],
        aiDoes: [
          'শিশুর নিজের দেওয়া শিরোনাম ও স্ক্যান করা প্রথম সপ্তাহের কাজ পড়ে।',
          'সহজ বাংলায় ২–৩টি উন্মুক্ত প্রশ্ন লেখে (“যদি এটা… করতে পারত?”, “কে এটি ব্যবহার করবে?”)।',
          'প্রশ্নের ধরন বৈচিত্র্যময় রাখে (বিস্তার, দৃষ্টিভঙ্গি বদল, সংযোজন)।',
        ],
        aiNever: [
          'শিশুর আঁকা বা লেখার কোনো অংশ এঁকে, লিখে বা সম্পূর্ণ করে দেয় না।',
          'কোনো নির্দিষ্ট উত্তর বা ধারণা (“একটা ড্রাগন আঁকো”) চাপিয়ে দেয় না।',
          'শিশুর কাজকে ভালো-খারাপ বলে বিচার, নম্বর বা তুলনা করে না।',
        ],
        risksAndMitigations: [
          { risk: 'এআই সবার ভাবনাকে এক ছাঁচে ফেলে দিলে', mitigation: 'প্রথম সপ্তাহ সবসময় এআই-মুক্ত; প্রতিটি কাজে বৈচিত্র্য মাপা হয়; বৈচিত্র্য কমলে স্টপ-রুল।' },
          { risk: 'ছবি ভুল বুঝে প্রশ্ন করলে শিশুর মন খারাপ হওয়া', mitigation: 'প্রশ্ন শিশুর নিজের শিরোনামকে ধরে লেখা হয়; শিক্ষক ছাপার আগে সব প্রশ্ন দেখেন; প্রদর্শনীতে সবার কাজ দেখানো হয়।' },
        ],
        stopRules: 'মিডলাইনে যদি দেখা যায় দল C-তে ভাবনার বৈচিত্র্য বা প্রথম সপ্তাহের স্বাধীন মৌলিকত্ব দল B-এর তুলনায় নির্ধারিত সীমার নিচে নেমে গেছে, তবে দল C বন্ধ করা হবে।',
        teacherWorkload: 'প্রতি দুই সপ্তাহে ~১৫ মিনিট (প্রথম সপ্তাহের কাজ স্ক্যান, প্রশ্ন যাচাই ও ছাপা); অর্ধ-দিনের কর্মশালা।',
        implementationRequirements: 'শেয়ার্ড প্রিন্টার ও স্ক্যানার ফোন, কাজের কাগজ, সাধারণ আঁকার উপকরণ, কন্টেন্ট ফিল্টার, TTCT/TCT-DP লাইসেন্স ও নিরপেক্ষ বিচারক।',
      },
      {
        id: 'policy5',
        order: 5,
        number: 'নীতি ৫',
        title: 'অনুসন্ধানভিত্তিক শেখা (ভালো প্রশ্ন করতে শেখা)',
        tag: 'আইনস্টাইন লক্ষ্য · কাঠামোবদ্ধ প্রশ্ন-চর্চা',
        icon: 'question',
        tint: 'accent',
        policyAnchors:
          'জাতীয় শিক্ষাক্রম রূপরেখা ২০২১ §২.১৪ (অনুসন্ধানভিত্তিক শেখা; শিক্ষক সহায়ক ও সহ-শিক্ষার্থী; বাস্তব জীবনের সমস্যা) ও মূল যোগ্যতা ২ ও ৪; শিক্ষানীতি ২০১০ লক্ষ্য ১০, ২ক, ২খ-৩ ও অধ্যায় ২৬।',
        classesAndSubjects: '২য়–৫ম শ্রেণি · বিজ্ঞান বা বাংলাদেশ ও বিশ্বপরিচয় ক্লাস',
        proposalSummary:
          'স্থানীয় জীবনের বাস্তব ছবি ও প্রশ্ন-সূত্র ব্যবহার করে (“নৌকা ভাসে কিন্তু পাথর ডোবে কেন?”) শিশুদের ‘কেন’ ও ‘যদি’ প্রশ্ন তৈরি, বাছাই এবং হাতে-কলমে ছোট পরীক্ষায় যাচাই করার অভ্যাস গড়ে তোলে—শেষে শিক্ষক স্পষ্ট ব্যাখ্যা দেন।',
        experimentArms: [
          {
            arm: 'দল A',
            name: 'প্রচলিত বিজ্ঞান / বিশ্বপরিচয় ক্লাস',
            assignment: 'শ্রেণিভিত্তিক স্তরবিন্যাসসহ সেকশন দৈবচয়ন',
            description: 'নিয়মিত পাঠ্যক্রম অনুযায়ী ৪০ মিনিটের প্রচলিত পাঠদান।',
          },
          {
            arm: 'দল B',
            name: 'ক্লাসরুম প্যানেলে এআই প্রশ্ন-সহায়ক',
            assignment: 'সেকশনভিত্তিক দৈবচয়ন',
            description: 'শেয়ার্ড প্যানেলে ক্লাসের সব প্রশ্ন জমে; এআই খোলা/বদ্ধ প্রশ্ন চিহ্নিত করার প্রস্তাব দেয় যা শিশুরা যাচাই ও সংশোধন করে, এরপর হাতে-কলমে পরীক্ষা ও শিক্ষকের ব্যাখ্যা।',
          },
          {
            arm: 'দল C',
            name: 'কোয়েশ্চেন ওয়ান্ডার শিট (শুধু কাগজে)',
            assignment: 'সেকশনভিত্তিক দৈবচয়ন',
            description: 'প্যানেল ছাড়াই কাগজে একই প্রশ্ন-রুটিন; স্ক্যানের পর পরের সপ্তাহে শিশুরা ১ লাইনের উৎসাহ ও শ্রেণির “প্রশ্ন-দেয়াল”-এ স্থান পায়।',
          },
        ],
        deliveryMethod: 'দল B: শিক্ষকের নিয়ন্ত্রণে শেয়ার্ড ক্লাসরুম প্যানেল (~১০–১৫ মিনিট)। দল C: ছাপা ওয়ান্ডার শিট ও ফোন স্ক্যান (শিশুদের পর্দা সময় ০ মিনিট)।',
        durationAndFrequency: '২৪ সপ্তাহ (মার্চ–সেপ্টেম্বর ২০২৭)। বর্তমান পাঠ্যসূচির সাথে যুক্ত সাপ্তাহিক ১টি ৪০ মিনিটের সেশন।',
        primaryOutcome: 'শিশুদের প্রশ্নের মান (৩ মিনিটের একক বস্তু-পর্যবেক্ষণ কাজে লেভেল ২–৪ পর্যায়ের ব্যাখ্যামূলক ও পরীক্ষামূলক প্রশ্নের মান)।',
        secondaryOutcomes: ['প্রশ্নের সংখ্যা', 'কৌতূহল পরিমাপ', 'সাধারণ ক্লাসে শিশুর স্বতঃস্ফূর্ত প্রশ্ন (transfer)', 'বিজ্ঞানভিত্তিক যুক্তি', 'মৌলিকত্ব'],
        measures: [
          'অপরিচিত বস্তু দেখে ৩ মিনিটে প্রশ্ন করার একক পরীক্ষা (নিরপেক্ষ মানব-মূল্যায়নকারী, kappa ≥ ০.৭০)',
          'সাধারণ ক্লাসে প্রতি ৩০ মিনিটে শিশুর নিজ উদ্যোগে করা প্রশ্নের সংখ্যা গণনা (বেসলাইন, মিডলাইন, এন্ডলাইন)',
          'শ্রেণি-ভিত্তিক বিজ্ঞান যুক্তি প্রশ্ন ও আচরণগত কৌতূহল পরীক্ষা',
        ],
        analysisApproach:
          'সেকশনভিত্তিক randomisation inference ও ৯৫% আস্থা সীমাসহ ইফেক্ট সাইজ; নীতি ১৯-এর সাথে সমন্বয় প্রভাব (exploratory) যাচাই।',
        researchQuestions: [
          'RQ5.1: সাপ্তাহিক কাঠামোবদ্ধ প্রশ্ন-চর্চা কি শিশুদের প্রশ্নের মান ও গভীরতা বাড়ায়?',
          'RQ5.2: কাগজের ওয়ান্ডার শিট (দল C) কি প্যানেল সংস্করণের (দল B) সমান কার্যকর?',
          'RQ5.3: শিশুরা কি অন্য সাধারণ ক্লাসেও বেশি প্রশ্ন করতে শুরু করে?',
          'RQ5.4: প্রশ্ন করতে শেখা কি বিজ্ঞানভিত্তিক যুক্তি ও কৌতূহল বাড়ায়?',
        ],
        aiDoes: [
          'স্থানীয় ছবি প্রদর্শন করে ও প্যানেলে ক্লাসের প্রশ্নগুলো গুছিয়ে দেখায়।',
          '“খোলা” ও “বদ্ধ” প্রশ্নের প্রাথমিক ট্যাগ দেয় যাতে শিশুরা তা যাচাই ও সংশোধন করতে পারে।',
          '“কেন…?”, “যদি…?” কাঠামো ও “আমরা কীভাবে জানতে পারি?” প্রশ্ন সামনে আনে।',
        ],
        aiNever: [
          'মূল প্রশ্নের উত্তর বলে দেয় না (ক্লাস খুঁজে দেখে, শিক্ষক ব্যাখ্যা করেন)।',
          'ব্যক্তিগতভাবে শিশুদের সাথে চ্যাট করে না বা প্যানেলে একক শিশুর স্কোর দেখায় না।',
          'প্রশংসার জন্য একজন “সেরা” শিশু বাছাই করে না বা শিক্ষকের দেখা ছাড়া ফিডব্যাক পাঠায় না।',
        ],
        risksAndMitigations: [
          { risk: 'কয়েকজন চটপটে শিশু পুরো ক্লাসে প্রাধান্য বিস্তার করলে', mitigation: 'জোড়ায় আলোচনা (“আগে বন্ধুকে জিজ্ঞেস করো”), পালাক্রমে সুযোগ ও দল C-তে একক কাগজ।' },
          { risk: 'অপ্রত্যাশিত প্রশ্নে শিক্ষকের অস্বস্তি', mitigation: 'সহ-শিক্ষার্থী হিসেবে প্রশিক্ষণ (“খুব সুন্দর প্রশ্ন—চলো একসাথে খুঁজে দেখি”)।' },
          { risk: 'প্রশ্ন-দেয়াল প্রতিযোগিতায় রূপ নিলে', mitigation: 'বিজয়ী ঘোষণা ছাড়া পালাক্রমে অনেক শিশুর প্রশ্ন প্রদর্শন।' },
        ],
        stopRules: 'কয়েকজন শিক্ষার্থী একচেটিয়া কথা বললে, শিক্ষকেরা হাতে-কলমে পরীক্ষা ও ব্যাখ্যার ধাপ বাদ দিলে বা সেশন হার ৮০%-এর নিচে নামলে সংশোধন বা বিরতি।',
        teacherWorkload: 'হাতে-কলমে পরীক্ষার উপকরণ সাজাতে সপ্তাহে ~১০ মিনিট; দল C স্ক্যানিং সপ্তাহে ~৫ মিনিট; অর্ধ-দিনের ব্যবহারিক কর্মশালা।',
        implementationRequirements: 'পাঠ্যসূচি-সংযুক্ত ২৪টি স্থানীয় ছবি/ভিডিও উদ্দীপক, শেয়ার্ড ক্লাসরুম প্যানেল (দল B) এবং প্রিন্টার ও স্ক্যানার ফোন (দল C)।',
      },
    ],
  },
  evaluation: {
    eyebrow: 'গবেষণা পদ্ধতি ও ২০২৭–২০২৮ সময়সূচি',
    title: 'পাইলট যেভাবে স্বচ্ছভাবে মূল্যায়ন করা হবে',
    subtitle:
      'আইডিয়াল কিন্ডারগার্টেন স্কুলে এই পাইলট ২০২৭ সালে শুরু হবে—তাই এখানে কোনো অতীত ফলাফল দাবি করা হচ্ছে না। প্রতিটি নীতি নিরপেক্ষ মূল্যায়নকারী ও সম-সময় তুলনা দলের মাধ্যমে যাচাই করা হবে।',
    designHighlights: [
      {
        title: 'সম-সময় তুলনা দল ও ওয়েট-লিস্ট নীতি',
        text: 'তুলনা দল (দল A) ঠিক একই মিনিট প্রচলিত নিয়মে পাঠদান পায়, যাতে বাড়তি সময়ের কারণে ফলাফল বিভ্রান্ত না হয়। চূড়ান্ত স্থায়িত্ব পরীক্ষার পর তুলনা দলগুলোকেও সবচেয়ে কার্যকর পদ্ধতিটি দেওয়া হবে।',
      },
      {
        title: 'অন্ধ মূল্যায়নকারী ও প্রি-রেজিস্ট্রেশন',
        text: 'কোন শিশু কোন দলে আছে তা না জেনে প্রশিক্ষিত স্বাধীন মূল্যায়নকারীরা পরীক্ষা নেবেন। বেসলাইন তথ্য বিশ্লেষণের আগেই গবেষণা অনুমান ও মূল ফলাফল নিবন্ধিত করা হবে।',
      },
      {
        title: 'শিশু-পর্যায় বনাম সেকশন-পর্যায় নকশা',
        text: 'প্রতিটি নীতি আলাদা ক্লাস সময়ে চলবে (ফ্যাক্টরিয়াল নকশা)। একক বিদ্যালয়ে শিশু-পর্যায়ের তুলনা (নীতি ১, নীতি ৮ B বনাম C, নীতি ১৯ B বনাম C) সবচেয়ে বেশি পরিসংখ্যানগত শক্তি দেয়; সেকশন-পর্যায়ের পরীক্ষা (নীতি ২ ও ৫) সম্ভাব্যতা ও ইফেক্ট-সাইজ ধারণা দেবে।',
      },
    ],
    wavesTitle: '২০২৭–২০২৮ মূল্যায়ন ধাপসমূহ (নীতি-ভিত্তিক সময়সূচির পার্থক্যসহ)',
    waves: [
      {
        wave: '১. শুরুর মূল্যায়ন (Baseline)',
        timing: 'মধ্য জানুয়ারি – প্রারম্ভিক ফেব্রুয়ারি ২০২৭',
        perPolicyNote: 'সব ৫টি নীতি (রমজান/ঈদ ছুটির আগেই)',
        scope: 'পূর্ণ পরীক্ষা, শ্রেণিকক্ষ পর্যবেক্ষণ, শিক্ষক ও অভিভাবক জরিপ; সংক্ষিপ্ত বিরতিসহ আসন (প্রাক-প্রাথমিক ≤ ২০ মি., ১ম–২য় ≤ ৩০ মি., ৩য়–৫ম ≤ ৪০ মি.)।',
      },
      {
        wave: '২. মধ্যবর্তী যাচাই (Midline)',
        timing: 'জুন – জুলাই ২০২৭',
        perPolicyNote: 'চলমান নীতিসমূহ (মান ও নিরাপত্তা যাচাই)',
        scope: 'সংক্ষিপ্ত পরীক্ষা (নীতি ১ ও ৮), পরীক্ষার উদ্বেগ যাচাই, খেলার মান পর্যবেক্ষণ, নীতি ১৯-এ ভাবনার বৈচিত্র্য পরীক্ষা এবং শিক্ষকের কাজের চাপ পর্যালোচনা।',
      },
      {
        wave: '৩. শেষ মূল্যায়ন (Endline)',
        timing: 'সেপ্টে–অক্টো ২০২৭ (নীতি ২, ১৯, ৫) · নভে ২০২৭ (নীতি ১, ৮)',
        perPolicyNote: '৬ মাস / ২৪ সপ্তাহ বনাম পূর্ণ-বছর নকশা অনুযায়ী আলাদা সময়',
        scope: 'স্কুলের টার্ম পরীক্ষার বাইরে অন্ধ মূল্যায়নকারীদের মাধ্যমে পূর্ণ ফলাফল পরিমাপ।',
      },
      {
        wave: '৪. স্থায়িত্ব যাচাই ও ওয়েট-লিস্ট প্রদান',
        timing: 'ডিসে ২০২৭ (নীতি ২) · জানু ২০২৮ (নীতি ১৯, ৫) · ফেব্রু ২০২৮ (নীতি ১, ৮)',
        perPolicyNote: 'নীতি-ভিত্তিক ৩ মাস পর ফলো-আপ; মার্চ ২০২৮ থেকে ওয়েট-লিস্ট প্যাকেজ (নৈতিকতা কমিটির অনুমোদন সাপেক্ষে)',
        scope: 'শেখা দীর্ঘমেয়াদে টিকে থাকে কি না যাচাই, এরপর তুলনা দলগুলোতেও সফল পদ্ধতি চালু করা।',
      },
    ],
    waitlistNote:
      'ওয়েট-লিস্ট স্বচ্ছতা: কোনো শিশুকে স্থায়ীভাবে উপকারী পদ্ধতি থেকে বঞ্চিত রাখা হবে না। গবেষণার বছরে তুলনা দল প্রচলিতভাবে পড়বে এবং পরে সবচেয়ে কার্যকর প্যাকেজটি পাবে।',
    participantsRoll: null,
    participantsPendingNote:
      '২০২৭ শিক্ষাবর্ষে আইডিয়াল কিন্ডারগার্টেন স্কুলের শ্রেণি ও শিক্ষার্থী সংখ্যা চূড়ান্ত হলে অংশগ্রহণকারী সেকশন ও শিশুর সংখ্যা এখানে যুক্ত হবে (TODO(research))।',
  },
  governance: {
    eyebrow: 'শিশু সুরক্ষা, সম্মতি ও এআই নীতিমালা',
    title: 'প্রতিটি শিশুর নিরাপত্তায় আপসহীন সীমানা',
    subtitle:
      'এই কর্মসূচি পাইলট নকশার কঠোর নৈতিক বিধি এবং শিশু-বান্ধব আন্তর্জাতিক এআই নির্দেশিকার (UNESCO 2023; UNICEF 2021) ওপর ভিত্তি করে পরিচালিত হয়।',
    safeguards: [
      {
        icon: 'heart',
        title: 'অভিভাবকের সচেতন সম্মতি ও স্বেচ্ছায় অংশগ্রহণ',
        points: [
          'স্কুলে সাধারণ ভর্তি বা উপস্থিতিকে কখনোই গবেষণায় স্বয়ংক্রিয় সম্মতি হিসেবে ধরা হয় না।',
          'প্রতিটি পরীক্ষার জন্য এক পাতার সহজ সারসংক্ষেপ দিয়ে অভিভাবকের লিখিত অনুমতি নেওয়া হয়।',
          'প্রতিদিন শিশুর সম্মতি ও স্বস্তিকে সম্মান করা হয়; যেকোনো সময় তথ্য সংগ্রহ থেকে সরে দাঁড়ানো যায়।',
        ],
      },
      {
        icon: 'lock',
        title: 'তথ্যের গোপনীয়তা ও মডেল প্রশিক্ষণ নিষেধাজ্ঞা',
        points: [
          'কাগজ ও স্ক্যানে শিশুর নাম থাকে না; ছদ্মনামকৃত আইডি ব্যবহৃত হয় এবং নামের তালিকা আলাদাভাবে সংরক্ষিত থাকে।',
          'আলাদা ও সুস্পষ্ট লিখিত অনুমতি ছাড়া শিশুদের আঁকা, প্রশ্ন বা উত্তর কোনো এআই মডেল প্রশিক্ষণে ব্যবহৃত হয় না।',
          'বেসলাইন শুরুর আগেই এথিক্স কমিটি তৃতীয় পক্ষের এআই ডেটা প্রবাহ ও সংরক্ষণ-নিষেধাজ্ঞা অনুমোদন করবে।',
        ],
      },
      {
        icon: 'school',
        title: 'শিক্ষকের পূর্ণ কর্তৃত্ব ও তকমাহীন পরিবেশ',
        points: [
          'এআই-এর খসড়া করা প্রতিটি প্রশ্ন, ইঙ্গিত বা নোট শিশুর কাছে পৌঁছানোর আগে শিক্ষক অবশ্যই যাচাই করেন।',
          'এআই কখনো নম্বর, র‍্যাংক, শাস্তি বা বাদ দেওয়া নির্ধারণ করে না; ড্যাশবোর্ড শিক্ষক মূল্যায়নের জন্য ব্যবহৃত হয় না।',
          'পড়া বা লেখায় দুর্বলতার কারণে কোনো শিশু বাদ পড়বে না—অডিও, ছবি ও শিক্ষকের লেখার সহায়তা রয়েছে।',
        ],
      },
    ],
    screenBudgetTitle: 'শিশুপ্রতি সাপ্তাহিক পর্দার সময়সীমা',
    screenBudgetSubtitle:
      'পাঁচটি নীতির মধ্যে তিনটিতে শিশুদের কোনো পর্দার ব্যবহার নেই। যেগুলোতে পর্দা আছে, সেখানে প্ল্যাটফর্ম কঠোর সাপ্তাহিক সীমা বজায় রাখে এবং শিশুদের ব্যক্তিগত স্মার্টফোনের প্রয়োজন হয় না।',
    screenBudgetRows: [
      { experiment: 'নীতি ৮ ও ১৯ (সব দল), নীতি ১ দল C, নীতি ২ দল B, নীতি ৫ দল C', deviceType: 'শিশুদের পর্দা নেই (শিক্ষক অফলাইনে কাগজ স্ক্যান করেন)', weeklyBudget: '০ মিনিট / সপ্তাহ' },
      { experiment: 'নীতি ১, দল B (শুধু ২য়–৫ম শ্রেণি)', deviceType: 'কিয়স্ক মোডে স্কুল ট্যাবলেট (শিক্ষকের উপস্থিতিতে)', weeklyBudget: 'সর্বোচ্চ ৪৫ মি. / সপ্তাহ (৩ × ১৫ মি.)' },
      { experiment: 'নীতি ২, দল C (প্রাক-প্রাথমিক ও ১ম শ্রেণি)', deviceType: 'পুরো ক্লাসের শেয়ার্ড প্যানেল (সামাজিক খেলা)', weeklyBudget: 'সর্বোচ্চ ৩০ মি. / সপ্তাহ (দিনে ≤ ১০ মি.)' },
      { experiment: 'নীতি ৫, দল B (২য়–৫ম শ্রেণি)', deviceType: 'প্রশ্ন-সংগঠনের বোর্ড হিসেবে শেয়ার্ড প্যানেল', weeklyBudget: '~১০–১৫ মি. / সপ্তাহ সক্রিয় দেখা' },
    ],
    limitationsTitle: 'সৎ সীমাবদ্ধতা ও বাস্তবায়ন ঝুঁকি',
    limitations: [
      {
        title: 'একক বিদ্যালয়ে সেকশন-পর্যায়ের পরিসংখ্যানগত সীমাবদ্ধতা',
        text: 'নীতি ২ ও ৫-এর মতো পুরো ক্লাসের পদ্ধতিতে একক বিদ্যালয় থেকে সম্ভাব্যতা ও প্রাথমিক ইফেক্ট-সাইজ জানা যাবে; নিশ্চিতকরণের জন্য পরবর্তীতে সহযোগী বিদ্যালয় প্রয়োজন হবে।',
      },
      {
        title: 'বাংলা হাতের লেখা স্ক্যানিং যাচাই',
        text: 'শুধু যেসব বন্ধ প্রশ্নে মানব-মূল্যায়নকারীর সাথে weighted kappa ≥ ০.৮০ অর্জিত হবে সেখানেই স্বয়ংক্রিয় স্কোরিং চালু থাকবে; বাকি সব শিক্ষক যাচাই করবেন।',
      },
      {
        title: 'সময়সূচি ও কারিগরি বিকল্প ব্যবস্থা',
        text: 'রমজান, ঈদ ও টার্ম পরীক্ষার সপ্তাহ বাদ রেখে সময়সূচি সাজানো হয়েছে; পাশাপাশি ১০% অতিরিক্ত ট্যাবলেট, অফলাইন মোড ও কাগজের বিকল্প রাখা হয়েছে।',
      },
      {
        title: 'ফলাফলের আগে কোনো দাবি নয়',
        text: '২০২৭–২০২৮ সালের অন্ধ-মূল্যায়নকৃত ফলাফল বিশ্লেষণের আগে কোনো কার্যকারিতার দাবি করা হবে না।',
      },
    ],
  },
  references: {
    eyebrow: 'যাচাইকৃত তথ্যসূত্র',
    title: 'গবেষণা ও শিক্ষানীতির গ্রন্থপঞ্জি',
    subtitle: 'পাঁচটি পাইলট নকশার ভিত্তি হিসেবে ব্যবহৃত আন্তর্জাতিক গবেষণা ও জাতীয় শিক্ষানীতিসমূহ।',
    groups: [
      {
        id: 'policy-docs',
        title: 'জাতীয় শিক্ষানীতি ও পাঠ্যক্রম (বাংলাদেশ)',
        items: [
          'জাতীয় শিক্ষানীতি ২০১০ — লক্ষ্য ১০ (মুখস্থবিদ্যা নিরুৎসাহিত করা ও কৌতূহল জাগানো), লক্ষ্য ১২ (আইসিটি), অধ্যায় ২ক, ২খ উদ্দেশ্য ৩ ও ২৬, অধ্যায় ২১ কৌশল ৪, অধ্যায় ২৬।',
          'জাতীয় শিক্ষাক্রম রূপরেখা (NCF) ২০২১ — §১.১, §২.৬ মূল যোগ্যতা ১, ২, ৪, ৬; শিখন ক্ষেত্র ১০ (শিল্প ও সংস্কৃতি); §২.১৩–২.১৬।',
          'PEDP5 (২০২৬–২০৩১) প্রযুক্তিভিত্তিক পাঠদান ও ২০২৬ NCCC ধারাবাহিক মূল্যায়ন বিধি (১ম–২য় শ্রেণিতে ৫০%, ৩য়–৫ম শ্রেণিতে ৩০%)।',
          'প্রাথমিক শিক্ষা অধিদপ্তর — জাতীয় শিক্ষার্থী মূল্যায়ন (NSA) ২০২২ (পাইলট নকশা §৪.৩-এ উদ্ধৃত)।',
        ],
      },
      {
        id: 'ref-p8',
        title: 'নীতি ৮: তাৎক্ষণিক মূল্যায়ন ও ফিডব্যাক',
        items: [
          'Black, P., & Wiliam, D. (1998). Assessment and classroom learning. Assessment in Education, 5(1), 7–74.',
          'Wiliam, D. (2011). Embedded Formative Assessment. Solution Tree Press.',
          'Hattie, J., & Timperley, H. (2007). The power of feedback. Review of Educational Research, 77(1), 81–112.',
          'Kluger, A. N., & DeNisi, A. (1996). Feedback interventions on performance. Psychological Bulletin, 119(2), 254–284.',
          'Butler, R. (1988). Task-involving vs ego-involving evaluation. British Journal of Educational Psychology, 58(1), 1–14.',
          'Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17(3), 249–255.',
          'Duflo, E., Dupas, P., & Kremer, M. (2011). Tracking in Kenya. American Economic Review, 101(5), 1739–1774.',
        ],
      },
      {
        id: 'ref-p1',
        title: 'নীতি ১: ব্যক্তিগত মাপে শেখা ও এডটেক',
        items: [
          'Muralidharan, K., Singh, A., & Ganimian, A. J. (2019). Disrupting education? Mindspark in India. American Economic Review, 109(4), 1426–1460.',
          'Banerjee, A. V., Cole, S., Duflo, E., & Linden, L. (2007). Remedying education in India. Quarterly Journal of Economics, 122(3), 1235–1264.',
          'Bloom, B. S. (1984). The 2 sigma problem. Educational Researcher, 13(6), 4–16.',
          'Ma, W., Adesope, O. O., Nesbit, J. C., & Liu, Q. (2014). Intelligent tutoring systems meta-analysis. Journal of Educational Psychology, 106(4), 901–918.',
          'Escueta, M., Nickow, A. J., Oreopoulos, P., & Quan, V. (2020). Upgrading education with technology. Journal of Economic Literature, 58(4), 897–996.',
          'Rodriguez-Segura, D. (2022). EdTech in developing countries. World Bank Research Observer, 37(2), 171–203.',
          'Bastani, H., Bastani, O., Sungu, A., et al. (2025). Generative AI without guardrails can harm learning. PNAS.',
        ],
      },
      {
        id: 'ref-p2',
        title: 'নীতি ২: নির্দেশিত খেলা ও প্রারম্ভিক শৈশব',
        items: [
          'Weisberg, D. S., Hirsh-Pasek, K., & Golinkoff, R. M. (2013). Guided play. Mind, Brain, and Education, 7(2), 104–112.',
          'Skene, K., O’Farrelly, C. M., Byrne, E. M., et al. (2022). Guided play meta-analysis. Child Development, 93(4), 1162–1180.',
          'Fisher, K. R., Hirsh-Pasek, K., Newcombe, N., & Golinkoff, R. M. (2013). Taking shape through guided play. Child Development, 84(6), 1872–1878.',
          'Zosh, J. M., et al. (2017). Learning through Play: A Review of the Evidence. LEGO Foundation.',
          'Diamond, A., Barnett, W. S., Thomas, J., & Munro, S. (2007). Preschool cognitive control. Science, 318(5855), 1387–1388.',
          'Aboud, F. E., & Hossain, K. (2011). Preprimary school impact in Bangladesh. Early Childhood Research Quarterly, 26(2), 237–246.',
          'World Health Organization (2019). Guidelines on Physical Activity, Sedentary Behaviour and Sleep for Children under 5 Years of Age.',
        ],
      },
      {
        id: 'ref-p19',
        title: 'নীতি ১৯: সৃজনশীলতা ও শিল্পকলা',
        items: [
          'Scott, G., Leritz, L. E., & Mumford, M. D. (2004). Effectiveness of creativity training. Creativity Research Journal, 16(4), 361–388.',
          'Kim, K. H. (2011). The creativity crisis. Creativity Research Journal, 23(4), 285–295.',
          'Beghetto, R. A., & Kaufman, J. C. (2007). "Mini-c" creativity. Psychology of Aesthetics, Creativity, and the Arts, 1(2), 73–79.',
          'Doshi, A. R., & Hauser, O. P. (2024). Generative AI and collective diversity. Science Advances, 10(28).',
          'Amabile, T. M. (1982). Consensual assessment technique. Journal of Personality and Social Psychology, 43(5), 997–1013.',
        ],
      },
      {
        id: 'ref-p5',
        title: 'নীতি ৫: অনুসন্ধান, প্রশ্ন ও কৌতূহল',
        items: [
          'Chouinard, M. M. (2007). Children’s questions. Monographs of the Society for Research in Child Development, 72(1).',
          'Graesser, A. C., & Person, N. K. (1994). Question asking during tutoring. American Educational Research Journal, 31(1), 104–137.',
          'King, A. (1994). Teaching children how to question and explain. American Educational Research Journal, 31(2), 338–368.',
          'Rothstein, D., & Santana, L. (2011). Make Just One Change: Teach Students to Ask Their Own Questions. Harvard Education Press.',
          'Jirout, J., & Klahr, D. (2012). Children’s scientific curiosity. Developmental Review, 32(2), 125–160.',
          'Engel, S. (2011). Curiosity in schools. Harvard Educational Review, 81(4), 625–645.',
          'Gruber, M. J., Gelman, B. D., & Ranganath, C. (2014). Curiosity and hippocampal learning. Neuron, 84(2), 486–496.',
          'Kirschner, P. A., Sweller, J., & Clark, R. E. (2006). Why minimal guidance does not work. Educational Psychologist, 41(2), 75–86.',
        ],
      },
      {
        id: 'ref-tools',
        title: 'পরিমাপক যন্ত্র ও শিশুদের জন্য এআই নীতিমালা',
        items: [
          'McClelland, M. M., et al. (2014). Head-toes-knees-shoulders task. Frontiers in Psychology, 5, 599.',
          'Zelazo, P. D. (2006). Dimensional Change Card Sort (DCCS). Nature Protocols, 1(1), 297–301.',
          'RTI International. Early Grade Reading Assessment (EGRA) & Early Grade Mathematics Assessment (EGMA).',
          'Raven (CPM); Torrance (TTCT-Figural); Urban & Jellen (TCT-DP).',
          'UNESCO (2023). Guidance for Generative AI in Education and Research.',
          'UNICEF (2021). Policy Guidance on AI for Children.',
        ],
      },
    ],
  },
  outlineSection: {
    eyebrow: 'অভিভাবক উপস্থাপনা (৯টি স্লাইড)',
    title: 'যেকোনো স্লাইডে সরাসরি যান',
    subtitle: 'শুরু থেকে অভিভাবক উপস্থাপনা দেখুন, অথবা সরাসরি নির্দিষ্ট স্লাইড খুলুন।',
    slideLabel: 'স্লাইড {n}',
  },
}

export const researchData: Record<Lang, ResearchPageData> = { en, bn }

