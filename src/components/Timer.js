import { useEffect } from "react";
import { useQuiz } from "../context/QuizContext";

function Timer() {
  const { dispatch, secondsRemaining } = useQuiz();

  useEffect(() => {
    const id = setInterval(() => {
      dispatch({ type: "tick" });
    }, 1000);

    return () => clearInterval(id);
  }, [dispatch]);

  const safeSeconds = Math.max(0, secondsRemaining ?? 0);
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;

  let urgencyClass = "";
  if (safeSeconds <= 20) urgencyClass = "timer-pill--critical";
  else if (safeSeconds <= 60) urgencyClass = "timer-pill--warning";

  return (
    <div
      className={`timer-pill ${urgencyClass}`}
      aria-live="off"
      aria-label="Time remaining"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
      <span>
        {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
      </span>
    </div>
  );
}

export default Timer;
