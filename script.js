


const ball = document.querySelector(".ball")
const player1 = document.querySelector(".player1")
const player2 = document.querySelector('.player2')
const first = document.querySelector(".field")


//   Get position of  element
let  ballX = 0, ballY = 0;
let ballVx = 1;
let ballVy = 1;
// console.log(ballX, ballY)

let {x:p1x,y:p1y} =  player1.getBoundingClientRect()
let {x:p2x,y:p2y} =  player2.getBoundingClientRect()


// console.log(p1x,p1y, p2x, p2y)

// Move ball

function animate () {
    
    ballX -= ballVx
    ball.style.transform = `translateX(${ballX}px)`
    requestAnimationFrame(animate)
}


animate()










