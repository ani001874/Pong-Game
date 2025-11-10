const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let canvas_width = (canvas.width = 1200);
let canvas_height = (canvas.height = 500);

//  Static element

//  players

const playerWidth = 10;
const playerHeight = 70;
const player1X = 20;
let scrForP1 = 0;
let scrForP2 = 0;
let isNew = true;

//  Score for players

let ballVx = 8;
let ballVy = 0;
let debugMode = false;
const player2X = canvas_width - player1X * 1.5;
let player1Y = canvas_height / 2 - playerHeight / 2;
let player2Y = canvas_height / 2 - playerHeight / 2;
console.log(player2Y);
const ballWidth = 20;
let pvY = Math.random() * 5 + 5;
let pv2Y = 35;
const balliX = canvas_width / 2,
  balliY = canvas_height / 2,
  radius = 15;

let ballX = balliX;
let ballY = balliY;

ctx.fillStyle = "#fff";

function draw() {
  ctx.fillRect(player1X, player1Y, playerWidth, playerHeight);
  ctx.fillRect(player2X, player2Y, playerWidth, playerHeight);

  //   Seperator

  ctx.beginPath();

  ctx.moveTo(canvas_width / 2, 0);
  ctx.lineTo(canvas_width / 2, canvas_height);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#fff";
  ctx.stroke();

  ctx.font = "60px Monospace";
  // ctx.fillText("Hello World",10,80);

  ctx.fillText(scrForP1, canvas_width / 2 - 100, 50);
  ctx.fillText(scrForP2, canvas_width / 2 + 100, 50);

  //  Ball
  // ctx.beginPath()
  // ctx.arc(ballX,ballY,radius,0,Math.PI *2)
  // ctx.fill()

  //  square

  ctx.beginPath();
  ctx.fillRect(ballX, ballY, ballWidth, ballWidth);
}

draw();

// collision detection

const isCollide = (
  ballX,
  ballY,
  ballWidth,
  playerX,
  playerY,
  playerWidth,
  playerHeight
) => {
  if (
    ballX + ballWidth >= playerX &&
    ballX <= playerX + playerWidth &&
    ballY + ballWidth >= playerY &&
    ballY <= playerY + playerHeight
  ) {
    return true;
  } else {
    return false;
  }
};

//  ball movement via key

window.addEventListener("keydown", (e) => {
  if (e.key === "d") {
    debugMode = !debugMode;
  }
  //  For debugging Purpuse
  if (debugMode && e.key === "ArrowRight") {
    if (isCollide()) {
      console.log("Collision Detect");
    }

    ctx.clearRect(0, 0, canvas_width, canvas_height);
    ballX += 5;
    draw();
  } else if (debugMode && e.key === "ArrowLeft") {
    ctx.clearRect(0, 0, canvas_width, canvas_height);
    cx -= 5;
    draw();
  } else if (e.key === "ArrowUp") {
    if (player2Y >= 0) {
      console.log(player2Y);
      ctx.clearRect(player2X, player2Y, playerWidth, playerHeight);
      if (player2Y > pv2Y) {
        player2Y -= pv2Y;
      } else {
        player2Y -= player2Y;
      }
      ctx.fillRect(player2X, player2Y, playerWidth, playerHeight);
    }
  } else if (e.key === "ArrowDown") {
    if (player2Y <= canvas_height - playerHeight) {
      console.log(player2Y);
      ctx.clearRect(player2X, player2Y, playerWidth, playerHeight);

      if (canvas.height - playerHeight - player2Y > 30) {
        player2Y += pv2Y;
      } else {
        player2Y += canvas.height - playerHeight - player2Y;
      }

      ctx.fillRect(player2X, player2Y, playerWidth, playerHeight);
    }
  }
});

function calculateDeflection(playerY, playerH, ballY, ballH) {
  // 1. Find the Y-coordinate of the center of the ball
  const ballCenterY = ballY + ballH / 2;

  // 2. Find the Y-coordinate of the center of the player
  const playerCenterY = playerY + playerH / 2;

  // 3. Calculate the distance between the two centers
  // A negative result means the ball hit above the center.
  const relativeImpact = ballCenterY - playerCenterY;

  // 4. Normalize the impact distance to a value between -1 and 1.
  // This tells us the fractional distance from the center (-1 is top, 1 is bottom).
  const normalizedImpact = relativeImpact / (playerH / 2);

  // 5. Calculate the new vertical velocity (ballVy)
  // Multiplying the normalized impact by the max angle gives a smooth distribution.
  return normalizedImpact * 7;
}

function letsPlay() {
  ctx.clearRect(0, 0, canvas_width, canvas_height);
  ballX += ballVx;
  ballY += ballVy;
const paddleCenter = player1Y + playerHeight / 2;
const ballCenter = ballY + ballWidth / 2;

if (paddleCenter < ballCenter - 6) player1Y += pvY;
else if (paddleCenter > ballCenter + 6) player1Y -= pvY;

// Clamp AI paddle inside field
player1Y = Math.max(0, Math.min(canvas_height - playerHeight, player1Y));
  //  Distance betweeen  player1 and ballY
  draw();


  //   Update Score
  if (isNew && ballX > player2X + playerWidth) {
    scrForP1++;
    isNew = false;
  }

  if (isNew && ballX < player1X) {
    scrForP2++;
    isNew = false;
  }

  //  if ball  collide right and left edge of canvas

  if (ballX > canvas_width || ballX < 0) {
    ballX = balliX;
    ballVx *= -1;
    ballVy = Math.random() * 8 - 4;
    ballY = Math.random() * (canvas_height - 100) + 50;
    isNew = true;
  }

  //   if ball collide with upper and lower edge
  else if (ballY < 0 || ballY > canvas_height - ballWidth) {
    ballVy *= -1;
  }

  if (
    isCollide(
      ballX,
      ballY,
      ballWidth,
      player2X,
      player2Y,
      playerWidth,
      playerHeight
    )
  ) {
    ballVx *= -1;
    ballVy = calculateDeflection(player2Y, playerHeight, ballY, ballWidth);
  } else if (
    isCollide(
      ballX,
      ballY,
      ballWidth,
      player1X,
      player1Y,
      playerWidth,
      playerHeight
    )
  ) {
    ballVx *= -1;
    ballVy = calculateDeflection(player1Y, playerHeight, ballY, ballWidth);
  }

  requestAnimationFrame(letsPlay);
}

letsPlay();
