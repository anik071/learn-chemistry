import React, { lazy } from 'react';
import SubjectChapterView from './SubjectChapterView.jsx';
import { HMATH_CHAPTERS } from '../data/mathChaptersMeta.js';

const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const dataModules = import.meta.glob('../data/hmath/chapter*.js');
const animModules = import.meta.glob('./anim/hmath/HMathAnim*.jsx');

const CONFIG = {
  problemTypes: () => import('../data/problemTypes/hmath.js'),
  subjectBn: 'উচ্চতর গণিত',
  chapters: HMATH_CHAPTERS,
  dataLoaders: Object.fromEntries(range(14).map((i) => [i, dataModules[`../data/hmath/chapter${i}.js`]])),
  anims: Object.fromEntries(
    range(14)
      .filter((i) => animModules[`./anim/hmath/HMathAnim${i}.jsx`])
      .map((i) => [i, lazy(animModules[`./anim/hmath/HMathAnim${i}.jsx`])])
  ),
  hasExamples: true,
  formulasSub: (ch) => `অধ্যায় ${ch.bnNumber}-এর সব জরুরি সূত্র — প্রতিটির সাথে কখন ব্যবহার করবে তার উদাহরণ।`,
  tableCols: ['বিষয়', 'ব্যাখ্যা / উদাহরণ'],
  shortTitle: 'সংক্ষিপ্ত প্রশ্ন ও সমাধান',
  answerLabel: 'সমাধান:',
};

export default function HigherMathChapterView(props) {
  return <SubjectChapterView {...props} config={CONFIG} />;
}
