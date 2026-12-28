

let userSeq = 0;
let compSeq = 0;

let msg = document.querySelector("#msg");
let userScore  = 0;
let compScore = 0;
let userScorepara = document.querySelector("#user");
let compScorepara = document.querySelector("#comp")

showWinner = (userWin ,userChoice,compChoice) => {
  if (userWin) {
    userScore++;
    userScorepara.innerText = userScore;
    msg.innerText = `you win ! your ${userChoice} beats  ${compChoice}`;
     msg.style.backgroundColor = "green";
  }
  else {
    compScore++;
    compScorepara.innerText = compScore;
    msg.innerText = `you lost,${compChoice} beats your ${userChoice}`;
     msg.style.backgroundColor = "red";
  }
}

const drowGame = () => {
  msg.innerText = "draw game , try again";
  msg.style.backgroundColor = "black";
}

genComChoice = () => {
  const options = ["rock", "paper", "scissor"];
  const ranIdx = Math.floor(Math.random() * 3);
  return options[ranIdx];
}

playGame = (userChoice) => {
  let compChoice = genComChoice();
  
  if (userChoice === compChoice) {
    drowGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    }
    else if (userChoice === "paper") {
      userWin = compChoice === "scissor" ? false : true;
    }
    else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin ,userChoice,compChoice);
  }
};


let choices = document.querySelectorAll(".choice");
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});