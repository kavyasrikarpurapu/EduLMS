import { useEffect, useState } from "react";

export default function Quiz() {
  const questions = [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyperlinks Text Mark Language",
        "None",
      ],
      answer: 0,
    },
    {
      question: "React is a ____?",
      options: ["Framework", "Library", "Language", "Database"],
      answer: 1,
    },
    {
      question: "Which is used for styling?",
      options: ["HTML", "CSS", "JS", "Node"],
      answer: 1,
    },
  ];

  const TOTAL_TIME = 30; // seconds

  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // ⏱ Timer logic
  useEffect(() => {
    if (finished) return;

    if (timeLeft === 0) {
      setFinished(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, finished]);

  const nextQuestion = () => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    setSelected(null);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="quiz-container">
        <h2>Quiz Completed ⏱</h2>
        <p>
          Score: {score} / {questions.length}
        </p>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="timer">⏳ Time Left: {timeLeft}s</div>

      <h3>{questions[current].question}</h3>

      {questions[current].options.map((opt, i) => (
        <button
          key={i}
          className={`option ${selected === i ? "active" : ""}`}
          onClick={() => setSelected(i)}
        >
          {opt}
        </button>
      ))}

      <button
        className="next-btn"
        disabled={selected === null}
        onClick={nextQuestion}
      >
        Next
      </button>
    </div>
  );
}
