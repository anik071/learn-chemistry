// Chapter outlines for subjects whose lessons are not written yet.
// Titles follow the NCTB Class 9–10 textbooks used in the 2026 academic year.
// Content is intentionally empty — lessons will be added later.

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBn = (n) => String(n).replace(/[0-9]/g, (d) => BN_DIGITS[d]);

const outline = (rows) =>
  rows.map(([bnTitle, enTitle], i) => ({
    id: i + 1,
    bnNumber: toBn(i + 1),
    bnTitle,
    enTitle,
    status: 'coming_soon',
  }));

export const UPCOMING_SUBJECTS = {
  biology: {
    title: 'জীববিজ্ঞান - নবম ও দশম শ্রেণি',
    enTitle: 'Biology — Class 9–10',
    chapters: outline([
      ['জীবন পাঠ', 'Lessons on Life'],
      ['জীবকোষ ও টিস্যু', 'Cell and Tissues of Organisms'],
      ['কোষ বিভাজন', 'Cell Division'],
      ['জীবনীশক্তি', 'Bioenergetics'],
      ['খাদ্য, পুষ্টি এবং পরিপাক', 'Food, Nutrition and Digestion'],
      ['জীবে পরিবহন', 'Transport in Organisms'],
      ['গ্যাসীয় বিনিময়', 'Exchange of Gases'],
      ['রেচন প্রক্রিয়া', 'Human Excretion'],
      ['দৃঢ়তা প্রদান ও চলন', 'Firmness and Locomotion'],
      ['সমন্বয়', 'Co-ordination'],
      ['জীবের প্রজনন', 'Reproduction in Organisms'],
      ['জীবের বংশগতি ও বিবর্তন', 'Heredity and Evolution'],
      ['জীবের পরিবেশ', 'Environment of Life'],
      ['জীবপ্রযুক্তি', 'Biotechnology'],
    ]),
  },
  math: {
    title: 'উচ্চতর গণিত - নবম ও দশম শ্রেণি',
    enTitle: 'Higher Mathematics — Class 9–10',
    chapters: outline([
      ['সেট ও ফাংশন', 'Set and Function'],
      ['বীজগাণিতিক রাশি', 'Algebraic Expressions'],
      ['জ্যামিতি', 'Geometry'],
      ['জ্যামিতিক অঙ্কন', 'Geometric Constructions'],
      ['সমীকরণ', 'Equations'],
      ['অসমতা', 'Inequality'],
      ['অসীম ধারা', 'Infinite Series'],
      ['ত্রিকোণমিতি', 'Trigonometry'],
      ['সূচকীয় ও লগারিদমীয় ফাংশন', 'Exponential and Logarithmic Functions'],
      ['দ্বিপদী বিস্তৃতি', 'Binomial Expansion'],
      ['স্থানাঙ্ক জ্যামিতি', 'Coordinate Geometry'],
      ['সমতলীয় ভেক্টর', 'Planar Vectors'],
      ['ঘন জ্যামিতি', 'Solid Geometry'],
      ['সম্ভাবনা', 'Probability'],
    ]),
  },
};
