// Question banks for the 2-minute activity, one per class (12–15 items each, English + Bangla).
// Each item is tagged with a skill. The expected answer is always option "a"; options are
// shuffled per session. Use emoji supported by older Android phones (Emoji 12 or earlier).
//
// To add a question: copy a line in the right class, give it a new unique id, set the skill,
// and write the prompt in both languages.
import type { Bi } from '../../../shared/i18n'
import type { Skill } from '../../../shared/skills'
import type { Option, Question, QuestionBank } from './types'

const b = (en: string, bn: string): Bi => ({ en, bn })
const e = (id: string, emoji: string): Option => ({ id, emoji })
const n = (id: string, num: number): Option => ({ id, num })
const tx = (id: string, en: string, bn: string, emoji?: string): Option => ({ id, text: { en, bn }, emoji })

type Extra = Pick<Question, 'visual' | 'passage' | 'memorize'>

function q(id: string, skill: Skill, prompt: Bi, options: Question['options'], extra: Extra = {}): Question {
  return { id, skill, prompt, options, answer: 'a', ...extra }
}

const SAME = b('Find the same one', 'একই রকমটি খুঁজে বের করো')
const NEXT = b('What comes next?', 'এরপর কোনটি?')
const NEXT_NUM = b('What comes next?', 'এরপর কোন সংখ্যা?')
const DIFFERENT = b('Which one is different?', 'কোনটি আলাদা?')
const MISSING = b('Which one is missing?', 'কোনটি নেই?')
const MATCH_WORD = b('Which word matches the picture?', 'ছবির সাথে কোন শব্দ মেলে?')
const TIME = b('What time is it?', 'এখন কয়টা বাজে?')

const MINA = b(
  "Mina wakes up at 6 o'clock. She drinks a glass of milk and walks to school with her brother. In class, she loves drawing.",
  'মিনা সকাল ৬টায় ঘুম থেকে ওঠে। সে এক গ্লাস দুধ খায় এবং ভাইয়ের সাথে হেঁটে স্কুলে যায়। ক্লাসে সে ছবি আঁকতে ভালোবাসে।',
)

export const QUESTION_BANK: QuestionBank = {
  // Play (about 3–4 years): picture-only, 2–3 big answers.
  play: [
    q('play-01', 'colorsShapes', b('Which one is red?', 'কোনটি লাল?'), [e('a', '🍎'), e('b', '🍌'), e('c', '🥦')], { visual: '🔴' }),
    q('play-02', 'colorsShapes', b('Which one is yellow?', 'কোনটি হলুদ?'), [e('a', '🍌'), e('b', '🍇'), e('c', '🥦')], { visual: '🟡' }),
    q('play-03', 'logic', SAME, [e('a', '🐶'), e('b', '🐱'), e('c', '🐰')], { visual: '🐶' }),
    q('play-04', 'logic', SAME, [e('a', '🚗'), e('b', '🚌'), e('c', '🚲')], { visual: '🚗' }),
    q('play-05', 'colorsShapes', b('Which one is big?', 'কোনটি বড়?'), [e('a', '🐘'), e('b', '🐭')]),
    q('play-06', 'colorsShapes', b('Which one is small?', 'কোনটি ছোট?'), [e('a', '🐜'), e('b', '🦒')]),
    q('play-07', 'science', b('Which one lives in water?', 'কোনটি পানিতে থাকে?'), [e('a', '🐟'), e('b', '🐈'), e('c', '🐓')], { visual: '💧' }),
    q('play-08', 'science', b('Which one can fly?', 'কোনটি উড়তে পারে?'), [e('a', '🐦'), e('b', '🐄'), e('c', '🐢')], { visual: '☁️' }),
    q('play-09', 'generalKnowledge', b('Which one is a fruit?', 'কোনটি ফল?'), [e('a', '🍎'), e('b', '🚗'), e('c', '👟')]),
    q('play-10', 'science', b('What do we see with?', 'আমরা কী দিয়ে দেখি?'), [e('a', '👀'), e('b', '👂'), e('c', '👃')]),
    q('play-11', 'science', b('What do we hear with?', 'আমরা কী দিয়ে শুনি?'), [e('a', '👂'), e('b', '👄'), e('c', '✋')]),
    q('play-12', 'memory', MISSING, [e('a', '🐶'), e('b', '🚗'), e('c', '🌙')], { memorize: ['🍎', '🐶', '⭐'], visual: '🍎 ⭐' }),
    q('play-13', 'math', b('How many?', 'কয়টি?'), [n('a', 2), n('b', 1), n('c', 3)], { visual: '⭐⭐' }),
    q('play-14', 'colorsShapes', b('Which one is round?', 'কোনটি গোল?'), [e('a', '🔵'), e('b', '🔺'), e('c', '🟩')]),
  ],

  // Nursery (about 4–5 years): mostly pictures.
  nursery: [
    q('nur-01', 'math', b('How many apples?', 'কয়টি আপেল?'), [n('a', 5), n('b', 4), n('c', 6)], { visual: '🍎🍎🍎🍎🍎' }),
    q('nur-02', 'math', b('How many stars?', 'কয়টি তারা?'), [n('a', 7), n('b', 6), n('c', 8)], { visual: '⭐⭐⭐⭐⭐⭐⭐' }),
    q('nur-03', 'math', b('Which has more?', 'কোনটিতে বেশি?'), [e('a', '🍬🍬🍬🍬'), e('b', '🍬🍬')]),
    q('nur-04', 'colorsShapes', b('Which one is a triangle?', 'কোনটি ত্রিভুজ?'), [e('a', '🔺'), e('b', '🔵'), e('c', '🟦')]),
    q('nur-05', 'colorsShapes', b('Which one is a square?', 'কোনটি বর্গ?'), [e('a', '🟥'), e('b', '🔴'), e('c', '🔻')]),
    q('nur-06', 'logic', DIFFERENT, [e('a', '🐱'), e('b', '🐶'), e('c', '🐶'), e('d', '🐶')]),
    q('nur-07', 'logic', DIFFERENT, [e('a', '🚗'), e('b', '🍎'), e('c', '🍌'), e('d', '🍇')]),
    q('nur-08', 'logic', NEXT, [e('a', '🔵'), e('b', '🔴'), e('c', '🟢')], { visual: '🔴🔵🔴🔵🔴' }),
    q('nur-09', 'logic', NEXT, [e('a', '⭐'), e('b', '🌙'), e('c', '☀️')], { visual: '⭐🌙⭐🌙' }),
    q(
      'nur-10',
      'language',
      b('Which one starts with A?', "কোনটি 'আ' দিয়ে শুরু?"),
      { en: [e('a', '🍎'), e('b', '🐶'), e('c', '🚗')], bn: [e('a', '🥭'), e('b', '🐶'), e('c', '🚗')] },
      { visual: b('A', 'আ') },
    ),
    q('nur-11', 'language', b('Which one starts with B?', "কোনটি 'ক' দিয়ে শুরু?"), [e('a', '🍌'), e('b', '🐱'), e('c', '🥚')], {
      visual: b('B', 'ক'),
    }),
    q(
      'nur-12',
      'language',
      b('Which one starts with C?', "কোনটি 'ম' দিয়ে শুরু?"),
      { en: [e('a', '🐱'), e('b', '🐟'), e('c', '🍎')], bn: [e('a', '🐟'), e('b', '🐱'), e('c', '🍎')] },
      { visual: b('C', 'ম') },
    ),
    q('nur-13', 'memory', MISSING, [e('a', '⚽'), e('b', '🎈'), e('c', '🐟')], { memorize: ['🐱', '🌸', '⚽', '🍌'], visual: '🐱 🌸 🍌' }),
    q('nur-14', 'science', b('Which one is hot?', 'কোনটি গরম?'), [e('a', '🔥'), e('b', '⛄'), e('c', '🍦')]),
  ],

  // Class 1 (about 6 years)
  class1: [
    q('c1-01', 'math', b('Add them up', 'যোগ করো'), [n('a', 7), n('b', 6), n('c', 8)], { visual: '3 + 4 = ?' }),
    q('c1-02', 'math', b('Take away', 'বিয়োগ করো'), [n('a', 6), n('b', 5), n('c', 7)], { visual: '9 − 3 = ?' }),
    q('c1-03', 'math', b('How many balls?', 'কয়টি বল?'), [n('a', 12), n('b', 11), n('c', 13)], { visual: '⚽⚽⚽⚽⚽⚽ ⚽⚽⚽⚽⚽⚽' }),
    q('c1-04', 'math', NEXT_NUM, [n('a', 16), n('b', 17), n('c', 14)], { visual: '13, 14, 15, ?' }),
    q('c1-05', 'math', b('How many apples in all?', 'মোট কয়টি আপেল?'), [n('a', 5), n('b', 4), n('c', 6)], { visual: '🍎🍎🍎 + 🍎🍎' }),
    q('c1-06', 'colorsShapes', b('How many sides does a triangle have?', 'ত্রিভুজের কয়টি বাহু?'), [n('a', 3), n('b', 2), n('c', 4)], {
      visual: '🔺',
    }),
    q('c1-07', 'logic', NEXT_NUM, [n('a', 3), n('b', 1), n('c', 4)], { visual: '1, 2, 3, 1, 2, ?' }),
    q('c1-08', 'logic', NEXT, [e('a', '🟥'), e('b', '🟦'), e('c', '🟩')], { visual: '🟥🟥🟦🟥🟥🟦🟥' }),
    q('c1-09', 'language', MATCH_WORD, [tx('a', 'cat', 'বিড়াল'), tx('b', 'dog', 'কুকুর'), tx('c', 'cup', 'বালিশ')], { visual: '🐱' }),
    q('c1-10', 'language', b('Which letter comes next?', 'এরপর কোন বর্ণ?'), [tx('a', 'C', 'ই'), tx('b', 'D', 'উ'), tx('c', 'E', 'এ')], {
      visual: b('A  B  ?', 'অ  আ  ?'),
    }),
    q('c1-11', 'logic', b('Which one does not belong?', 'কোনটি দলে মেলে না?'), [e('a', '🥕'), e('b', '🍎'), e('c', '🍌'), e('d', '🍇')]),
    q(
      'c1-12',
      'language',
      b('Which word starts with "s"?', "কোন শব্দটি 'ম' দিয়ে শুরু?"),
      [tx('a', 'sun', 'মাছ'), tx('b', 'moon', 'বই'), tx('c', 'cup', 'ফুল')],
    ),
    q('c1-13', 'science', b('Which one is a plant?', 'কোনটি উদ্ভিদ?'), [e('a', '🌳'), e('b', '🐄'), e('c', '🚗')]),
    q('c1-14', 'memory', MISSING, [e('a', '☀️'), e('b', '🌈'), e('c', '⚡')], { memorize: ['🌙', '⭐', '☀️', '☁️'], visual: '🌙 ⭐ ☁️' }),
  ],

  // Class 2 (about 7 years)
  class2: [
    q('c2-01', 'math', b('Add', 'যোগ করো'), [n('a', 37), n('b', 36), n('c', 47)], { visual: '23 + 14 = ?' }),
    q('c2-02', 'math', b('Subtract', 'বিয়োগ করো'), [n('a', 33), n('b', 32), n('c', 23)], { visual: '45 − 12 = ?' }),
    q('c2-03', 'math', b('How many tens are in 38?', '৩৮-এ কয়টি দশক আছে?'), [n('a', 3), n('b', 8), n('c', 38)]),
    q('c2-04', 'math', b('4 tens and 6 ones make…', '৪ দশক ও ৬ একক মিলে কত?'), [n('a', 46), n('b', 64), n('c', 10)]),
    q('c2-05', 'language', MATCH_WORD, [tx('a', 'fish', 'মাছ'), tx('b', 'dish', 'গাছ'), tx('c', 'fist', 'মাঠ')], { visual: '🐟' }),
    q('c2-06', 'language', b('What is the opposite of "hot"?', '"গরম"-এর বিপরীত শব্দ কী?'), [
      tx('a', 'cold', 'ঠান্ডা'),
      tx('b', 'big', 'বড়'),
      tx('c', 'fast', 'দ্রুত'),
    ]),
    q('c2-07', 'language', b('What is the opposite of "up"?', '"উপর"-এর বিপরীত শব্দ কী?'), [
      tx('a', 'down', 'নিচ'),
      tx('b', 'in', 'ভেতর'),
      tx('c', 'on', 'পাশ'),
    ]),
    q('c2-08', 'logic', b('Which comes first?', 'কোনটি সবার আগে?'), [e('a', '🥚'), e('b', '🐣'), e('c', '🐔')]),
    q('c2-09', 'logic', NEXT, [e('a', '🌳'), e('b', '🌰'), e('c', '🍂')], { visual: '🌱 ➜ 🌿 ➜ ?' }),
    q('c2-10', 'memory', MISSING, [e('a', '🐶'), e('b', '🐱'), e('c', '🌸')], {
      memorize: ['🍎', '🚗', '🐶', '⭐', '🎈'],
      visual: '🍎 🚗 ⭐ 🎈',
    }),
    q('c2-11', 'memory', b('Which number was in the middle?', 'মাঝখানে কোন সংখ্যা ছিল?'), [n('a', 2), n('b', 7), n('c', 9)], {
      memorize: ['7', '2', '9'],
    }),
    q('c2-12', 'science', b('Which animal gives us milk?', 'কোন প্রাণী আমাদের দুধ দেয়?'), [e('a', '🐄'), e('b', '🐓'), e('c', '🐟')]),
    q('c2-13', 'generalKnowledge', b('How many days are in a week?', 'এক সপ্তাহে কয় দিন?'), [n('a', 7), n('b', 5), n('c', 10)]),
    q('c2-14', 'logic', NEXT_NUM, [n('a', 20), n('b', 16), n('c', 25)], { visual: '5, 10, 15, ?' }),
  ],

  // Class 3 (about 8 years)
  class3: [
    q('c3-01', 'math', b('Multiply', 'গুণ করো'), [n('a', 12), n('b', 7), n('c', 15)], { visual: '4 × 3 = ?' }),
    q('c3-02', 'math', b('Multiply', 'গুণ করো'), [n('a', 25), n('b', 10), n('c', 20)], { visual: '5 × 5 = ?' }),
    q(
      'c3-03',
      'math',
      b('Rina has 3 bags with 4 mangoes in each. How many mangoes in all?', 'রিনার ৩টি ব্যাগে ৪টি করে আম আছে। মোট কয়টি আম?'),
      [n('a', 12), n('b', 7), n('c', 10)],
      { visual: '🛍️🛍️🛍️' },
    ),
    q(
      'c3-04',
      'math',
      b('One pencil costs 5 taka. How much do 4 pencils cost?', 'একটি পেনসিলের দাম ৫ টাকা। ৪টি পেনসিলের দাম কত?'),
      [tx('a', '20 taka', '২০ টাকা'), tx('b', '9 taka', '৯ টাকা'), tx('c', '25 taka', '২৫ টাকা')],
      { visual: '✏️✏️✏️✏️' },
    ),
    q('c3-05', 'math', TIME, [tx('a', '3:00', '৩:০০'), tx('b', '6:00', '৬:০০'), tx('c', '9:00', '৯:০০')], { visual: '🕒' }),
    q('c3-06', 'math', TIME, [tx('a', '6:30', '৬:৩০'), tx('b', '12:30', '১২:৩০'), tx('c', '6:00', '৬:০০')], { visual: '🕡' }),
    q('c3-07', 'language', b('"Rahim is very happy." How does Rahim feel?', '"রহিম খুব খুশি।" রহিমের কেমন লাগছে?'), [
      e('a', '😀'),
      e('b', '😢'),
      e('c', '😠'),
    ]),
    q('c3-08', 'language', b('Which sentence is correct?', 'কোন বাক্যটি সঠিক?'), [
      tx('a', 'The birds are flying.', 'আমি ভাত খাই।'),
      tx('b', 'The birds is flying.', 'আমি ভাত খায়।'),
      tx('c', 'The bird are flying.', 'আমি ভাত খাও।'),
    ]),
    q('c3-09', 'logic', NEXT_NUM, [n('a', 10), n('b', 9), n('c', 12)], { visual: '2, 4, 6, 8, ?' }),
    q('c3-10', 'logic', NEXT_NUM, [n('a', 12), n('b', 10), n('c', 15)], { visual: '3, 6, 9, ?' }),
    q('c3-11', 'science', b('Which one is living?', 'কোনটি জীব?'), [e('a', '🌻'), e('b', '📚'), e('c', '⚽')]),
    q('c3-12', 'science', b('Which one is non-living?', 'কোনটি জড়?'), [e('a', '🏠'), e('b', '🐦'), e('c', '🌳')]),
    q('c3-13', 'memory', MISSING, [e('a', '🌙'), e('b', '☀️'), e('c', '🍋')], {
      memorize: ['🍉', '🚲', '🌙', '🐠', '✏️'],
      visual: '🍉 🚲 🐠 ✏️',
    }),
    q('c3-14', 'generalKnowledge', b('How many months are in a year?', 'এক বছরে কয় মাস?'), [n('a', 12), n('b', 10), n('c', 7)]),
  ],

  // Class 4 (about 9 years)
  class4: [
    q('c4-01', 'math', b('Multiply', 'গুণ করো'), [n('a', 42), n('b', 36), n('c', 48)], { visual: '7 × 6 = ?' }),
    q('c4-02', 'math', b('Divide', 'ভাগ করো'), [n('a', 9), n('b', 8), n('c', 6)], { visual: '36 ÷ 4 = ?' }),
    q('c4-03', 'math', b('What part is blue?', 'কত ভাগ নীল?'), [tx('a', '1/2', '১/২'), tx('b', '1/4', '১/৪'), tx('c', '3/4', '৩/৪')], {
      visual: '🟦🟦⬜⬜',
    }),
    q('c4-04', 'math', b('What part is green?', 'কত ভাগ সবুজ?'), [tx('a', '3/4', '৩/৪'), tx('b', '1/4', '১/৪'), tx('c', '1/3', '১/৩')], {
      visual: '🟩🟩🟩⬜',
    }),
    q(
      'c4-05',
      'language',
      b('What does Mina love doing in class?', 'ক্লাসে মিনা কী করতে ভালোবাসে?'),
      [tx('a', 'Drawing', 'ছবি আঁকা'), tx('b', 'Singing', 'গান গাওয়া'), tx('c', 'Running', 'দৌড়ানো')],
      { passage: MINA },
    ),
    q(
      'c4-06',
      'language',
      b('How does Mina go to school?', 'মিনা কীভাবে স্কুলে যায়?'),
      [tx('a', 'She walks', 'হেঁটে'), tx('b', 'By bus', 'বাসে'), tx('c', 'By boat', 'নৌকায়')],
      { passage: MINA },
    ),
    q(
      'c4-07',
      'logic',
      b('Rafi is taller than Sami. Sami is taller than Ali. Who is the shortest?', 'রাফি সামির চেয়ে লম্বা। সামি আলীর চেয়ে লম্বা। সবচেয়ে খাটো কে?'),
      [tx('a', 'Ali', 'আলী'), tx('b', 'Sami', 'সামি'), tx('c', 'Rafi', 'রাফি')],
    ),
    q('c4-08', 'logic', b('If today is Monday, what day is tomorrow?', 'আজ সোমবার হলে আগামীকাল কী বার?'), [
      tx('a', 'Tuesday', 'মঙ্গলবার'),
      tx('b', 'Sunday', 'রবিবার'),
      tx('c', 'Wednesday', 'বুধবার'),
    ]),
    q(
      'c4-09',
      'generalKnowledge',
      b('In which direction does the sun rise?', 'সূর্য কোন দিকে ওঠে?'),
      [tx('a', 'East', 'পূর্ব'), tx('b', 'West', 'পশ্চিম'), tx('c', 'North', 'উত্তর')],
      { visual: '🌅' },
    ),
    q(
      'c4-10',
      'logic',
      b('You face north and turn right. Which way are you facing now?', 'তুমি উত্তর দিকে মুখ করে ডানে ঘুরলে। এখন কোন দিকে মুখ?'),
      [tx('a', 'East', 'পূর্ব'), tx('b', 'West', 'পশ্চিম'), tx('c', 'South', 'দক্ষিণ')],
      { visual: '🧭' },
    ),
    q(
      'c4-11',
      'generalKnowledge',
      b('What is the capital of Bangladesh?', 'বাংলাদেশের রাজধানী কোনটি?'),
      [tx('a', 'Dhaka', 'ঢাকা'), tx('b', 'Chattogram', 'চট্টগ্রাম'), tx('c', 'Sylhet', 'সিলেট')],
      { visual: '🇧🇩' },
    ),
    q('c4-12', 'generalKnowledge', b('What is the national flower of Bangladesh?', 'বাংলাদেশের জাতীয় ফুল কোনটি?'), [
      tx('a', 'Water lily', 'শাপলা'),
      tx('b', 'Rose', 'গোলাপ'),
      tx('c', 'Sunflower', 'সূর্যমুখী'),
    ]),
    q('c4-13', 'generalKnowledge', b('What is the national animal of Bangladesh?', 'বাংলাদেশের জাতীয় পশু কোনটি?'), [
      tx('a', 'Royal Bengal Tiger', 'রয়েল বেঙ্গল টাইগার', '🐅'),
      tx('b', 'Elephant', 'হাতি', '🐘'),
      tx('c', 'Deer', 'হরিণ', '🦌'),
    ]),
    q('c4-14', 'memory', b('Which number came first?', 'প্রথমে কোন সংখ্যা ছিল?'), [n('a', 8), n('b', 3), n('c', 1)], {
      memorize: ['8', '3', '5', '1'],
    }),
    q('c4-15', 'science', b('What do plants need to make their food?', 'উদ্ভিদ খাদ্য তৈরিতে কী ব্যবহার করে?'), [
      tx('a', 'Sunlight', 'সূর্যের আলো', '☀️'),
      tx('b', 'Sand', 'বালি'),
      tx('c', 'Plastic', 'প্লাস্টিক'),
    ]),
  ],

  // Class 5 (about 10 years)
  class5: [
    q('c5-01', 'math', b('Add the fractions', 'ভগ্নাংশ যোগ করো'), [tx('a', '3/4', '৩/৪'), tx('b', '2/6', '২/৬'), tx('c', '1/6', '১/৬')], {
      visual: '1/2 + 1/4 = ?',
    }),
    q('c5-02', 'math', b('Add the decimals', 'দশমিক যোগ করো'), [tx('a', '0.75', '০.৭৫'), tx('b', '0.30', '০.৩০'), tx('c', '0.7', '০.৭')], {
      visual: '0.5 + 0.25 = ?',
    }),
    q('c5-03', 'math', b('Which number is the biggest?', 'কোন সংখ্যাটি সবচেয়ে বড়?'), [
      tx('a', '0.6', '০.৬'),
      tx('b', '0.45', '০.৪৫'),
      tx('c', '0.09', '০.০৯'),
    ]),
    q(
      'c5-04',
      'math',
      b(
        'A box has 24 pencils. Rafi gives away 9, then buys 5 more. How many pencils are there now?',
        'একটি বাক্সে ২৪টি পেনসিল আছে। রাফি ৯টি দিয়ে দিল, তারপর আরও ৫টি কিনল। এখন কয়টি পেনসিল?',
      ),
      [n('a', 20), n('b', 19), n('c', 38)],
    ),
    q(
      'c5-05',
      'math',
      b(
        'Eggs cost 12 taka each. Mother buys 6 eggs and pays 100 taka. How much change does she get?',
        'প্রতিটি ডিমের দাম ১২ টাকা। মা ৬টি ডিম কিনে ১০০ টাকা দিলেন। তিনি কত টাকা ফেরত পাবেন?',
      ),
      [tx('a', '28 taka', '২৮ টাকা'), tx('b', '72 taka', '৭২ টাকা'), tx('c', '38 taka', '৩৮ টাকা')],
    ),
    q('c5-06', 'language', b('What does "enormous" mean?', '"বিশাল" শব্দের অর্থ কী?'), [
      tx('a', 'Very big', 'খুব বড়'),
      tx('b', 'Very small', 'খুব ছোট'),
      tx('c', 'Very fast', 'খুব দ্রুত'),
    ]),
    q('c5-07', 'language', b('Fill in the blank: She ___ to school every day.', 'শূন্যস্থান পূরণ করো: সে প্রতিদিন স্কুলে ___।'), [
      tx('a', 'goes', 'যায়'),
      tx('b', 'go', 'যাই'),
      tx('c', 'going', 'যাও'),
    ]),
    q('c5-08', 'language', b('Which word means the same as "happy"?', '"আনন্দিত" শব্দের সমার্থক কোনটি?'), [
      tx('a', 'Glad', 'খুশি'),
      tx('b', 'Sad', 'দুঃখী'),
      tx('c', 'Angry', 'রাগী'),
    ]),
    q('c5-09', 'logic', b('Bird is to nest as bee is to…', 'পাখি : বাসা :: মৌমাছি : ?'), [
      tx('a', 'hive', 'মৌচাক'),
      tx('b', 'tree', 'গাছ'),
      tx('c', 'flower', 'ফুল'),
    ]),
    q('c5-10', 'logic', b('Hand is to glove as foot is to…', 'হাত : দস্তানা :: পা : ?'), [
      tx('a', 'sock', 'মোজা'),
      tx('b', 'hat', 'টুপি'),
      tx('c', 'ring', 'আংটি'),
    ]),
    q('c5-11', 'logic', NEXT_NUM, [n('a', 25), n('b', 20), n('c', 24)], { visual: '1, 4, 9, 16, ?' }),
    q('c5-12', 'science', b('At what temperature does water boil?', 'পানি কত ডিগ্রি সেলসিয়াসে ফোটে?'), [
      tx('a', '100 °C', '১০০° সে.'),
      tx('b', '50 °C', '৫০° সে.'),
      tx('c', '0 °C', '০° সে.'),
    ]),
    q('c5-13', 'science', b('Which planet do we live on?', 'আমরা কোন গ্রহে বাস করি?'), [
      tx('a', 'Earth', 'পৃথিবী'),
      tx('b', 'Mars', 'মঙ্গল'),
      tx('c', 'Jupiter', 'বৃহস্পতি'),
    ]),
    q('c5-14', 'generalKnowledge', b('When is Victory Day of Bangladesh?', 'বাংলাদেশের বিজয় দিবস কবে?'), [
      tx('a', '16 December', '১৬ ডিসেম্বর'),
      tx('b', '21 February', '২১ ফেব্রুয়ারি'),
      tx('c', '26 March', '২৬ মার্চ'),
    ]),
    q('c5-15', 'memory', b('Which one was NOT shown?', 'কোনটি দেখানো হয়নি?'), [e('a', '🐧'), e('b', '🚀'), e('c', '🎸')], {
      memorize: ['🦁', '🍎', '🚀', '🎸', '🌵'],
    }),
  ],
}

/** All questions by id, for restoring a session after a refresh. */
export const QUESTIONS_BY_ID: ReadonlyMap<string, Question> = new Map(
  Object.values(QUESTION_BANK)
    .flat()
    .map((item) => [item.id, item]),
)
