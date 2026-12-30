import { useEffect } from "react";
import { useQuiz } from "../context/QuizContext";
import Options from "./Options";

function Questions() {
  const { currentQuestion, index, numQuestions, answer, dispatch } = useQuiz();

  useEffect(() => {
    if (!currentQuestion) return;

    function handleKeyDown(e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      if (answer === null) {
        const optionIndex = Number(e.key) - 1;
        if (
          Number.isInteger(optionIndex) &&
          optionIndex >= 0 &&
          optionIndex < currentQuestion.options.length
        ) {
          dispatch({ type: "newAnswer", payload: optionIndex });
        }
      } else if (e.key === "Enter" || e.key === "ArrowRight") {
        e.preventDefault();
        dispatch({
          type: index < numQuestions - 1 ? "nextQuestion" : "finish",
        });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentQuestion, answer, index, numQuestions, dispatch]);

  if (!currentQuestion) return null;

  return (
    <section className="question-card">
      <h2 className="question-title">{currentQuestion.question}</h2>
      <Options />
      <p className="keyboard-hint">
        Tip: Press keys 1–{currentQuestion.options.length} to answer
        {answer !== null ? " • Press Enter to continue" : ""}
      </p>
    </section>
  );
}

export default Questions;
