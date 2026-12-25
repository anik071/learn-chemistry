import { FlaskConical, Atom, Dna, Calculator } from 'lucide-react';

export const SUBJECTS = [
  { id: 'chemistry', label: 'Chemistry', labelBn: 'রসায়ন', icon: FlaskConical, active: true },
  { id: 'physics', label: 'Physics', labelBn: 'পদার্থবিজ্ঞান', icon: Atom, active: false },
  { id: 'biology', label: 'Biology', labelBn: 'জীববিজ্ঞান', icon: Dna, active: false },
  { id: 'math', label: 'Math', labelBn: 'গণিত', icon: Calculator, active: false },
  { id: 'hmath', label: 'Higher Math', labelBn: 'উচ্চতর গণিত', icon: Calculator, active: false },
];

export const CHAPTERS = [
  {
    id: 1,
    bnNumber: '১',
    bnOrdinal: 'প্রথম অধ্যায়',
    bnTitle: 'রসায়নের ধারণা',
    enTitle: 'The Concepts of Chemistry',
    page: 1,
    status: 'ready',
    summary:
      'রসায়নের উৎপত্তি ও সংজ্ঞা, দৈনন্দিন জীবনে ও বিজ্ঞানের অন্যান্য শাখায় রসায়নের পরিধি, বৈজ্ঞানিক অনুসন্ধান ও গবেষণা প্রক্রিয়ার ধাপ এবং পরীক্ষাগারে গ্লোবালি হারমোনাইজড সিস্টেম (GHS) সতর্কতা চিহ্ন।',
  },
  {
    id: 2,
    bnNumber: '২',
    bnOrdinal: 'দ্বিতীয় অধ্যায়',
    bnTitle: 'পদার্থের অবস্থা',
    enTitle: 'States of Matter',
    page: 17,
    status: 'ready',
    summary:
      'কণার গতিতত্ত্বের সাহায্যে কঠিন, তরল ও গ্যাসীয় অবস্থা, ব্যাপন ও নিঃসরণ, মোমবাতির প্রজ্বলন, গলন ও স্ফুটন লেখচিত্র এবং পাতন ও ঊর্ধ্বপাতন প্রক্রিয়া।',
  },
  {
    id: 3,
    bnNumber: '৩',
    bnOrdinal: 'তৃতীয় অধ্যায়',
    bnTitle: 'পদার্থের গঠন',
    enTitle: 'Structure of Matter',
    page: 35,
    status: 'ready',
    summary:
      'মৌলিক ও যৌগিক পদার্থ, পরমাণুর সাংগঠনিক কণা, রাদারফোর্ড ও বোর পরমাণু মডেল, শক্তিস্তর ও উপশক্তিস্তরে ইলেকট্রন বিন্যাস, আইসোটোপ ও আপেক্ষিক পারমাণবিক ভর।',
  },
  {
    id: 4,
    bnNumber: '৪',
    bnOrdinal: 'চতুর্থ অধ্যায়',
    bnTitle: 'পর্যায় সারণি',
    enTitle: 'Periodic Table',
    page: 59,
    status: 'ready',
    summary:
      'পর্যায় সারণির পটভূমি ও বৈশিষ্ট্য, ইলেকট্রন বিন্যাস থেকে পর্যায় ও গ্রুপ নির্ণয়, ব্যতিক্রমসমূহ, মৌলের পর্যায়বৃত্ত ধর্ম এবং বিশেষ গ্রুপের নাম।',
  },
  {
    id: 5,
    bnNumber: '৫',
    bnOrdinal: 'পঞ্চম অধ্যায়',
    bnTitle: 'রাসায়নিক বন্ধন',
    enTitle: 'Chemical Bonds',
    page: 82,
    status: 'ready',
    summary:
      'যোজ্যতা ইলেকট্রন, যোজনী ও যৌগমূলক, রাসায়নিক ও গাঠনিক সংকেত, অষ্টক ও দুই-এর নিয়ম, আয়নিক, সমযোজী ও ধাতব বন্ধন এবং যৌগের গলনাঙ্ক, দ্রাব্যতা ও বিদ্যুৎ পরিবাহিতা।',
  },
  {
    id: 6,
    bnNumber: '৬',
    bnOrdinal: 'ষষ্ঠ অধ্যায়',
    bnTitle: 'মোলের ধারণা ও রাসায়নিক গণনা',
    enTitle: 'Concept of Mole and Chemical Counting',
    page: 109,
    status: 'ready',
    summary:
      'মোল ও অ্যাভোগেড্রো সংখ্যা, গ্যাসের মোলার আয়তন (২২.৪ লিটার), মোলারিটি (w = SVM/1000), শতকরা সংযুক্তি, স্থূল ও আণবিক সংকেত, স্টয়কিওমিতি, লিমিটিং বিক্রিয়ক ও উৎপাদের শতকরা পরিমাণ।',
  },
  {
    id: 7,
    bnNumber: '৭',
    bnOrdinal: 'সপ্তম অধ্যায়',
    bnTitle: 'রাসায়নিক বিক্রিয়া',
    enTitle: 'Chemical Reactions',
    page: 142,
    status: 'ready',
    summary:
      'ভৌত ও রাসায়নিক পরিবর্তন, একমুখী ও উভমুখী, তাপোৎপাদী ও তাপহারী, রেডক্স (জারণ-বিজারণ ও জারণ সংখ্যা), নন-রেডক্স (প্রশমন ও অধঃক্ষেপণ), বিশেষ বিক্রিয়া, বাস্তব জীবনের বিক্রিয়া ও লা-শাতেলিয়ার নীতি।',
  },
  {
    id: 8,
    bnNumber: '৮',
    bnOrdinal: 'অষ্টম অধ্যায়',
    bnTitle: 'রসায়ন ও শক্তি',
    enTitle: 'Chemistry and Energy',
    page: 168,
    status: 'ready',
    summary:
      'বন্ধন শক্তি দিয়ে ΔH হিসাব, তাপোৎপাদী ও তাপহারী বিক্রিয়া, জীবাশ্ম জ্বালানি ও পরিবেশ, তড়িৎ বিশ্লেষ্য কোষ, গ্যালভানিক ও ড্যানিয়েল কোষ, লবণ সেতু, ড্রাই সেল এবং নিউক্লিয়ার ফিশন ও ফিউশন।',
  },
  {
    id: 9,
    bnNumber: '৯',
    bnOrdinal: 'নবম অধ্যায়',
    bnTitle: 'এসিড-ক্ষারক সমতা',
    enTitle: 'Acid-Base Balance',
    page: 206,
    status: 'ready',
    summary:
      'তীব্র ও মৃদু এসিড-ক্ষার, ধাতব লবণের অধঃক্ষেপণ, pH স্কেল ও গুরুত্ব, প্রশমন ও লবণের প্রকৃতি, এসিড বৃষ্টি, পানির অস্থায়ী ও স্থায়ী খরতা, BOD/COD ও পানি বিশুদ্ধকরণ।',
  },
  {
    id: 10,
    bnNumber: '১০',
    bnOrdinal: 'দশম অধ্যায়',
    bnTitle: 'খনিজ সম্পদ: ধাতু-অধাতু',
    enTitle: 'Mineral Resources: Metal–Nonmetal',
    page: 233,
    status: 'ready',
    summary:
      'খনিজ, শিলা ও আকরিক, ধাতু নিষ্কাশনের ৫টি ধাপ, সক্রিয়তা সিরিজ, বাত্যাচুল্লিতে আয়রন নিষ্কাশন, সংকর ধাতু, ধাতুর ক্ষয়রোধ, ফ্রাশ পদ্ধতিতে সালফার ও স্পর্শ পদ্ধতিতে H₂SO₄।',
  },
  {
    id: 11,
    bnNumber: '১১',
    bnOrdinal: 'একাদশ অধ্যায়',
    bnTitle: 'খনিজ সম্পদ: জীবাশ্ম',
    enTitle: 'Mineral Resources: Fossils',
    page: 261,
    status: 'ready',
    summary:
      'জীবাশ্ম জ্বালানি, পেট্রোলিয়ামের আংশিক পাতন, সমগোত্রীয় শ্রেণি, অ্যালকেন-অ্যালকিন-অ্যালকাইন, অ্যালকোহল-অ্যালডিহাইড-ফ্যাটি এসিড, পলিমার ও জৈব-অজৈব যৌগের পার্থক্য।',
  },
  {
    id: 12,
    bnNumber: '১২',
    bnOrdinal: 'দ্বাদশ অধ্যায়',
    bnTitle: 'আমাদের জীবনে রসায়ন',
    enTitle: 'Chemistry in Our Lives',
    page: 287,
    status: 'ready',
    summary:
      'গৃহস্থালির রসায়ন (খাদ্যলবণ, বেকিং পাউডার, ভিনেগার), পরিষ্কারক সামগ্রী (সাবান, ডিটারজেন্ট, ব্লিচিং পাউডার, গ্লাস ও টয়লেট ক্লিনার), ইউরিয়া সার, ফুড প্রিজারভেটিভস ও শিল্প বর্জ্য।',
  },
];
