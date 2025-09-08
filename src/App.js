import { useState } from 'react';
import './App.css';

function Square({ valor, onSquareClick }) {
  return (
    <button className="Square" onClick={onSquareClick}>
      {valor}
    </button>
  );
}

export default function Tabuleiro() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState(null);

  function handleClick(i) {
    if (squares[i] || winner) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
    checkWinner(nextSquares);
  }

  function checkWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        setWinner(squares[a]);
        return;
      }
    }

    if (!squares.includes(null)) {
      setWinner("Empate");
    }
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setWinner(null);
  }

  return (
    <div className="game-container">
      <h1>Jogo da Velha</h1>

      <div className="board">
        {squares.map((valor, i) => (
          <Square key={i} valor={valor} onSquareClick={() => handleClick(i)} />
        ))}
      </div>

      <div className="message">
        {winner
          ? winner === "Empate"
            ? "Deu Velha!"
            : `O vencedor é: ${winner}`
          : `Próximo jogador: ${xIsNext ? "X" : "O"}`}
      </div>

      <button className="reset-btn" onClick={resetGame}>
        Jogar Novamente
      </button>
    </div>
  );
}
