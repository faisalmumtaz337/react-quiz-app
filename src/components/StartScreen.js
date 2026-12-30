import { useQuiz } from "../context/QuizContext";

function formatDuration(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins === 0) return `${secs}s`;
  if (secs === 0) return `${mins}m`;
  return `${mins}m ${secs}s`;
}

function StartScreen() {
  const {
    questions,
    numQuestions,
    maxPossiblePoints,
    highscore,
    secsPerQuestion,
    dispatch,
  } = useQuiz();

  const totalTime = numQuestions * secsPerQuestion;
  const questionLabel = numQuestions === 1 ? "question" : "questions";
  const categories = Array.from(
    new Set(questions.map((q) => q.category).filter(Boolean)),
  );

  return (
    <section className="start-screen">
      <span className="hero-pill">Interactive Full-Stack Assessment</span>
      <h2>Test Your Web Dev Mastery</h2>
      <p className="start-description">
        Challenge yourself with {numQuestions} curated {questionLabel} across{" "}
        {categories.length > 0
          ? categories.join(", ")
          : "modern web technologies"}
        .
      </p>

      {categories.length > 0 && (
        <div className="topic-tags" aria-label="Quiz topics">
          {categories.map((topic) => (
            <span key={topic} className="topic-tag">
              {topic}
            </span>
          ))}
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-tile">
          <span className="stat-value">{numQuestions}</span>
          <span className="stat-label">Questions</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">{maxPossiblePoints}</span>
          <span className="stat-label">Total Points</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">{formatDuration(totalTime)}</span>
          <span className="stat-label">Time Limit</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">{highscore}</span>
          <span className="stat-label">Best Score</span>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-lg"
        onClick={() => dispatch({ type: "start" })}
      >
        <span>Start Quiz</span>
        <span aria-hidden="true">→</span>
      </button>
    </section>
  );
}

export default StartScreen;
