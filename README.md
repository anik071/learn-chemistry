# NCTB Science Lab — Class 9–10 Chemistry & Physics (রসায়ন ও পদার্থবিজ্ঞান)

Animated, interactive lessons for every chapter of the NCTB Class 9–10 Chemistry (12 chapters) and Physics (13 chapters) textbooks. Biology and Higher Math show their chapter outlines and are marked "coming soon".

## What each chapter has

| Tab | What it does |
| --- | --- |
| **Live Animation** | Hand-built SVG explainers with play/pause, restart and sliders (Bohr atom, diffusion, titration, blast furnace, Vernier caliper, refraction, induction, half-life …) |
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
  data/
    chapters/, physics/           chapter content
    upcomingSubjects.js           Biology & Higher Math chapter outlines (content empty for now)
```

To add an animation for a new chapter, create `src/components/anim/<subject>/<Prefix>Anim<N>.jsx` that renders one or more `<AnimStage>` blocks — it is picked up automatically.

Animations pause when scrolled out of view and start paused for visitors who prefer reduced motion. Dark mode, keyboard navigation and deep links (`#/chemistry/5`) are supported.

## Run locally

```bash
npm install
npm run dev
```
