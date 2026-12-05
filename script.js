let computerChoiceIndex;
let playerChoiceIndex;

let computerScore = 0;
let playerScore = 0;

function getComputerChoice() {
    computerChoiceIndex = Math.floor(Math.random() * 3);
    switch(computerChoiceIndex) {
        case 0:
            return "Rock";
        case 1:
            return "Paper";
        case 2:
            return "Scissors";
    }
}

function getPlayerChoice() {
    playerChoiceIndex = prompt("Enter your choice (Rock, Paper, or Scissors):");
    playerChoiceIndex = playerChoiceIndex.toLowerCase();
    switch(playerChoiceIndex) {
        case "rock":
            return "Rock";
        case "paper":
            return "Paper";
        case "scissors":
            return "Scissors";
        default:
            alert("Invalid choice. Please try again.");
            return getPlayerChoice();
    }
}

let computerChoice = getComputerChoice();
let playerChoice = getPlayerChoice();