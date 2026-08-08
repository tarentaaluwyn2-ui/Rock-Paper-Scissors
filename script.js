//console.log("Hello world!");
function playGame () { 
let choice = ["ROCK", "PAPER", "SCISSORS"];

  let humanScore = 0;
  let computerScore = 0;

  function playRound (humanChoice, computerChoice) {
if (humanChoice === "ROCK" && computerChoice === "PAPER") {
  computerScore++;
  console.log(`YOU lose! ${computerChoice} beats ${humanChoice}`);
  } else if (humanChoice === "PAPER" && computerChoice === "ROCK") {
    humanScore++;
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
  } else if (humanChoice === "PAPER" && computerChoice === "SCISSORS") {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
  } else if (humanChoice === "SCISSORS" && computerChoice === "PAPER") {
humanScore++;
console.log(`You win! ${humanChoice} beats ${computerChoice}`);
  } else if (humanChoice === "ROCK" && computerChoice === "SCISSORS") {
    humanScore++;
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
  } else if (humanChoice === "SCISSORS" && computerChoice === "ROCK") {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
  } else {
    console.log("It's a Tie.")
  }
  console.log(playRound());
  console.log(playRound());
console.log(playRound());
console.log(playRound());
console.log(playRound());
}



function getComputerChoice() {
  let choice = ["ROCK", "PAPER", "SCISSORS"];
    const index = Math.floor(Math.random() * choice.length);
    return choice[index];
}
console.log(getComputerChoice("computer:"));

function gethumanChoice () {
const randomDecision = Math.floor(Math.random() * choice.length);
return choice[randomDecision];
}
console.log(gethumanChoice());


const humanSelection = prompt(`ENTER: ROCK PAPER OR SCISSORS`);
  const computerSelection = getComputerChoice(choice[index]);
}

//const humanSelection = prompt(`ENTER: ROCK PAPER OR SCISSORS`);
  //const computerSelection = getComputerChoice(choice);

console.log(playGame(playRound));
console.log()
console.log()
console.log()
console.log()
console.log(computerScore);
console.log(humanScore);
