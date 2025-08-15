// Select elements
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

// Game variables
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;

// Winning combinations
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

// Start game
startGame();

function startGame() {
  cells.forEach(cell => {
    cell.addEventListener("click", cellClicked);
  });
  resetBtn.addEventListener("click", resetGame);
  statusText.textContent = `${currentPlayer}'s turn`;
}

function cellClicked(e) {
  const cell = e.target;
  const index = cell.getAttribute("data-index");

  // If cell already filled or game over, do nothing
  if (board[index] !== "" || !isGameActive) return;

  // Fill cell
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

  // Check winner
  checkWinner();

  // Switch player
  if (isGameActive) {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `${currentPlayer}'s turn`;
  }
}

function checkWinner() {
  for (let combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      statusText.textContent = `${currentPlayer} wins! 🎉`;
      isGameActive = false;
      return;
    }
  }

  // Draw
  if (!board.includes("")) {
    statusText.textContent = "It's a draw! 🤝";
    isGameActive = false;
  }
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  isGameActive = true;
  currentPlayer = "X";
  statusText.textContent = `${currentPlayer}'s turn`;

  cells.forEach(cell => {
    cell.textContent = "";
  });
}


