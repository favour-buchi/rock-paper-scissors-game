const buttons = document.querySelectorAll("button");
const result = document.querySelector("#result");
const playerScore = document.querySelector("#user-score");
const computerScore = document.querySelector("#computer-score");

console.log(buttons);

let plyScore = 0;
let compScore = 0;

buttons.forEach((btn) =>
  btn.addEventListener("click", function () {
    const playerChoice = btn.id;

    playRound(playerChoice);
  }),
);

function playRound(choice) {
  const arr = ["rock", "paper", "scissors"];
  const computerChoice = arr[Math.floor(Math.random() * 3)];

  if (choice === computerChoice) {
    result.innerHTML = `It's a draw 🤝`;
  } else if (
    (choice === "rock" && computerChoice === "scissors") ||
    (choice === "paper" && computerChoice === "rock") ||
    (choice === "scissors" && computerChoice === "paper")
  ) {
    plyScore++;
    result.innerHTML = `You won 🤩🤩, ${choice} beats ${computerChoice}`;
    playerScore.innerHTML = plyScore;
  } else {
    compScore++;
    result.innerHTML = `You lost 😥, ${computerChoice} beats ${choice}`;
    computerScore.innerHTML = compScore;
  }
}
