let incrementBtn =document.getElementById("increment")
let count = document.getElementById("count")
let decrementBtn = document.getElementById("decrement")

let timer = 0;

function setNumber() {
    timer++;
    count.innerHTML = timer
}

incrementBtn.addEventListener("click", setNumber)

function getNumber(){
  if(timer > 0){
    timer--;
    count.innerHTML = timer
  }
}
decrement.addEventListener("click", getNumber)

count.addEventListener("click", () => {
  increment++;
  incrementBtn.textContent = count;
});

count.addEventListener("click", () => {
  if (increment > 0) {   // <-- ушул жер маанилүү
    increment--;
  }
  incrementBtn.textContent = count;
 });

 
// const cube = document.getElementById('cube');
// const step = 10;

// let x = 0;
// let y = 0;

// document.addEventListener('keydown', function (cube){
//   const container = document.getElementById('container');
//   const maxX = container.clientWidth - cube.clientWidth;
//   const maxY = container.clientHeight - cube.clientHeight;


//   switch (cube.key) {
//     case 'ArrowUp':
//       y = Math.max(0, y - step);
//       break;
//     case 'ArrownDown':
//       y = Math.min(MaxY, y + step);
//       break;
//     case 'ArrowLeft':
//       x = Math.max(0, x - step);
//       break;
//     case 'ArrowRight':
//       x = Math.min(maxX, x + step);
//       break;
//   }
//   cube.style.left = x + 'px';
//   cube.style.top = y + 'px';
// });



let box = document.querySelector(".item");        
let container = document.querySelector(".container");

let x = 0;
let y = 0;
let step = 10;

document.addEventListener("keydown", function(e) {
  if (e.keyCode === 37) { 
    x -= step;
  }
  if (e.keyCode === 38) { 
    y -= step;
  }
  if (e.keyCode === 39) { 
    x += step;
  }
  if (e.keyCode === 40) { 
    y += step;
  }

  
  let maxX = container.clientWidth - box.clientWidth;
  let maxY = container.clientHeight - box.clientHeight;
  if (x < 0) x = 0;
  if (y < 0) y = 0;
  if (x > maxX) x = maxX;
  if (y > maxY) y = maxY;

  box.style.left = x + "px";
  box.style.top = y + "px";
});