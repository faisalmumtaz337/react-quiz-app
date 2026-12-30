import { useQuiz } from "../context/QuizContext";

function NextButton() {
  const { dispatch, answer, index, numQuestions } = useQuiz();

  if (answer === null) return null;

  const isLastQuestion = index === numQuestions - 1;

  return (
    <button
      type="button"
      className="btn btn-primary"
      onClick={() =>
        dispatch({ type: isLastQuestion ? "finish" : "nextQuestion" })
      }
    >
      <span>{isLastQuestion ? "Finish Quiz" : "Next Question"}</span>
      <span aria-hidden="true">{isLastQuestion ? "✓" : "→"}</span>
    </button>
  );
}

export default NextButton;
