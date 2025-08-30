let boxes = document.querySelectorAll(".box");
let rstbtn = document.querySelector("#Reset");
let ms = document.querySelector("#msg");
let xScoreEl = document.querySelector("#x-score");
let oScoreEl = document.querySelector("#o-score");

let turnx = true;
let xScore = 0;
let oScore = 0;

const winpat = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

const enbtn = () => { 
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = '';
    box.classList.remove("winner");
  }
  ms.innerText = "Player X's turn";
};

const resetgame = () => {
  turnx = true;
  enbtn();
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnx) {
      box.innerText = "X";
      ms.innerText = "Player O's turn";
      turnx = false;
    } else {
      box.innerText = "O";
      ms.innerText = "Player X's turn";
      turnx = true;
    }
    box.disabled = true;
    checkwinner();
  });
});

const disbtn = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const showwinner = (win, pattern) => {
  pattern.forEach(idx => boxes[idx].classList.add("winner"));
  disbtn();
  ms.innerText = `🎉 Congratulations, ${win} wins!`;
  if (win === "X") {
    xScore++;
    xScoreEl.innerText = xScore;
  } else {
    oScore++;
    oScoreEl.innerText = oScore;
  }
};

const checkwinner = () => {
  for (let pattern of winpat) {
    let [a, b, c] = pattern;
    let pos1 = boxes[a].innerText;
    let pos2 = boxes[b].innerText;
    let pos3 = boxes[c].innerText;

    if (pos1 && pos1 === pos2 && pos2 === pos3) {
      showwinner(pos1, pattern);
      return;
    }
  }

  // Check for draw
  if ([...boxes].every(box => box.innerText !== "")) {
    ms.innerText = "😮 It's a Draw!";
  }
};

rstbtn.addEventListener("click", resetgame);
