// ==========================================
// GAMEVERSE - ROCK PAPER SCISSORS
// ==========================================

const choices = {
    rock: {
        name: "Rock",
        icon: "✊"
    },
    paper: {
        name: "Paper",
        icon: "📄"
    },
    scissors: {
        name: "Scissors",
        icon: "✂️"
    }
};

// Scores
let playerScore = 0;
let computerScore = 0;
let bestScore = 0;
let gameLocked = false;


// ==========================================
// GET HTML ELEMENTS
// ==========================================

const playerScoreElement = document.getElementById("playerScore");
const computerScoreElement = document.getElementById("computerScore");
const bestScoreElement = document.getElementById("bestScore");

const playerChoiceElement = document.getElementById("playerChoice");
const computerChoiceElement = document.getElementById("computerChoice");

const playerChoiceName = document.getElementById("playerChoiceName");
const computerChoiceName = document.getElementById("computerChoiceName");

const battleStatus = document.getElementById("battleStatus");
const battleVs = document.getElementById("battleVs");
const thinkingIndicator = document.getElementById("thinkingIndicator");

const resultSection = document.getElementById("resultSection");
const resultIcon = document.querySelector(".result-icon");
const resultLabel = document.getElementById("resultLabel");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");

const restartButton = document.getElementById("restartGame");

const choiceButtons = document.querySelectorAll(".choice-card");


// ==========================================
// LOAD BEST SCORE
// ==========================================

function loadBestScore() {

    const saved = localStorage.getItem("gameverse-rps-best");

    if (saved) {
        bestScore = parseInt(saved, 10);
    } else {
        bestScore = 0;
    }

    updateBestScore();
}


// ==========================================
// UPDATE SCORES
// ==========================================

function updateScoreboard() {

    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;

}


function updateBestScore() {

    bestScoreElement.textContent = bestScore;

}


// ==========================================
// COMPUTER CHOICE
// ==========================================

function getComputerChoice() {

    const allChoices = ["rock", "paper", "scissors"];

    const random =
        Math.floor(Math.random() * allChoices.length);

    return allChoices[random];

}


// ==========================================
// DETERMINE WINNER
// ==========================================

function determineWinner(player, computer) {

    if (player === computer) {
        return "draw";
    }

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "win";
    }

    return "lose";
}


// ==========================================
// SHOW CHOICE
// ==========================================

function showChoice(element, choice) {

    element.innerHTML = `
        <span class="choice-result-icon">
            ${choices[choice].icon}
        </span>
    `;

    element.classList.remove("reveal");

    // Restart animation
    void element.offsetWidth;

    element.classList.add("reveal");
}


// ==========================================
// RESET CHOICES
// ==========================================

function resetChoiceDisplays() {

    playerChoiceElement.innerHTML = `
        <span class="choice-question">?</span>
    `;

    computerChoiceElement.innerHTML = `
        <span class="choice-question">?</span>
    `;

    playerChoiceElement.classList.remove(
        "choice-win",
        "choice-lose",
        "choice-draw",
        "reveal"
    );

    computerChoiceElement.classList.remove(
        "choice-win",
        "choice-lose",
        "choice-draw",
        "reveal"
    );

}


// ==========================================
// RESET RESULT
// ==========================================

function resetResult() {

    resultSection.classList.remove(
        "win",
        "lose",
        "draw"
    );

    resultIcon.textContent = "⚔️";

    resultLabel.textContent = "READY?";

    resultTitle.textContent = "Choose your move!";

    resultMessage.textContent =
        "Rock, Paper or Scissors? The choice is yours.";

}


// ==========================================
// SCORE ANIMATION
// ==========================================

function animateScore(element) {

    element.classList.remove("score-pop");

    void element.offsetWidth;

    element.classList.add("score-pop");

    setTimeout(() => {
        element.classList.remove("score-pop");
    }, 500);

}


// ==========================================
// BEST SCORE
// ==========================================

function checkBestScore() {

    if (playerScore > bestScore) {

        bestScore = playerScore;

        localStorage.setItem(
            "gameverse-rps-best",
            bestScore
        );

        updateBestScore();

        animateScore(bestScoreElement);
    }

}


// ==========================================
// DISPLAY RESULT
// ==========================================

function displayResult(result, player, computer) {

    resultSection.classList.remove(
        "win",
        "lose",
        "draw"
    );

    playerChoiceElement.classList.remove(
        "choice-win",
        "choice-lose",
        "choice-draw"
    );

    computerChoiceElement.classList.remove(
        "choice-win",
        "choice-lose",
        "choice-draw"
    );


    // ---------------- WIN ----------------

    if (result === "win") {

        resultSection.classList.add("win");

        resultIcon.textContent = "🏆";

        resultLabel.textContent = "YOU WON";

        resultTitle.textContent = "Great move!";

        resultMessage.textContent =
            `${choices[player].name} beats ${choices[computer].name}!`;

        playerChoiceElement.classList.add("choice-win");

        computerChoiceElement.classList.add("choice-lose");

        battleStatus.textContent = "YOU WIN";
    }


    // ---------------- LOSE ----------------

    else if (result === "lose") {

        resultSection.classList.add("lose");

        resultIcon.textContent = "💥";

        resultLabel.textContent = "YOU LOST";

        resultTitle.textContent = "Computer wins!";

        resultMessage.textContent =
            `${choices[computer].name} beats ${choices[player].name}.`;

        playerChoiceElement.classList.add("choice-lose");

        computerChoiceElement.classList.add("choice-win");

        battleStatus.textContent = "COMPUTER WINS";
    }


    // ---------------- DRAW ----------------

    else {

        resultSection.classList.add("draw");

        resultIcon.textContent = "🤝";

        resultLabel.textContent = "DRAW";

        resultTitle.textContent = "It's a tie!";

        resultMessage.textContent =
            `Both selected ${choices[player].name}.`;

        playerChoiceElement.classList.add("choice-draw");

        computerChoiceElement.classList.add("choice-draw");

        battleStatus.textContent = "DRAW";
    }

}


// ==========================================
// PLAY ROUND
// ==========================================

function playRound(playerChoice) {

    // Prevent multiple clicks during animation
    if (gameLocked) {
        return;
    }

    gameLocked = true;


    // Highlight selected button
    choiceButtons.forEach(button => {
        button.classList.remove("selected");
    });

    const selectedButton =
        document.querySelector(
            `.choice-card[data-choice="${playerChoice}"]`
        );

    if (selectedButton) {
        selectedButton.classList.add("selected");
    }


    // Show player's choice
    showChoice(
        playerChoiceElement,
        playerChoice
    );

    playerChoiceName.textContent =
        choices[playerChoice].name;


    // Reset computer display
    computerChoiceElement.innerHTML = `
        <span class="choice-question">?</span>
    `;

    computerChoiceName.textContent = "Thinking...";


    // Thinking animation
    thinkingIndicator.classList.add("active");

    battleStatus.textContent = "COMPUTER THINKING";

    battleVs.textContent = "•••";


    resetResult();


    // Small delay for animation
    setTimeout(() => {

        const computerChoice =
            getComputerChoice();

        const result =
            determineWinner(
                playerChoice,
                computerChoice
            );


        // Show computer choice
        showChoice(
            computerChoiceElement,
            computerChoice
        );

        computerChoiceName.textContent =
            choices[computerChoice].name;


        // Stop thinking
        thinkingIndicator.classList.remove("active");

        battleVs.textContent = "VS";


        // Update score
        if (result === "win") {

            playerScore++;

            animateScore(playerScoreElement);
        }

        else if (result === "lose") {

            computerScore++;

            animateScore(computerScoreElement);
        }


        updateScoreboard();

        checkBestScore();


        // Show result
        displayResult(
            result,
            playerChoice,
            computerChoice
        );


        // Unlock game
        setTimeout(() => {

            gameLocked = false;

        }, 250);

    }, 650);

}


// ==========================================
// CHOICE BUTTONS
// ==========================================

choiceButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedChoice =
            button.getAttribute("data-choice");

        if (
            selectedChoice === "rock" ||
            selectedChoice === "paper" ||
            selectedChoice === "scissors"
        ) {

            playRound(selectedChoice);
        }

    });

});


// ==========================================
// RESTART GAME
// ==========================================

function restartGame() {

    playerScore = 0;

    computerScore = 0;

    gameLocked = false;


    updateScoreboard();


    resetChoiceDisplays();


    playerChoiceName.textContent =
        "Choose your weapon";

    computerChoiceName.textContent =
        "Waiting for you";


    battleStatus.textContent =
        "MAKE YOUR MOVE";

    battleVs.textContent =
        "VS";


    thinkingIndicator.classList.remove("active");


    resetResult();


    choiceButtons.forEach(button => {

        button.classList.remove("selected");

    });

}


// Restart button
if (restartButton) {

    restartButton.addEventListener(
        "click",
        restartGame
    );

}


// ==========================================
// KEYBOARD CONTROLS
// ==========================================

document.addEventListener("keydown", event => {

    if (gameLocked) {
        return;
    }

    const key = event.key.toLowerCase();


    if (key === "r") {

        playRound("rock");

    }

    else if (key === "p") {

        playRound("paper");

    }

    else if (key === "s") {

        playRound("scissors");

    }

    else if (key === "escape") {

        restartGame();

    }

});


// ==========================================
// INITIALIZE GAME
// ==========================================

function initializeGame() {

    loadBestScore();

    updateScoreboard();

    resetChoiceDisplays();

    resetResult();

}


// Start
initializeGame();


console.log(
    "%c🎮 GameVerse - Rock Paper Scissors",
    "font-size:18px;font-weight:bold;color:#7c5cff;"
);

console.log(
    "%cR = Rock | P = Paper | S = Scissors | ESC = Restart",
    "font-size:11px;color:#22d3ee;"
);