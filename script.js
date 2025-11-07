// const ball = document.querySelector(".ball");
// const player1 = document.querySelector(".player1");
// const player2 = document.querySelector(".player2");
// const gameField = document.querySelector(".field");

// //   Get position of  element

// let ballVx = 5;
// let ballVy = 0;

// let pvY = 5;
// let pv2Y = 5;

// let field = gameField.getBoundingClientRect();
// const player1W = player1.offsetWidth;
// const player1H = player1.offsetHeight;
// const player2W = player2.offsetWidth;
// const player2H = player2.offsetHeight;
// const ballW = ball.offsetWidth;
// const ballH = ball.offsetHeight;
// const player1X = player1.offsetLeft; // Static X-position for player 1
// const player2X = (player2.offsetLeft = (field.width - (player2W))); // Static X-position for player 2
// player2.style.left = `${player2X}px`

// let ballX = ball.offsetLeft;
// let ballY = ball.offsetTop;
// let player1Y = player1.offsetTop;
// let player2Y = player2.offsetTop;

// const balliX = ballX; // Initial X for reset
// const balliY = ballY; // Initial Y for reset

// // --- Player 2 Movement (Using dynamic player2Y) ---
// window.addEventListener("keydown", (e) => {
//   if (e.key === "ArrowDown") {
//     if (player2Y < field.height - player2H) {
//       player2Y += pv2Y;
//       player2.style.top = `${player2Y}px`;
//     }
//   }
//   if (e.key === "ArrowUp") {
//     if (player2Y > 0) {
//       player2Y -= pv2Y;
//       player2.style.top = `${player2Y}px`;
//     }
//   }

//   if (e.key === "ArrowRight") {
//     ballVx = 5;

//     ballX += ballVx;
//     ball.style.left = `${ballX}px`;
//   }

//   if (e.key === "ArrowLeft") {
//     ballVx = 5;
//     ballX -= ballVx;
//     ball.style.left = `${ballX}px`;
//   }
// });

// // Collision ball and player

// const isCollide = (
//   playerX,
//   playerY,
//   playerWidth,
//   playerHeight,
//   ballX,
//   ballY,
//   ballWidth,
//   ballHeight
// ) => {
//   if (
//        ballX+ballWidth >= playerX &&
//        ballX <= playerX+playerWidth
//   ) {
//     return true;
//   } else {
//     return false;
//   }
// };

// // Move ball

// function animate() {
//   // ballX += ballVx;
//   // ballY += ballVy;
//   player1Y += pvY;
//   // player1Rect.y += pvY;
//   // ball.style.left = `${ballX}px`;
//   ball.style.top = `${ballY}px`;
//   //   player1.style.top = `${player1Rect.y}px`;

//   //    Collisition Effect
//   if (
//     isCollide(
//       player1X,
//       player1Y,
//       player1W,
//       player1H,
//       ballX,
//       ballY,
//       ballW,
//       ballH
//     )
//   ) {
//     ballVx *= 0;
//     console.log("collisiion happen");
    
//     // PUSH BALL OUT: Move the ball to the right edge of player 1 to exit collision
//     // ballX = player1X + player1W;
//   } else if (
//     isCollide(
//       player2X,
//       player2Y,
//       player2W,
//       player2H,
//       ballX,
//       ballY,
//       ballW,
//       ballH
//     )
//   ) {
//     ballVx *= 0;
//     // console.log("collisiion happen");
//     console.log(ballX,player2X)
//     console.log(player2X -ballX)
//     // PUSH BALL OUT: Move the ball to the left edge of player 2 to exit collision
//     // ballX = player2X - ballW;
//   }

//   //    if position of ballis  greater than half of its width

//   if (ballX > field.width) {
//     ballX = balliX;
//     ball.style.left = `${ballX}px`;
//     ballVx *= -1;
//   }

//   if (ballX < -20) {
//     ballX = balliX;
//     ball.style.left = `${ballX}px`;
//     ballVx *= -1;
//   }

//   //   Move Player 1

//   if (player1Y + player1H > field.height || player1Y < 0) {
//     pvY *= -1;
//   }

//   if (ballY > field.height || ballY < 0) {
//     ballVy *= -1;
//   }

//   requestAnimationFrame(animate);
// }

// animate();




