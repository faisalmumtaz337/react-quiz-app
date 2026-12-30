# Full-Stack Dev Quiz

An interactive 30-question quiz covering **HTML, CSS, JavaScript, React, and Laravel**, redesigned with a **Context + Reducer + Custom Hook** architecture and a modern glassmorphic UI.

**Created by:** Faisal Mumtaz

## What Was Fixed & Improved

- **Resilient Question Loading**: Fixed the crash/error screen when `json-server` (`http://localhost:8000/questions`) is not running by adding response validation, an abort timeout, and a seamless built-in fallback dataset (`src/data/questions.json`).
- **Highscore Persistence & Restart Bug**: Fixed `restart` resetting `highscore` to `0`, and persisted the personal best score in `localStorage`.
- **Timer Expiry Bug**: Fixed the countdown tick so reaching `00:00` cleanly ends the quiz and updates the highscore instead of decrementing to `-1`.
- **Architecture Redesign**: Migrated from prop-drilling in `App.js` to `QuizContext` + `useQuiz()` custom hook with strict double-answer guards and answer tracking.
- **UI & UX Redesign**: Replaced fixed-width float layouts and broken `@import` CSS ordering with a responsive glassmorphic dark-slate design, keyboard shortcuts (`1–4` and `Enter`), instant answer feedback, SVG score gauge, and a full **Answer Review** mode.

## Available Scripts

- `npm start` — Runs the app in development mode (works standalone or alongside `npm run server`).
- `npm run server` — Starts `json-server` on port `8000` watching `data/questions.json`.
- `npm run build` — Builds the production bundle in `build/`.
- `npm test` — Runs the test suite.
