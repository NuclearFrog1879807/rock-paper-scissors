let choiceIndex;

function getComputerChoice() {
    choiceIndex = Math.floor(Math.random() * 3);
    return choiceIndex;
}

console.log(getComputerChoice());