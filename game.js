// ─── State ────────────────────────────────────────────────────────────────────
let board    = Array(9).fill(null);  // null | 'X' | 'O'
let isXTurn  = true;
let gameOver = false;
let scores   = { X: 0, O: 0, draw: 0 };

// ─── Win Patterns ─────────────────────────────────────────────────────────────
const WIN_PATTERNS = [
  [0,1,2],[3,4,5],[6,7,8],   // rows
  [0,3,6],[1,4,7],[2,5,8],   // cols
  [0,4,8],[2,4,6],           // diags
];

// ─── DOM Refs ─────────────────────────────────────────────────────────────────
const boardEl    = document.getElementById('board');
const statusEl   = document.getElementById('status-text');
const resetBtn   = document.getElementById('reset-btn');

// ─── SVG Symbols ──────────────────────────────────────────────────────────────
// Green checkmark (Player 1 / X)
function checkmarkSVG() {
  return `
    <svg class="sym-check pop-in" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polyline points="8,28 20,40 44,14"
        stroke="#1a8a2e" stroke-width="7"
        stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}

// Dark cross/X (Player 2 / O)
function crossSVG() {
  return `
    <svg class="sym-cross pop-in" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="10" x2="42" y2="42"
        stroke="#1a1a1a" stroke-width="7"
        stroke-linecap="round"/>
      <line x1="42" y1="10" x2="10" y2="42"
        stroke="#1a1a1a" stroke-width="7"
        stroke-linecap="round"/>
    </svg>`;
}

// ─── Build Board ──────────────────────────────────────────────────────────────
function buildBoard() {
  boardEl.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('button');
    cell.id        = `cell-${i}`;
    cell.className = 'cell';
    cell.addEventListener('click', () => handleClick(i));
    boardEl.appendChild(cell);
  }
}

// ─── Handle Click ─────────────────────────────────────────────────────────────
function handleClick(index) {
  if (gameOver || board[index]) return;

  const player   = isXTurn ? 'X' : 'O';
  board[index]   = player;
  const cell     = document.getElementById(`cell-${index}`);
  cell.innerHTML = player === 'X' ? checkmarkSVG() : crossSVG();
  cell.disabled  = true;

  const winLine = checkWinner(player);
  if (winLine) {
    highlightWin(winLine);
    setStatus(player === 'X' ? 'Player 1 Won!' : 'Player 2 Won!');
    scores[player]++;
    gameOver = true;
  } else if (board.every(Boolean)) {
    setStatus("It's a Draw!");
    scores.draw++;
    gameOver = true;
  } else {
    isXTurn = !isXTurn;
    setStatus(isXTurn ? "Player 1's Turn" : "Player 2's Turn");
  }
}

// ─── Check Winner ─────────────────────────────────────────────────────────────
function checkWinner(player) {
  return WIN_PATTERNS.find(([a, b, c]) =>
    board[a] === player && board[b] === player && board[c] === player
  ) || null;
}

// ─── Highlight Winning Cells ──────────────────────────────────────────────────
function highlightWin(line) {
  line.forEach(i => {
    document.getElementById(`cell-${i}`).classList.add('winner');
  });
}

// ─── Status Text ─────────────────────────────────────────────────────────────
function setStatus(msg) {
  statusEl.textContent = msg;
}

// ─── Reset ────────────────────────────────────────────────────────────────────
function resetGame() {
  board    = Array(9).fill(null);
  isXTurn  = true;
  gameOver = false;
  setStatus("Player 1's Turn");
  buildBoard();
}

// ─── Event Listeners ──────────────────────────────────────────────────────────
resetBtn.addEventListener('click', resetGame);

// ─── Init ─────────────────────────────────────────────────────────────────────
buildBoard();