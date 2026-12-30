import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./components/App";

beforeEach(() => {
  localStorage.clear();
  global.fetch = jest.fn(() => Promise.reject(new Error("Offline")));
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("loads 30 multi-topic questions, displays creator Faisal Mumtaz, completes quiz, and preserves highscore on restart", async () => {
  render(<App />);

  expect(await screen.findByText(/Test Your Web Dev Mastery/i)).toBeInTheDocument();
  expect(screen.getAllByText(/Faisal Mumtaz/i).length).toBeGreaterThanOrEqual(1);
  expect(screen.getByText("30")).toBeInTheDocument();

  for (const topic of ["HTML", "CSS", "JavaScript", "React", "Laravel"]) {
    expect(screen.getByText(topic)).toBeInTheDocument();
  }

  fireEvent.click(screen.getByRole("button", { name: /Start Quiz/i }));

  // Complete all 30 questions by selecting the first option on each
  for (let i = 0; i < 30; i += 1) {
    const choiceButtons = screen
      .getAllByRole("button", { pressed: false })
      .filter((btn) => btn.classList.contains("option-btn"));
    fireEvent.click(choiceButtons[0]);

    const nextOrFinish = screen.getByRole("button", {
      name: /Next Question|Finish Quiz/i,
    });
    fireEvent.click(nextOrFinish);
  }

  expect(await screen.findByText(/All-Time Best/i)).toBeInTheDocument();
  expect(screen.getByText(/Best: 50/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /Restart Quiz/i }));
  expect(await screen.findByText(/Test Your Web Dev Mastery/i)).toBeInTheDocument();
  expect(screen.getByText(/Best: 50/i)).toBeInTheDocument();
}, 15000);
