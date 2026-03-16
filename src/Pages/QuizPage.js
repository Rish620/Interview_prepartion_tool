import React, { useState, useEffect } from "react";

// Question bank
const allQuestions = [
  {
    question: "Which sorting algorithm has the best average time complexity?",
    options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"],
    answer: "Merge Sort",
  },
  { 
    question: "What is the time complexity of searching in a balanced Binary Search Tree?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(log n)",
  },
  {
    question: "Which graph traversal uses a queue?",
    options: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"],
    answer: "BFS",
  },
  {
    question: "Which data structure is used in recursion?",
    options: ["Queue", "Stack", "Linked List", "Heap"],
    answer: "Stack",
  },
  {
    question: "What is the worst-case time complexity of Quick Sort?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
    answer: "O(n²)",
  },
  {
    question: "Which data structure gives O(1) average search time?",
    options: ["Array", "Linked List", "Hash Table", "Binary Tree"],
    answer: "Hash Table",
  },
  {
    question: "Which traversal gives sorted order in a BST?",
    options: ["Preorder", "Postorder", "Inorder", "Level Order"],
    answer: "Inorder",
  },
  {
    question: "Which algorithm is used for shortest path in weighted graphs?",
    options: ["DFS", "BFS", "Dijkstra", "Prim's"],
    answer: "Dijkstra",
  },
];

function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [quizStarted, setQuizStarted] = useState(false);
  const [scoreboard, setScoreboard] = useState([]);

  useEffect(() => {
    restartQuiz();
    // Load past scores
    const savedScores = JSON.parse(localStorage.getItem("quizScores")) || [];
    setScoreboard(savedScores);
  }, []);

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === questions[currentQ].answer) {
      setScore(score + 1);
      setFeedback("✅ Correct!");
    } else {
      setFeedback(`❌ Incorrect! Correct Answer: ${questions[currentQ].answer}`);
    }

    // Auto move to next question
    setTimeout(() => {
      if (currentQ + 1 < questions.length) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
        setFeedback("");
      } else {
        finishQuiz();
      }
    }, 1500);
  };

  const finishQuiz = () => {
    setShowScore(true);

    // Save result to scoreboard
    const newEntry = {
      name: playerName,
      score,
      total: questions.length,
      date: new Date().toLocaleString(),
    };

    const updatedScores = [newEntry, ...scoreboard];
    setScoreboard(updatedScores);
    localStorage.setItem("quizScores", JSON.stringify(updatedScores));
  };

  const restartQuiz = () => {
    const shuffled = shuffleArray(allQuestions);
    setQuestions(shuffled);
    setCurrentQ(0);
    setScore(0);
    setShowScore(false);
    setSelected(null);
    setFeedback("");
    setQuizStarted(false);
    setPlayerName("");
  };

  const startQuiz = (e) => {
    e.preventDefault();
    if (playerName.trim() !== "") {
      setQuizStarted(true);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px", position: "relative" }}>
      <h1>DSA Quiz</h1>

      {/* SCOREBOARD BOX (TOP-RIGHT) */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          background: "#47060633",
          padding: "15px",
          borderRadius: "10px",
          border: "1px solid #333",
          width: "220px",
          maxHeight: "300px",
          overflowY: "auto",
          textAlign: "left",
        }}
      >
        <h3>📊 Scoreboard</h3>
        {scoreboard.length === 0 ? (
          <p>No scores yet</p>
        ) : (
          <ul style={{ paddingLeft: "15px" }}>
            {scoreboard.map((entry, idx) => (
              <li key={idx}>
                <b>{entry.name}</b>: {entry.score}/{entry.total}
                <br />
                <small>{entry.date}</small>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* FORM PAGE */}
      {!quizStarted ? (
        <form onSubmit={startQuiz} style={{ marginTop: "20px" }}>
          <label>
            Enter your name:
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              style={{ marginLeft: "10px", padding: "5px" }}
              required
            />
          </label>
          <br />
          <button
            type="submit"
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              borderRadius: "6px",
              border: "1px solid #333",
              background: "lightblue",
              cursor: "pointer",
            }}
          >
            Start Quiz
          </button>
        </form>
      ) : showScore ? (
        <div>
          <h2>🎉 {playerName}, you scored {score} out of {questions.length}</h2>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <>
          {/* LIVE SCORE BOX */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              left: "20px",
              background: "#f0f0f0",
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #333",
              fontWeight: "bold",
            }}
          >
            {playerName}'s Score: {score}
          </div>

          <h2>
            Q{currentQ + 1}. {questions[currentQ].question}
          </h2>
          <div>
            {questions[currentQ].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                disabled={selected !== null}
                style={{
                  display: "block",
                  margin: "10px auto",
                  padding: "10px",
                  width: "250px",
                  borderRadius: "6px",
                  border: "1px solid #555",
                  backgroundColor:
                    selected === option
                      ? option === questions[currentQ].answer
                        ? "lightgreen"
                        : "salmon"
                      : "white",
                  cursor: selected ? "not-allowed" : "pointer",
                }}
              >
                {option}
              </button>
            ))}
          </div>
          {feedback && <p>{feedback}</p>}
        </>
      )}
    </div>
  );
}
