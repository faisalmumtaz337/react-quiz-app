# Full-Stack Dev Quiz

An interactive 30-question web development quiz application built with **React 19**, featuring a **Context + Reducer + Custom Hook** architecture, automatic API-to-local fallback, keyboard navigation, persistent highscores, and a responsive glassmorphic dark-slate UI.

**Created by:** Faisal Mumtaz

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Question Bank & Scoring](#question-bank--scoring)
- [Architecture & State Flow](#architecture--state-flow)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Testing](#testing)
- [Configuration & Customization](#configuration--customization)

---

## Features

- **Multi-Topic Question Bank**: 30 curated questions (540 total points) spanning **HTML**, **CSS**, **JavaScript**, **React**, and **Laravel**.
- **Resilient Dual Data Loading**:
  - Attempts to fetch questions from `json-server` (`http://localhost:8000/questions`) with a `1200ms` abort timeout and dataset validation.
  - Seamlessly falls back to the bundled dataset ([`src/data/questions.json`](src/data/questions.json)) if the local API server is not running.
  - Displays a live data-source badge in the header (`Live API` vs `Built-in Bank`).
- **Countdown Timer with Urgency Indicators**:
  - Allocates **30 seconds per question** (15 minutes total for 30 questions).
  - Applies warning styling at `<= 60s` and critical styling at `<= 20s`.
  - Cleanly transitions to the finish screen and updates the highscore when the timer reaches `00:00`.
- **Instant Feedback & Scoring Guards**:
  - Answer choices labeled `A–F` with immediate visual confirmation (correct, wrong, and muted states) plus a status message showing points earned or the correct option.
  - Reducer-level guard (`state.answer !== null`) prevents duplicate scoring from repeated clicks.
- **Keyboard Shortcuts**:
  - Press number keys `1`–`4` (mapped to available options) to submit an answer.
  - Press `Enter` or `ArrowRight` (`→`) after answering to advance to the next question or finish the quiz.
- **Persistent Highscore**:
  - Saves your personal best score in `localStorage` under the key `react_quiz_highscore_faisal` and preserves it across quiz restarts and page reloads.
- **Results Dashboard & Answer Review**:
  - Animated SVG circular accuracy ring (`percentage%`) and performance tier badge (*Beginner*, *Apprentice*, *Rising Developer*, *Full-Stack Pro*, or *Full-Stack Grandmaster*), plus a `New Highscore!` badge when beaten.
  - Toggleable **Review Answers** list displaying every question, category, points/status (`+N pts`, `Incorrect`, or `Unanswered`), your selected answer (when incorrect), and the correct answer.
- **Responsive Glassmorphic UI**:
  - Dark-slate canvas (`#070b14`) with ambient radial glows, frosted-glass surfaces (`backdrop-filter: blur(16px)`), and mobile-friendly breakpoints (`<= 640px`).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Library | React `^19.2.8`, React DOM `^19.2.8` |
| State Management | React Context API + `useReducer` + `useQuiz` custom hook |
| Build Tooling | Create React App (`react-scripts` `5.0.1`) |
| Mock REST API | `json-server` `^1.0.0-beta.15` |
| Testing | `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` |
| Styling & Fonts | Custom CSS (`src/index.css`), Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`) |

---

## Question Bank & Scoring

The quiz contains **30 questions** weighted at `10`, `20`, or `30` points depending on difficulty, totaling **540 points**:

| Category | Questions | Total Points |
| --- | :---: | :---: |
| HTML | 6 | 90 |
| CSS | 6 | 110 |
| JavaScript | 6 | 120 |
| React | 6 | 120 |
| Laravel | 6 | 100 |
| **Total** | **30** | **540** |

### Question Schema

Each entry in [`data/questions.json`](data/questions.json) and [`src/data/questions.json`](src/data/questions.json) follows this format:

```json
{
  "category": "React",
  "question": "What is the fundamental building block of React user interfaces?",
  "options": ["Components", "Controllers", "Templates", "Directives"],
  "correctOption": 0,
  "points": 10
}
```

### Performance Tiers

| Accuracy | Tier | Title |
| --- | --- | --- |
| `100%` | Full-Stack Grandmaster | Perfect Score! |
| `80% – 99%` | Full-Stack Pro | Outstanding Work! |
| `50% – 79%` | Rising Developer | Solid Effort! |
| `1% – 49%` | Apprentice | Keep Practicing! |
| `0%` | Beginner | Fresh Start! |

---

## Architecture & State Flow

Application state is centralized in [`src/context/QuizContext.js`](src/context/QuizContext.js) and consumed across components via the `useQuiz()` hook.

### Quiz Status Lifecycle

```text
loading ──(fetch or fallback succeeds)──▶ ready ──(start)──▶ active ──(finish or timer = 0)──▶ finished
   │                                         ▲                                                     │
   └──(both API and fallback fail)──▶ error   └───────────────────────(restart)─────────────────────┘
```

### Reducer Actions

- `dataReceived` — Stores loaded questions, sets `dataSource` (`"api"` or `"local"`), and transitions status to `"ready"`.
- `dataFailed` — Transitions status to `"error"` if neither the API nor the local fallback provides a valid dataset.
- `start` — Resets progress/answers/points, sets `secondsRemaining` to `questions.length * 30`, and sets status to `"active"`.
- `newAnswer` — Guards against double answers, records the chosen option index in `answers`, and awards `question.points` if correct.
- `nextQuestion` — Increments `index` and resets `answer` to `null`.
- `finish` — Computes whether a new highscore was achieved, persists it to `localStorage`, and sets status to `"finished"`.
- `restart` — Resets quiz session state back to `"ready"` while preserving `questions`, `highscore`, and `dataSource`.
- `tick` — Decrements `secondsRemaining` every second and automatically finishes the quiz when time expires.

---

## Project Structure

```text
react-quiz/
├── data/
│   └── questions.json          # Question dataset watched by json-server
├── public/
│   ├── favicon.ico
│   ├── index.html              # HTML shell & metadata
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── App.js              # Root shell, QuizProvider, and status-based view switching
│   │   ├── Error.js            # Error state UI
│   │   ├── FinishScreen.js     # Score gauge, stats, performance tier, and answer review
│   │   ├── Footer.js           # Quiz footer wrapper for timer and next button
│   │   ├── Header.js           # Branding, API/local status pill, and highscore badge
│   │   ├── Loader.js           # Loading spinner state
│   │   ├── Main.js             # Main glassmorphic card container
│   │   ├── NextButton.js       # "Next Question" / "Finish Quiz" action button
│   │   ├── Options.js          # Answer option buttons (A–F) & instant feedback banner
│   │   ├── Progress.js         # Progress bar, category/points chips, and live score
│   │   ├── Questions.js        # Active question card & keyboard shortcut listener
│   │   ├── StartScreen.js      # Hero overview, topic tags, stats grid, and Start button
│   │   └── Timer.js            # Countdown interval timer with warning/critical states
│   ├── context/
│   │   └── QuizContext.js      # Context provider, reducer, API fetch + fallback, localStorage
│   ├── data/
│   │   └── questions.json      # Built-in fallback question dataset
│   ├── App.test.js             # Integration test covering full quiz flow & highscore persistence
│   ├── index.css               # Global theme variables, animations, and responsive styles
│   └── index.js                # React 19 root mount
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** and **npm** installed on your machine.

### Installation

```bash
npm install
```

### Running the App

You can run the quiz in two ways:

#### Option 1: Standalone Mode (Recommended for quick start)

Runs directly using the built-in question bank (`src/data/questions.json`) with no extra terminal needed:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The header badge will display **Built-in Bank**.

#### Option 2: Live API Mode (`json-server`)

To serve questions from `data/questions.json` via `json-server`:

1. Start the mock API server on port `8000`:
   ```bash
   npm run server
   ```
2. In a second terminal, start the React development server:
   ```bash
   npm start
   ```

When `http://localhost:8000/questions` responds within `1200ms`, the header badge will display **Live API**.

---

## Available Scripts

- `npm start` — Starts the development server on [http://localhost:3000](http://localhost:3000).
- `npm run server` — Launches `json-server` on port `8000` watching `data/questions.json`.
- `npm run build` — Creates an optimized production build in the `build/` directory.
- `npm test` — Launches the Jest / React Testing Library test runner in interactive watch mode.

---

## Testing

The test suite in [`src/App.test.js`](src/App.test.js) mocks an offline `fetch` response to verify the built-in fallback flow end-to-end:

1. Confirms all 30 questions and all 5 categories (`HTML`, `CSS`, `JavaScript`, `React`, `Laravel`) load alongside creator attribution.
2. Starts and completes all 30 questions.
3. Verifies the final highscore (`Best: 50` when selecting the first option on every question) and ensures it remains preserved after clicking **Restart Quiz**.

Run tests once in CI mode:

```bash
npm test -- --watchAll=false
```

---

## Configuration & Customization

- **Timing & Storage Constants** ([`src/context/QuizContext.js`](src/context/QuizContext.js)):
  - `SECS_PER_QUESTION = 30` — Seconds allocated per question.
  - `HIGHSCORE_KEY = "react_quiz_highscore_faisal"` — `localStorage` key for persisting the personal best score.
  - `API_URL = "http://localhost:8000/questions"` — Endpoint queried on startup (with a `1200ms` timeout).
- **Adding or Editing Questions**:
  - Update both [`data/questions.json`](data/questions.json) (used by `npm run server`) and [`src/data/questions.json`](src/data/questions.json) (used as the bundled fallback) to keep both modes consistent.
  - Total time limit, max points, category tags, and progress calculations update dynamically from the loaded dataset.
