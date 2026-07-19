/* ==========================================================================
   NEON GRID — Tic Tac Toe game logic
   Beginner-friendly, well-commented vanilla JavaScript.
   ========================================================================== */

// ---- Grab all the DOM elements we need -----------------------------------
const cells = document.querySelectorAll(".cell");
const turnText = document.getElementById("turnText");
const dotX = document.getElementById("dotX");
const dotO = document.getElementById("dotO");

const scoreXEl = document.getElementById("scoreX");
const scoreOEl = document.getElementById("scoreO");
const scoreDrawEl = document.getElementById("scoreDraw");

const restartBtn = document.getElementById("restartBtn");
const newMatchBtn = document.getElementById("newMatchBtn");

const modalOverlay = document.getElementById("modalOverlay");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalCloseBtn = document.getElementById("modalCloseBtn");

// ---- Game state -----------------------------------------------------------
// board is an array of 9 slots representing the 3x3 grid (index 0 to 8).
// An empty string means the cell is empty; otherwise it holds "X" or "O".
let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";   // "X" always starts a fresh round
let gameActive = true;     // false once someone wins or it's a draw

// Scores persist until the user clicks "New Match"
let scores = { X: 0, O: 0, draws: 0 };

// All 8 possible winning combinations (rows, columns, diagonals)
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// ---- Helper: update the "Player X's turn" indicator -----------------------
function updateTurnIndicator() {
  turnText.textContent = `PLAYER ${currentPlayer}'S TURN`;
  dotX.classList.toggle("active", currentPlayer === "X");
  dotO.classList.toggle("active", currentPlayer === "O");
}

// ---- Helper: render current mark into a cell with an icon ------------------
function renderMark(cell, player) {
  const iconClass = player === "X" ? "fa-solid fa-xmark" : "fa-regular fa-circle";
  const markClass = player === "X" ? "mark--x" : "mark--o";
  cell.innerHTML = `<i class="mark ${markClass} ${iconClass}"></i>`;
}

// ---- Handle a click on a cell ----------------------------------------------
function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  // Ignore the click if the game has ended or the cell is already filled
  if (!gameActive || board[index] !== "") {
    return;
  }

  // Place the current player's mark in the game state array and on screen
  board[index] = currentPlayer;
  cell.classList.add("filled");
  renderMark(cell, currentPlayer);

  // Check for a win or a draw after every move
  const winInfo = checkWinner();

  if (winInfo) {
    endRound(winInfo);
  } else if (board.every(slot => slot !== "")) {
    endRound(null); // null means it's a draw (board is full, no winner)
  } else {
    // Nobody has won yet — swap turns and keep playing
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurnIndicator();
  }
}

// ---- Check the board for a winning combination -----------------------------
// Returns the winning combination array if there's a winner, otherwise null.
function checkWinner() {
  for (const combo of winningCombinations) {
    const [a, b, c] = combo;
    if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
      return combo;
    }
  }
  return null;
}

// ---- End the current round (win or draw) -----------------------------------
function endRound(winningCombo) {
  gameActive = false;

  // Lock every cell so no further moves can be made
  cells.forEach(cell => cell.classList.add("locked"));

  if (winningCombo) {
    // Highlight the three winning cells
    winningCombo.forEach(index => cells[index].classList.add("winning"));

    // Update the scoreboard for the winner
    scores[currentPlayer]++;
    updateScoreboard();

    showModal(
      `PLAYER ${currentPlayer} WINS`,
      "Three in a row lit up the grid.",
      currentPlayer === "X" ? "fa-solid fa-xmark" : "fa-regular fa-circle"
    );
  } else {
    // It's a draw
    scores.draws++;
    updateScoreboard();

    showModal("GRID LOCKED", "Every cell filled — no winner this time.", "fa-solid fa-handshake-simple");
  }
}

// ---- Update the scoreboard numbers on screen -------------------------------
function updateScoreboard() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDrawEl.textContent = scores.draws;
}

// ---- Show the result popup -------------------------------------------------
function showModal(title, subtitle, iconClass) {
  modalTitle.textContent = title;
  modalSubtitle.textContent = subtitle;
  modalIcon.innerHTML = `<i class="${iconClass}"></i>`;
  modalOverlay.classList.add("show");
}

// ---- Hide the result popup -------------------------------------------------
function hideModal() {
  modalOverlay.classList.remove("show");
}

// ---- Reset only the board (keeps scores intact) ----------------------------
function restartRound() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  cells.forEach(cell => {
    cell.innerHTML = "";
    cell.classList.remove("filled", "locked", "winning");
  });

  updateTurnIndicator();
  hideModal();
}

// ---- Reset the board AND the scoreboard (starts a brand new match) --------
function startNewMatch() {
  scores = { X: 0, O: 0, draws: 0 };
  updateScoreboard();
  restartRound();
}

// ---- Wire up event listeners -----------------------------------------------
cells.forEach(cell => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartRound);
newMatchBtn.addEventListener("click", startNewMatch);
modalCloseBtn.addEventListener("click", restartRound);

// Clicking outside the modal card also closes it and starts a fresh round
modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    restartRound();
  }
});

// ---- Initial render on page load -------------------------------------------
updateTurnIndicator();
updateScoreboard();
