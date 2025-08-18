let humanScore = 0;
let computerScore = 0;

document.addEventListener("DOMContentLoaded", () => {
    const rock = document.querySelector("#rock");
    const paper = document.querySelector("#paper");
    const scissors = document.querySelector("#scissors");
    const menu = document.querySelector(".menu");

    menu.addEventListener("click", (e) => {
        let target = e.target;

        switch (target.id) {
            case "rock":
                playRound("rock", getComputerChoice());
                break;
            case "paper":
                playRound("paper", getComputerChoice());
                break;
            case "scissors":
                playRound("scissors", getComputerChoice());
                break;
        }
    });
})


const maxRounds = 5;

/* 
    Get a random number between 1 and 3
    Return either 'rock', 'paper', or 'scissors' depending on the number 
*/
function getComputerChoice() {
    let n = Math.ceil(Math.random() * 3);
    switch (n) {
        case 1:
            return 'rock';
            break;
        case 2:
            return 'paper';
            break;
        case 3:
            return 'scissors';
            break;
        default:
            return 'number is out of range';
            break;
    }
}

/* 
    Prompt user for choice of 'rock', 'paper', or 'scissors'
    Do not let user input invalid values 
    Return the choice
*/
function getHumanChoice(button) {
    return button.textContent;
}

// Find the round winner by comparing the choices against winning combinations
function findWinner(humanChoice, computerChoice) {
    const winningChoices = new Map([
        ['rock', 'scissors'],
        ['scissors', 'paper'],
        ['paper', 'rock']
    ]);

    // Return values will be used to communicate who won
    // 0 = draw, 1 = human, 2 = computer
    if (humanChoice == computerChoice) {
        return 0;
    } else if (winningChoices.get(humanChoice) == computerChoice) {
        return 1;
    } else {
        return 2;
    }
}

function playRound(humanChoice, computerChoice) {
    let result = findWinner(humanChoice, computerChoice);
    switch (result) {
        case 0:
            console.log(`It's a draw! You both chose ${humanChoice}`);
            break;
        case 1:
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore++;
            break;
        case 2:
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore++;
    }
}

function playGame() {
/*
    Find the winner of the round
    Log the winner in the console
    Increment the winner's score
*/

    for (let roundNumber = 0; roundNumber < maxRounds; roundNumber++) {
        console.log(`Round ${roundNumber + 1}`);
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }

    console.log(`Final scores are human: ${humanScore} and computer: ${computerScore}`);
}

