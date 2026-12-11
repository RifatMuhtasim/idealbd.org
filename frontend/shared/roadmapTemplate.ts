// Class-based 12-month roadmaps used when the AI is unavailable, slow, or out of attempts.
// The Worker uses it as the fallback, and the browser uses it if the network fails entirely,
// so a roadmap is always shown. Edit the wording here (both languages).
import type { ClassId } from './classes'
import type { Bi, Lang } from './i18n'
import type { Roadmap } from './schemas'
import { summarizeSkills, type Skill, type SkillResults } from './skills'

type TemplateMonth = { theme: Bi; learn: [Bi, Bi, Bi]; home: Bi; milestone: Bi }

const b = (en: string, bn: string): Bi => ({ en, bn })

export const CLASS_ROADMAPS: Record<ClassId, TemplateMonth[]> = {
  play: [
    {
      theme: b('Settling in', 'স্কুলে মানিয়ে নেওয়া'),
      learn: [
        b('Classroom routines and warm greetings', 'শ্রেণিকক্ষের নিয়ম ও শুভেচ্ছা বিনিময়'),
        b('Names of classmates and teachers', 'সহপাঠী ও শিক্ষকদের নাম জানা'),
        b('Primary colours: red, blue and yellow', 'মূল রং: লাল, নীল ও হলুদ'),
      ],
      home: b('Find three things of the same colour around the house together.', 'একসাথে ঘরে একই রঙের তিনটি জিনিস খুঁজে বের করুন।'),
      milestone: b('Comes to class happily and waves hello', 'হাসিমুখে ক্লাসে আসে ও সালাম বা শুভেচ্ছা জানায়'),
    },
    {
      theme: b('My body and senses', 'আমার শরীর ও ইন্দ্রিয়'),
      learn: [
        b('Naming head, hands, eyes, ears and nose', 'মাথা, হাত, চোখ, কান ও নাকের নাম বলা'),
        b('Handwashing and tidy play habits', 'হাত ধোয়া ও পরিচ্ছন্নতার অভ্যাস'),
        b('Action rhymes and clapping songs', 'অঙ্গভঙ্গি ও হাততালিসহ ছড়া'),
      ],
      home: b('Play "touch your nose, touch your ear" during bath or play time.', 'খেলা বা গোসলের সময় "নাক ধরো, কান ধরো" খেলা খেলুন।'),
      milestone: b('Points to and names 8 body parts', 'শরীরের ৮টি অঙ্গ চিনে দেখাতে পারে'),
    },
    {
      theme: b('Big, small and basic shapes', 'বড়-ছোট ও সহজ আকৃতি'),
      learn: [
        b('Recognising circles, squares and triangles', 'বৃত্ত, বর্গ ও ত্রিভুজ চেনা'),
        b('Comparing big and small objects', 'বড় ও ছোট জিনিসের তুলনা'),
        b('Building towers with soft blocks', 'নরম ব্লক দিয়ে টাওয়ার বানানো'),
      ],
      home: b('Go on a "shape hunt" for round plates and square boxes in the kitchen.', 'রান্নাঘরে গোল থালা ও চারকোণা বাক্স খুঁজে বের করার খেলা খেলুন।'),
      milestone: b('Matches circles, squares and triangles by sight', 'দেখে বৃত্ত, বর্গ ও ত্রিভুজ মেলাতে পারে'),
    },
    {
      theme: b('Counting 1 to 5', 'সংখ্যা ১ থেকে ৫ গোনা'),
      learn: [
        b('Counting toys one by one up to 5', 'খেলনা একটি একটি করে ৫ পর্যন্ত গোনা'),
        b('Finger-counting rhymes and songs', 'আঙুল গুনে ছড়া ও গান'),
        b('Matching 1 to 5 objects to groups', '১ থেকে ৫টি জিনিসের দল মেলানো'),
      ],
      home: b('Count spoons, steps or shoes together every day.', 'প্রতিদিন একসাথে চামচ, সিঁড়ি বা জুতা গুনুন।'),
      milestone: b('Counts up to 5 objects accurately', 'সঠিকভাবে ৫টি জিনিস গুনতে পারে'),
    },
    {
      theme: b('Animals and their sounds', 'প্রাণী ও তাদের ডাক'),
      learn: [
        b('Familiar pets and farm animals', 'পরিচিত পোষা ও গৃহপালিত প্রাণী'),
        b('Animal sounds and movement games', 'প্রাণীর ডাক ও চলার ভঙ্গির খেলা'),
        b('Picture-book animal stories', 'ছবির বইয়ে প্রাণীর গল্প'),
      ],
      home: b('Look at animal pictures and act out how each animal walks and sounds.', 'প্রাণীর ছবি দেখে তাদের মতো হাঁটা ও ডাকের অভিনয় করুন।'),
      milestone: b('Names 8 animals and imitates their sounds', '৮টি প্রাণীর নাম বলে ও তাদের ডাক নকল করে'),
    },
    {
      theme: b('Little hands and first scribbles', 'ছোট হাত ও প্রথম আঁকিবুঁকি'),
      learn: [
        b('Holding a chunky crayon comfortably', 'মোটা রং পেনসিল ঠিকভাবে ধরা'),
        b('Scribbling, finger painting and clay play', 'আঁকিবুঁকি, আঙুলে রং ও ক্লে দিয়ে খেলা'),
        b('Listening to short picture stories', 'ছোট ছবির গল্প মন দিয়ে শোনা'),
      ],
      home: b('Give your child thick crayons and scrap paper for free drawing.', 'সন্তানকে মোটা রং পেনসিল ও কাগজ দিয়ে নিজের মতো আঁকতে দিন।'),
      milestone: b('Holds a crayon with control and enjoys drawing', 'নিয়ন্ত্রণসহ রং পেনসিল ধরে আনন্দে আঁকে'),
    },
    {
      theme: b('Fruits and healthy habits', 'ফল ও স্বাস্থ্যকর অভ্যাস'),
      learn: [
        b('Names and colours of common fruits', 'পরিচিত ফলের নাম ও রং'),
        b('Washing fruit and eating neatly', 'ফল ধোয়া ও পরিষ্কারভাবে খাওয়া'),
        b('Tasting sweet, sour and soft foods', 'মিষ্টি, টক ও নরম খাবারের স্বাদ চেনা'),
      ],
      home: b('Let your child pick and wash a fruit for the family.', 'পরিবারের জন্য সন্তানকে একটি ফল বেছে ধুয়ে আনতে দিন।'),
      milestone: b('Names 5 common fruits and their colours', '৫টি পরিচিত ফলের নাম ও রং বলতে পারে'),
    },
    {
      theme: b('Sorting and simple puzzles', 'সাজানো ও সহজ ধাঁধা'),
      learn: [
        b('Sorting blocks by colour and size', 'রং ও আকার অনুযায়ী ব্লক সাজানো'),
        b('Completing 3- to 4-piece inset puzzles', '৩ থেকে ৪ টুকরার সহজ ধাঁধা মেলানো'),
        b('"Which one is different?" picture games', '"কোনটি আলাদা?" ছবির খেলা'),
      ],
      home: b('Mix spoons and cups and ask your child to sort them into two groups.', 'চামচ ও কাপ মিশিয়ে সন্তানকে দুটি দলে আলাদা করতে দিন।'),
      milestone: b('Completes a 4-piece puzzle independently', 'নিজে নিজে ৪ টুকরার ধাঁধা মেলাতে পারে'),
    },
    {
      theme: b('Numbers 6 to 10', 'সংখ্যা ৬ থেকে ১০'),
      learn: [
        b('Counting fingers and beads up to 10', 'আঙুল ও পুঁতি দিয়ে ১০ পর্যন্ত গোনা'),
        b('Understanding "more" and "less" with toys', 'খেলনা দিয়ে "বেশি" ও "কম" বোঝা'),
        b('Number songs and hopscotch play', 'সংখ্যার গান ও লাফানোর খেলা'),
      ],
      home: b('Count buttons or biscuits and ask "which plate has more?"', 'বোতাম বা বিস্কুট গুনে জিজ্ঞেস করুন "কোন প্লেটে বেশি?"'),
      milestone: b('Counts 10 objects in play', 'খেলায় ১০টি জিনিস গুনতে পারে'),
    },
    {
      theme: b('My family and polite words', 'আমার পরিবার ও ভদ্রতা'),
      learn: [
        b('Naming mother, father and family members', 'মা, বাবা ও পরিবারের সদস্যদের নাম বলা'),
        b('Using "please", "thank you" and "sorry"', '"দয়া করে", "ধন্যবাদ" ও "দুঃখিত" বলা'),
        b('Sharing toys with classmates', 'সহপাঠীদের সাথে খেলনা ভাগ করে নেওয়া'),
      ],
      home: b('Look at a family photo together and name each person.', 'একসাথে পারিবারিক ছবি দেখে সবার নাম ও সম্পর্ক বলুন।'),
      milestone: b('Shares toys and uses polite greetings', 'খেলনা ভাগ করে ও ভদ্রভাবে কথা বলে'),
    },
    {
      theme: b('Sun, rain and nature', 'রোদ, বৃষ্টি ও প্রকৃতি'),
      learn: [
        b('Noticing sunny, rainy and windy days', 'রোদ, বৃষ্টি ও বাতাসের দিন চেনা'),
        b('Leaves, flowers and water play', 'পাতা, ফুল ও পানি নিয়ে খেলা'),
        b('Singing weather and nature rhymes', 'আবহাওয়া ও প্রকৃতির ছড়া গাওয়া'),
      ],
      home: b('Look out the window each morning and talk about the sky.', 'প্রতিদিন সকালে জানালা দিয়ে আকাশ দেখে আবহাওয়া নিয়ে কথা বলুন।'),
      milestone: b('Describes sunny and rainy weather in simple words', 'সহজ কথায় রোদ ও বৃষ্টির দিন বলতে পারে'),
    },
    {
      theme: b('Play-year celebration', 'প্লে-বর্ষের আনন্দ উৎসব'),
      learn: [
        b('Reciting favourite rhymes with friends', 'বন্ধুদের সাথে প্রিয় ছড়া বলা'),
        b('Showing favourite drawings and crafts', 'নিজের আঁকা ছবি ও হাতের কাজ দেখানো'),
        b('Visiting the Nursery classroom', 'নার্সারি শ্রেণিকক্ষ ঘুরে দেখা'),
      ],
      home: b('Make a small keepsake folder of your child’s drawings.', 'সন্তানের আঁকা ছবির একটি ছোট স্মারক ফোল্ডার তৈরি করুন।'),
      milestone: b('Joins group rhymes and feels ready for Nursery', 'দলগত ছড়ায় অংশ নেয় ও নার্সারির জন্য প্রস্তুত'),
    },
  ],

  nursery: [
    {
      theme: b('Ready for Nursery', 'নার্সারির নতুন শুরু'),
      learn: [
        b('Listening to short instructions in class', 'ক্লাসে ছোট নির্দেশ মন দিয়ে শোনা'),
        b('Sitting happily for 10-minute circle time', '১০ মিনিটের গোলবৈঠকে আনন্দে বসা'),
        b('Recognising own name card and cubby', 'নিজের নামের কার্ড ও জায়গা চেনা'),
      ],
      home: b('Give two-step instructions like "put away your shoes and wash your hands".', '"জুতা গুছিয়ে রেখে হাত ধুয়ে এসো"—এমন দুই ধাপের নির্দেশ দিন।'),
      milestone: b('Follows two-step classroom instructions', 'দুই ধাপের নির্দেশ মেনে চলতে পারে'),
    },
    {
      theme: b('Pre-writing lines and curves', 'লেখার পূর্বপ্রস্তুতি: রেখা ও বাঁক'),
      learn: [
        b('Tracing standing, sleeping and slanting lines', 'সোজা, আড়াআড়ি ও বাঁকা রেখা টানা'),
        b('Drawing circles, waves and zigzags', 'বৃত্ত, ঢেউ ও আঁকাবাঁকা রেখা আঁকা'),
        b('Bead stringing for finger strength', 'আঙুলের শক্তির জন্য পুঁতি গাঁথা'),
      ],
      home: b('Trace lines and shapes together in a tray of flour or sand.', 'ট্রেতে আটা বা বালির ওপর আঙুল দিয়ে রেখা ও আকৃতি আঁকুন।'),
      milestone: b('Traces straight and curved lines neatly', 'সোজা ও বাঁকা রেখা পরিষ্কারভাবে টানতে পারে'),
    },
    {
      theme: b('First letters and phonics', 'প্রথম বর্ণ ও ধ্বনি'),
      learn: [
        b('English letters A to M with letter sounds', 'ধ্বনিসহ ইংরেজি বর্ণ A থেকে M'),
        b('First Bangla vowels (অ–ঋ) with picture words', 'ছবিসহ বাংলা স্বরবর্ণ (অ–ঋ) পরিচিতি'),
        b('Matching letters to picture cards', 'ছবির কার্ডের সাথে বর্ণ মেলানো'),
      ],
      home: b('Point to letters on food packets or signs and say their sounds.', 'খাবারের প্যাকেট বা সাইনবোর্ডে বর্ণ দেখিয়ে ধ্বনি বলুন।'),
      milestone: b('Recognises 12 letters and their starting sounds', '১২টি বর্ণ ও তাদের শুরুর ধ্বনি চেনে'),
    },
    {
      theme: b('Numbers 1 to 10 in detail', 'সংখ্যা ১ থেকে ১০'),
      learn: [
        b('Reading and tracing digits 1 to 10', '১ থেকে ১০ পর্যন্ত সংখ্যা পড়া ও লেখা'),
        b('Matching numerals to sets of objects', 'বস্তুর দলের সাথে সংখ্যা মেলানো'),
        b('Before, after and missing numbers to 10', '১০ পর্যন্ত আগের, পরের ও মাঝের সংখ্যা'),
      ],
      home: b('Write 1–10 on paper scraps and put them in order together.', 'কাগজের টুকরোয় ১–১০ লিখে একসাথে ক্রমানুসারে সাজান।'),
      milestone: b('Counts, recognises and traces numbers 1 to 10', '১ থেকে ১০ পর্যন্ত গুনতে, চিনতে ও লিখতে পারে'),
    },
    {
      theme: b('Shapes, colours and patterns', 'আকৃতি, রং ও নকশা'),
      learn: [
        b('Rectangle, oval, star and secondary colours', 'আয়তক্ষেত্র, ডিম্বাকার, তারা ও মিশ্র রং'),
        b('Continuing AB and AAB repeating patterns', 'AB ও AAB পুনরাবৃত্ত নকশা এগিয়ে নেওয়া'),
        b('Sorting objects by two rules (colour and shape)', 'রং ও আকৃতি—দুই নিয়মে জিনিস সাজানো'),
      ],
      home: b('Make a repeating pattern with spoons and forks for your child to finish.', 'চামচ ও কাঁটাচামচ দিয়ে নকশা বানিয়ে বাকিটা সাজাতে দিন।'),
      milestone: b('Continues repeating colour and shape patterns', 'রং ও আকৃতির পুনরাবৃত্ত নকশা সম্পূর্ণ করে'),
    },
    {
      theme: b('More letters: N to Z and vowels', 'আরও বর্ণ: N–Z ও স্বরবর্ণ'),
      learn: [
        b('English letters N to Z with picture words', 'ছবিসহ ইংরেজি বর্ণ N থেকে Z'),
        b('Bangla vowels (এ–ঔ) and tracing practice', 'বাংলা স্বরবর্ণ (এ–ঔ) চেনা ও লেখা'),
        b('Tracing capital letters in sand and books', 'বালি ও খাতায় বড় হাতের বর্ণ লেখা'),
      ],
      home: b('Read a short picture book for 10 minutes before bedtime.', 'ঘুমানোর আগে ১০ মিনিট ছবির বই একসাথে পড়ুন।'),
      milestone: b('Recognises all English letters A–Z and Bangla vowels', 'ইংরেজি A–Z ও বাংলা স্বরবর্ণ চেনে'),
    },
    {
      theme: b('Numbers 11 to 20 and comparing', 'সংখ্যা ১১ থেকে ২০ ও তুলনা'),
      learn: [
        b('Counting and recognising numbers 11 to 20', '১১ থেকে ২০ পর্যন্ত গোনা ও চেনা'),
        b('Comparing tall/short, heavy/light and full/empty', 'লম্বা-খাটো, ভারী-হালকা ও পূর্ণ-খালি তুলনা'),
        b('Putting 3 objects in size order', '৩টি জিনিস আকার অনুযায়ী সাজানো'),
      ],
      home: b('Compare water levels in cups and ask which is full, half or empty.', 'কাপে পানির পরিমাণ দেখে পূর্ণ, অর্ধেক ও খালি চিনুন।'),
      milestone: b('Counts to 20 and orders objects by size', '২০ পর্যন্ত গুনে আকার অনুযায়ী সাজাতে পারে'),
    },
    {
      theme: b('Living things around us', 'চারপাশের জীবজগৎ'),
      learn: [
        b('Domestic, wild and water animals', 'গৃহপালিত, বন্য ও জলজ প্রাণী'),
        b('Parts of a tree: root, stem, leaf and flower', 'গাছের অংশ: মূল, কাণ্ড, পাতা ও ফুল'),
        b('Being kind to animals and plants', 'প্রাণী ও গাছের প্রতি যত্নশীল হওয়া'),
      ],
      home: b('Water a plant together and name its leaves, stem and flowers.', 'একসাথে গাছে পানি দিয়ে পাতা, কাণ্ড ও ফুলের নাম বলুন।'),
      milestone: b('Names 4 parts of a plant and 12 animals', 'গাছের ৪টি অংশ ও ১২টি প্রাণীর নাম বলে'),
    },
    {
      theme: b('Hands-on early addition', 'হাতে-কলমে সহজ যোগ'),
      learn: [
        b('Putting two small groups together (within 5)', 'দুটি ছোট দল একসাথে করা (৫-এর মধ্যে)'),
        b('Counting "one more" with blocks', 'ব্লক দিয়ে "আরও ১টি" গোনা'),
        b('Number stories with fingers', 'আঙুল দিয়ে সংখ্যার গল্প'),
      ],
      home: b('Put 2 apples and 2 bananas on a plate and count the total.', 'প্লেটে ২টি আপেল ও ২টি কলা রেখে মোট কয়টি হলো গুনুন।'),
      milestone: b('Combines two small groups up to 5', '৫-এর মধ্যে দুটি ছোট দল যোগ করতে পারে'),
    },
    {
      theme: b('Community helpers and safety', 'সমাজের সাহায্যকারী ও নিরাপত্তা'),
      learn: [
        b('Doctors, teachers, firefighters and farmers', 'ডাক্তার, শিক্ষক, দমকলকর্মী ও কৃষক'),
        b('Basic road and home safety rules', 'রাস্তা ও ঘরের সহজ নিরাপত্তার নিয়ম'),
        b('Talking in complete 3- to 4-word sentences', '৩ থেকে ৪ শব্দের পূর্ণ বাক্যে কথা বলা'),
      ],
      home: b('Talk about helpers you see on your way to school or market.', 'স্কুল বা বাজারে যাওয়ার পথে দেখা সাহায্যকারীদের নিয়ে গল্প করুন।'),
      milestone: b('Speaks in clear short sentences about helpers', 'সাহায্যকারীদের নিয়ে পরিষ্কার ছোট বাক্যে বলে'),
    },
    {
      theme: b('Stories, memory and puzzles', 'গল্প, স্মৃতি ও ধাঁধা'),
      learn: [
        b('Putting 3 story pictures in beginning-middle-end order', 'গল্পের ৩টি ছবি শুরু-মাঝ-শেষ ক্রমে সাজানো'),
        b('Memory matching card games', 'স্মৃতির কার্ড মেলানোর খেলা'),
        b('6- to 8-piece jigsaw puzzles', '৬ থেকে ৮ টুকরার জিগস পাজল'),
      ],
      home: b('Place 4 items on a tray, hide one, and ask "what is missing?"', 'ট্রেতে ৪টি জিনিস রেখে একটি লুকিয়ে জিজ্ঞেস করুন "কোনটি নেই?"'),
      milestone: b('Sequences a 3-picture story accurately', '৩ ছবির গল্প সঠিক ক্রমে সাজাতে পারে'),
    },
    {
      theme: b('Showcase and Class 1 readiness', 'প্রদর্শনী ও প্রথম শ্রেণির প্রস্তুতি'),
      learn: [
        b('Writing own first name independently', 'নিজে নিজে নিজের প্রথম নাম লেখা'),
        b('Sharing a short rhyme or picture talk', 'ছোট ছড়া বা ছবি দেখে কথা বলা'),
        b('Reviewing letters A–Z and numbers 1–20', 'A–Z বর্ণ ও ১–২০ সংখ্যা পুনরালোচনা'),
      ],
      home: b('Celebrate your child’s Nursery work folder together.', 'সন্তানের নার্সারির কাজের খাতা একসাথে দেখে প্রশংসা করুন।'),
      milestone: b('Writes first name and feels ready for Class 1', 'নিজের নাম লেখে ও প্রথম শ্রেণির জন্য প্রস্তুত'),
    },
  ],

  class1: [
    {
      theme: b('Welcome to primary school', 'প্রাথমিক বিদ্যালয়ে স্বাগতম'),
      learn: [
        b('Daily class routines and neat notebook habits', 'শ্রেণির নিয়ম ও পরিষ্কার খাতা রাখার অভ্যাস'),
        b('Revising A–Z and Bangla letters (স্বরবর্ণ ও ব্যঞ্জনবর্ণ)', 'ইংরেজি A–Z ও বাংলা স্বরবর্ণ-ব্যঞ্জনবর্ণ ঝালাই'),
        b('Counting and writing numbers 1 to 50', '১ থেকে ৫০ পর্যন্ত সংখ্যা গোনা ও লেখা'),
      ],
      home: b('Set a calm 20-minute reading and homework routine each evening.', 'প্রতি সন্ধ্যায় ২০ মিনিটের পড়ার ও বাড়ির কাজের অভ্যাস গড়ুন।'),
      milestone: b('Follows class routines and writes numbers to 50', 'ক্লাসের নিয়ম মানে ও ৫০ পর্যন্ত সংখ্যা লেখে'),
    },
    {
      theme: b('Letter sounds to short words', 'ধ্বনি থেকে ছোট শব্দ'),
      learn: [
        b('Blending consonant-vowel-consonant words (cat, pen)', 'তিন বর্ণের সহজ ইংরেজি শব্দ গঠন'),
        b('Bangla kar-signs (আ-কার, ই-কার) in simple words', 'আ-কার ও ই-কার দিয়ে সহজ বাংলা শব্দ'),
        b('Reading 25 common sight words', '২৫টি সাধারণ শব্দ দেখে পড়া'),
      ],
      home: b('Play "find a word starting with…" while walking or riding.', 'হাঁটার সময় "… দিয়ে শুরু একটি শব্দ বলো" খেলা খেলুন।'),
      milestone: b('Reads 30 simple words in English and Bangla', 'ইংরেজি ও বাংলায় ৩০টি সহজ শব্দ পড়তে পারে'),
    },
    {
      theme: b('Addition within 20', '২০-এর মধ্যে যোগ'),
      learn: [
        b('Adding with counters and number lines', 'কাঠি ও সংখ্যারেখার সাহায্যে যোগ'),
        b('Number bonds that make 10', 'যে দুটি সংখ্যার যোগফল ১০ হয়'),
        b('Solving 1-step picture addition stories', 'ছবি দেখে এক ধাপের যোগের গল্প সমাধান'),
      ],
      home: b('Add the prices of two small snacks when shopping together.', 'দোকানে দুটি ছোট খাবারের দাম একসাথে যোগ করতে দিন।'),
      milestone: b('Adds numbers within 20 accurately', '২০-এর মধ্যে সঠিকভাবে যোগ করতে পারে'),
    },
    {
      theme: b('Subtraction within 20', '২০-এর মধ্যে বিয়োগ'),
      learn: [
        b('Subtraction as taking away and counting back', 'সরিয়ে নেওয়া ও পেছনে গুনে বিয়োগ'),
        b('Fact families linking addition and subtraction', 'যোগ ও বিয়োগের সম্পর্ক'),
        b('Checking subtraction answers with objects', 'বস্তু দিয়ে বিয়োগের উত্তর যাচাই'),
      ],
      home: b('Share biscuits or fruit and ask "how many are left?"', 'বিস্কুট বা ফল ভাগ করে জিজ্ঞেস করুন "কয়টি বাকি রইল?"'),
      milestone: b('Subtracts within 20 with confidence', 'আত্মবিশ্বাসের সাথে ২০-এর মধ্যে বিয়োগ করে'),
    },
    {
      theme: b('Plants and living things', 'উদ্ভিদ ও জীবজগৎ'),
      learn: [
        b('Living and non-living things around school', 'স্কুলের চারপাশের জীব ও জড় বস্তু'),
        b('What plants need: sunlight, water and soil', 'গাছের বৃদ্ধির জন্য সূর্যের আলো, পানি ও মাটি'),
        b('Caring for a classroom plant', 'শ্রেণিকক্ষের গাছের যত্ন নেওয়া'),
      ],
      home: b('Plant a bean or gram seed in a cup and watch it sprout.', 'কাপে একটি ছোলা বা শিমের বীজ লাগিয়ে অঙ্কুরোদগম দেখুন।'),
      milestone: b('Explains what a plant needs to grow', 'গাছের বেড়ে ওঠার উপাদান বলতে পারে'),
    },
    {
      theme: b('Numbers to 100: tens and ones', '১০০ পর্যন্ত সংখ্যা: দশক ও একক'),
      learn: [
        b('Bundling sticks into tens and ones', 'কাঠির আঁটি দিয়ে দশক ও একক বোঝা'),
        b('Reading, writing and comparing numbers to 100', '১০০ পর্যন্ত সংখ্যা পড়া, লেখা ও তুলনা'),
        b('Skip counting in 2s, 5s and 10s', '২, ৫ ও ১০ করে লাফিয়ে গোনা'),
      ],
      home: b('Bundle 10 straws or toothpicks and count by tens.', '১০টি করে কাঠি বেঁধে দশ দশ করে গুনুন।'),
      milestone: b('Builds and compares two-digit numbers to 100', '১০০ পর্যন্ত দুই অঙ্কের সংখ্যা গঠন ও তুলনা করে'),
    },
    {
      theme: b('Simple sentences and stories', 'সহজ বাক্য ও গল্প'),
      learn: [
        b('Reading short 4-line stories aloud', '৪ লাইনের ছোট গল্প জোরে পড়া'),
        b('Writing simple sentences with capital letters and full stops', 'বড় হাতের অক্ষর ও পূর্ণচ্ছেদসহ সহজ বাক্য লেখা'),
        b('Naming words (nouns) and describing words', 'নামপদ ও বিশেষণ শব্দ চেনা'),
      ],
      home: b('Ask your child to retell today’s story in their own words.', 'সন্তানকে আজকের পড়া গল্প নিজের ভাষায় বলতে বলুন।'),
      milestone: b('Writes 2–3 clear sentences about a picture', 'ছবি দেখে ২–৩টি পরিষ্কার বাক্য লেখে'),
    },
    {
      theme: b('Shapes and measuring', 'আকৃতি ও পরিমাপ'),
      learn: [
        b('2D shapes (circle, triangle, square, rectangle) and 3D solids', 'দ্বিমাত্রিক ও ত্রিমাত্রিক (ঘনক, গোলক) আকৃতি'),
        b('Measuring length using hand spans and rulers', 'বিঘত ও স্কেল দিয়ে দৈর্ঘ্য মাপা'),
        b('Comparing heavier, lighter and capacity', 'ভারী-হালকা ও ধারণক্ষমতার তুলনা'),
      ],
      home: b('Measure a table and a book using hand spans together.', 'একসাথে বিঘত দিয়ে টেবিল ও বইয়ের দৈর্ঘ্য মাপুন।'),
      milestone: b('Identifies 2D and 3D shapes and measures length', '২ডি ও ৩ডি আকৃতি চেনে ও দৈর্ঘ্য মাপে'),
    },
    {
      theme: b('Time, days and Bangladeshi money', 'সময়, দিন ও বাংলাদেশি টাকা'),
      learn: [
        b("Reading o'clock and half-past on a clock", 'ঘড়িতে ঘণ্টা ও সাড়ে সময় পড়া'),
        b('Days of the week and Bangla/English months', 'সপ্তাহের দিন ও বাংলা-ইংরেজি মাস'),
        b('Recognising 1, 2, 5, 10 and 20 taka notes', '১, ২, ৫, ১০ ও ২০ টাকার নোট চেনা'),
      ],
      home: b('Ask your child to read the clock at breakfast and bedtime.', 'নাশতা ও ঘুমানোর সময় ঘড়ি দেখে সময় বলতে দিন।'),
      milestone: b('Tells time to the half hour and identifies notes', 'আধা ঘণ্টা পর্যন্ত সময় বলে ও টাকার নোট চেনে'),
    },
    {
      theme: b('Our home and Bangladesh', 'আমাদের বাড়ি ও বাংলাদেশ'),
      learn: [
        b('National flag, anthem and national symbols', 'জাতীয় পতাকা, সংগীত ও জাতীয় প্রতীক'),
        b('Six seasons of Bangladesh', 'বাংলাদেশের ছয় ঋতু'),
        b('Cleanliness at home, school and neighbourhood', 'বাড়ি, স্কুল ও পরিবেশ পরিষ্কার রাখা'),
      ],
      home: b('Find your home district together on a map of Bangladesh.', 'বাংলাদেশের মানচিত্রে নিজের জেলা খুঁজে দেখুন।'),
      milestone: b('Names Bangladesh’s national symbols and seasons', 'বাংলাদেশের জাতীয় প্রতীক ও ঋতুর নাম বলে'),
    },
    {
      theme: b('Logic, patterns and memory', 'যুক্তি, নকশা ও স্মৃতি'),
      learn: [
        b('Number patterns (e.g. 2, 4, 6, __)', 'সংখ্যার ধারা (যেমন ২, ৪, ৬, __)'),
        b('Ordering 4–5 events in sequence', '৪–৫টি ঘটনা ক্রমানুসারে সাজানো'),
        b('Visual memory and spot-the-difference games', 'দৃষ্টি-স্মৃতি ও পার্থক্য খোঁজার খেলা'),
      ],
      home: b('Play "what’s missing?" with 5 everyday items on a tray.', 'ট্রেতে ৫টি জিনিস রেখে "কোনটি নেই?" খেলা খেলুন।'),
      milestone: b('Completes number and picture patterns', 'সংখ্যা ও ছবির নকশা সম্পূর্ণ করে'),
    },
    {
      theme: b('Reading showcase and Class 2 prep', 'পড়ার প্রদর্শনী ও দ্বিতীয় শ্রেণির প্রস্তুতি'),
      learn: [
        b('Reading a favourite short story to the class', 'ক্লাসের সামনে প্রিয় ছোট গল্প পড়ে শোনানো'),
        b('Mixed addition and subtraction games within 50', '৫০-এর মধ্যে যোগ-বিয়োগের মজার খেলা'),
        b('Organising the year’s portfolio', 'সারা বছরের কাজের সংগ্রহ গুছিয়ে রাখা'),
      ],
      home: b('Look through your child’s notebooks together and praise their effort.', 'সন্তানের খাতাগুলো একসাথে দেখে তার চেষ্টার প্রশংসা করুন।'),
      milestone: b('Reads short stories fluently and adds/subtracts within 20', 'সাবলীলভাবে ছোট গল্প পড়ে ও ২০-এর মধ্যে যোগ-বিয়োগ করে'),
    },
  ],

  class2: [
    {
      theme: b('Building independent habits', 'স্বাধীনভাবে পড়ার অভ্যাস'),
      learn: [
        b('Organising books and checking daily work', 'বই-খাতা গুছিয়ে রাখা ও নিজের কাজ যাচাই'),
        b('Revising numbers to 100 and 2-digit sums', '১০০ পর্যন্ত সংখ্যা ও দুই অঙ্কের যোগ-বিয়োগ ঝালাই'),
        b('Reading short passages smoothly', 'ছোট অনুচ্ছেদ সাবলীলভাবে পড়া'),
      ],
      home: b('Keep a daily 25-minute reading and practice slot.', 'প্রতিদিন ২৫ মিনিট পড়া ও অনুশীলনের সময় রাখুন।'),
      milestone: b('Reads short passages aloud with expression', 'ভাবসহকারে ছোট অনুচ্ছেদ জোরে পড়তে পারে'),
    },
    {
      theme: b('Place value to 1000', '১০০০ পর্যন্ত স্থানীয় মান'),
      learn: [
        b('Hundreds, tens and ones up to 1000', '১০০০ পর্যন্ত শতক, দশক ও একক'),
        b('Expanded form and comparing 3-digit numbers', 'বিস্তারিত রূপ ও তিন অঙ্কের সংখ্যার তুলনা'),
        b('Even and odd numbers', 'জোড় ও বিজোড় সংখ্যা'),
      ],
      home: b('Read house numbers or page numbers aloud and name hundreds, tens, ones.', 'বইয়ের পৃষ্ঠা নম্বর পড়ে শতক, দশক ও একক আলাদা করুন।'),
      milestone: b('Reads, writes and compares 3-digit numbers', 'তিন অঙ্কের সংখ্যা পড়ে, লেখে ও তুলনা করে'),
    },
    {
      theme: b('2-digit addition with regrouping', 'হাতে রেখে দুই অঙ্কের যোগ'),
      learn: [
        b('Adding two 2-digit numbers with carrying', 'হাতে রেখে দুই অঙ্কের সংখ্যার যোগ'),
        b('Mental addition of tens', 'মনে মনে দশকের যোগ'),
        b('2-digit word problems from daily life', 'দৈনন্দিন জীবনের যোগের কথার অঙ্ক'),
      ],
      home: b('Add two grocery bills under 100 taka together.', '১০০ টাকার কম দুটি বাজারের হিসাব একসাথে যোগ করুন।'),
      milestone: b('Solves 2-digit addition with regrouping', 'হাতে রেখে দুই অঙ্কের যোগ সমাধান করে'),
    },
    {
      theme: b('2-digit subtraction with regrouping', 'হাতে রেখে দুই অঙ্কের বিয়োগ'),
      learn: [
        b('Subtracting 2-digit numbers by borrowing', 'ধার নিয়ে দুই অঙ্কের সংখ্যার বিয়োগ'),
        b('Using addition to check subtraction', 'যোগ করে বিয়োগের উত্তর যাচাই'),
        b('Comparing "how many more" word problems', '"কত বেশি বা কম" কথার অঙ্ক'),
      ],
      home: b('Calculate change from a 50 or 100 taka note during shopping.', 'কেনাকাটায় ৫০ বা ১০০ টাকার নোট থেকে কত ফেরত পাবেন হিসাব করুন।'),
      milestone: b('Solves 2-digit subtraction accurately', 'সঠিকভাবে দুই অঙ্কের বিয়োগ সমাধান করে'),
    },
    {
      theme: b('Reading comprehension and vocabulary', 'বুঝে পড়া ও শব্দভাণ্ডার'),
      learn: [
        b('Answering who, what and where questions', 'কে, কী এবং কোথায় প্রশ্নের উত্তর দেওয়া'),
        b('Synonyms, antonyms and Bangla juktaborno', 'সমার্থক, বিপরীত শব্দ ও বাংলা যুক্তবর্ণ'),
        b('Using a picture dictionary', 'ছবির অভিধান ব্যবহার করা'),
      ],
      home: b('After reading a story, ask three "who, what, where" questions.', 'গল্প পড়ার পর "কে, কী, কোথায়" নিয়ে তিনটি প্রশ্ন করুন।'),
      milestone: b('Answers comprehension questions in full sentences', 'পূর্ণ বাক্যে প্রশ্নের উত্তর দিতে পারে'),
    },
    {
      theme: b('Introduction to multiplication', 'গুণের প্রাথমিক ধারণা'),
      learn: [
        b('Multiplication as repeated addition and equal groups', 'বারবার যোগ ও সমান দল হিসেবে গুণ'),
        b('Times tables of 2, 3, 4 and 5', '২, ৩, ৪ ও ৫-এর ঘরের নামতা'),
        b('Equal sharing as early division', 'সমান ভাগের মাধ্যমে ভাগের ধারণা'),
      ],
      home: b('Count pairs of shoes or groups of 5 spoons at home.', 'বাড়িতে জোড়া জুতা বা ৫টি করে চামচের দল গুনুন।'),
      milestone: b('Recalls tables of 2, 3, 4 and 5 confidently', '২ থেকে ৫-এর নামতা আত্মবিশ্বাসের সাথে বলে'),
    },
    {
      theme: b('Writing connected sentences', 'ধারাবাহিক বাক্য লেখা'),
      learn: [
        b('Writing 4–5 sentences on a familiar topic', 'পরিচিত বিষয়ে ৪–৫টি বাক্য লেখা'),
        b('Using nouns, verbs and adjectives', 'বিশেষ্য, ক্রিয়া ও বিশেষণ ব্যবহার'),
        b('Punctuation: full stops, commas and question marks', 'বিরামচিহ্ন: দাঁড়ি, কমা ও প্রশ্নবোধক চিহ্ন'),
      ],
      home: b('Encourage your child to write 3–4 sentences about their weekend.', 'ছুটির দিন নিয়ে ৩–৪টি বাক্য লিখতে উৎসাহ দিন।'),
      milestone: b('Writes a short 5-sentence paragraph neatly', 'পরিষ্কারভাবে ৫ বাক্যের একটি ছোট অনুচ্ছেদ লেখে'),
    },
    {
      theme: b('Animals, food and habitats', 'প্রাণী, খাদ্য ও আবাসস্থল'),
      learn: [
        b('Herbivores, carnivores and omnivores', 'তৃণভোজী, মাংসাশী ও সর্বভুক প্রাণী'),
        b('Animal homes: nests, burrows and ponds', 'প্রাণীর আবাস: বাসা, গর্ত ও পুকুর'),
        b('Healthy balanced meals and clean water', 'সুষম খাবার ও বিশুদ্ধ পানির গুরুত্ব'),
      ],
      home: b('Notice birds and insects near home and talk about what they eat.', 'বাড়ির আশেপাশের পাখি ও পোকা দেখে তারা কী খায় আলোচনা করুন।'),
      milestone: b('Groups animals by what they eat and where they live', 'খাদ্য ও আবাস অনুযায়ী প্রাণী শ্রেণিবিন্যাস করে'),
    },
    {
      theme: b('Measuring length, weight and time', 'দৈর্ঘ্য, ওজন ও সময় পরিমাপ'),
      learn: [
        b('Measuring in centimetres, metres and kilograms', 'সেন্টিমিটার, মিটার ও কিলোগ্রামে মাপা'),
        b('Telling time to the quarter hour', 'ঘড়িতে সোয়া ও পৌনে সময় পড়া'),
        b('Reading a calendar: weeks, days and dates', 'ক্যালেন্ডার দেখে সপ্তাহ, দিন ও তারিখ বলা'),
      ],
      home: b('Use a ruler to measure pencils, notebooks and spoons in cm.', 'স্কেল দিয়ে পেনসিল, খাতা ও চামচ সেন্টিমিটারে মাপুন।'),
      milestone: b('Measures in cm and reads quarter-hour times', 'সেমিতে মাপতে ও ঘড়ির সময় বলতে পারে'),
    },
    {
      theme: b('Rivers, districts and festivals', 'নদী, জেলা ও উৎসব'),
      learn: [
        b('Major rivers and crops of Bangladesh', 'বাংলাদেশের প্রধান নদী ও ফসল'),
        b('Cultural festivals and respecting neighbours', 'সাংস্কৃতিক উৎসব ও প্রতিবেশীদের সম্মান'),
        b('Using directions: north, south, east, west', 'দিক চেনা: উত্তর, দক্ষিণ, পূর্ব, পশ্চিম'),
      ],
      home: b('Point out east (sunrise) and west (sunset) from your home.', 'বাড়ি থেকে পূর্ব (সূর্যোদয়) ও পশ্চিম (সূর্যাস্ত) দিক দেখিয়ে দিন।'),
      milestone: b('Names major rivers of Bangladesh and the 4 directions', 'বাংলাদেশের প্রধান নদী ও চারটি দিকের নাম বলে'),
    },
    {
      theme: b('Puzzles, symmetry and data', 'ধাঁধা, প্রতিসাম্য ও তথ্য'),
      learn: [
        b('Lines of symmetry in shapes and leaves', 'আকৃতি ও পাতায় প্রতিসাম্য রেখা'),
        b('Reading simple tally marks and pictograms', 'ট্যালি চিহ্ন ও চিত্রলেখ পড়া'),
        b('Number riddles and missing-operator puzzles', 'সংখ্যার ধাঁধা ও চিহ্ন বসানোর খেলা'),
      ],
      home: b('Fold a paper heart or butterfly to see matching halves.', 'কাগজ ভাঁজ করে সমান দুই অর্ধেক বা প্রতিসাম্য দেখুন।'),
      milestone: b('Reads a pictogram and finds lines of symmetry', 'চিত্রলেখ পড়ে ও প্রতিসাম্য রেখা খুঁজে পায়'),
    },
    {
      theme: b('Storytelling and Class 3 readiness', 'গল্প বলা ও তৃতীয় শ্রেণির প্রস্তুতি'),
      learn: [
        b('Presenting a short story or poem to the class', 'ক্লাসে ছোট গল্প বা কবিতা উপস্থাপন'),
        b('Reviewing 3-digit numbers and tables 2–5', 'তিন অঙ্কের সংখ্যা ও ২–৫-এর নামতা ঝালাই'),
        b('Reflecting on favourite learning moments', 'বছরের প্রিয় শেখার অভিজ্ঞতা ভাগাভাগি'),
      ],
      home: b('Celebrate progress by letting your child read a whole story to family.', 'পরিবারের সবাইকে একটি পুরো গল্প পড়ে শোনানোর সুযোগ দিন।'),
      milestone: b('Reads and writes short stories and solves 2-digit maths', 'ছোট গল্প পড়ে ও লেখে এবং দুই অঙ্কের অঙ্ক সমাধান করে'),
    },
  ],

  class3: [
    {
      theme: b('Stepping up to Class 3', 'তৃতীয় শ্রেণিতে নতুন অধ্যায়'),
      learn: [
        b('Keeping subject-wise notebooks and study goals', 'বিষয়ভিত্তিক খাতা রাখা ও পড়ার লক্ষ্য ঠিক করা'),
        b('Place value to 10,000 and rounding to tens', '১০,০০০ পর্যন্ত স্থানীয় মান ও আসন্ন মান'),
        b('Reading fluency check in Bangla and English', 'বাংলা ও ইংরেজি পড়ার সাবলীলতা যাচাই'),
      ],
      home: b('Create a weekly homework timetable together.', 'একসাথে সাপ্তাহিক বাড়ির কাজের রুটিন তৈরি করুন।'),
      milestone: b('Keeps organised notebooks and reads 4-digit numbers', 'গোছানো খাতা রাখে ও চার অঙ্কের সংখ্যা পড়ে'),
    },
    {
      theme: b('Multiplication mastery', 'গুণের দক্ষতা অর্জন'),
      learn: [
        b('Times tables from 6 to 12', '৬ থেকে ১২-এর ঘরের নামতা'),
        b('Multiplying 2- and 3-digit numbers by 1 digit', 'এক অঙ্কের সংখ্যা দিয়ে দুই ও তিন অঙ্কের গুণ'),
        b('Mental maths shortcuts', 'মুখে মুখে দ্রুত গুণের কৌশল'),
      ],
      home: b('Play quick times-table quizzes during car or walking trips.', 'যাতায়াতের পথে মুখে মুখে নামতার কুইজ খেলুন।'),
      milestone: b('Recalls tables up to 12 and multiplies 3-digit numbers', '১২ পর্যন্ত নামতা বলে ও তিন অঙ্কের গুণ করে'),
    },
    {
      theme: b('Division and 2-step problems', 'ভাগ ও দুই ধাপের কথার অঙ্ক'),
      learn: [
        b('Long division of 2- and 3-digit numbers', 'দুই ও তিন অঙ্কের সংখ্যার ভাগ'),
        b('Understanding quotients and remainders', 'ভাগফল ও ভাগশেষ বোঝা'),
        b('Solving 2-step word problems', 'দুই ধাপের কথার অঙ্ক সমাধান'),
      ],
      home: b('Share items equally at home and check if any are left over.', 'বাড়িতে সমান ভাগ করে কতটি অবশিষ্ট থাকে তা হিসাব করুন।'),
      milestone: b('Solves division with remainders and 2-step problems', 'ভাগশেষসহ ভাগ ও দুই ধাপের অঙ্ক সমাধান করে'),
    },
    {
      theme: b('Reading for main ideas', 'মূলভাব বুঝে পড়া'),
      learn: [
        b('Finding the main idea and supporting details', 'অনুচ্ছেদের মূলভাব ও সহায়ক তথ্য খুঁজে বের করা'),
        b('Guessing new word meanings from context', 'প্রসঙ্গ বুঝে নতুন শব্দের অর্থ অনুমান'),
        b('Summarising a short story in 3 sentences', 'ছোট গল্প ৩ বাক্যে সংক্ষেপে বলা'),
      ],
      home: b('Read a short children’s article together and ask "what was the main point?"', 'একসাথে ছোট একটি লেখা পড়ে জিজ্ঞেস করুন "মূল কথা কী ছিল?"'),
      milestone: b('Summarises a passage in their own words', 'নিজের ভাষায় অনুচ্ছেদের সারাংশ বলতে পারে'),
    },
    {
      theme: b('Human body and food chains', 'মানবদেহ ও খাদ্যশৃঙ্খল'),
      learn: [
        b('Major organs: heart, lungs, stomach and brain', 'হৃৎপিণ্ড, ফুসফুস, পাকস্থলী ও মস্তিষ্কের কাজ'),
        b('Producers, consumers and simple food chains', 'উৎপাদক, খাদক ও সহজ খাদ্যশৃঙ্খল'),
        b('Hygiene, exercise and balanced nutrition', 'স্বাস্থ্যবিধি, ব্যায়াম ও সুষম পুষ্টি'),
      ],
      home: b('Draw a 3-step food chain from your garden or neighbourhood.', 'বাগান বা আশেপাশের পরিবেশ থেকে ৩ ধাপের খাদ্যশৃঙ্খল আঁকুন।'),
      milestone: b('Explains a food chain and major body organs', 'খাদ্যশৃঙ্খল ও প্রধান অঙ্গের কাজ ব্যাখ্যা করে'),
    },
    {
      theme: b('Understanding fractions', 'ভগ্নাংশের ধারণা'),
      learn: [
        b('Halves, thirds, quarters and fifths of shapes', 'অর্ধেক, তৃতীয়াংশ, চতুর্থাংশ ও পঞ্চমাংশ'),
        b('Numerator and denominator meaning', 'লব ও হরের অর্থ'),
        b('Comparing fractions with the same denominator', 'সমহর বিশিষ্ট ভগ্নাংশের তুলনা'),
      ],
      home: b('Cut a roti or fruit into equal parts and name each fraction.', 'রুটি বা ফল সমান ভাগে কেটে ভগ্নাংশের নাম বলুন।'),
      milestone: b('Identifies and compares simple fractions', 'সহজ ভগ্নাংশ চেনে ও তুলনা করে'),
    },
    {
      theme: b('Paragraph writing and grammar', 'অনুচ্ছেদ লেখা ও ব্যাকরণ'),
      learn: [
        b('Writing structured paragraphs with a topic sentence', 'মূল বাক্যসহ গোছানো অনুচ্ছেদ লেখা'),
        b('Present, past and future tenses in sentences', 'বর্তমান, অতীত ও ভবিষ্যৎ কাল'),
        b('Bangla sandhi basics and sentence making', 'সহজ বাংলা সন্ধি ও বাক্য গঠন'),
      ],
      home: b('Ask your child to write a 5-sentence Friday diary entry.', 'প্রতি শুক্রবার ৫ বাক্যের একটি দিনলিপি লিখতে বলুন।'),
      milestone: b('Writes a clear paragraph with correct tense', 'সঠিক কালে পরিষ্কার অনুচ্ছেদ লেখে'),
    },
    {
      theme: b('Matter, water and energy', 'পদার্থ, পানি ও শক্তি'),
      learn: [
        b('Solids, liquids and gases in daily life', 'কঠিন, তরল ও বায়বীয় পদার্থ'),
        b('Heating, cooling and changes of state', 'তাপ ও শীতে পদার্থের অবস্থার পরিবর্তন'),
        b('Saving water and electricity at home', 'পানি ও বিদ্যুৎ সাশ্রয়ের উপায়'),
      ],
      home: b('Freeze water into ice and melt it to observe state changes.', 'পানি জমিয়ে বরফ ও গলিয়ে তরল হওয়ার পরিবর্তন পর্যবেক্ষণ করুন।'),
      milestone: b('Classifies solids, liquids and gases accurately', 'কঠিন, তরল ও বায়বীয় পদার্থ সঠিকভাবে আলাদা করে'),
    },
    {
      theme: b('Bangladesh and Global Studies', 'বাংলাদেশ ও বিশ্বপরিচয়'),
      learn: [
        b('Eight divisions of Bangladesh and key landmarks', 'বাংলাদেশের আটটি বিভাগ ও গুরুত্বপূর্ণ স্থান'),
        b('Rights and duties of a young citizen', 'ছোট নাগরিক হিসেবে অধিকার ও দায়িত্ব'),
        b('Continents and oceans on a world map', 'বিশ্ব মানচিত্রে মহাদেশ ও মহাসাগর'),
      ],
      home: b('Find all 8 divisions on a map of Bangladesh together.', 'মানচিত্রে বাংলাদেশের ৮টি বিভাগ একসাথে খুঁজে দেখুন।'),
      milestone: b('Names the 8 divisions and 7 continents', '৮টি বিভাগ ও ৭টি মহাদেশের নাম বলে'),
    },
    {
      theme: b('Perimeter, charts and logic', 'পরিসীমা, লেখচিত্র ও যুক্তি'),
      learn: [
        b('Finding perimeter of squares and rectangles', 'বর্গ ও আয়তক্ষেত্রের পরিসীমা নির্ণয়'),
        b('Drawing and reading simple bar charts', 'সহজ স্তম্ভলেখ আঁকা ও পড়া'),
        b('Number sequences and verbal analogies', 'সংখ্যার ক্রম ও শব্দের উপমা'),
      ],
      home: b('Record the daily weather for 7 days and make a bar chart.', '৭ দিনের আবহাওয়া লিখে একটি স্তম্ভলেখ তৈরি করুন।'),
      milestone: b('Calculates perimeter and interprets bar charts', 'পরিসীমা বের করে ও স্তম্ভলেখ পড়ে'),
    },
    {
      theme: b('Informal letters and comprehension', 'ব্যক্তিগত চিঠি ও অনুচ্ছেদ অনুশীলন'),
      learn: [
        b('Writing an informal letter to a friend or relative', 'বন্ধু বা আত্মীয়কে ব্যক্তিগত চিঠি লেখা'),
        b('Reading unseen passages and answering "why" questions', 'অজানা অনুচ্ছেদ পড়ে "কেন" প্রশ্নের উত্তর'),
        b('Proofreading own spelling and punctuation', 'নিজের বানান ও বিরামচিহ্ন যাচাই করা'),
      ],
      home: b('Help your child write a short thank-you note to a grandparent or aunt.', 'দাদা-দাদি বা আত্মীয়কে একটি ছোট ধন্যবাদ-চিঠি লিখতে সাহায্য করুন।'),
      milestone: b('Writes an informal letter with correct format', 'সঠিক কাঠামোয় ব্যক্তিগত চিঠি লেখে'),
    },
    {
      theme: b('Science project and presentation', 'বিজ্ঞান প্রকল্প ও উপস্থাপনা'),
      learn: [
        b('Building a small group science or social model', 'দলগতভাবে বিজ্ঞান বা সামাজিক মডেল তৈরি'),
        b('Explaining steps and reasoning aloud', 'কাজের ধাপ ও যুক্তি বুঝিয়ে বলা'),
        b('Revising Class 3 maths and language skills', 'তৃতীয় শ্রেণির গণিত ও ভাষা পুনরালোচনা'),
      ],
      home: b('Listen to your child rehearse their project talk at home.', 'বাড়িতে সন্তানের প্রকল্প উপস্থাপনার অনুশীলন শুনুন।'),
      milestone: b('Presents a project clearly and reasons through answers', 'স্পষ্টভাবে প্রকল্প উপস্থাপন করে ও যুক্তি দেখায়'),
    },
  ],

  class4: [
    {
      theme: b('Independent study and large numbers', 'স্বাধীন অধ্যয়ন ও বড় সংখ্যা'),
      learn: [
        b('Making study notes and checking errors independently', 'নিজে নোট তৈরি ও ভুল সংশোধনের অভ্যাস'),
        b('Place value up to lakhs and crores (millions)', 'লক্ষ ও কোটি পর্যন্ত স্থানীয় মান'),
        b('Adding and subtracting 5- and 6-digit numbers', '৫ ও ৬ অঙ্কের সংখ্যার যোগ ও বিয়োগ'),
      ],
      home: b('Review weekly test goals and help set a quiet study corner.', 'সাপ্তাহিক লক্ষ্য ঠিক করে নিরিবিলি পড়ার জায়গা গুছিয়ে দিন।'),
      milestone: b('Reads and computes with 6-digit numbers', '৬ অঙ্কের সংখ্যা পড়ে ও যোগ-বিয়োগ করে'),
    },
    {
      theme: b('Multi-digit multiplication and division', 'বড় গুণ ও দীর্ঘ ভাগ'),
      learn: [
        b('Multiplying 3-digit by 2-digit numbers', 'তিন অঙ্কের সংখ্যাকে দুই অঙ্কের সংখ্যা দিয়ে গুণ'),
        b('Dividing by 2-digit divisors', 'দুই অঙ্কের ভাজক দিয়ে ভাগ'),
        b('Multi-step real-world word problems', 'বহু-ধাপের বাস্তবভিত্তিক কথার অঙ্ক'),
      ],
      home: b('Work out monthly household quantities (e.g. rice or milk per month) together.', 'মাসিক ঘরোয়া হিসাব (যেমন মাসে কত লিটার দুধ) একসাথে বের করুন।'),
      milestone: b('Solves multi-digit multiplication and long division', 'বড় গুণ ও দীর্ঘ ভাগ সঠিকভাবে সমাধান করে'),
    },
    {
      theme: b('Deepening reading and critical thinking', 'গভীর পাঠ ও বিশ্লেষণ'),
      learn: [
        b('Distinguishing fact from opinion in texts', 'লেখায় তথ্য ও মতামতের পার্থক্য বোঝা'),
        b('Inferring character feelings and motives', 'চরিত্রের অনুভূতি ও উদ্দেশ্য অনুমান করা'),
        b('Using prefixes, suffixes and idioms', 'উপসর্গ, প্রত্যয় ও বাগধারা শেখা'),
      ],
      home: b('Discuss a story’s characters and ask "why did they choose that?"', 'গল্পের চরিত্র নিয়ে জিজ্ঞেস করুন "তারা কেন এমন সিদ্ধান্ত নিল?"'),
      milestone: b('Infers meaning and separates fact from opinion', 'অন্তর্নিহিত অর্থ বোঝে ও তথ্য-মতামত আলাদা করে'),
    },
    {
      theme: b('Equivalent and unlike fractions', 'সমতুল ও ভিন্ন হর ভগ্নাংশ'),
      learn: [
        b('Finding equivalent fractions and simplifying', 'সমতুল ভগ্নাংশ ও লঘিষ্ঠ আকার'),
        b('Comparing and ordering unlike fractions', 'ভিন্ন হরের ভগ্নাংশের তুলনা ও ক্রম'),
        b('Adding and subtracting fractions with like denominators', 'সমহর ভগ্নাংশের যোগ ও বিয়োগ'),
      ],
      home: b('Compare recipe measurements (1/2 cup vs 2/4 cup) in the kitchen.', 'রান্নাঘরে ১/২ কাপ ও ২/৪ কাপের সমতা মেপে দেখান।'),
      milestone: b('Simplifies and compares unlike fractions', 'ভিন্ন হরের ভগ্নাংশ সরল ও তুলনা করে'),
    },
    {
      theme: b('Decimals and money precision', 'দশমিক ও টাকার সূক্ষ্ম হিসাব'),
      learn: [
        b('Tenths and hundredths on a number line', 'সংখ্যারেখায় দশমাংশ ও শতাংশ'),
        b('Converting simple fractions to decimals', 'সহজ ভগ্নাংশকে দশমিকে রূপান্তর'),
        b('Adding and subtracting decimals in money and length', 'টাকা ও দৈর্ঘ্যে দশমিকের যোগ-বিয়োগ'),
      ],
      home: b('Read decimal weights on packaged groceries and add two items.', 'প্যাকেটের ওজন (যেমন ১.৫ কেজি) দেখে দশমিকের যোগ করুন।'),
      milestone: b('Converts tenths/hundredths and adds decimals', 'দশমাংশ-শতাংশ রূপান্তর ও দশমিক যোগ করে'),
    },
    {
      theme: b('Compositions, letters and grammar', 'রচনা, চিঠি ও ব্যাকরণ'),
      learn: [
        b('Writing 3-paragraph compositions with clear flow', 'তিন অনুচ্ছেদে গোছানো রচনা লেখা'),
        b('Formal applications and personal letters', 'দরখাস্ত ও ব্যক্তিগত চিঠি লেখা'),
        b('Parts of speech, articles and subject-verb agreement', 'পদ প্রকরণ, আর্টিকেল ও ক্রিয়ার সঠিক রূপ'),
      ],
      home: b('Have your child draft a short application or book review.', 'সন্তানকে একটি ছোট দরখাস্ত বা বইয়ের রিভিউ লিখতে দিন।'),
      milestone: b('Writes a coherent 3-paragraph essay', 'সুসংগঠিত তিন অনুচ্ছেদের রচনা লেখে'),
    },
    {
      theme: b('Angles, area and perimeter', 'কোণ, ক্ষেত্রফল ও পরিসীমা'),
      learn: [
        b('Measuring acute, right and obtuse angles with a protractor', 'চাঁদার সাহায্যে সূক্ষ্ম, সম ও স্থূলকোণ মাপা'),
        b('Types of triangles by sides and angles', 'বাহু ও কোণভেদে ত্রিভুজের প্রকারভেদ'),
        b('Area and perimeter of rectangles and squares', 'আয়ত ও বর্গের ক্ষেত্রফল ও পরিসীমা'),
      ],
      home: b('Measure the length and width of a room or mat to find its area.', 'ঘরের মেঝে বা মাদুরের দৈর্ঘ্য-প্রস্থ মেপে ক্ষেত্রফল বের করুন।'),
      milestone: b('Measures angles and calculates rectangle area', 'কোণ মাপে ও আয়তক্ষেত্রের ক্ষেত্রফল নির্ণয় করে'),
    },
    {
      theme: b('Energy, light, sound and electricity', 'শক্তি, আলো, শব্দ ও বিদ্যুৎ'),
      learn: [
        b('Sources of light, shadow formation and reflection', 'আলোর উৎস, ছায়া তৈরি ও প্রতিফলন'),
        b('How sound travels and electrical safety', 'শব্দের সঞ্চালন ও বিদ্যুৎ ব্যবহারে সতর্কতা'),
        b('Renewable vs non-renewable energy', 'নবায়নযোগ্য ও অনবায়নযোগ্য শক্তি'),
      ],
      home: b('Make shadow puppets with a torch and notice how shadows change size.', 'টর্চ জ্বালিয়ে হাতের ছায়া ছোট-বড় করে পর্যবেক্ষণ করুন।'),
      milestone: b('Explains shadows, sound and safe electricity use', 'ছায়া, শব্দ ও নিরাপদ বিদ্যুৎ ব্যবহার ব্যাখ্যা করে'),
    },
    {
      theme: b('Ecosystems and environmental care', 'বাস্তুতন্ত্র ও পরিবেশ সুরক্ষা'),
      learn: [
        b('Adaptation of plants and animals to habitats', 'পরিবেশের সাথে উদ্ভিদ ও প্রাণীর অভিযোজন'),
        b('Soil, water and air pollution causes', 'মাটি, পানি ও বায়ু দূষণের কারণ'),
        b('Reducing plastic and planting trees', 'প্লাস্টিক কমানো ও বৃক্ষরোপণ'),
      ],
      home: b('Sort household waste into reusable and non-reusable items.', 'বাড়ির বর্জ্য পুনর্ব্যবহারযোগ্য ও অযোগ্য ভাগে আলাদা করুন।'),
      milestone: b('Explains how living things adapt and how to reduce pollution', 'অভিযোজন ও দূষণ কমানোর উপায় বর্ণনা করে'),
    },
    {
      theme: b('History and geography of Bangladesh', 'বাংলাদেশের ইতিহাস ও ভূগোল'),
      learn: [
        b('The 1952 Language Movement and 1971 Liberation War', '১৯৫২-এর ভাষা আন্দোলন ও ১৯৭১-এর মুক্তিযুদ্ধ'),
        b('Agricultural resources, industries and transport', 'কৃষি সম্পদ, শিল্প ও যোগাযোগ ব্যবস্থা'),
        b('Reading map scales and legends', 'মানচিত্রের স্কেল ও প্রতীক পড়া'),
      ],
      home: b('Share family stories or books about 1952 and 1971.', '১৯৫২ ও ১৯৭১ নিয়ে বই পড়ুন বা পারিবারিক গল্প বলুন।'),
      milestone: b('Describes key events of 1952 and 1971 accurately', '১৯৫২ ও ১৯৭১-এর গুরুত্বপূর্ণ ঘটনা সঠিকভাবে বলে'),
    },
    {
      theme: b('Data tables, averages and reasoning', 'উপাত্ত সারণি, গড় ও যুক্তি'),
      learn: [
        b('Calculating simple averages (mean)', 'সহজ গড় নির্ণয় করা'),
        b('Comparing double bar graphs and tables', 'সারণি ও স্তম্ভলেখ থেকে তথ্য বিশ্লেষণ'),
        b('Logic puzzles and pattern rules', 'যুক্তির ধাঁধা ও প্যাটার্নের নিয়ম'),
      ],
      home: b('Track daily reading minutes for 5 days and calculate the average.', '৫ দিনের পড়ার সময় লিখে গড় সময় বের করুন।'),
      milestone: b('Computes averages and analyses data tables', 'গড় বের করে ও উপাত্ত সারণি বিশ্লেষণ করে'),
    },
    {
      theme: b('Debate, revision and Class 5 readiness', 'বিতর্ক, পুনরালোচনা ও পঞ্চম শ্রেণির প্রস্তুতি'),
      learn: [
        b('Preparing short persuasive speeches', 'ছোট যুক্তিপূর্ণ বক্তব্য তৈরি ও উপস্থাপন'),
        b('Full-year review of fractions, decimals and geometry', 'ভগ্নাংশ, দশমিক ও জ্যামিতির সামগ্রিক পুনরালোচনা'),
        b('Setting study targets for Class 5', 'পঞ্চম শ্রেণির জন্য পড়ার লক্ষ্য নির্ধারণ'),
      ],
      home: b('Hold a friendly 2-minute family discussion on a fun topic.', 'একটি মজার বিষয়ে পরিবারের সাথে ২ মিনিটের যুক্তি-আলোচনা করুন।'),
      milestone: b('Speaks persuasively and solves Class 4 core problems', 'যুক্তিসহ কথা বলে ও চতুর্থ শ্রেণির মূল অঙ্ক সমাধান করে'),
    },
  ],

  class5: [
    {
      theme: b('Primary completion mindset', 'প্রাথমিক সমাপনী প্রস্তুতি'),
      learn: [
        b('Time management and structured revision plans', 'সময় ব্যবস্থাপনা ও গোছানো পুনরালোচনা পরিকল্পনা'),
        b('Factors, multiples, prime and composite numbers', 'গুণনীয়ক, গুণিতক, মৌলিক ও যৌগিক সংখ্যা'),
        b('Order of operations (BODMAS) with brackets', 'বন্ধনীসহ সরল অঙ্কের নিয়ম'),
      ],
      home: b('Help build a balanced study and rest schedule for the final primary year.', 'পঞ্চম শ্রেণির জন্য পড়া ও বিশ্রামের সুষম রুটিন তৈরি করুন।'),
      milestone: b('Solves bracket expressions and identifies primes', 'বন্ধনীর সরল অঙ্ক করে ও মৌলিক সংখ্যা চেনে'),
    },
    {
      theme: b('HCF, LCM and number mastery', 'গসাগু, লসাগু ও সংখ্যার দক্ষতা'),
      learn: [
        b('Finding HCF and LCM using prime factorisation', 'মৌলিক উৎপাদকের সাহায্যে গসাগু ও লসাগু'),
        b('Word problems using HCF and LCM', 'গসাগু ও লসাগুর বাস্তবভিত্তিক কথার অঙ্ক'),
        b('Estimation and reasonableness checks', 'আনুমানিক হিসাব ও উত্তর যাচাই'),
      ],
      home: b('Solve a real scheduling puzzle (e.g. two buses meeting) using LCM.', 'দুটি বাস কখন একসাথে মিলবে—এমন লসাগুর ধাঁধা সমাধান করুন।'),
      milestone: b('Applies HCF and LCM to word problems', 'কথার অঙ্কে গসাগু ও লসাগু প্রয়োগ করে'),
    },
    {
      theme: b('Fraction and decimal operations', 'ভগ্নাংশ ও দশমিকের চার প্রক্রিয়া'),
      learn: [
        b('Adding, subtracting, multiplying and dividing fractions', 'ভগ্নাংশের যোগ, বিয়োগ, গুণ ও ভাগ'),
        b('Multiplying and dividing decimals', 'দশমিকের গুণ ও ভাগ'),
        b('Converting fluently between fractions and decimals', 'ভগ্নাংশ ও দশমিকের পারস্পরিক রূপান্তর'),
      ],
      home: b('Scale a recipe up or down by 1.5x or 1/2 together.', 'রান্নার উপকরণ ১.৫ গুণ বা অর্ধেক করে হিসাব করুন।'),
      milestone: b('Performs all four operations on fractions and decimals', 'ভগ্নাংশ ও দশমিকের চার প্রক্রিয়া সমাধান করে'),
    },
    {
      theme: b('Percentages, ratios and unitary method', 'শতকরা, অনুপাত ও ঐকিক নিয়ম'),
      learn: [
        b('Understanding percentages and discounts', 'শতকরা হিসাব ও ছাড় নির্ণয়'),
        b('Simple ratios and unitary method problems', 'সহজ অনুপাত ও ঐকিক নিয়মের অঙ্ক'),
        b('Profit, loss and simple interest basics', 'লাভ-ক্ষতি ও সরল মুনাফার প্রাথমিক ধারণা'),
      ],
      home: b('Calculate a 10% or 20% discount on a price tag when shopping.', 'কেনাকাটায় ১০% বা ২০% ছাড়ের হিসাব করে দেখান।'),
      milestone: b('Solves percentage, ratio and unitary problems', 'শতকরা, অনুপাত ও ঐকিক নিয়মের অঙ্ক সমাধান করে'),
    },
    {
      theme: b('Critical reading and unseen passages', 'গভীর পাঠ ও অজানা অনুচ্ছেদ'),
      learn: [
        b('Analysing theme, tone and cause-effect in texts', 'লেখার মূলভাব, সুর ও কারণ-ফলাফল বিশ্লেষণ'),
        b('Answering unseen comprehension with precision', 'অজানা অনুচ্ছেদ থেকে সুনির্দিষ্ট উত্তর লেখা'),
        b('Expanding academic vocabulary in Bangla and English', 'বাংলা ও ইংরেজিতে উচ্চতর শব্দভাণ্ডার বৃদ্ধি'),
      ],
      home: b('Read a newspaper feature weekly and summarise it in 4 bullet points.', 'সপ্তাহে একটি প্রতিবেদন পড়ে ৪টি মূল পয়েন্টে সংক্ষেপ করুন।'),
      milestone: b('Analyses unseen passages accurately under time limits', 'নির্ধারিত সময়ে অজানা অনুচ্ছেদ সঠিকভাবে বিশ্লেষণ করে'),
    },
    {
      theme: b('Essays, formal writing and grammar', 'রচনা, আনুষ্ঠানিক লেখা ও ব্যাকরণ'),
      learn: [
        b('Writing multi-paragraph essays with intro and conclusion', 'ভূমিকা ও উপসংহারসহ পূর্ণাঙ্গ রচনা লেখা'),
        b('Formal letters, applications and dialogue writing', 'দরখাস্ত, আনুষ্ঠানিক চিঠি ও সংলাপ রচনা'),
        b('Complex sentences, voice and punctuation accuracy', 'জটিল বাক্য, বাচ্য ও নিখুঁত বিরামচিহ্ন'),
      ],
      home: b('Review one written essay each week for structure and clarity.', 'প্রতি সপ্তাহে একটি রচনা পড়ে কাঠামো ও স্পষ্টতা যাচাই করুন।'),
      milestone: b('Writes polished essays and formal applications', 'মানসম্মত রচনা ও দরখাস্ত লিখতে পারে'),
    },
    {
      theme: b('Geometry, circles and unit conversion', 'জ্যামিতি, বৃত্ত ও একক রূপান্তর'),
      learn: [
        b('Properties of circles: radius, diameter and chord', 'বৃত্তের ব্যাসার্ধ, ব্যাস ও জ্যা'),
        b('Area of triangles and composite shapes', 'ত্রিভুজ ও যৌগিক আকৃতির ক্ষেত্রফল'),
        b('Converting metric units of length, mass and volume', 'দৈর্ঘ্য, ভর ও আয়তনের মেট্রিক একক রূপান্তর'),
      ],
      home: b('Measure circular lids or plates to verify diameter equals twice radius.', 'গোল ঢাকনা বা থালা মেপে ব্যাসার্ধ ও ব্যাসের সম্পর্ক যাচাই করুন।'),
      milestone: b('Solves circle, area and metric conversion problems', 'বৃত্ত, ক্ষেত্রফল ও একক রূপান্তরের অঙ্ক করে'),
    },
    {
      theme: b('Scientific inquiry: forces, Earth and space', 'বৈজ্ঞানিক অনুসন্ধান: বল, পৃথিবী ও মহাকাশ'),
      learn: [
        b('Gravity, friction and simple machines', 'মহাকর্ষ, ঘর্ষণ ও সরল যন্ত্র'),
        b('Day-night cycle, seasons and the solar system', 'দিন-রাত, ঋতু পরিবর্তন ও সৌরজগৎ'),
        b('Designing a fair experiment with variables', 'পরীক্ষার মাধ্যমে বৈজ্ঞানিক অনুমান যাচাই'),
      ],
      home: b('Observe the moon’s shape every few nights and sketch its phases.', 'কয়েক রাত পরপর চাঁদের আকৃতি দেখে ছবি আঁকুন।'),
      milestone: b('Explains Earth’s rotation, forces and fair testing', 'পৃথিবীর ঘূর্ণন, বল ও বৈজ্ঞানিক পরীক্ষা ব্যাখ্যা করে'),
    },
    {
      theme: b('Water cycle, health and climate', 'পানিচক্র, স্বাস্থ্য ও জলবায়ু'),
      learn: [
        b('Evaporation, condensation and the water cycle', 'বাষ্পীভবন, ঘনীভবন ও পানিচক্র'),
        b('Infectious diseases, hygiene and first aid', 'সংক্রামক রোগ প্রতিরোধ, স্বাস্থ্যবিধি ও প্রাথমিক চিকিৎসা'),
        b('Climate change impacts in Bangladesh', 'বাংলাদেশে জলবায়ু পরিবর্তনের প্রভাব'),
      ],
      home: b('Check your home’s first-aid kit together and learn each item’s use.', 'বাড়ির ফার্স্ট-এইড বক্স দেখে প্রতিটি জিনিসের ব্যবহার জানুন।'),
      milestone: b('Illustrates the water cycle and disease prevention', 'পানিচক্র এঁকে বোঝায় ও রোগ প্রতিরোধের উপায় বলে'),
    },
    {
      theme: b('Bangladesh civics, heritage and the world', 'নাগরিক জ্ঞান, ঐতিহ্য ও বিশ্ব'),
      learn: [
        b('Structure of local government and civic responsibility', 'স্থানীয় সরকার ও নাগরিক দায়িত্ব'),
        b('World heritage sites and culture of Bangladesh', 'বাংলাদেশের বিশ্ব ঐতিহ্য ও সংস্কৃতি'),
        b('Global cooperation and Sustainable Development Goals', 'বৈশ্বিক সহযোগিতা ও টেকসই উন্নয়ন লক্ষ্য'),
      ],
      home: b('Research one UNESCO heritage site in Bangladesh together.', 'বাংলাদেশের একটি ইউনেস্কো ঐতিহ্যবাহী স্থান সম্পর্কে একসাথে জানুন।'),
      milestone: b('Explains civic duties and Bangladesh’s heritage', 'নাগরিক দায়িত্ব ও বাংলাদেশের ঐতিহ্য বর্ণনা করে'),
    },
    {
      theme: b('Data graphs and exam problem-solving', 'উপাত্ত লেখচিত্র ও পরীক্ষার কৌশল'),
      learn: [
        b('Interpreting line graphs, bar charts and pie data', 'রেখাচিত্র, স্তম্ভলেখ ও উপাত্ত বিশ্লেষণ'),
        b('Checking work systematically under exam timing', 'পরীক্ষার সময়ে ধাপে ধাপে উত্তর যাচাই'),
        b('Solving multi-concept challenge problems', 'একাধিক অধ্যায়ের সমন্বিত চ্যালেঞ্জিং অঙ্ক'),
      ],
      home: b('Practise one timed 20-minute mixed worksheet each weekend.', 'প্রতি সপ্তাহান্তে ২০ মিনিটের মিশ্র অনুশীলনী সমাধান করুন।'),
      milestone: b('Interprets graphs and manages timed problem sets', 'লেখচিত্র বিশ্লেষণ করে ও নির্ধারিত সময়ে অঙ্ক শেষ করে'),
    },
    {
      theme: b('Mock revision and secondary readiness', 'মডেল পুনরালোচনা ও মাধ্যমিক প্রস্তুতি'),
      learn: [
        b('Full-syllabus revision across all core subjects', 'সকল মূল বিষয়ের পূর্ণাঙ্গ পুনরালোচনা'),
        b('Presenting a capstone research or science project', 'বছরের সমাপনী গবেষণা বা বিজ্ঞান প্রকল্প উপস্থাপন'),
        b('Building confidence for Class 6 admission', 'ষষ্ঠ শ্রেণিতে ভর্তির জন্য আত্মবিশ্বাস অর্জন'),
      ],
      home: b('Celebrate completing primary school and talk positively about Class 6.', 'প্রাথমিক শিক্ষা সমাপ্তি উদযাপন করুন ও ষষ্ঠ শ্রেণি নিয়ে উৎসাহ দিন।'),
      milestone: b('Completes primary-level revision ready for Class 6', 'ষষ্ঠ শ্রেণির জন্য পূর্ণ প্রস্তুত হয়ে প্রাথমিক স্তর সম্পন্ন করে'),
    },
  ],
}

/** Gentle early focus for skills that need more time (months 1–3). */
const SKILL_FOCUS: Record<Skill, { learn: Bi; home: Bi }> = {
  math: {
    learn: b('Extra hands-on counting and number games', 'বাড়তি হাতে-কলমে গোনা ও সংখ্যার খেলা'),
    home: b('Play a 5-minute number game every day, like counting steps or prices.', 'প্রতিদিন ৫ মিনিট সংখ্যার খেলা খেলুন, যেমন সিঁড়ি বা দাম গোনা।'),
  },
  language: {
    learn: b('Daily story time with picture talk', 'প্রতিদিন ছবি দেখে গল্প বলার সময়'),
    home: b('Read aloud together for 10 minutes and talk about the pictures.', 'একসাথে ১০ মিনিট জোরে পড়ুন এবং ছবি নিয়ে কথা বলুন।'),
  },
  logic: {
    learn: b('Puzzle and pattern play in small groups', 'ছোট দলে ধাঁধা ও নকশার খেলা'),
    home: b('Do a simple puzzle or sorting game together.', 'একসাথে সহজ ধাঁধা বা সাজানোর খেলা খেলুন।'),
  },
  memory: {
    learn: b('Memory games with cards and songs', 'কার্ড ও গানের মাধ্যমে স্মৃতির খেলা'),
    home: b('Play "what\'s missing?" with a few objects on a tray.', 'ট্রেতে কয়েকটি জিনিস রেখে "কোনটি নেই?" খেলা খেলুন।'),
  },
  science: {
    learn: b('Hands-on nature and science corner', 'হাতে-কলমে প্রকৃতি ও বিজ্ঞান কোণ'),
    home: b('Ask "why?" questions on a short nature walk.', 'ছোট্ট প্রকৃতি-ভ্রমণে "কেন?" প্রশ্ন করুন।'),
  },
  generalKnowledge: {
    learn: b('Picture talks about our country and the world', 'আমাদের দেশ ও পৃথিবী নিয়ে ছবি দেখে আলোচনা'),
    home: b('Share one interesting fact about Bangladesh each day.', 'প্রতিদিন বাংলাদেশ সম্পর্কে একটি মজার তথ্য বলুন।'),
  },
  colorsShapes: {
    learn: b('Colour and shape sorting with play materials', 'খেলনা দিয়ে রং ও আকৃতি সাজানো'),
    home: b('Find and name colours and shapes around the house.', 'ঘরের চারপাশে রং ও আকৃতি খুঁজে নাম বলুন।'),
  },
}

/** Enrichment for strengths (months 9–12). */
const SKILL_ENRICH: Record<Skill, Bi> = {
  math: b('Challenge corner: bonus number puzzles', 'চ্যালেঞ্জ কোণ: বাড়তি সংখ্যার ধাঁধা'),
  language: b('Reading club: longer stories and new words', 'পাঠচক্র: বড় গল্প ও নতুন শব্দ'),
  logic: b('Brain-teaser club: tricky logic puzzles', 'মাথা খাটানোর ক্লাব: কঠিন যুক্তির ধাঁধা'),
  memory: b('Recitation: poems and rhymes by heart', 'আবৃত্তি: মুখস্থ কবিতা ও ছড়া'),
  science: b('Little scientist experiments', 'ছোট্ট বিজ্ঞানীর পরীক্ষা'),
  generalKnowledge: b('Quiz club: fun facts about the world', 'কুইজ ক্লাব: পৃথিবীর মজার তথ্য'),
  colorsShapes: b('Art studio: drawing, design and building', 'আর্ট স্টুডিও: আঁকা, নকশা ও গড়া'),
}

/** Lower-case phrases used inside summary sentences. */
const SKILL_PHRASE: Record<Skill, Bi> = {
  math: b('numbers and maths', 'সংখ্যা ও গণিত'),
  language: b('words and reading', 'ভাষা ও পড়া'),
  logic: b('puzzles and thinking', 'ধাঁধা ও চিন্তা'),
  memory: b('memory', 'স্মৃতিশক্তি'),
  science: b('science and nature', 'বিজ্ঞান ও প্রকৃতি'),
  generalKnowledge: b('the world around us', 'চারপাশের জগৎ'),
  colorsShapes: b('colours and shapes', 'রং ও আকৃতি'),
}

function joinSkills(skills: Skill[], lang: Lang): string {
  const parts = skills.map((s) => SKILL_PHRASE[s][lang])
  if (parts.length <= 1) return parts.join('')
  const head = parts.slice(0, -1).join(', ')
  // Phrases like "numbers and maths" already contain "and", so English joins with "as well as".
  return lang === 'bn' ? `${head} এবং ${parts.at(-1)}` : `${head}, as well as ${parts.at(-1)}`
}

function summaryText(name: string, strong: Skill[], grow: Skill[], lang: Lang): string {
  const s = joinSkills(strong, lang)
  const g = joinSkills(grow, lang)
  if (lang === 'bn') {
    if (strong.length && grow.length)
      return `${name} ${s} বিষয়ে দারুণ দক্ষতা দেখিয়েছে। প্রথম কয়েক মাসে আমরা যত্নের সাথে ${g} বিষয়ে মনোযোগ দেব, আর খেলার মাধ্যমে প্রতিটি দক্ষতা বাড়িয়ে তুলব।`
    if (strong.length)
      return `${name} ${s} বিষয়ে দারুণ দক্ষতা দেখিয়েছে। সারা বছর মজার চ্যালেঞ্জ দিয়ে আমরা এই আগ্রহ আরও বাড়িয়ে তুলব।`
    if (grow.length)
      return `${name} সবে শুরু করছে, আর এটাই স্বাভাবিক। খেলার মাধ্যমে ধাপে ধাপে আমরা ${g} বিষয়ে দক্ষতা গড়ে তুলব।`
    return `${name} আনন্দময় এক শিক্ষাবর্ষের জন্য প্রস্তুত। মাসে মাসে আমরা একসাথে যা শিখব, তা নিচে দেওয়া হলো।`
  }
  if (strong.length && grow.length)
    return `${name} showed real strengths in ${s}. In the first months we'll gently build ${g}, and keep every skill growing through play.`
  if (strong.length) return `${name} showed real strengths in ${s}. We'll add fun challenges to keep that spark growing all year.`
  if (grow.length) return `${name} is just getting started, and that's perfect. We'll gently build ${g} step by step through play.`
  return `${name} is ready for a joyful year of learning. Here is what we'll explore together, month by month.`
}

export type TemplateInput = {
  classId: ClassId
  firstName: string
  results: SkillResults
  lang: Lang
}

/** Builds a class-specific 12-month roadmap tailored to the results: weaker skills early, enrichment late. */
export function buildTemplateRoadmap({ classId, firstName, results, lang }: TemplateInput): Roadmap {
  const { strong, grow } = summarizeSkills(results)
  const templateMonths = CLASS_ROADMAPS[classId] ?? CLASS_ROADMAPS.play
  const safeName = firstName.trim().slice(0, 60) || (lang === 'bn' ? 'আপনার সন্তান' : 'Your child')
  const months = templateMonths.map((m, i) => {
    const learn = m.learn.map((x) => x[lang])
    let homeActivity = m.home[lang]
    const monthNo = i + 1
    // Months 1–2 focus on the first growth area, month 3 on the second.
    const focus = monthNo <= 2 ? grow[0] : monthNo === 3 ? (grow[1] ?? grow[0]) : undefined
    if (focus) {
      learn.push(SKILL_FOCUS[focus].learn[lang])
      if (monthNo === 1) homeActivity = SKILL_FOCUS[focus].home[lang]
    }
    // Months 9–12 add enrichment for strengths, alternating between them.
    if (monthNo >= 9 && strong.length) {
      learn.push(SKILL_ENRICH[strong[(monthNo - 9) % strong.length]][lang])
    }
    return { month: monthNo, theme: m.theme[lang], learn, homeActivity, milestone: m.milestone[lang] }
  })
  return { summary: summaryText(safeName, strong, grow, lang), months }
}

/** Name prefixes that are not a first name ("Md. Ayaan" → "Ayaan"). */
const NAME_PREFIXES = new Set([
  'md', 'md.', 'mohammad', 'muhammad', 'mohammed', 'mst', 'mst.', 'mosammat', 'most.',
  'মো.', 'মোঃ', 'মোহাম্মদ', 'মুহাম্মদ', 'মোছাঃ', 'মোসাম্মৎ', 'মোছা.',
])

/** First meaningful word of the student's name, for friendly text. */
export function firstNameOf(fullName: string): string {
  const words = fullName.trim().split(/\s+/)
  while (words.length > 1 && NAME_PREFIXES.has(words[0].toLowerCase())) words.shift()
  return words[0] || fullName.trim()
}
