import React, { lazy } from 'react';
import SubjectChapterView from './SubjectChapterView.jsx';
import { BIO_CHAPTERS } from '../data/biologyChaptersMeta.js';
import { BIO_FIGURES } from '../data/biology/figures.js';

const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const dataModules = import.meta.glob('../data/biology/chapter*.js');
const animModules = import.meta.glob('./anim/bio/BioAnim*.jsx');

const CONFIG = {
  typesInData: true,
  figures: BIO_FIGURES,
  figureSrc: (name) => `${import.meta.env.BASE_URL}figs/bio/${name}.webp`,
  figureCredit: 'চিত্রগুলো NCTB জীববিজ্ঞান (নবম-দশম শ্রেণি) পাঠ্যবই থেকে নেওয়া।',
  subjectBn: 'জীববিজ্ঞান',
  chapters: BIO_CHAPTERS,
  dataLoaders: Object.fromEntries(range(14).map((i) => [i, dataModules[`../data/biology/chapter${i}.js`]])),
  anims: Object.fromEntries(
    range(14)
      .filter((i) => animModules[`./anim/bio/BioAnim${i}.jsx`])
      .map((i) => [i, lazy(animModules[`./anim/bio/BioAnim${i}.jsx`])])
  ),
  tabLabels: { formulas: 'Key Facts' },
  formulasTitle: 'এক নজরে জরুরি তথ্য',
  plainFacts: true,
  formulasSub: (ch) => `অধ্যায় ${ch.bnNumber}-এর যে তথ্যগুলো পরীক্ষায় বারবার আসে — এক নজরে।`,
  tableCols: ['বিষয়', 'ব্যাখ্যা'],
  shortTitle: 'সংক্ষিপ্ত-উত্তর প্রশ্ন',
  answerLabel: 'উত্তর:',
};

export default function BiologyChapterView(props) {
  return <SubjectChapterView {...props} config={CONFIG} />;
}
