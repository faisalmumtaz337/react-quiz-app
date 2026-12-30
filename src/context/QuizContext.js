import { createContext, useContext, useEffect, useReducer } from "react";
import fallbackData from "../data/questions.json";

const QuizContext = createContext(null);

const SECS_PER_QUESTION = 30;
const HIGHSCORE_KEY = "react_quiz_highscore_faisal";
const API_URL = "http://localhost:8000/questions";

function loadHighscore() {
  try {
    const saved = localStorage.getItem(HIGHSCORE_KEY);
    const parsed = Number(saved);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveHighscore(score) {
  try {
    localStorage.setItem(HIGHSCORE_KEY, String(score));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

const initialState = {
  questions: [],
  // 'loading' | 'error' | 'ready' | 'active' | 'finished'
  status: "loading",
  index: 0,
  answer: null,
  answers: [],
  points: 0,
  highscore: loadHighscore(),
  isNewHighscore: false,
  secondsRemaining: null,
  dataSource: "local",
};

function computeFinishState(state) {
  const isNewHighscore = state.points > state.highscore && state.points > 0;
  const nextHighscore = isNewHighscore ? state.points : state.highscore;
  if (isNewHighscore) {
    saveHighscore(nextHighscore);
  }
  return {
    ...state,
    status: "finished",
    highscore: nextHighscore,
    isNewHighscore,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payload,
        dataSource: action.source ?? "local",
        status: "ready",
      };

    case "dataFailed":
      return {
        ...state,
        status: "error",
      };

    case "start":
      return {
        ...state,
        status: "active",
        index: 0,
        answer: null,
        answers: [],
        points: 0,
        isNewHighscore: false,
        secondsRemaining: state.questions.length * SECS_PER_QUESTION,
      };

    case "newAnswer": {
      // Prevent duplicate scoring on repeated clicks
      if (state.answer !== null) return state;

      const question = state.questions.at(state.index);
      if (!question) return state;

      const isCorrect = action.payload === question.correctOption;
      return {
        ...state,
        answer: action.payload,
        answers: [...state.answers, action.payload],
        points: isCorrect ? state.points + question.points : state.points,
      };
    }

    case "nextQuestion":
      return {
        ...state,
        index: state.index + 1,
        answer: null,
      };

    case "finish":
      return computeFinishState(state);

    case "restart":
      return {
        ...initialState,
        questions: state.questions,
        highscore: state.highscore,
        dataSource: state.dataSource,
        status: "ready",
      };

    case "tick": {
      if (state.secondsRemaining === null) return state;
      if (state.secondsRemaining <= 1) {
        return computeFinishState({ ...state, secondsRemaining: 0 });
      }
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
      };
    }

    default:
      throw new Error(`Unknown quiz action: ${action.type}`);
  }
}

export function QuizProvider({ children }) {
  const [
    {
      questions,
      status,
      index,
      answer,
      answers,
      points,
      highscore,
      isNewHighscore,
      secondsRemaining,
      dataSource,
    },
    dispatch,
  ] = useReducer(reducer, initialState);

  const numQuestions = questions.length;
  const maxPossiblePoints = questions.reduce(
    (prev, cur) => prev + cur.points,
    0,
  );
  const currentQuestion = questions[index] ?? null;

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1200);

    async function loadQuestions() {
      try {
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error("API responded with an error");
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("Invalid question dataset from API");
        }
        dispatch({ type: "dataReceived", payload: data, source: "api" });
      } catch {
        // Fallback seamlessly to bundled questions when json-server isn't running
        if (
          Array.isArray(fallbackData?.questions) &&
          fallbackData.questions.length > 0
        ) {
          dispatch({
            type: "dataReceived",
            payload: fallbackData.questions,
            source: "local",
          });
        } else {
          dispatch({ type: "dataFailed" });
        }
      } finally {
        clearTimeout(timeoutId);
      }
    }

    loadQuestions();

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return (
    <QuizContext.Provider
      value={{
        questions,
        currentQuestion,
        status,
        index,
        answer,
        answers,
        points,
        highscore,
        isNewHighscore,
        secondsRemaining,
        dataSource,
        numQuestions,
        maxPossiblePoints,
        secsPerQuestion: SECS_PER_QUESTION,
        dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz must be used within a QuizProvider");
  }
  return context;
}
