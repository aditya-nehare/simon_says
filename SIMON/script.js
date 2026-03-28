let gameSequence = [];
let userSequence = [];

let btn = ["yellow", "red", "blue", "green"];

let start = false;
let level = 0;

let h5 = document.querySelector("h5");

document.addEventListener("keypress", function () {
  if (start == false) {
    console.log("game started");
    start = true;

    levelUp();
  }
});

function levelUp() {
  userSequence = [];
  level++;
  h5.innerHTML = `Level ${level}`;

  //random btn flash
  let randomIndex = Math.floor(Math.random() * 4);
  let randomColor = btn[randomIndex];
  let randbtn = document.querySelector(`.${randomColor}`);
  console.log(randbtn);
  console.log(randomColor);
  console.log(randomIndex);

  gameSequence.push(randomColor);
  console.log(gameSequence);
  flashColor(randbtn);
}

function flashColor(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

function userColor(btn) {
  btn.classList.add("user-flash");
  setTimeout(function () {
    btn.classList.remove("user-flash");
  }, 250);
}

let allbtn = document.querySelectorAll(".btn");
for (b of allbtn) {
  b.addEventListener("click", btnPress);
}

function btnPress() {
  console.log("button pressed");
  console.log(this);

  let btn = this;
  userColor(btn);

  let userCol = btn.getAttribute("id");
  console.log(userCol);
  userSequence.push(userCol);

  check(userSequence.length);
}

function check(currentLevel) {
  console.log("current level : ", level);
  let index = currentLevel - 1;

  if (userSequence[index] == gameSequence[index]) {
    console.log("dammmm");
    if (userSequence.length == gameSequence.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h5.innerHTML = `Game Over! Press any key to restart`;

    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);

    reset();
  }
}

function reset() {
  start = false;
  gameSequence = [];
  userSequence = [];
  level = 0;
}
