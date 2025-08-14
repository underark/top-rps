/* Get a random number between 1 and 3*/
/* Return either 'rock', 'paper', or 'scissors' depending on the number */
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

/* Prompt user for choice of 'rock', 'paper', or 'scissors' */
/* Do not let user input invalid values */
/* Return the choice */
function getHumanChoice() {
    let c;
    let cont = true;
    do {
        c = prompt("Choose rock, paper, or scissors");
        c = c.toLowerCase();
        switch (c) {
            case 'rock':
                cont = false;
                break;
            case 'paper':
                cont = false;
                break;
            case 'scissors':
                cont = false;
                break;
        }
     } while (cont == true);
    return c;
}

console.log(getHumanChoice());