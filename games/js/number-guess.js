

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");

const message = document.getElementById("message");
const hintBox = document.getElementById("hintBox");

const attemptsElement = document.getElementById("attempts");
const scoreElement = document.getElementById("score");
const bestScoreElement = document.getElementById("bestScore");

const rangeText = document.getElementById("rangeText");
const gameCard = document.getElementById("gameCard");

const themeBtn = document.getElementById("themeBtn");

const difficultyButtons =
    document.querySelectorAll(".difficulty-btn");



let maxNumber = 50;
let secretNumber = 0;
let attempts = 0;
let score = 100;
let gameOver = false;




let bestScore =
    Number(
        localStorage.getItem("gameverse-number-best")
    ) || 0;

bestScoreElement.textContent = bestScore;



function generateNumber() {

    secretNumber =
        Math.floor(
            Math.random() * maxNumber
        ) + 1;

}



function startGame() {

    generateNumber();

    attempts = 0;
    score = 100;
    gameOver = false;

    attemptsElement.textContent = attempts;
    scoreElement.textContent = score;

    message.textContent =
        "Make your first guess!";

    message.className = "message";

    hintBox.textContent =
        "💡 Hint will appear here";

    guessInput.value = "";

    guessInput.disabled = false;
    guessBtn.disabled = false;

    guessBtn.textContent =
        "CHECK GUESS";

    gameCard.classList.remove(
        "success-animation",
        "shake"
    );

    guessInput.focus();

}



function checkGuess() {

    if (gameOver) {
        return;
    }


    const guess =
        Number(guessInput.value);



    if (!guessInput.value) {

        showMessage(
            "Please enter a number.",
            "warning"
        );

        shakeCard();

        return;
    }



    if (
        guess < 1 ||
        guess > maxNumber
    ) {

        showMessage(
            `Enter a number between 1 and ${maxNumber}.`,
            "warning"
        );

        shakeCard();

        return;
    }



    attempts++;

    attemptsElement.textContent =
        attempts;


    if (guess === secretNumber) {

        finishGame();

        return;
    }


    score =
        Math.max(
            10,
            100 - (attempts * 10)
        );

    scoreElement.textContent =
        score;



    if (guess < secretNumber) {

        showMessage(
            "Too low! Try a higher number.",
            "error"
        );

        hintBox.textContent =
            "⬆️ The secret number is HIGHER.";

    }



    else {

        showMessage(
            "Too high! Try a lower number.",
            "error"
        );

        hintBox.textContent =
            "⬇️ The secret number is LOWER.";

    }


    if (attempts >= 3) {

        const difference =
            Math.abs(
                secretNumber - guess
            );


        if (difference <= 5) {

            hintBox.textContent =
                "🔥 You're very close!";

        }

        else if (difference <= 15) {

            hintBox.textContent =
                "✨ You're getting warmer.";

        }

    }


    shakeCard();

    guessInput.value = "";

    guessInput.focus();

}



function finishGame() {

    gameOver = true;


    score =
        Math.max(
            10,
            100 - ((attempts - 1) * 10)
        );


    scoreElement.textContent =
        score;


    showMessage(
        `🎉 Correct! The number was ${secretNumber}.`,
        "success"
    );


    hintBox.textContent =
        `🏆 You found it in ${attempts} attempt${attempts === 1 ? "" : "s"}!`;


    gameCard.classList.add(
        "success-animation"
    );


    guessInput.disabled = true;
    guessBtn.disabled = true;

    guessBtn.textContent =
        "GAME COMPLETE";



    if (score > bestScore) {

        bestScore = score;

        localStorage.setItem(
            "gameverse-number-best",
            bestScore
        );

        bestScoreElement.textContent =
            bestScore;

        hintBox.textContent +=
            " 🌟 NEW BEST SCORE!";

    }

}



function showMessage(text, type = "") {

    message.textContent = text;

    message.className =
        `message ${type}`;

}




function shakeCard() {

    gameCard.classList.remove("shake");

    void gameCard.offsetWidth;

    gameCard.classList.add("shake");

}



resetBtn.addEventListener(
    "click",
    startGame
);



guessBtn.addEventListener(
    "click",
    checkGuess
);



guessInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            checkGuess();

        }

    }
);



difficultyButtons.forEach(button => {

    button.addEventListener(
        "click",
        function() {

            difficultyButtons.forEach(
                btn => {
                    btn.classList.remove("active");
                }
            );


            this.classList.add("active");


            maxNumber =
                Number(
                    this.dataset.max
                );


            rangeText.textContent =
                `1 — ${maxNumber}`;


            guessInput.max =
                maxNumber;


            startGame();

        }
    );

});


function loadTheme() {

    const savedTheme =
        localStorage.getItem(
            "gameverse-theme"
        );


    if (savedTheme === "light") {

        document.body.classList.add("light");

        themeBtn.textContent = "☀️";

    }

    else {

        themeBtn.textContent = "🌙";

    }

}


themeBtn.addEventListener(
    "click",
    function() {

        document.body.classList.toggle(
            "light"
        );


        const isLight =
            document.body.classList.contains(
                "light"
            );


        localStorage.setItem(
            "gameverse-theme",
            isLight ? "light" : "dark"
        );


        themeBtn.textContent =
            isLight ? "☀️" : "🌙";

    }
);



loadTheme();

startGame();