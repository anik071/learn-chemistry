# NCTB Science Lab — Class 9–10 Chemistry, Physics, Math & Higher Math

Animated, interactive lessons for every chapter of the NCTB Class 9–10 Chemistry (12 chapters), Physics (13 chapters), General Math (গণিত, 17 chapters) and Higher Math (উচ্চতর গণিত, 14 chapters) textbooks. Biology shows its chapter outline and is marked "coming soon".

The two math subjects are written for teachers as well as students: every chapter has a 40-minute lesson plan, step-by-step worked examples, and a projector mode for the animations.

## What each chapter has

| Tab | What it does |
| --- | --- |
| **Live Animation** | Hand-built SVG explainers with play/pause, restart and sliders (Bohr atom, diffusion, titration, blast furnace, Vernier caliper, refraction, induction, half-life …) |
| Teach (math) | Learning outcomes, a timed lesson flow with board notes, common misconceptions, questions to ask the class (answers hidden until clicked), a group activity and homework |
| Worked Examples (math) | Textbook-style problems revealed one step at a time with "next step" / "show all", for solving live on the board |
| Visuals | The original interactive diagrams and tables |
| Theory | Section-by-section notes |
| Formulas | Key formulas and worked examples |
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
    anim/mkit.jsx                 graph helpers (scale, Axes, fnPath, ClipBox)
    MathChapterView.jsx, HigherMathChapterView.jsx   math configs
    TeachPanels.jsx               Teach and Worked Examples tabs
  data/
    chapters/, physics/           chapter content
    math/, hmath/                 math chapter content (theory, formulas, examples, MCQ, CQ, teach guide)
    mathChaptersMeta.js           math chapter lists with textbook page numbers
    upcomingSubjects.js           Biology chapter outline (content empty for now)
```

To add an animation for a new chapter, create `src/components/anim/<subject>/<Prefix>Anim<N>.jsx` that renders one or more `<AnimStage>` blocks — it is picked up automatically.

Every animation has a projector (full-screen) button for classroom use. Animations pause when scrolled out of view and start paused for visitors who prefer reduced motion. Dark mode, keyboard navigation and deep links (`#/chemistry/5`) are supported.

## Run locally

```bash
npm install
npm run dev
```
