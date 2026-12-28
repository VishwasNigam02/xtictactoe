import { useState } from "react";
import "./App.css";

const EMPTY_BOARD = Array(9).fill(null);
const NO_SCORES = { X: 0, O: 0, draws: 0 };

// Cells are numbered 0 to 8, from the top left to the bottom right
const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Returns the three winning cells, or an empty array when nobody has won
const findWinningCells = (board) =>
  WINNING_LINES.find(
    ([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]
  ) || [];

const isFull = (board) => board.every(Boolean);

function App() {
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [scores, setScores] = useState(NO_SCORES);

  // Everything else about the round follows from the board
  const movesPlayed = board.filter(Boolean).length;
  const turn = movesPlayed % 2 === 0 ? "X" : "O";
  const winningCells = findWinningCells(board);
  const winner = board[winningCells[0]];
  const isDraw = !winner && isFull(board);
  const isRoundOver = Boolean(winner) || isDraw;

  let message = `Turn: ${turn}`;
  if (winner) message = `Winner: ${winner}`;
  if (isDraw) message = "It's a draw!";

  const addPoint = (key) => {
    setScores((prevScores) => ({ ...prevScores, [key]: prevScores[key] + 1 }));
  };

  const playCell = (index) => {
    if (board[index] || isRoundOver) return;

    const newBoard = board.map((cell, i) => (i === index ? turn : cell));
    setBoard(newBoard);

    if (findWinningCells(newBoard).length > 0) {
      addPoint(turn);
    } else if (isFull(newBoard)) {
      addPoint("draws");
    }
  };

  const restartRound = () => setBoard(EMPTY_BOARD);

  const resetAll = () => {
    setBoard(EMPTY_BOARD);
    setScores(NO_SCORES);
  };

  return (
    <main className="card">
      <h1>Tic-Tac-Toe</h1>
      <div className="scores">
        <span className="score score-x">{`X: ${scores.X}`}</span>
        <span className="score">{`Draws: ${scores.draws}`}</span>
        <span className="score score-o">{`O: ${scores.O}`}</span>
      </div>
      <p className="message" role="status">
        {message}
      </p>
      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            type="button"
            className={winningCells.includes(index) ? "cell winning" : "cell"}
            aria-label={`Cell ${index + 1}, ${cell || "empty"}`}
            aria-disabled={Boolean(cell) || isRoundOver}
            onClick={() => playCell(index)}
          >
            {cell}
          </button>
        ))}
      </div>
      <div className="actions">
        <button type="button" className="restart-button" onClick={restartRound}>
          {isRoundOver ? "Play Again" : "Restart Round"}
        </button>
        <button type="button" className="reset-button" onClick={resetAll}>
          Reset All
        </button>
      </div>
    </main>
  );
}

export default App;
