let computerChoiceIndex;
let playerChoiceIndex;

let computerChoice;
let playerChoice;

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
    playerChoiceIndex = prompt("Enter your choice");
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

function playRound() {
    computerChoice = getComputerChoice().toLowerCase();
    playerChoice = getPlayerChoice().toLowerCase();

    if (playerChoice === computerChoice) {
        alert(`The computer chose ${computerChoice}. You chose ${playerChoice}.`);
        alert("It's a tie!");
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        alert(`The computer chose ${computerChoice}. You chose ${playerChoice}.`);
        alert("You win!");
        playerScore++;
    } else {
        alert(`The computer chose ${computerChoice}. You chose ${playerChoice}.`);
        alert("Computer wins!");
        computerScore++;
    }
}

while (playerScore < 5 && computerScore < 5) {
    playRound();
}

if (playerScore === 5) {
    alert("Congratulations! You won the game!");
} else {
    alert("Computer won the game! Better luck next time.");
}