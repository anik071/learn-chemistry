import React, { lazy } from 'react';
import SubjectChapterView from './SubjectChapterView.jsx';
import { CHAPTER_FORMULAS } from '../data/chapterFormulas.js';
import { CHAPTERS } from '../data/chaptersMeta.js';

const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const dataModules = import.meta.glob('../data/chapters/chapter*.js');
const visualModules = import.meta.glob('./chapters/Chapter*Visuals.jsx');
const animModules = import.meta.glob('./anim/chem/ChemAnim*.jsx');

const CONFIG = {
  problemTypes: () => import('../data/problemTypes/chemistry.js'),
  subjectBn: 'রসায়ন',
  chapters: CHAPTERS,
  dataLoaders: Object.fromEntries(range(12).map((i) => [i, dataModules[`../data/chapters/chapter${i}.js`]])),
  visuals: Object.fromEntries(range(12).map((i) => [i, lazy(visualModules[`./chapters/Chapter${i}Visuals.jsx`])])),
  anims: Object.fromEntries(
    range(12)
      .filter((i) => animModules[`./anim/chem/ChemAnim${i}.jsx`])
      .map((i) => [i, lazy(animModules[`./anim/chem/ChemAnim${i}.jsx`])])
  ),
  formulas: CHAPTER_FORMULAS,
  formulasSub: (ch) => `অধ্যায় ${ch.bnNumber}-এর পরীক্ষার জন্য প্রয়োজনীয় সূত্র ও রাসায়নিক সমীকরণ।`,
  tableCols: ['বিষয় / পদার্থ', 'রসায়নের দৃষ্টিতে ব্যাখ্যা'],
  shortTitle: 'সংক্ষিপ্ত-উত্তর প্রশ্ন',
  answerLabel: 'উত্তর:',
};

export default function ChapterView(props) {
  return <SubjectChapterView {...props} config={CONFIG} />;
}
