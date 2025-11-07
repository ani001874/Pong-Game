const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let canvas_width = (canvas.width = 1200);
let canvas_height = (canvas.height = 500);

//  Static element

//  players

const playerWidth = 10;
const playerHeight = 70;
const playerX = 20;
let playerY = canvas_height / 2 - playerHeight / 2;

let cx = canvas_width / 2,
  cy = canvas_height / 2,
  radius = 15;

ctx.fillStyle = "#fff";

ctx.fillRect(playerX, playerY, playerWidth, playerHeight);
ctx.fillRect(canvas_width - playerX * 1.5, playerY, playerWidth, playerHeight);

//   Seperator

ctx.beginPath();

ctx.moveTo(canvas_width / 2, 0);
ctx.lineTo(canvas_width / 2, canvas_height);
ctx.lineWidth = 2;
ctx.strokeStyle = "#fff";
ctx.stroke();


//  Ball 
// ctx.beginPath()
// ctx.arc(cx,cy,radius,0,Math.PI *2)
// ctx.fill()


//  square 

 ctx.beginPath()
 ctx.fillRect(cx,cy,20,20)


 


 function letsPlay() {

 }




