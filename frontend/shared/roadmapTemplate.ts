// Class-based 12-month roadmap used when the AI is unavailable, slow, or out of attempts.
// The Worker uses it as the fallback, and the browser uses it if the network fails entirely,
// so a roadmap is always shown. Edit the wording here (both languages).
import { CLASS_STAGE, type ClassId, type ClassStage } from './classes'
import type { Bi, Lang } from './i18n'
import type { Roadmap } from './schemas'
import { summarizeSkills, type Skill, type SkillResults } from './skills'

type TemplateMonth = { theme: Bi; learn: [Bi, Bi, Bi]; home: Bi; milestone: Bi }

const b = (en: string, bn: string): Bi => ({ en, bn })

const STAGES: Record<ClassStage, TemplateMonth[]> = {
  // Play and Nursery
  early: [
    {
      theme: b('Settling in', 'স্কুলে মানিয়ে নেওয়া'),
      learn: [
        b('Classroom routines and greetings', 'শ্রেণিকক্ষের নিয়ম ও শুভেচ্ছা বিনিময়'),
        b('Names of classmates and teachers', 'সহপাঠী ও শিক্ষকদের নাম'),
        b('Colours: red, blue and yellow', 'রং: লাল, নীল ও হলুদ'),
      ],
      home: b('Find three things of the same colour around the house together.', 'একসাথে ঘরে একই রঙের তিনটি জিনিস খুঁজে বের করুন।'),
      milestone: b('Comes to class happily and says hello', 'হাসিমুখে ক্লাসে আসে ও শুভেচ্ছা জানায়'),
    },
    {
      theme: b('My body', 'আমার শরীর'),
      learn: [
        b('Body parts and the five senses', 'শরীরের অঙ্গ ও পাঁচ ইন্দ্রিয়'),
        b('Handwashing and tidy habits', 'হাত ধোয়া ও পরিচ্ছন্নতার অভ্যাস'),
        b('Rhymes with actions', 'অঙ্গভঙ্গিসহ ছড়া'),
      ],
      home: b('Play "touch your nose, touch your ear" at bath time.', 'গোসলের সময় "নাক ধরো, কান ধরো" খেলা খেলুন।'),
      milestone: b('Names and points to 8 body parts', 'শরীরের ৮টি অঙ্গ চিনে দেখাতে পারে'),
    },
    {
      theme: b('Shapes around us', 'চারপাশের আকৃতি'),
      learn: [
        b('Circle, square and triangle', 'বৃত্ত, বর্গ ও ত্রিভুজ'),
        b('Sorting by shape and size', 'আকৃতি ও আকার অনুযায়ী সাজানো'),
        b('Big and small, tall and short', 'বড়-ছোট, লম্বা-খাটো'),
      ],
      home: b('Go on a "shape hunt" in the kitchen.', 'রান্নাঘরে "আকৃতি খোঁজা" খেলা খেলুন।'),
      milestone: b('Sorts objects by shape and size', 'আকৃতি ও আকার দেখে জিনিস আলাদা করতে পারে'),
    },
    {
      theme: b('Numbers 1 to 5', 'সংখ্যা ১ থেকে ৫'),
      learn: [
        b('Counting objects up to 5', '৫ পর্যন্ত জিনিস গোনা'),
        b('Matching numbers to groups', 'সংখ্যার সাথে দল মেলানো'),
        b('Finger-counting songs', 'আঙুল গোনার ছড়া'),
      ],
      home: b('Count spoons, steps or shoes together every day.', 'প্রতিদিন একসাথে চামচ, সিঁড়ি বা জুতা গুনুন।'),
      milestone: b('Counts 5 objects one by one', 'একটি একটি করে ৫টি জিনিস গুনতে পারে'),
    },
    {
      theme: b('Animals and their homes', 'প্রাণী ও তাদের ঘর'),
      learn: [
        b('Farm and wild animals', 'গৃহপালিত ও বন্য প্রাণী'),
        b('Where animals live', 'প্রাণীরা কোথায় থাকে'),
        b('Moving like animals in play', 'খেলায় প্রাণীর মতো চলা'),
      ],
      home: b('Look at animal pictures and copy how each one moves.', 'প্রাণীর ছবি দেখে তাদের মতো চলার অভিনয় করুন।'),
      milestone: b('Names 10 animals and where they live', '১০টি প্রাণী ও তাদের ঘর চেনে'),
    },
    {
      theme: b('First letters', 'প্রথম বর্ণ'),
      learn: [
        b('Letter sounds with pictures', 'ছবির সাথে বর্ণের ধ্বনি'),
        b('First Bangla and English letters', 'বাংলা ও ইংরেজি প্রথম বর্ণ'),
        b('Holding a crayon correctly', 'ঠিকভাবে রং পেনসিল ধরা'),
      ],
      home: b('Read a picture book together for 10 minutes.', 'একসাথে ১০ মিনিট ছবির বই পড়ুন।'),
      milestone: b('Recognises 5 letters with their pictures', 'ছবি দেখে ৫টি বর্ণ চেনে'),
    },
    {
      theme: b('Fruits and healthy food', 'ফল ও স্বাস্থ্যকর খাবার'),
      learn: [
        b('Names and colours of fruits', 'ফলের নাম ও রং'),
        b('Healthy and unhealthy snacks', 'স্বাস্থ্যকর ও অস্বাস্থ্যকর খাবার'),
        b('Tasting and describing food', 'স্বাদ নেওয়া ও খাবার বর্ণনা করা'),
      ],
      home: b('Let your child choose and wash a fruit for the family.', 'পরিবারের জন্য সন্তানকে একটি ফল বেছে ধুয়ে আনতে দিন।'),
      milestone: b('Sorts healthy and unhealthy foods', 'স্বাস্থ্যকর ও অস্বাস্থ্যকর খাবার আলাদা করতে পারে'),
    },
    {
      theme: b('Patterns and puzzles', 'নকশা ও ধাঁধা'),
      learn: [
        b('Repeating colour patterns', 'রঙের পুনরাবৃত্ত নকশা'),
        b('Simple 4-piece puzzles', '৪ টুকরার সহজ ধাঁধা'),
        b('"Which one is different?" games', '"কোনটি আলাদা?" খেলা'),
      ],
      home: b('Make a pattern with spoons and cups, then let your child continue it.', 'চামচ আর কাপ দিয়ে নকশা বানান, সন্তানকে বাকিটা সাজাতে দিন।'),
      milestone: b('Continues a simple repeating pattern', 'সহজ পুনরাবৃত্ত নকশা এগিয়ে নিতে পারে'),
    },
    {
      theme: b('Numbers 6 to 10', 'সংখ্যা ৬ থেকে ১০'),
      learn: [
        b('Counting up to 10', '১০ পর্যন্ত গোনা'),
        b('More and fewer', 'বেশি ও কম'),
        b('Number songs and games', 'সংখ্যার গান ও খেলা'),
      ],
      home: b('Count stairs or buttons and ask "which has more?"', 'সিঁড়ি বা বোতাম গুনে জিজ্ঞেস করুন "কোনটি বেশি?"'),
      milestone: b('Counts 10 objects and compares groups', '১০টি জিনিস গুনে দল তুলনা করতে পারে'),
    },
    {
      theme: b('My family and helpers', 'পরিবার ও সাহায্যকারীরা'),
      learn: [
        b('Family members and what they do', 'পরিবারের সদস্য ও তাদের কাজ'),
        b('Community helpers', 'সমাজের সাহায্যকারীরা'),
        b('Saying please and thank you', '"দয়া করে" ও "ধন্যবাদ" বলা'),
      ],
      home: b('Talk about what each family member does during the day.', 'পরিবারের প্রত্যেকে সারাদিন কী করেন, তা নিয়ে গল্প করুন।'),
      milestone: b('Talks about family in short sentences', 'ছোট বাক্যে পরিবারের কথা বলতে পারে'),
    },
    {
      theme: b('Seasons and weather', 'ঋতু ও আবহাওয়া'),
      learn: [
        b('Sunny, rainy and cold days', 'রোদ, বৃষ্টি ও শীতের দিন'),
        b('Clothes for each kind of weather', 'আবহাওয়া অনুযায়ী পোশাক'),
        b('Drawing the sky', 'আকাশ আঁকা'),
      ],
      home: b('Look out of the window each morning and name the weather.', 'প্রতিদিন সকালে জানালা দিয়ে দেখে আবহাওয়ার নাম বলুন।'),
      milestone: b("Describes today's weather", 'আজকের আবহাওয়া বর্ণনা করতে পারে'),
    },
    {
      theme: b('Show and celebrate', 'প্রদর্শনী ও উদযাপন'),
      learn: [
        b('Sharing favourite work', 'প্রিয় কাজ সবাইকে দেখানো'),
        b('Saying rhymes on stage', 'মঞ্চে ছড়া বলা'),
        b('Getting ready for the next class', 'পরের শ্রেণির প্রস্তুতি'),
      ],
      home: b('Make a small "My year" album with drawings.', 'আঁকা ছবি দিয়ে ছোট একটি "আমার বছর" অ্যালবাম বানান।'),
      milestone: b('Speaks confidently in front of the class', 'ক্লাসের সামনে আত্মবিশ্বাসের সাথে কথা বলে'),
    },
  ],
  // Class 1 and Class 2
  lower: [
    {
      theme: b('A fresh start', 'নতুন শুরু'),
      learn: [
        b('Class routines and the reading corner', 'শ্রেণির নিয়ম ও পড়ার কোণ'),
        b('Story time to find each reading level', 'গল্পের মাধ্যমে পড়ার দক্ষতা যাচাই'),
        b('Warm-up with numbers to 100', '১০০ পর্যন্ত সংখ্যার অনুশীলন'),
      ],
      home: b('Set a fixed 20-minute reading time each evening.', 'প্রতি সন্ধ্যায় ২০ মিনিটের নির্দিষ্ট পড়ার সময় ঠিক করুন।'),
      milestone: b('Follows class routines independently', 'নিজে নিজে শ্রেণির নিয়ম মেনে চলে'),
    },
    {
      theme: b('Words and sounds', 'শব্দ ও ধ্বনি'),
      learn: [
        b('Blending sounds into words', 'ধ্বনি মিলিয়ে শব্দ গঠন'),
        b('Reading common sight words', 'চেনা শব্দ দেখে পড়া'),
        b('Neat handwriting on lines', 'লাইনে সুন্দর হাতের লেখা'),
      ],
      home: b('Play "say a word that starts with…" on the way to school.', 'স্কুলে যাওয়ার পথে "এমন শব্দ বলো যা … দিয়ে শুরু" খেলা খেলুন।'),
      milestone: b('Reads 30 common words', '৩০টি সাধারণ শব্দ পড়তে পারে'),
    },
    {
      theme: b('Adding up', 'যোগের মজা'),
      learn: [
        b('Addition with objects and number lines', 'বস্তু ও সংখ্যারেখায় যোগ'),
        b('Number bonds to 10 and 20', '১০ ও ২০ এর সংখ্যা-জোড়'),
        b('Story sums', 'গল্পে যোগ'),
      ],
      home: b('Add the prices of two items while shopping.', 'বাজারে দুটি জিনিসের দাম যোগ করতে দিন।'),
      milestone: b('Adds within 20 confidently', '২০ এর মধ্যে আত্মবিশ্বাসের সাথে যোগ করে'),
    },
    {
      theme: b('Taking away', 'বিয়োগের মজা'),
      learn: [
        b('Subtraction as taking away', 'সরিয়ে নেওয়া হিসেবে বিয়োগ'),
        b('Linked addition and subtraction facts', 'সম্পর্কিত যোগ ও বিয়োগ'),
        b('Checking answers', 'উত্তর যাচাই করা'),
      ],
      home: b('Share snacks and ask "how many are left?"', 'নাশতা ভাগ করে জিজ্ঞেস করুন "কয়টি বাকি রইল?"'),
      milestone: b('Subtracts within 20', '২০ এর মধ্যে বিয়োগ করতে পারে'),
    },
    {
      theme: b('Plants and animals', 'উদ্ভিদ ও প্রাণী'),
      learn: [
        b('Parts of a plant', 'উদ্ভিদের অংশ'),
        b('Living and non-living things', 'জীব ও জড়'),
        b('Caring for a class plant', 'শ্রেণির গাছের যত্ন'),
      ],
      home: b('Grow a seed in a cup and draw it each week.', 'কাপে বীজ লাগিয়ে প্রতি সপ্তাহে তার ছবি আঁকুন।'),
      milestone: b('Explains what plants need to grow', 'উদ্ভিদের বেড়ে ওঠার জন্য কী লাগে তা বলতে পারে'),
    },
    {
      theme: b('Tens and ones', 'দশক ও একক'),
      learn: [
        b('Place value with bundles of sticks', 'কাঠির আঁটি দিয়ে স্থানীয় মান'),
        b('Comparing two-digit numbers', 'দুই অঙ্কের সংখ্যা তুলনা'),
        b('Counting in 2s, 5s and 10s', '২, ৫ ও ১০ করে গোনা'),
      ],
      home: b('Bundle 10 straws or sticks and count by tens.', '১০টি করে কাঠি বেঁধে দশ দশ করে গুনুন।'),
      milestone: b('Reads and builds numbers to 100', '১০০ পর্যন্ত সংখ্যা পড়ে ও গঠন করে'),
    },
    {
      theme: b('Stories and sentences', 'গল্প ও বাক্য'),
      learn: [
        b('Reading short stories aloud', 'জোরে ছোট গল্প পড়া'),
        b('Writing simple sentences', 'সহজ বাক্য লেখা'),
        b('Opposites and describing words', 'বিপরীত ও বর্ণনামূলক শব্দ'),
      ],
      home: b('Ask your child to retell a story in their own words.', 'সন্তানকে নিজের ভাষায় গল্পটি আবার বলতে বলুন।'),
      milestone: b('Writes 2–3 sentences about a picture', 'ছবি দেখে ২–৩টি বাক্য লেখে'),
    },
    {
      theme: b('Shapes and measuring', 'আকৃতি ও পরিমাপ'),
      learn: [
        b('Flat and solid shapes', 'সমতল ও ঘন আকৃতি'),
        b('Measuring with hands and rulers', 'হাত ও স্কেল দিয়ে মাপা'),
        b('Longer, heavier, fuller', 'লম্বা, ভারী, পূর্ণ'),
      ],
      home: b('Measure furniture with hand spans together.', 'একসাথে বিঘত দিয়ে আসবাব মাপুন।'),
      milestone: b('Measures and compares lengths', 'দৈর্ঘ্য মেপে তুলনা করতে পারে'),
    },
    {
      theme: b('Time and money', 'সময় ও টাকা'),
      learn: [
        b("O'clock and half past", 'ঘণ্টা ও সাড়ে'),
        b('Days of the week and months', 'সপ্তাহের দিন ও মাস'),
        b('Coins and notes', 'পয়সা ও টাকার নোট'),
      ],
      home: b('Let your child read the clock at meal times.', 'খাবারের সময় সন্তানকে ঘড়ি দেখে সময় বলতে দিন।'),
      milestone: b('Tells the time to the half hour', 'আধা ঘণ্টা পর্যন্ত সময় বলতে পারে'),
    },
    {
      theme: b('Our country', 'আমাদের দেশ'),
      learn: [
        b('Flag, capital and national symbols', 'পতাকা, রাজধানী ও জাতীয় প্রতীক'),
        b('Rivers and seasons of Bangladesh', 'বাংলাদেশের নদী ও ঋতু'),
        b('Festivals and culture', 'উৎসব ও সংস্কৃতি'),
      ],
      home: b('Look at a map of Bangladesh and find your district.', 'বাংলাদেশের মানচিত্রে নিজের জেলা খুঁজে দেখুন।'),
      milestone: b('Names the national symbols of Bangladesh', 'বাংলাদেশের জাতীয় প্রতীকগুলোর নাম বলতে পারে'),
    },
    {
      theme: b('Puzzles and memory', 'ধাঁধা ও স্মৃতি'),
      learn: [
        b('Putting pictures in order', 'ছবি ক্রমানুসারে সাজানো'),
        b('Memory card games', 'স্মৃতির কার্ড খেলা'),
        b('Pattern puzzles', 'নকশার ধাঁধা'),
      ],
      home: b('Play "what\'s missing?" with 5 objects on a tray.', 'ট্রেতে ৫টি জিনিস রেখে "কোনটি নেই?" খেলা খেলুন।'),
      milestone: b('Remembers and orders 5 items', '৫টি জিনিস মনে রেখে ক্রমে সাজাতে পারে'),
    },
    {
      theme: b('Showcase and next steps', 'প্রদর্শনী ও পরের ধাপ'),
      learn: [
        b('Reading a story to the class', 'ক্লাসকে গল্প পড়ে শোনানো'),
        b('Maths games review', 'গণিতের খেলায় পুনরালোচনা'),
        b("A portfolio of the year's work", 'বছরের কাজের সংগ্রহ'),
      ],
      home: b('Celebrate progress by looking through the portfolio together.', 'একসাথে কাজের সংগ্রহ দেখে অগ্রগতি উদযাপন করুন।'),
      milestone: b('Reads a short story fluently', 'সাবলীলভাবে ছোট গল্প পড়ে'),
    },
  ],
  // Class 3, 4 and 5
  upper: [
    {
      theme: b('Getting started', 'শুরুর প্রস্তুতি'),
      learn: [
        b('Study habits and class routines', 'পড়ার অভ্যাস ও শ্রেণির নিয়ম'),
        b('Friendly reading and maths check-in', 'পড়া ও গণিতের প্রাথমিক যাচাই'),
        b('Setting personal goals', 'নিজের লক্ষ্য ঠিক করা'),
      ],
      home: b('Make a weekly homework timetable together.', 'একসাথে সাপ্তাহিক বাড়ির কাজের রুটিন বানান।'),
      milestone: b('Keeps an organised notebook', 'গোছানো খাতা রাখে'),
    },
    {
      theme: b('Number power', 'সংখ্যার শক্তি'),
      learn: [
        b('Place value to thousands and beyond', 'হাজার ও তার বেশি পর্যন্ত স্থানীয় মান'),
        b('Quick mental maths', 'মুখে মুখে দ্রুত হিসাব'),
        b('Times tables practice', 'নামতা অনুশীলন'),
      ],
      home: b('Quiz times tables at dinner or on the way to school.', 'খাবারের টেবিলে বা স্কুলের পথে নামতার কুইজ খেলুন।'),
      milestone: b('Recalls times tables with confidence', 'আত্মবিশ্বাসের সাথে নামতা বলতে পারে'),
    },
    {
      theme: b('Reading for meaning', 'বুঝে পড়া'),
      learn: [
        b('Main idea and details', 'মূলভাব ও খুঁটিনাটি'),
        b('New words in context', 'প্রসঙ্গে নতুন শব্দ'),
        b('Answering why and how questions', 'কেন ও কীভাবে প্রশ্নের উত্তর'),
      ],
      home: b('Read a short news story together and ask "why?"', 'একসাথে পত্রিকার একটি ছোট খবর পড়ে "কেন?" জিজ্ঞেস করুন।'),
      milestone: b('Summarises a passage in own words', 'নিজের ভাষায় অনুচ্ছেদের সারাংশ বলে'),
    },
    {
      theme: b('Multiply and divide', 'গুণ ও ভাগ'),
      learn: [
        b('Multiplication strategies', 'গুণের কৌশল'),
        b('Division as sharing and grouping', 'ভাগ: সমান ভাগ ও দলে ভাগ'),
        b('Word problems', 'কথার অঙ্ক'),
      ],
      home: b('Share fruit equally among the family and write the sum.', 'পরিবারের সবার মধ্যে ফল সমান ভাগ করে অঙ্কটি লিখুন।'),
      milestone: b('Solves 2-step word problems', 'দুই ধাপের কথার অঙ্ক সমাধান করে'),
    },
    {
      theme: b('The living world', 'জীবজগৎ'),
      learn: [
        b('Food chains and habitats', 'খাদ্যশৃঙ্খল ও আবাসস্থল'),
        b('How the human body works', 'মানবদেহ কীভাবে কাজ করে'),
        b('Healthy living', 'স্বাস্থ্যকর জীবন'),
      ],
      home: b('Visit a park and list living and non-living things.', 'পার্কে গিয়ে জীব ও জড় বস্তুর তালিকা করুন।'),
      milestone: b('Explains a simple food chain', 'একটি সহজ খাদ্যশৃঙ্খল ব্যাখ্যা করতে পারে'),
    },
    {
      theme: b('Fractions', 'ভগ্নাংশ'),
      learn: [
        b('Halves, quarters and thirds', 'অর্ধেক, চতুর্থাংশ ও তৃতীয়াংশ'),
        b('Equivalent fractions', 'সমতুল ভগ্নাংশ'),
        b('Fractions in recipes and money', 'রান্না ও টাকায় ভগ্নাংশ'),
      ],
      home: b('Cut a roti into equal parts and name the fractions.', 'রুটি সমান ভাগে কেটে ভগ্নাংশের নাম বলুন।'),
      milestone: b('Compares simple fractions', 'সহজ ভগ্নাংশ তুলনা করতে পারে'),
    },
    {
      theme: b('Writing well', 'সুন্দর লেখা'),
      learn: [
        b('Paragraph writing', 'অনুচ্ছেদ লেখা'),
        b('Grammar: tense and agreement', 'ব্যাকরণ: কাল ও মিল'),
        b('Letters and short essays', 'চিঠি ও ছোট রচনা'),
      ],
      home: b('Ask your child to write a short diary entry every Friday.', 'প্রতি শুক্রবার সন্তানকে ছোট একটি দিনলিপি লিখতে বলুন।'),
      milestone: b('Writes a clear paragraph with correct grammar', 'সঠিক ব্যাকরণে পরিষ্কার অনুচ্ছেদ লেখে'),
    },
    {
      theme: b('Matter and energy', 'পদার্থ ও শক্তি'),
      learn: [
        b('Solids, liquids and gases', 'কঠিন, তরল ও বায়বীয়'),
        b('Simple experiments', 'সহজ পরীক্ষা'),
        b('Saving water and electricity', 'পানি ও বিদ্যুৎ সাশ্রয়'),
      ],
      home: b('Freeze and melt water together and talk about what changed.', 'একসাথে পানি জমিয়ে আবার গলিয়ে কী বদলাল তা নিয়ে কথা বলুন।'),
      milestone: b('Describes how water changes state', 'পানির অবস্থার পরিবর্তন বর্ণনা করতে পারে'),
    },
    {
      theme: b('Logic and problem solving', 'যুক্তি ও সমস্যা সমাধান'),
      learn: [
        b('Number patterns and sequences', 'সংখ্যার নকশা ও ক্রম'),
        b('Logic puzzles and analogies', 'যুক্তির ধাঁধা ও উপমা'),
        b('Directions and maps', 'দিক ও মানচিত্র'),
      ],
      home: b('Solve one puzzle or riddle together each evening.', 'প্রতি সন্ধ্যায় একসাথে একটি ধাঁধা সমাধান করুন।'),
      milestone: b('Explains the reasoning behind an answer', 'উত্তরের পেছনের যুক্তি বুঝিয়ে বলতে পারে'),
    },
    {
      theme: b('Bangladesh and the world', 'বাংলাদেশ ও বিশ্ব'),
      learn: [
        b('History and important days', 'ইতিহাস ও গুরুত্বপূর্ণ দিবস'),
        b('Divisions, rivers and resources', 'বিভাগ, নদী ও সম্পদ'),
        b('Countries and continents', 'দেশ ও মহাদেশ'),
      ],
      home: b('Talk about Victory Day and Language Day and what they mean.', 'বিজয় দিবস ও ভাষা দিবস এবং এর তাৎপর্য নিয়ে আলোচনা করুন।'),
      milestone: b('Shares facts about Bangladesh confidently', 'আত্মবিশ্বাসের সাথে বাংলাদেশের তথ্য বলে'),
    },
    {
      theme: b('Decimals and data', 'দশমিক ও উপাত্ত'),
      learn: [
        b('Decimals with money', 'টাকার মাধ্যমে দশমিক'),
        b('Reading tables and bar charts', 'সারণি ও স্তম্ভলেখ পড়া'),
        b('Measuring and converting units', 'পরিমাপ ও একক রূপান্তর'),
      ],
      home: b('Write down the temperature each day for a week and draw a chart.', 'এক সপ্তাহ প্রতিদিনের তাপমাত্রা লিখে একটি চার্ট আঁকুন।'),
      milestone: b('Reads and makes a simple bar chart', 'সহজ স্তম্ভলেখ পড়ে ও আঁকে'),
    },
    {
      theme: b('Projects and presenting', 'প্রকল্প ও উপস্থাপনা'),
      learn: [
        b('A group science or social project', 'দলগত বিজ্ঞান বা সামাজিক প্রকল্প'),
        b('Presenting to the class', 'ক্লাসে উপস্থাপনা'),
        b('Year review and next-class goals', 'বছরের পর্যালোচনা ও পরের শ্রেণির লক্ষ্য'),
      ],
      home: b('Help your child practise their presentation at home.', 'বাড়িতে সন্তানকে উপস্থাপনার অনুশীলনে সাহায্য করুন।'),
      milestone: b('Presents a project with confidence', 'আত্মবিশ্বাসের সাথে প্রকল্প উপস্থাপন করে'),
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

/** Builds a 12-month roadmap tailored to the results: weaker skills early, enrichment late. */
export function buildTemplateRoadmap({ classId, firstName, results, lang }: TemplateInput): Roadmap {
  const { strong, grow } = summarizeSkills(results)
  const months = STAGES[CLASS_STAGE[classId]].map((m, i) => {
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
  return { summary: summaryText(firstName, strong, grow, lang), months }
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
