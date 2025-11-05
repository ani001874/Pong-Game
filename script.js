const ball = document.querySelector(".ball");
const player1 = document.querySelector(".player1");
const player2 = document.querySelector(".player2");
const gameField = document.querySelector(".field");

//   Get position of  element

let ballVx = 3;
let ballVy = 1;

let pvY = 5;

let player1Rect = player1.getBoundingClientRect();
let player2Rect = player2.getBoundingClientRect();
let field = gameField.getBoundingClientRect();
let balldim = ball.getBoundingClientRect();

//  Get the initial position of the ball
let balliX = balldim.x - field.x;

let balliY = balldim.y - field.y;

//  Set initial position of the ball  and player

balldim.x = balliX;
balldim.y = balliY;
//  For player 2

player2Rect.y = player2Rect.y - field.y;
player2Rect.x = player2Rect.x - field.x;

//  for player 1
player1Rect.x = player1Rect.x - field.x;
player1Rect.y = player1Rect.y - field.y;
//   player2 Movemnet

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
    if (player2Rect.y <= field.height - player2Rect.height - 10) {
      player2Rect.y += pvY;
      player2.style.top = `${player2Rect.y}px`;
    }
  }

  if (e.key === "ArrowUp") {
    if (player2Rect.y >= -2) {
      player2Rect.y -= pvY;
      player2.style.top = `${player2Rect.y}px`;
    }
  }
});

// Collision ball and player

const isCollide = (player, ball) => {
  if (
    player.x < ball.x + 15 &&
    player.x + player.width > ball.x &&
    player.y < ball.y + ball.height &&
    player.y + player.height > ball.y
  ) {
    return true;
  }
};

// Move ball

ballVx *= -1;
function animate() {
  balldim.x += ballVx;
  ball.style.left = `${balldim.x}px`;

  //    if position of ballis  greater than half of its width

  if (balldim.x > field.width) {
    balldim.x = balliX;
    ball.style.left = `${balldim.x}px`;
    ballVx *= -1;
  }

  if (balldim.x < -20) {
    balldim.x = balliX;
    ball.style.left = `${balldim.x}px`;
    ballVx *= 1;
  }

  if (isCollide(player1Rect, balldim) || isCollide(player2Rect, balldim)) {
    console.log("collision happen!!");
    ballVx *= -1;
    ball.style.left = `${balldim.x}px`;
  }

  requestAnimationFrame(animate);
}

animate();
