const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  ground = canvas.height - 80;
});

// ===== SPRITE =====
const sprite = new Image();
sprite.src = "assets/little-man-1.png";

const coinImg = new Image();
coinImg.src = "assets/coin.png";

const obstacleImg = new Image();
obstacleImg.src = "assets/obstacle.png";

// ===== PLAYER =====
let ground = canvas.height - 80;

const player = {
  x: 150,
  y: ground - 64,
  width: 64,
  height: 64,
  vy: 0,
  jump: -13,
  frameWidth: 64,
  frameHeight: 64,
  frameCount: 4,      // CHANGE if you have more frames
  currentFrame: 0,
  frameSpeed: 0.2
};

let gravity = 0.6;
let obstacles = [];
let coins = [];
let score = 0;
let gameOver = false;
let bgX = 0;

// ===== SPAWN =====
function spawnObstacle() {
  obstacles.push({
    x: canvas.width,
    y: ground - 50,
    width: 50,
    height: 50
  });
}

function spawnCoin() {
  coins.push({
    x: canvas.width,
    y: ground - 120,
    width: 30,
    height: 30
  });
}

// ===== UPDATE =====
function update() {
  if (gameOver) return;

  // Gravity
  player.vy += gravity;
  player.y += player.vy;

  if (player.y >= ground - player.height) {
    player.y = ground - player.height;
    player.vy = 0;
  }

  // Animate
  if (player.y >= ground - player.height) {
    player.currentFrame += player.frameSpeed;
    if (player.currentFrame >= player.frameCount) {
      player.currentFrame = 0;
    }
  } else {
    player.currentFrame = 0; // Jump frame
  }

  // Obstacles
  obstacles.forEach((obs, i) => {
    obs.x -= 6;
    if (obs.x + obs.width < 0) obstacles.splice(i, 1);

    if (
      player.x < obs.x + obs.width &&
      player.x + player.width > obs.x &&
      player.y < obs.y + obs.height &&
      player.y + player.height > obs.y
    ) {
      gameOver = true;
      alert("Game Over! Score: " + score);
      location.reload();
    }
  });

  // Coins
  coins.forEach((coin, i) => {
    coin.x -= 6;
    if (coin.x + coin.width < 0) coins.splice(i, 1);

    if (
      player.x < coin.x + coin.width &&
      player.x + player.width > coin.x &&
      player.y < coin.y + coin.height &&
      player.y + player.height > coin.y
    ) {
      coins.splice(i, 1);
      score++;
    }
  });

  // Background scroll
  bgX -= 2;
  if (bgX <= -canvas.width) bgX = 0;
}

// ===== DRAW =====
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background
  ctx.fillStyle = "#3a0d0d";
  ctx.fillRect(bgX, 0, canvas.width, canvas.height);
  ctx.fillRect(bgX + canvas.width, 0, canvas.width, canvas.height);

  // Ground
  ctx.fillStyle = "#1e0707";
  ctx.fillRect(0, ground, canvas.width, 80);

  // Draw Player (sprite animation)
  if (sprite.complete) {
    ctx.drawImage(
      sprite,
      Math.floor(player.currentFrame) * player.frameWidth,
      0,
      player.frameWidth,
      player.frameHeight,
      player.x,
      player.y,
      player.width,
      player.height
    );
  }

  // Obstacles
  ctx.fillStyle = "#555";
  obstacles.forEach(obs => {
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
  });

  // Coins
  ctx.fillStyle = "yellow";
  coins.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x + 15, c.y + 15, 15, 0, Math.PI * 2);
    ctx.fill();
  });

  // Score
  ctx.fillStyle = "white";
  ctx.font = "24px Arial";
  ctx.fillText("Score: " + score, 20, 40);
}

// ===== GAME LOOP =====
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// ===== CONTROLS =====
document.addEventListener("keydown", (e) => {
  if ((e.code === "Space" || e.code === "ArrowUp") && player.y >= ground - player.height) {
    player.vy = player.jump;
  }
});

setInterval(spawnObstacle, 2000);
setInterval(spawnCoin, 2500);

sprite.onload = () => {
  gameLoop();
};