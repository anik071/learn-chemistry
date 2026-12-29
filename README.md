# NCTB Science Lab — Class 9–10 Chemistry, Physics, Biology, Math & Higher Math

Animated, interactive lessons for every chapter of the NCTB Class 9–10 Chemistry (12 chapters), Physics (13 chapters), Biology (জীববিজ্ঞান, 14 chapters), General Math (গণিত, 17 chapters) and Higher Math (উচ্চতর গণিত, 14 chapters) textbooks.

Every chapter in every subject has a **Problem Types** tab: the kinds of questions the board exam asks from that chapter, how to recognise each one, the steps to solve it, a worked sample (solution hidden until clicked) and the usual trap. Biology uses the textbook's own figures: each anatomy diagram (cell, heart, kidney, brain, flower, skeleton …) is the real book figure with numbered, clickable hotspots and a "নিজেকে যাচাই" self-test, every chapter has a **Figures** gallery with captions and a full-screen viewer, and the remaining animations are small simulations (blood-group mixing, BMI/BMR, reflex arc, natural selection, the 10% energy pyramid).

## What each chapter has

| Tab | What it does |
| --- | --- |
| **Live Animation** | Hand-built SVG explainers with play/pause, restart and sliders (Bohr atom, diffusion, titration, blast furnace, Vernier caliper, refraction, induction, half-life …) |
| Figures (biology) | Every figure from that chapter of the textbook, with captions; tap to enlarge, arrow keys to move |
| **Problem Types** | Question types per chapter with "how to spot it", solving steps, a sample with a hidden solution, and a common mistake |
| Worked Examples (math) | Textbook-style problems revealed one step at a time with "next step" / "show all", for solving live on the board |
| Visuals (chemistry, physics) | The original interactive diagrams and tables |
| Theory | Section-by-section notes |
| Formulas / Key Facts | Key formulas (Key Facts with numbers and definitions in biology) |
| Exam Q&A | MCQs with score + explanations, creative questions, short questions |

## Project layout

```
src/
  App.jsx                         home, subject switcher, hash routing (#/physics/3), progress
  components/
    SubjectChapterView.jsx        shared chapter page used by every subject
    ChapterView.jsx               chemistry config (data, visuals, animations, formulas)
    PhysicsChapterView.jsx        physics config
    HeroArt.jsx                   animated hero illustrations
    anim/kit.jsx                  AnimStage, Slider, Segmented, palette, helpers
    anim/chem/ChemAnim1-12.jsx    chemistry animations (lazy-loaded per chapter)
    anim/phys/PhysAnim1-13.jsx    physics animations (lazy-loaded per chapter)
    anim/math/MathAnim1-17.jsx    general math animations
    anim/hmath/HMathAnim1-14.jsx  higher math animations
    anim/bio/BioAnim1-14.jsx      biology animations and labelled diagrams
    anim/bio/bkit.jsx             FigureExplorer (real figure + hotspots + self-test), Explorer, Chips
    anim/mkit.jsx                 graph helpers (scale, Axes, fnPath, ClipBox)
    MathChapterView.jsx, HigherMathChapterView.jsx, BiologyChapterView.jsx   subject configs
    StudyPanels.jsx               Problem Types and Worked Examples tabs
  data/
    chapters/, physics/           chapter content
    math/, hmath/                 math chapter content (theory, formulas, examples, MCQ, CQ)
    biology/figures.js            figure list and captions per chapter (images in public/figs/bio)
    biology/chapter1-14.js        biology content (theory, key facts, MCQ, CQ, problem types)
    problemTypes/                 problem types for chemistry, physics, math, hmath
    mathChaptersMeta.js, biologyChaptersMeta.js   chapter lists with textbook page numbers
```

To add an animation for a new chapter, create `src/components/anim/<subject>/<Prefix>Anim<N>.jsx` that renders one or more `<AnimStage>` blocks — it is picked up automatically.

Every animation has a projector (full-screen) button for classroom use. Animations pause when scrolled out of view and start paused for visitors who prefer reduced motion. Dark mode, keyboard navigation and deep links (`#/chemistry/5`) are supported.

## Run locally

```bash
npm install
npm run dev
```
