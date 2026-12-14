
const board = document.getElementById("board");
const dice = document.getElementById("dice");
const message = document.getElementById("message");
const turn = document.getElementById("turn");
const rollBtn = document.getElementById("rollBtn");

const ladders = {
  3: 22,
  8: 30,
  20: 41,
  27: 56,
  36: 57,
  51: 72,
  71: 92,
  80: 99
};

const snakes = {
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  98: 79
};

let positions = [0, 0];
let currentPlayer = 0;
let gameOver = false;
let rolling = false;

const cells = {};

function getIndex(num) {
  const row = Math.floor((num - 1) / 10);
  const col = (num - 1) % 10;
  const actualCol = row % 2 === 0 ? col : 9 - col;
  return (9 - row) * 10 + actualCol;
}

function createBoard() {
  board.innerHTML = "";

  for (let i = 0; i < 100; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";

    board.appendChild(cell);
  }

  for (let num = 1; num <= 100; num++) {
    const cell = board.children[getIndex(num)];
    cell.textContent = num;
    cell.dataset.number = num;

    if (ladders[num]) {
      cell.classList.add("ladder");
      cell.title = `Ladder to ${ladders[num]}`;
    }

    if (snakes[num]) {
      cell.classList.add("snake");
      cell.title = `Snake to ${snakes[num]}`;
    }

    cells[num] = cell;
  }

  updateBoard();
}

function updateBoard() {
  document.querySelectorAll(".tokens").forEach(el => el.remove());

  positions.forEach((position, player) => {
    if (position === 0) return;

    const cell = cells[position];

    let tokens = cell.querySelector(".tokens");

    if (!tokens) {
      tokens = document.createElement("div");
      tokens.className = "tokens";
      cell.appendChild(tokens);
    }

    const token = document.createElement("span");
    token.className = `token ${player === 0 ? "blue" : "purple"}`;

    tokens.appendChild(token);
  });

  document.getElementById("pos1").textContent =
    `Position: ${positions[0]}`;

  document.getElementById("pos2").textContent =
    `Position: ${positions[1]}`;

  document.getElementById("player1").classList.toggle(
    "active", currentPlayer === 0 && !gameOver
  );

  document.getElementById("player2").classList.toggle(
    "active", currentPlayer === 1 && !gameOver
  );

  turn.textContent = gameOver
    ? "Game Over!"
    : `Player ${currentPlayer + 1}'s Turn`;
}

function rollDice() {
  if (gameOver || rolling) return;

  rolling = true;
  rollBtn.disabled = true;

  const result = Math.floor(Math.random() * 6) + 1;

  let count = 0;

  const animation = setInterval(() => {
    dice.textContent = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][
      Math.floor(Math.random() * 6)
    ];

    count++;

    if (count === 8) {
      clearInterval(animation);
      finishMove(result);
    }
  }, 80);
}

function finishMove(result) {
  dice.textContent = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][result - 1];

  let position = positions[currentPlayer] + result;

  if (position > 100) {
    message.textContent =
      `Player ${currentPlayer + 1} needs an exact roll to reach 100!`;
  } else {
    positions[currentPlayer] = position;

    message.textContent =
      `Player ${currentPlayer + 1} rolled ${result}.`;

    if (ladders[position]) {
      positions[currentPlayer] = ladders[position];

      message.textContent +=
        ` 🪜 Great! Climbed to ${ladders[position]}.`;
    }

    else if (snakes[position]) {
      positions[currentPlayer] = snakes[position];

      message.textContent +=
        ` 🐍 Oops! Slid down to ${snakes[position]}.`;
    }

    if (positions[currentPlayer] === 100) {
      gameOver = true;

      message.textContent =
        `🏆 Player ${currentPlayer + 1} WINS!`;

      updateBoard();
      rolling = false;
      rollBtn.disabled = true;

      setTimeout(() => {
        alert(`🎉 Player ${currentPlayer + 1} wins!`);
      }, 100);

      return;
    }
  }

  currentPlayer = 1 - currentPlayer;

  updateBoard();

  rolling = false;
  rollBtn.disabled = false;
}

function resetGame() {
  positions = [0, 0];
  currentPlayer = 0;
  gameOver = false;
  rolling = false;

  dice.textContent = "🎲";
  message.textContent = "Click the button to roll!";

  rollBtn.disabled = false;

  updateBoard();
}

rollBtn.addEventListener("click", rollDice);

document.getElementById("resetBtn")
  .addEventListener("click", resetGame);

createBoard();
