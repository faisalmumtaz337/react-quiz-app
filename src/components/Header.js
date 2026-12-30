import { useQuiz } from "../context/QuizContext";

function Header() {
  const { highscore, dataSource, status } = useQuiz();

  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-logo" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="5.5" fill="currentColor" />
            <ellipse
              cx="32"
              cy="32"
              rx="26"
              ry="10"
              stroke="currentColor"
              strokeWidth="2.6"
            />
            <ellipse
              cx="32"
              cy="32"
              rx="26"
              ry="10"
              stroke="currentColor"
              strokeWidth="2.6"
              transform="rotate(60 32 32)"
            />
            <ellipse
              cx="32"
              cy="32"
              rx="26"
              ry="10"
              stroke="currentColor"
              strokeWidth="2.6"
              transform="rotate(120 32 32)"
            />
          </svg>
        </div>
        <div className="brand-text">
          <h1>Full-Stack Dev Quiz</h1>
          <p className="brand-subtitle">by Faisal Mumtaz</p>
        </div>
      </div>

      <div className="header-badges">
        {status !== "loading" && status !== "error" && (
          <span
            className={`status-pill ${dataSource === "api" ? "status-pill--live" : "status-pill--local"}`}
            title={
              dataSource === "api"
                ? "Connected to JSON Server API"
                : "Running on built-in question bank"
            }
          >
            <span className="status-dot" aria-hidden="true" />
            {dataSource === "api" ? "Live API" : "Built-in Bank"}
          </span>
        )}
        <div className="highscore-pill" title="Personal Best Score">
          <span aria-hidden="true">🏆</span>
          <span>Best: {highscore}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
