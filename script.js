const ball = document.querySelector(".ball");
const player1 = document.querySelector(".player1");
const player2 = document.querySelector(".player2");
const gameField = document.querySelector(".field");

//   Get position of  element
// let  ballX = 0, ballY = 0;
let ballVx = 2;
let ballVy = 1;
// console.log(ballX, ballY)

let { x: p1x, y: p1y } = player1.getBoundingClientRect();
let { x: p2x, y: p2y } = player2.getBoundingClientRect();
let {
  x: fieldX,
  y: fieldY,
  width: fieldWidth,
  height: fieldHeight,
} = gameField.getBoundingClientRect();
let { x: ballX, y: ballY, width: ballWidth } = ball.getBoundingClientRect();

// console.log(fieldX)
console.log(ballX);
console.log(fieldWidth);
console.log(ballX - fieldX);

//  Get the initial position of the ball
let balliX = ballX - fieldX;
ballX = balliX;

// console.log(ballX)

// console.log(p1x,p1y, p2x, p2y)

// Move ball

//  check  collision with field wall

function animate() {
  ballX += ballVx;
  console.log({ ballX, fieldX });

  //  if position of ballis  greater than half of its width
  if (ballX >= -ballWidth / 2) {
    ball.style.left = `${ballX}px`;
    // ballX = balliX
  }

  if (ballX < -ballWidth / 2 + 5) {
    ballX = balliX;
    ball.style.left = `${ballX}px`;
    ballVx *= -1;
  }


  if(ballX > fieldWidth + 5) {
    ballX = balliX;
    ball.style.left = `${ballX}px`;
    ballVx *= -1

  }
  requestAnimationFrame(animate);
}

animate();
