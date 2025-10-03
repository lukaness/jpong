const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');

const paddleWidth = 15, paddleHeight = 90;
const ballSize = 14;
const playerX = 10, computerX = canvas.width - paddleWidth - 10;
let playerY = canvas.height / 2 - paddleHeight / 2;
let computerY = canvas.height / 2 - paddleHeight / 2;
let ballX = canvas.width / 2 - ballSize / 2;
let ballY = canvas.height / 2 - ballSize / 2;
let ballSpeedX = 5, ballSpeedY = 3;
let playerScore = 0, computerScore = 0;

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI*2, false);
  ctx.closePath();
  ctx.fill();
}

function drawText(text, x, y, color) {
  ctx.fillStyle = color;
  ctx.font = "45px Arial";
  ctx.fillText(text, x, y);
}

function resetBall() {
  ballX = canvas.width / 2 - ballSize / 2;
  ballY = canvas.height / 2 - ballSize / 2;
  ballSpeedX *= -1;
  ballSpeedY = 3 * (Math.random() > 0.5 ? 1 : -1);
}

function updateScore() {
  document.getElementById('playerScore').textContent = playerScore;
  document.getElementById('computerScore').textContent = computerScore;
}

// Mouse control for paddle
canvas.addEventListener('mousemove', function(e) {
  const rect = canvas.getBoundingClientRect();
  const mouseY = e.clientY - rect.top;
  playerY = mouseY - paddleHeight / 2;
  if (playerY < 0) playerY = 0;
  if (playerY > canvas.height - paddleHeight) playerY = canvas.height - paddleHeight;
});

// Keyboard control for paddle
document.addEventListener('keydown', function(e) {
  if (e.key === "ArrowUp") {
    playerY -= 30;
    if (playerY < 0) playerY = 0;
  } else if (e.key === "ArrowDown") {
    playerY += 30;
    if (playerY > canvas.height - paddleHeight) playerY = canvas.height - paddleHeight;
  }
});

// Game loop
function game() {
  // Move ball
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  // Collision with top/bottom
  if (ballY <= 0 || ballY + ballSize >= canvas.height) {
    ballSpeedY = -ballSpeedY;
  }

  // Player paddle collision
  if (
    ballX <= playerX + paddleWidth &&
    ballY + ballSize >= playerY &&
    ballY <= playerY + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;
    // Add some randomness to y speed
    ballSpeedY += (Math.random() - 0.5) * 2;
    ballX = playerX + paddleWidth; // Avoid sticking
  }

  // Computer paddle collision
  if (
    ballX + ballSize >= computerX &&
    ballY + ballSize >= computerY &&
    ballY <= computerY + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;
    ballSpeedY += (Math.random() - 0.5) * 2;
    ballX = computerX - ballSize; // Avoid sticking
  }

  // Score
  if (ballX < 0) {
    computerScore++;
    updateScore();
    resetBall();
  } else if (ballX + ballSize > canvas.width) {
    playerScore++;
    updateScore();
    resetBall();
  }

  // Simple AI for computer paddle
  let compCenter = computerY + paddleHeight / 2;
  if (compCenter < ballY + ballSize / 2 - 10) computerY += 5;
  else if (compCenter > ballY + ballSize / 2 + 10) computerY -= 5;
  // Clamp computer paddle
  if (computerY < 0) computerY = 0;
  if (computerY > canvas.height - paddleHeight) computerY = canvas.height - paddleHeight;

  // Draw everything
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Middle line
  for (let i = 20; i < canvas.height; i += 35) {
    drawRect(canvas.width/2 - 2, i, 4, 25, "#fff");
  }
  // Paddles
  drawRect(playerX, playerY, paddleWidth, paddleHeight, "#fff");
  drawRect(computerX, computerY, paddleWidth, paddleHeight, "#fff");
  // Ball
  drawRect(ballX, ballY, ballSize, ballSize, "#fff");
  requestAnimationFrame(game);
}

updateScore();
game();