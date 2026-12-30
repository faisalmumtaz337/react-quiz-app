import { useQuiz } from "../context/QuizContext";

function Progress() {
  const {
    index,
    numQuestions,
    points,
    maxPossiblePoints,
    answer,
    currentQuestion,
  } = useQuiz();

  const completed = index + Number(answer !== null);
  const progressPercent =
    numQuestions > 0 ? Math.round((completed / numQuestions) * 100) : 0;

  return (
    <header className="progress-section">
      <div className="progress-meta">
        <div className="progress-count">
          <span>
            Question <strong>{index + 1}</strong> of {numQuestions}
          </span>
          {currentQuestion?.category && (
            <span className="category-chip">{currentQuestion.category}</span>
          )}
          {currentQuestion && (
            <span className="points-chip">+{currentQuestion.points} pts</span>
          )}
        </div>
        <div className="progress-score">
          Score: <strong>{points}</strong> / {maxPossiblePoints}
        </div>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={completed}
        aria-valuemin={0}
        aria-valuemax={numQuestions}
        aria-label={`Question ${index + 1} of ${numQuestions}`}
      >
        <div
          className="progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}

export default Progress;
