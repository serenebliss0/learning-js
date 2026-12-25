
let choices = ['rock', 'paper', 'scissors'];

// console.log(typeof(choices))

const choice = {
    ROCK : 0,
    PAPER: 1,
    SCISSORS: 2,
};

let computerChoice = Math.floor(Math.random() * (2- 0+ 1)) + 0;
//rand() % (max-min + 1) + min
let computerSelection = Object.values(choice)[computerChoice];
// alert(choices[computerSelection]);

let userChoice = 0;

function compareUser(userChoice){
    if (
        (userChoice === choice.ROCK && computerSelection === choice.SCISSORS) ||
        (userChoice === choice.PAPER && computerSelection === choice.ROCK) ||
        (userChoice === choice.SCISSORS && computerSelection === choice.PAPER)
    ) {
        console.log("You win!");
        alert(`You win! Computer chose ${choices[computerSelection]}`)
    }
    else if (userChoice === computerSelection){
        alert(`Tie! Computer also chose ${choices[computerSelection]}`);
    }
    else{
        alert(`You lose! Computer chose ${choices[computerSelection]}`)
    }

    location.reload()
}
