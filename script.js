let choiceIndex;

function getComputerChoice() {
    choiceIndex = Math.floor(Math.random() * 3);
    switch(choiceIndex) {
        case 0:
            return "Rock";
        case 1:
            return "Paper";
        case 2:
            return "Scissors";
    }
}

console.log(getComputerChoice());