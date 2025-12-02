const { createDeck, isMatch } = require("../memory_game");

const gameState = {
  flippedCards: [],
  matchedCards: new Set(),
  isBusy: false,
  isGameOver: false,
  grid: { rows: 4, cols: 4 },
  startTime: null,
  timeInterval: null,
  hasGameStarted: false,
  flipCount: 0,
};

let board;
let restartBtn;

function setGridSize(rows, cols) {
  gameState.grid.rows = rows;
  gameState.grid.cols = cols;
  resetGame();
}

function startTimer() {
  gameState.startTime = Date.now();

  gameState.timeInterval = setInterval(() => {
    const now = Date.now();
    const seconds = Math.floor((now - gameState.startTime) / 1000);
    document.getElementById("timer").textContent = formatTime(seconds);
  }, 1000);
}

function initializeGame() {
  board = document.getElementById("game-board");

  document.querySelectorAll(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rows = parseInt(btn.dataset.rows, 10);
      const cols = parseInt(btn.dataset.cols, 10);
      setGridSize(rows, cols);
    });
  });

  restartBtn = document.getElementById("restartBtn");
  if (!restartBtn) {
    restartBtn = document.createElement("button");
    restartBtn.textContent = "Restart Game";
    restartBtn.id = "restartBtn";
    document.body.appendChild(restartBtn);
  }

  restartBtn.addEventListener("click", resetGame);
  buildBoard();
}

function createMessage(id, text, className = "") {
  const msg = document.createElement("div");
  msg.id = id;
  msg.textContent = text;
  if (className) msg.className = className;
  return msg;
}

function buildBoard(deckGenerator = createDeck) {
  board = document.getElementById("game-board");
  board.innerHTML = "";

  const rows = gameState.grid.rows;
  const cols = gameState.grid.cols;
  const totalCards = rows * cols;

  const deck = deckGenerator(totalCards);

  deck.forEach((symbol, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.dataset.index = index;
    card.textContent = "";
    card.addEventListener("click", () => handleCardClick(card));

    board.appendChild(card);
  });

  board.style.display = "grid";
  board.style.gridTemplateRows = `repeat(${rows}, auto)`;
  board.style.gridTemplateColumns = `repeat(${cols}, auto)`;
}

function updateFlipDisplay() {
  const flipComponent = document.getElementById("flipped-counter");
  if (flipComponent) {
    flipComponent.textContent = `Flips: ${gameState.flipCount}`;
  }
}

function handleCardClick(card) {
  if (!gameState.hasGameStarted) {
    gameState.hasGameStarted = true;
    startTimer();
  }

  const index = card.dataset.index;

  if (
    gameState.isBusy ||
    gameState.flippedCards.length === 2 ||
    card.classList.contains("flipped") ||
    gameState.matchedCards.has(index)
  )
    return;

  gameState.flipCount++;
  updateFlipDisplay();

  card.classList.add("flipped");
  card.innerText = card.dataset.symbol;
  gameState.flippedCards.push(card);

  if (gameState.flippedCards.length === 2) {
    gameState.isBusy = true;
    setTimeout(checkForMatch, 1000);
  }
}

function checkForMatch() {
  const [card1, card2] = gameState.flippedCards;

  const symbolMatch = isMatch(card1, card2);

  if (symbolMatch) {
    card1.classList.add("matched");
    card2.classList.add("matched");

    gameState.matchedCards.add(card1.dataset.index);
    gameState.matchedCards.add(card2.dataset.index);
  } else {
    card1.classList.remove("flipped");
    card2.classList.remove("flipped");
    card1.innerText = "";
    card2.innerText = "";
  }

  gameState.flippedCards = [];
  gameState.isBusy = false;
  winConditions();
}

function stopTimer() {
  clearInterval(gameState.timeInterval);
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `⌛ ${mins}m ${secs}s`;
}

function resetGame() {
  const winMessage = document.getElementById("win");
  const playAgainBtn = document.getElementById("playAgainBtn");
  if (winMessage) winMessage.remove();
  if (playAgainBtn) playAgainBtn.remove();

  gameState.flippedCards = [];
  gameState.matchedCards = new Set();
  gameState.isBusy = false;
  gameState.isGameOver = false;
  gameState.flipCount = 0;
  gameState.hasGameStarted = false;
  gameState.startTime = null;

  updateFlipDisplay();

  stopTimer();
  document.getElementById("timer").textContent = "⏳ 0m 0s";

  restartBtn.style.display = "";
  buildBoard();
}

function winConditions() {
  const allCards = document.querySelectorAll(".card");
  if (gameState.matchedCards.size === allCards.length) {
    gameState.isGameOver = true;
    victoryMessage();
  }
}

function victoryMessage() {
  stopTimer();

  const totalSeconds = Math.floor((Date.now() - gameState.startTime) / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;

  const message = createMessage(
    "win",
    `🎉 Congratulations! You have matched all cards!\nYou finished in ⌛ ${mins}m ${secs}s\n🎯 Total flips: ${gameState.flipCount}`,
    "victory-message",
  );

  const playAgainBtn = document.createElement("button");
  playAgainBtn.textContent = "Play Again";
  playAgainBtn.id = "playAgainBtn";
  playAgainBtn.className = "victory-button";

  playAgainBtn.addEventListener("click", resetGame);

  if (restartBtn) {
    restartBtn.style.display = "none";
  }

  document.body.appendChild(message);
  document.body.appendChild(playAgainBtn);

  gameState.isGameOver = true;
}

if (typeof document !== "undefined" && document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeGame);
} else {
  initializeGame();
}

module.exports = {
  setGridSize,
  createMessage,
  buildBoard,
  handleCardClick,
  checkForMatch,
  winConditions,
  resetGame,
  victoryMessage,
  gameState,
  isMatch,
  startTimer,
  stopTimer,
  updateFlipDisplay,
};
