import { useState } from "react";
import { useQuiz } from "../context/QuizContext";

function getPerformanceMeta(percentage) {
  if (percentage === 100)
    return {
      emoji: "🎖️",
      title: "Perfect Score!",
      tier: "Full-Stack Grandmaster",
    };
  if (percentage >= 80)
    return {
      emoji: "🎉",
      title: "Outstanding Work!",
      tier: "Full-Stack Pro",
    };
  if (percentage >= 50)
    return { emoji: "😀", title: "Solid Effort!", tier: "Rising Developer" };
  if (percentage > 0)
    return { emoji: "🤔", title: "Keep Practicing!", tier: "Apprentice" };
  return { emoji: "💪", title: "Fresh Start!", tier: "Beginner" };
}

function FinishScreen() {
  const {
    questions,
    answers,
    points,
    maxPossiblePoints,
    highscore,
    isNewHighscore,
    dispatch,
  } = useQuiz();

  const [showReview, setShowReview] = useState(false);

  const percentage =
    maxPossiblePoints > 0 ? Math.round((points / maxPossiblePoints) * 100) : 0;
  const correctCount = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctOption ? acc + 1 : acc),
    0,
  );
  const { emoji, title, tier } = getPerformanceMeta(percentage);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <section className="finish-screen">
      <div className="finish-hero">
        <div className="score-ring-wrapper">
          <svg className="score-ring" viewBox="0 0 128 128" aria-hidden="true">
            <circle className="score-ring-bg" cx="64" cy="64" r={radius} />
            <circle
              className="score-ring-progress"
              cx="64"
              cy="64"
              r={radius}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <div className="score-ring-center">
            <span className="score-percent">{percentage}%</span>
            <span className="score-sub">Accuracy</span>
          </div>
        </div>

        <div className="finish-headline">
          <div className="finish-badges">
            <span className="tier-pill">
              <span aria-hidden="true">{emoji}</span> {tier}
            </span>
            {isNewHighscore && (
              <span className="new-record-pill">New Highscore!</span>
            )}
          </div>
          <h2>{title}</h2>
          <p className="finish-summary">
            You scored <strong>{points}</strong> out of{" "}
            <strong>{maxPossiblePoints}</strong> points ({correctCount} of{" "}
            {questions.length} correct).
          </p>
        </div>
      </div>

      <div className="stats-grid finish-stats">
        <div className="stat-tile">
          <span className="stat-value">{points}</span>
          <span className="stat-label">Your Points</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">
            {correctCount}/{questions.length}
          </span>
          <span className="stat-label">Correct Answers</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">{highscore}</span>
          <span className="stat-label">All-Time Best</span>
        </div>
      </div>

      <div className="finish-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setShowReview((prev) => !prev)}
        >
          {showReview ? "Hide Answer Review" : "Review Answers"}
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => dispatch({ type: "restart" })}
        >
          <span>Restart Quiz</span>
          <span aria-hidden="true">↻</span>
        </button>
      </div>

      {showReview && (
        <div className="review-list" aria-label="Answer review">
          {questions.map((q, idx) => {
            const userAnswer = answers[idx];
            const wasAnswered = userAnswer !== undefined && userAnswer !== null;
            const isCorrect = userAnswer === q.correctOption;

            return (
              <div
                key={q.question}
                className={`review-item ${isCorrect ? "review-item--correct" : "review-item--wrong"}`}
              >
                <div className="review-item-header">
                  <span className="review-q-num">
                    Q{idx + 1}
                    {q.category ? ` • ${q.category}` : ""}
                  </span>
                  <span
                    className={`review-badge ${isCorrect ? "review-badge--correct" : "review-badge--wrong"}`}
                  >
                    {isCorrect
                      ? `+${q.points} pts`
                      : wasAnswered
                        ? "Incorrect"
                        : "Unanswered"}
                  </span>
                </div>
                <p className="review-question">{q.question}</p>
                <div className="review-answers">
                  {wasAnswered && !isCorrect && (
                    <p className="review-user-ans">
                      Your answer: <span>{q.options[userAnswer]}</span>
                    </p>
                  )}
                  <p className="review-correct-ans">
                    Correct answer: <span>{q.options[q.correctOption]}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default FinishScreen;
