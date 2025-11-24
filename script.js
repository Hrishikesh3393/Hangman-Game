let selectedWord = "";
let guessedLetters = [];
let wrongGuesses = 0;
const maxWrong = 6;

const wordDisplay = document.getElementById("wordDisplay");
const lettersContainer = document.getElementById("letters");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");

const bodyParts = document.querySelectorAll(".body-part");

// Fetch a random word
async function fetchWord() {
  message.textContent = "Loading...";
  const response = await fetch("https://random-word-api.herokuapp.com/word");
  const data = await response.json();
  return data[0].toUpperCase();
}

async function startGame() {
  selectedWord = await fetchWord();
  guessedLetters = [];
  wrongGuesses = 0;
  message.textContent = "";

  bodyParts.forEach((p) => (p.style.display = "none"));

  displayWord();
  createLetterButtons();
}

function displayWord() {
  const display = selectedWord
    .split("")
    .map((letter) => (guessedLetters.includes(letter) ? letter : "_"))
    .join(" ");

  wordDisplay.textContent = display;

  if (!display.includes("_")) {
    message.textContent = "🎉 You Win!";
    disableAllButtons();
  }
}

function createLetterButtons() {
  lettersContainer.innerHTML = "";

  for (let i = 65; i <= 90; i++) {
    const letter = String.fromCharCode(i);
    const btn = document.createElement("button");
    btn.textContent = letter;
    btn.onclick = () => guessLetter(letter, btn);
    lettersContainer.appendChild(btn);
  }
}

function guessLetter(letter, btn) {
  btn.disabled = true;

  if (selectedWord.includes(letter)) {
    guessedLetters.push(letter);
    displayWord();
  } else {
    wrongGuesses++;
    bodyParts[wrongGuesses - 1].style.display = "block";

    if (wrongGuesses >= maxWrong) {
      message.textContent = `❌ Game Over! Word: ${selectedWord}`;
      disableAllButtons();
    }
  }
}

function disableAllButtons() {
  document
    .querySelectorAll(".letter-grid button")
    .forEach((btn) => (btn.disabled = true));
}

restartBtn.onclick = startGame;

startGame();
