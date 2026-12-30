import { useQuiz } from "../context/QuizContext";

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

function Options() {
  const { currentQuestion, answer, dispatch } = useQuiz();
  if (!currentQuestion) return null;

  const hasAnswered = answer !== null;
  const isUserCorrect = answer === currentQuestion.correctOption;

  return (
    <>
      <div className="options-list" role="group" aria-label="Answer options">
        {currentQuestion.options.map((option, idx) => {
          const isSelected = idx === answer;
          const isCorrectOption = idx === currentQuestion.correctOption;

          let stateClass = "";
          if (hasAnswered) {
            if (isCorrectOption) stateClass = "option-btn--correct";
            else if (isSelected) stateClass = "option-btn--wrong";
            else stateClass = "option-btn--muted";
          }

          return (
            <button
              type="button"
              key={`${option}-${idx}`}
              disabled={hasAnswered}
              aria-pressed={isSelected}
              className={`option-btn ${isSelected ? "option-btn--selected" : ""} ${stateClass}`}
              onClick={() => dispatch({ type: "newAnswer", payload: idx })}
            >
              <span className="option-badge">
                {OPTION_LETTERS[idx] ?? idx + 1}
              </span>
              <span className="option-text">{option}</span>
              {hasAnswered && isCorrectOption && (
                <span className="option-status" aria-label="Correct answer">
                  ✓
                </span>
              )}
              {hasAnswered && isSelected && !isCorrectOption && (
                <span className="option-status" aria-label="Incorrect answer">
                  ✕
                </span>
              )}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div
          className={`answer-feedback ${isUserCorrect ? "answer-feedback--correct" : "answer-feedback--wrong"}`}
          role="status"
        >
          {isUserCorrect ? (
            <span>
              <strong>Spot on!</strong> You earned +{currentQuestion.points}{" "}
              points.
            </span>
          ) : (
            <span>
              <strong>Not quite.</strong> Correct answer:{" "}
              <em>{currentQuestion.options[currentQuestion.correctOption]}</em>
            </span>
          )}
        </div>
      )}
    </>
  );
}

export default Options;
