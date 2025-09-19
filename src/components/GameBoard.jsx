export default function GameBoard({ onPlayerMove, board }) {
  // const [gameBoard, setGameBoard] = useState(initialGameBoard)

  // const handlePlayerMove = (rowIndex, cellIndex) => {
  //     setGameBoard(prevGameBoard => {
  //         const updatingGameBoard = [...prevGameBoard.map(row => [...row])]
  //         updatingGameBoard[rowIndex][cellIndex] = activePlayer
  //         return updatingGameBoard
  //     })

  //     onPlayerMove()
  // }

  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((cell, cellIndex) => (
              <li key={cellIndex}>
                <button onClick={() => onPlayerMove(rowIndex, cellIndex)} disabled={Boolean(cell)}>
                  {cell}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
