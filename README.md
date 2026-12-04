# NCTB Class 9–10 Chemistry (রসায়ন) — Modular Lazy-Loaded React App

Each of the 12 chapters is separated into its own chunk (`src/data/chapters/chapter1.js` – `chapter12.js`) and dynamically imported on demand via `ChapterView.jsx` + `React.lazy` so the initial homepage loads only lightweight metadata (`src/data/chaptersMeta.js`).

## Run Locally
```bash
npm install
npm run dev
```
