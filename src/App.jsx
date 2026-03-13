import { useState } from "react";

function calculateWinner(squares) {
  let cond1 = false;
  let cond2 = false;
  let idx1, idx2, idx3;
  let cond3 = false;
  for (let i = 0; i < 3; i++) {
    if (
      squares[3 * i] === squares[3 * i + 1] &&
      squares[3 * i] === squares[3 * i + 2] &&
      squares[3 * i] !== null
    ) {
      cond1 = true;
      idx1 = i;
      break;
    }
    if (
      squares[i] === squares[3 + i] &&
      squares[3 + i] === squares[6 + i] &&
      squares[i] !== null
    ) {
      cond2 = true;
      idx2 = i;
      break;
    }
    if (i === 0) {
      if (
        squares[i] === squares[4 + i] &&
        squares[4 + i] === squares[8 + i] &&
        squares[i] !== null
      ) {
        cond3 = true;
        idx3 = i;
        break;
      }
      if (
        squares[i + 6] === squares[4 + i] &&
        squares[4 + i] === squares[8 + i] &&
        squares[i + 2] !== null
      ) {
        cond3 = true;
        idx3 = i + 6;
        break;
      }
    }
  }
  let c = 0;
  for (let i = 0; i < squares.length; i++) {
    if (squares[i] !== null) c++;
  }
  if (cond1 || cond2 || cond3) {
    if (cond1) return squares[idx1];
    if (cond2) return squares[idx2];
    if (cond3) return squares[idx3];
  } else if (c == squares.length) return "draw";
  else return null;
}

function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [cnt, setCnt] = useState(0);
  function handleClick(idx, squares) {
    const newSquares = squares.slice();
    if (cnt & 1 && newSquares[idx] === null) {
      newSquares[idx] = "O";
      setSquares(newSquares);
      let newCnt = cnt + 1;
      setCnt(newCnt);
    } else if ((cnt & 1) === 0 && newSquares[idx] === null) {
      newSquares[idx] = "X";
      setSquares(newSquares);
      let newCnt = cnt + 1;
      setCnt(newCnt);
    }
  }
  const result = calculateWinner(squares);
  let str = "";
  if (result !== null) {
    if (result !== "draw") str = "The winner is " + result;
    else str = result;
  }
  return (
    <>
      <div className="winner">
        <h3>{str}</h3>
      </div>
      <div className="board-row">
        <Square
          value={squares[0]}
          onClick={() => {
            handleClick(0, squares);
          }}
        />
        <Square
          value={squares[1]}
          onClick={() => {
            handleClick(1, squares);
          }}
        />
        <Square
          value={squares[2]}
          onClick={() => {
            handleClick(2, squares);
          }}
        />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onClick={() => handleClick(3, squares)} />
        <Square value={squares[4]} onClick={() => handleClick(4, squares)} />
        <Square value={squares[5]} onClick={() => handleClick(5, squares)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onClick={() => handleClick(6, squares)} />
        <Square value={squares[7]} onClick={() => handleClick(7, squares)} />
        <Square value={squares[8]} onClick={() => handleClick(8, squares)} />
      </div>
    </>
  );
}
