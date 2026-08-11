

const MEMORY_CONFIG = {
    easy: {
        pairs: 8,
        columns: 4
    },

    medium: {
        pairs: 12,
        columns: 4
    },

    hard: {
        pairs: 18,
        columns: 6
    }
};



const MEMORY_ICONS = [
    "🚀",
    "🎮",
    "👾",
    "🧠",
    "⚡",
    "🔥",
    "🌙",
    "⭐",
    "💎",
    "🎯",
    "🕹️",
    "👑",
    "🍕",
    "🎧",
    "🤖",
    "🦊",
    "🐼",
    "🐯"
];



let currentDifficulty = "easy";

let totalPairs = 8;

let firstCard = null;

let secondCard = null;

let lockBoard = false;

let moves = 0;

let matchedPairs = 0;

let seconds = 0;

let timerInterval = null;

let gameStarted = false;

let gamePaused = false;


const memoryGrid = document.getElementById("memoryGrid");

const memoryMoves = document.getElementById("memoryMoves");

const memoryMatches = document.getElementById("memoryMatches");

const memoryTimer = document.getElementById("memoryTimer");

const memoryBest = document.getElementById("memoryBest");

const memoryStatus = document.getElementById("memoryStatus");

const memoryStatusDot = document.getElementById("memoryStatusDot");

const memoryProgress = document.getElementById("memoryProgress");

const memoryProgressText = document.getElementById("memoryProgressText");

const memoryStartOverlay = document.getElementById("memoryStartOverlay");

const memoryWinOverlay = document.getElementById("memoryWinOverlay");

const startMemory = document.getElementById("startMemory");

const playMemoryAgain = document.getElementById("playMemoryAgain");

const restartMemory = document.getElementById("restartMemory");

const pauseMemory = document.getElementById("pauseMemory");

const memoryBoardContainer = document.querySelector(
    ".memory-board-container"
);

const finalMemoryTime = document.getElementById("finalMemoryTime");

const finalMemoryMoves = document.getElementById("finalMemoryMoves");

const memoryWinMessage = document.getElementById("memoryWinMessage");

const difficultyButtons = document.querySelectorAll(
    ".difficulty-btn"
);


if (!memoryGrid) {
    console.error(
        "Memory Game Error: #memoryGrid was not found."
    );
}



document.addEventListener("DOMContentLoaded", () => {
    initializeMemoryGame();
});



function initializeMemoryGame() {

    if (!memoryGrid) {
        return;
    }

    totalPairs =
        MEMORY_CONFIG[currentDifficulty].pairs;

    resetState();

    createBoard();

    updateAllStats();

    updateStatus("READY", "ready");

    showStartOverlay();

    hideWinOverlay();
}



function resetState() {

    stopTimer();

    firstCard = null;

    secondCard = null;

    lockBoard = false;

    moves = 0;

    matchedPairs = 0;

    seconds = 0;

    gameStarted = false;

    gamePaused = false;

    if (pauseMemory) {

        pauseMemory.disabled = true;

        pauseMemory.innerHTML = `
            <span>⏸</span>
            <span>Pause</span>
        `;
    }

    if (memoryBoardContainer) {

        memoryBoardContainer.classList.remove(
            "game-active",
            "game-paused"
        );
    }
}



function createBoard() {

    if (!memoryGrid) {
        return;
    }

    memoryGrid.innerHTML = "";

    const pairIcons =
        MEMORY_ICONS.slice(
            0,
            totalPairs
        );

    const deck = [
        ...pairIcons,
        ...pairIcons
    ];

    shuffle(deck);

    deck.forEach(
        (icon, index) => {

            const card =
                createCard(
                    icon,
                    index
                );

            memoryGrid.appendChild(card);
        }
    );

    updateGrid();
}



function createCard(icon, index) {

    const card =
        document.createElement("div");

    card.className =
        "memory-card";

    card.dataset.icon =
        icon;

    card.dataset.index =
        index;

    card.innerHTML = `
        <div class="memory-card-inner">

            <div class="memory-card-face memory-card-back"></div>

            <div class="memory-card-face memory-card-front">
                <span>${icon}</span>
            </div>

        </div>
    `;

    card.addEventListener(
        "click",
        () => {

            handleCardClick(card);

        }
    );

    return card;
}



function shuffle(array) {

    for (
        let i = array.length - 1;
        i > 0;
        i--
    ) {

        const randomIndex =
            Math.floor(
                Math.random() * (i + 1)
            );

        const temp =
            array[i];

        array[i] =
            array[randomIndex];

        array[randomIndex] =
            temp;
    }
}


function startGame() {

    resetState();

    createBoard();

    gameStarted = true;

    if (memoryStartOverlay) {

        memoryStartOverlay.classList.add(
            "hidden"
        );
    }

    hideWinOverlay();

    if (pauseMemory) {
        pauseMemory.disabled = false;
    }

    if (memoryBoardContainer) {

        memoryBoardContainer.classList.add(
            "game-active"
        );
    }

    updateStatus(
        "PLAYING",
        "playing"
    );

    updateAllStats();
}



function handleCardClick(card) {

    if (!gameStarted) {
        return;
    }

    if (gamePaused) {
        return;
    }

    if (lockBoard) {
        return;
    }

    if (!card) {
        return;
    }

    if (
        card.classList.contains("matched")
    ) {
        return;
    }

    if (
        card.classList.contains("flipped")
    ) {
        return;
    }


    // Start timer when first card is clicked

    if (
        moves === 0 &&
        matchedPairs === 0 &&
        !timerInterval
    ) {

        startTimer();
    }


    card.classList.add("flipped");


    if (!firstCard) {

        firstCard = card;

        return;
    }


    secondCard = card;

    moves++;

    updateMoves();

    checkMatch();
}



function checkMatch() {

    if (!firstCard || !secondCard) {
        return;
    }

    const firstIcon =
        firstCard.dataset.icon;

    const secondIcon =
        secondCard.dataset.icon;


    if (firstIcon === secondIcon) {

        handleMatch();

    } else {

        handleWrongMatch();
    }
}



function handleMatch() {

    lockBoard = true;

    matchedPairs++;

    firstCard.classList.add(
        "matched"
    );

    secondCard.classList.add(
        "matched"
    );


    if (navigator.vibrate) {

        navigator.vibrate(30);
    }


    updateAllStats();


    setTimeout(
        () => {

            firstCard = null;

            secondCard = null;

            lockBoard = false;

            checkGameComplete();

        },
        550
    );
}


function handleWrongMatch() {

    lockBoard = true;

    firstCard.classList.add(
        "wrong"
    );

    secondCard.classList.add(
        "wrong"
    );


    setTimeout(
        () => {

            if (firstCard) {

                firstCard.classList.remove(
                    "flipped",
                    "wrong"
                );
            }

            if (secondCard) {

                secondCard.classList.remove(
                    "flipped",
                    "wrong"
                );
            }

            firstCard = null;

            secondCard = null;

            lockBoard = false;

        },
        900
    );
}



function startTimer() {

    if (timerInterval) {
        return;
    }

    timerInterval =
        setInterval(
            () => {

                if (
                    gameStarted &&
                    !gamePaused
                ) {

                    seconds++;

                    updateTimer();
                }

            },
            1000
        );
}



function stopTimer() {

    if (timerInterval) {

        clearInterval(
            timerInterval
        );

        timerInterval = null;
    }
}


function updateTimer() {

    if (!memoryTimer) {
        return;
    }

    memoryTimer.textContent =
        formatTime(seconds);
}



function formatTime(value) {

    const minutes =
        Math.floor(
            value / 60
        );

    const remaining =
        value % 60;

    return (
        String(minutes).padStart(2, "0")
        +
        ":"
        +
        String(remaining).padStart(2, "0")
    );
}



function updateMoves() {

    if (!memoryMoves) {
        return;
    }

    memoryMoves.textContent =
        moves;
}



function updateAllStats() {

    if (memoryMoves) {

        memoryMoves.textContent =
            moves;
    }

    if (memoryMatches) {

        memoryMatches.textContent =
            `${matchedPairs} / ${totalPairs}`;
    }

    if (memoryTimer) {

        memoryTimer.textContent =
            formatTime(seconds);
    }

    updateProgress();

    updateBestScore();
}


function updateProgress() {

    if (!memoryProgress) {
        return;
    }

    const percentage =
        Math.round(
            (
                matchedPairs /
                totalPairs
            ) * 100
        );


    memoryProgress.style.width =
        `${percentage}%`;


    if (memoryProgressText) {

        memoryProgressText.textContent =
            `${percentage}%`;
    }
}



function getBestKey() {

    return (
        "gameverse_memory_best_" +
        currentDifficulty
    );
}



function getBestScore() {

    const value =
        localStorage.getItem(
            getBestKey()
        );

    if (value === null) {

        return null;
    }

    const number =
        Number(value);

    if (
        Number.isNaN(number)
    ) {

        return null;
    }

    return number;
}



function saveBestScore() {

    const oldBest =
        getBestScore();

    if (
        oldBest === null ||
        seconds < oldBest
    ) {

        localStorage.setItem(
            getBestKey(),
            String(seconds)
        );

        return true;
    }

    return false;
}


function updateBestScore() {

    if (!memoryBest) {
        return;
    }

    const best =
        getBestScore();

    if (best === null) {

        memoryBest.textContent =
            "--:--";

        return;
    }

    memoryBest.textContent =
        formatTime(best);
}



function checkGameComplete() {

    if (
        matchedPairs !== totalPairs
    ) {

        return;
    }


    stopTimer();

    gameStarted = false;

    gamePaused = false;

    lockBoard = true;


    if (pauseMemory) {

        pauseMemory.disabled = true;
    }


    if (memoryBoardContainer) {

        memoryBoardContainer.classList.remove(
            "game-active",
            "game-paused"
        );
    }


    updateStatus(
        "COMPLETE",
        "complete"
    );


    const newBest =
        saveBestScore();


    updateBestScore();


    if (finalMemoryTime) {

        finalMemoryTime.textContent =
            formatTime(seconds);
    }


    if (finalMemoryMoves) {

        finalMemoryMoves.textContent =
            moves;
    }


    if (memoryWinMessage) {

        if (newBest) {

            memoryWinMessage.textContent =
                "New best time! Excellent memory.";

        } else {

            memoryWinMessage.textContent =
                "You found every pair. Great job!";
        }
    }


    setTimeout(
        () => {

            if (memoryWinOverlay) {

                memoryWinOverlay.classList.remove(
                    "hidden"
                );
            }

        },
        450
    );
}




function togglePause() {

    if (!gameStarted) {
        return;
    }


    gamePaused =
        !gamePaused;


    if (gamePaused) {

        if (memoryBoardContainer) {

            memoryBoardContainer.classList.add(
                "game-paused"
            );
        }

        updateStatus(
            "PAUSED",
            "paused"
        );


        if (pauseMemory) {

            pauseMemory.innerHTML = `
                <span>▶</span>
                <span>Resume</span>
            `;
        }

    } else {

        if (memoryBoardContainer) {

            memoryBoardContainer.classList.remove(
                "game-paused"
            );
        }

        updateStatus(
            "PLAYING",
            "playing"
        );


        if (pauseMemory) {

            pauseMemory.innerHTML = `
                <span>⏸</span>
                <span>Pause</span>
            `;
        }
    }
}



function restartGame() {

    resetState();

    createBoard();

    updateAllStats();

    updateStatus(
        "READY",
        "ready"
    );

    showStartOverlay();

    hideWinOverlay();
}


function changeDifficulty(
    difficulty
) {

    if (
        !MEMORY_CONFIG[difficulty]
    ) {

        return;
    }


    currentDifficulty =
        difficulty;


    totalPairs =
        MEMORY_CONFIG[
            currentDifficulty
        ].pairs;


    difficultyButtons.forEach(
        button => {

            button.classList.toggle(
                "active",
                button.dataset.difficulty ===
                currentDifficulty
            );
        }
    );


    restartGame();
}



function updateGrid() {

    if (!memoryGrid) {
        return;
    }

    const columns =
        MEMORY_CONFIG[
            currentDifficulty
        ].columns;


    memoryGrid.style.gridTemplateColumns =
        `repeat(${columns}, minmax(0, 1fr))`;
}



function updateStatus(
    text,
    state
) {

    if (memoryStatus) {

        memoryStatus.textContent =
            text;
    }


    if (memoryStatusDot) {

        memoryStatusDot.className =
            "memory-status-dot " +
            state;
    }
}



function showStartOverlay() {

    if (memoryStartOverlay) {

        memoryStartOverlay.classList.remove(
            "hidden"
        );
    }
}



function hideStartOverlay() {

    if (memoryStartOverlay) {

        memoryStartOverlay.classList.add(
            "hidden"
        );
    }
}


function showWinOverlay() {

    if (memoryWinOverlay) {

        memoryWinOverlay.classList.remove(
            "hidden"
        );
    }
}



function hideWinOverlay() {

    if (memoryWinOverlay) {

        memoryWinOverlay.classList.add(
            "hidden"
        );
    }
}



if (startMemory) {

    startMemory.addEventListener(
        "click",
        () => {

            startGame();

        }
    );
}



if (playMemoryAgain) {

    playMemoryAgain.addEventListener(
        "click",
        () => {

            startGame();

        }
    );
}


if (restartMemory) {

    restartMemory.addEventListener(
        "click",
        () => {

            restartGame();

        }
    );
}



if (pauseMemory) {

    pauseMemory.addEventListener(
        "click",
        () => {

            togglePause();

        }
    );
}


difficultyButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                const difficulty =
                    button.dataset.difficulty;

                changeDifficulty(
                    difficulty
                );
            }
        );
    }
);


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "p" ||
            event.key === "P"
        ) {

            if (gameStarted) {

                togglePause();
            }
        }


        if (
            event.key === "r" ||
            event.key === "R"
        ) {

            restartGame();
        }


        if (
            event.key === "Escape"
        ) {

            if (gameStarted) {

                togglePause();
            }
        }
    }
);



document.addEventListener(
    "visibilitychange",
    () => {

        if (
            document.hidden &&
            gameStarted &&
            !gamePaused
        ) {

            togglePause();
        }
    }
);