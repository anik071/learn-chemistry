import React, { lazy } from 'react';
import SubjectChapterView from './SubjectChapterView.jsx';
import { PHYSICS_FORMULAS } from '../data/physicsFormulas.js';
import { PHYSICS_CHAPTERS } from '../data/physicsChaptersMeta.js';

const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const dataModules = import.meta.glob('../data/physics/chapter*.js');
const visualModules = import.meta.glob('./physics/Chapter*Visuals.jsx');
const animModules = import.meta.glob('./anim/phys/PhysAnim*.jsx');

const CONFIG = {
  problemTypes: () => import('../data/problemTypes/physics.js'),
  subjectBn: 'পদার্থবিজ্ঞান',
  chapters: PHYSICS_CHAPTERS,
  dataLoaders: Object.fromEntries(range(13).map((i) => [i, dataModules[`../data/physics/chapter${i}.js`]])),
  visuals: Object.fromEntries(range(13).map((i) => [i, lazy(visualModules[`./physics/Chapter${i}Visuals.jsx`])])),
  anims: Object.fromEntries(
    range(13)
      .filter((i) => animModules[`./anim/phys/PhysAnim${i}.jsx`])
      .map((i) => [i, lazy(animModules[`./anim/phys/PhysAnim${i}.jsx`])])
  ),
  formulas: PHYSICS_FORMULAS,
  formulasSub: (ch) => `পদার্থবিজ্ঞান অধ্যায় ${ch.bnNumber}-এর পরীক্ষার জন্য প্রয়োজনীয় সূত্র ও গাণিতিক উদাহরণ।`,
  tableCols: ['বিষয় / রাশি', 'পদার্থবিজ্ঞানের ব্যাখ্যা ও মান'],
  shortTitle: 'গাণিতিক ও সংক্ষিপ্ত প্রশ্ন',
  answerLabel: 'সমাধান:',
};

export default function PhysicsChapterView(props) {
  return <SubjectChapterView {...props} config={CONFIG} />;
}
