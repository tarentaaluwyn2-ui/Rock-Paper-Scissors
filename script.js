//console.log("Hello world!");
function getComputerChoice() {
    let choice = ["ROCK", "PAPER", "SCISSORS"]
    let randomChoice = Math.floor(Math.random() * choice.length);
    return choice[randomChoice];
}


function getHumanChoice() {
    let userInput = prompt(`ENTER: ROCK PAPER SCISSORS`);
    return userInput ? userInput.toUpperCase() : ""; 
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function playGame () {
let humanScore = 0;
let computerScore = 0;

function playRound (humanChoice, computerChoice) {
    if (humanChoice === "ROCK" && computerChoice === "SCISSORS") {
        humanScore++;
        return `You win: ${humanChoice} beats ${computerChoice}`;
    } 
    if (humanChoice === "SCISSORS" && computerChoice === "ROCK") {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}`;
    }
    if (humanChoice === 'SCISSORS' && computerChoice === "PAPER") {
        humanScore++;
        return `You win! ${humanChoice} beats ${computerChoice}`;
    }
      if (humanChoice === "PAPER" && computerChoice === "SCISSORS") {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}`;
      }
      if (humanChoice === "PAPER" && computerChoice === "ROCK") {
        humanScore++;
        return `You win! ${humanChoice} beats ${computerChoice}`;
      }
      if (humanChoice === "ROCK" && computerChoice === "PAPER") {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}`;
      }
      if (humanChoice === "ROCK" && computerChoice === "ROCK") {
        return `${humanChoice} is the same as ${computerChoice} it's a tie!!!`;
      }
      if (humanChoice === "PAPER" && computerChoice === "PAPER") {
        return `${humanChoice} is the same as ${computerChoice} it's a tie!!!`;
      }
      if (humanChoice === "SCISSORS" && computerChoice === "SCISSORS") {
        return `${humanChoice} is the same as ${computerChoice} it's a tie!!!`;
      }
}

for (let i = 0; i < 5; i++) {
    console.log(`ROUND ${i + 1}`);
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log(playRound(humanSelection, computerSelection));

console.log(`Current score -> you: ${humanScore} | ${computerScore}`);
}
console.log(`Final Game Over`);

if (humanScore > computerScore) {
    console.log(`CONGRADULATIONS! you won the entire match`);
}
if (computerScore > humanScore) {
    console.log(`🤖Won the match. Better luck next time`)
}
else {
    console.log(`The overall match is a grand tie!!!`);
}
return `Thanks for playing! game over`;
}
console.log(playGame());
