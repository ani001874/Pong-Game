const ball = document.querySelector(".ball");
const player1 = document.querySelector(".player1");
const player2 = document.querySelector(".player2");
const gameField = document.querySelector(".field");

//   Get position of  element

let ballVx = 2;
let ballVy = 1;

let pvY = 5;

let { x: p1x, y: p1y, height: p2Height } = player1.getBoundingClientRect();
let { x: p2x, y: p2y } = player2.getBoundingClientRect();
let {
  x: fieldX,
  y: fieldY,
  width: fieldWidth,
  height: fieldHeight,
} = gameField.getBoundingClientRect();
let { x: ballX, y: ballY, width: ballWidth } = ball.getBoundingClientRect();

//  Get the initial position of the ball
let balliX = ballX - fieldX;
ballX = balliX;
let p2yWrtGf = p2y - fieldY;

p2y = p2yWrtGf;

//   player2 Movemnet

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
      if (p2y <= fieldHeight - p2Height -10) {
        p2y += pvY;
      player2.style.top = `${p2y}px`;
    }   
    // console.log("arrowDown", p2y)
  }

  if(e.key ==="ArrowUp") {
      if(p2y >= -2) {
         p2y -= pvY
         player2.style.top = `${p2y}px`;
     }

    //  console.log("arrowUp", p2y)
  }
});




// Move ball

function animate() {
  ballX += ballVx;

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

  if (ballX > fieldWidth + 5) {
    ballX = balliX;
    ball.style.left = `${ballX}px`;
    ballVx *= -1;
  }
  requestAnimationFrame(animate);
}

animate();
