// Event Handling
const input = document.getElementById("guessInput");
const button = document.getElementById("submitGuess");
const resultMessage = document.getElementById("resultMessage");

button.addEventListener("click", () => {
  const guess = parseInt(input.value, 10);
  if (guess > 10) {
    resultMessage.innerText = "Please enter a number between 1 and 10.";
    return;
  }
  checkGuess(guess);
});

// Game Setup

// Game Setup
let targetNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

// Function to check guess
function checkGuess(guess) {
  attempts++;
  if (guess === targetNumber) {
    resultMessage.innerText = `Congratulations! You've guessed in ${attempts}`;
  } else {
    input.value = null;
    resultMessage.innerText = `ha ha ha , you guess the wrong number}`;
  }
}
