// Variables to track the game state
const choices = ["rock", "paper", "scissors"];
let playerChoice;
let computerChoice;
let message;


// Constants
const buttons = document.querySelectorAll("button");
const messageEl = document.querySelector("#result-display");
// console.log(messageEl)


// Handle player clicking a button
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        playerChoice = button.id;
        // console.log(playerChoice)

        // Make an index for the computer random choice
        const randomIndex = Math.floor(Math.random() * choices.length);
        // console.log(randomIndex)

        // Get the computer's choice
        computerChoice = choices[randomIndex];
        // console.log(computerChoice)

        // Check for the conditions
        if (playerChoice === computerChoice) {
            message = "It's a tie!";
        }
        else if (
            (playerChoice === "rock" && computerChoice === "scissors") ||
            (playerChoice === "paper" && computerChoice === "rock") ||
            (playerChoice === "scissors" && computerChoice === "paper")) {
            message = "You win!";
        } else {
            message = "Computer wins!";
        }

        // Print the result
        // console.log(message);
        messageEl.textContent = `You chose ${playerChoice}. Computer chose ${computerChoice}. ${message}`;
    })

})

