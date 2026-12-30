import { QuizProvider, useQuiz } from "../context/QuizContext";
import Header from "./Header";
import Main from "./Main";
import Loader from "./Loader";
import Error from "./Error";
import StartScreen from "./StartScreen";
import Progress from "./Progress";
import Questions from "./Questions";
import Footer from "./Footer";
import Timer from "./Timer";
import NextButton from "./NextButton";
import FinishScreen from "./FinishScreen";

function QuizContent() {
  const { status } = useQuiz();

  return (
    <div className="app-shell">
      <div className="ambient-glow ambient-glow--one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow--two" aria-hidden="true" />

      <div className="app">
        <Header />
        <Main>
          {status === "loading" && <Loader />}
          {status === "error" && <Error />}
          {status === "ready" && <StartScreen />}
          {status === "active" && (
            <div className="quiz-stage">
              <Progress />
              <Questions />
              <Footer>
                <Timer />
                <NextButton />
              </Footer>
            </div>
          )}
          {status === "finished" && <FinishScreen />}
        </Main>

        <footer className="creator-footer">
          <span>Crafted with React &amp; Context Architecture</span>
          <span className="creator-dot" aria-hidden="true">
            •
          </span>
          <span>
            Created by <strong>Faisal Mumtaz</strong>
          </span>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QuizProvider>
      <QuizContent />
    </QuizProvider>
  );
}
