const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const newGameBtn =
    document.getElementById("newGameBtn");

const resetScoreBtn =
    document.getElementById("resetScoreBtn");

const playerScoreElement =
    document.getElementById("playerScore");

const drawScoreElement =
    document.getElementById("drawScore");

const computerScoreElement =
    document.getElementById("computerScore");

const playerXBox =
    document.getElementById("playerX");

const playerOBox =
    document.getElementById("playerO");

const themeBtn =
    document.getElementById("themeBtn");

const modeButtons =
    document.querySelectorAll(".mode-btn");



let board = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
];

let currentPlayer = "X";

let gameActive = true;

let gameMode = "computer";


let playerScore =
    Number(
        localStorage.getItem(
            "gameverse-ttt-player"
        )
    ) || 0;

let drawScore =
    Number(
        localStorage.getItem(
            "gameverse-ttt-draw"
        )
    ) || 0;

let computerScore =
    Number(
        localStorage.getItem(
            "gameverse-ttt-computer"
        )
    ) || 0;


playerScoreElement.textContent =
    playerScore;

drawScoreElement.textContent =
    drawScore;

computerScoreElement.textContent =
    computerScore;



const winningCombinations = [

    [0, 1, 2],

    [3, 4, 5],

    [6, 7, 8],

    [0, 3, 6],

    [1, 4, 7],

    [2, 5, 8],

    [0, 4, 8],

    [2, 4, 6]

];



cells.forEach(cell => {

    cell.addEventListener(
        "click",
        handleCellClick
    );

});


function handleCellClick(event) {

    const index =
        Number(
            event.currentTarget.dataset.index
        );


    /* CELL ALREADY USED */

    if (
        board[index] !== "" ||
        !gameActive
    ) {
        return;
    }


    /* COMPUTER MODE */

    if (
        gameMode === "computer" &&
        currentPlayer !== "X"
    ) {
        return;
    }


    makeMove(index, currentPlayer);


    const result =
        checkGameResult();


    if (result) {
        return;
    }


    /* COMPUTER TURN */

    if (
        gameMode === "computer" &&
        currentPlayer === "O"
    ) {

        statusText.textContent =
            "Computer is thinking...";

        setTimeout(
            computerMove,
            450
        );

    }

}



function makeMove(index, player) {

    board[index] = player;

    cells[index].textContent =
        player;

    cells[index].classList.add(
        "filled"
    );

    cells[index].classList.add(
        player === "X" ? "x" : "o"
    );

}



function checkGameResult() {

    let winner = null;

    let winningLine = null;


    for (
        const combination
        of winningCombinations
    ) {

        const [a, b, c] =
            combination;


        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            winner =
                board[a];

            winningLine =
                combination;

            break;

        }

    }


    /* WIN */

    if (winner) {

        gameActive = false;

        highlightWinner(
            winningLine
        );

        handleWin(winner);

        return "win";

    }


    /* DRAW */

    if (
        board.every(
            cell => cell !== ""
        )
    ) {

        gameActive = false;

        handleDraw();

        return "draw";

    }


    /* SWITCH PLAYER */

    currentPlayer =
        currentPlayer === "X"
            ? "O"
            : "X";


    updateTurnUI();

    return null;

}



function handleWin(winner) {


    if (winner === "X") {

        playerScore++;

        localStorage.setItem(
            "gameverse-ttt-player",
            playerScore
        );

        playerScoreElement.textContent =
            playerScore;


        statusText.textContent =
            "🎉 You won! Great move!";

        statusText.className =
            "status win";

    }


    else {

        if (gameMode === "computer") {

            computerScore++;

            localStorage.setItem(
                "gameverse-ttt-computer",
                computerScore
            );

            computerScoreElement.textContent =
                computerScore;


            statusText.textContent =
                "🤖 Computer wins!";

        }

        else {

            statusText.textContent =
                "⭕ Player O wins!";

            computerScore++;

            localStorage.setItem(
                "gameverse-ttt-computer",
                computerScore
            );

            computerScoreElement.textContent =
                computerScore;

        }


        statusText.className =
            "status lose";

    }


    updatePlayerBoxes();

}



function handleDraw() {

    drawScore++;

    localStorage.setItem(
        "gameverse-ttt-draw",
        drawScore
    );

    drawScoreElement.textContent =
        drawScore;


    statusText.textContent =
        "🤝 It's a draw!";

    statusText.className =
        "status draw";

}


function highlightWinner(line) {

    line.forEach(index => {

        cells[index].classList.add(
            "winner"
        );

    });

}



function updateTurnUI() {

    updatePlayerBoxes();


    if (gameMode === "computer") {

        if (currentPlayer === "X") {

            statusText.textContent =
                "Your turn — place X";

        }

        else {

            statusText.textContent =
                "Computer's turn — O";

        }

    }


    else {

        statusText.textContent =
            `Player ${currentPlayer}'s turn`;

    }


    statusText.className =
        "status";

}



function updatePlayerBoxes() {

    playerXBox.classList.remove(
        "active"
    );

    playerOBox.classList.remove(
        "active"
    );


    if (currentPlayer === "X") {

        playerXBox.classList.add(
            "active"
        );

    }

    else {

        playerOBox.classList.add(
            "active"
        );

    }

}



function computerMove() {

    if (
        !gameActive ||
        gameMode !== "computer"
    ) {
        return;
    }


    let bestMove =
        findWinningMove("O");


    /* TRY TO WIN */

    if (bestMove !== -1) {

        makeMove(
            bestMove,
            "O"
        );

    }

    else {

        /* BLOCK PLAYER */

        bestMove =
            findWinningMove("X");


        if (bestMove !== -1) {

            makeMove(
                bestMove,
                "O"
            );

        }

        else {

            /* TAKE CENTER */

            if (
                board[4] === ""
            ) {

                makeMove(
                    4,
                    "O"
                );

            }

            else {

                /* RANDOM CORNER */

                const corners =
                    [0, 2, 6, 8]
                        .filter(
                            index =>
                                board[index] === ""
                        );


                if (corners.length > 0) {

                    const randomCorner =
                        corners[
                            Math.floor(
                                Math.random() *
                                corners.length
                            )
                        ];

                    makeMove(
                        randomCorner,
                        "O"
                    );

                }

                else {

                    /* RANDOM EMPTY CELL */

                    const emptyCells =
                        board
                            .map(
                                (value, index) =>
                                    value === ""
                                        ? index
                                        : null
                            )
                            .filter(
                                index =>
                                    index !== null
                            );


                    if (
                        emptyCells.length > 0
                    ) {

                        const randomIndex =
                            emptyCells[
                                Math.floor(
                                    Math.random() *
                                    emptyCells.length
                                )
                            ];


                        makeMove(
                            randomIndex,
                            "O"
                        );

                    }

                }

            }

        }

    }


    const result =
        checkGameResult();


    if (!result) {

        statusText.textContent =
            "Your turn — place X";

    }

}


function findWinningMove(player) {

    for (
        const combination
        of winningCombinations
    ) {

        const [a, b, c] =
            combination;


        const values = [
            board[a],
            board[b],
            board[c]
        ];


        const playerCount =
            values.filter(
                value =>
                    value === player
            ).length;


        const emptyCount =
            values.filter(
                value =>
                    value === ""
            ).length;


        if (
            playerCount === 2 &&
            emptyCount === 1
        ) {

            if (
                board[a] === ""
            ) {
                return a;
            }


            if (
                board[b] === ""
            ) {
                return b;
            }


            if (
                board[c] === ""
            ) {
                return c;
            }

        }

    }


    return -1;

}


newGameBtn.addEventListener(
    "click",
    startNewGame
);


function startNewGame() {

    board = [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
    ];


    currentPlayer = "X";

    gameActive = true;


    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "filled",
            "x",
            "o",
            "winner"
        );

    });


    statusText.textContent =
        gameMode === "computer"
            ? "Your turn — place X"
            : "Player X's turn";


    statusText.className =
        "status";


    updatePlayerBoxes();

}



resetScoreBtn.addEventListener(
    "click",
    function() {

        playerScore = 0;

        drawScore = 0;

        computerScore = 0;


        localStorage.removeItem(
            "gameverse-ttt-player"
        );

        localStorage.removeItem(
            "gameverse-ttt-draw"
        );

        localStorage.removeItem(
            "gameverse-ttt-computer"
        );


        playerScoreElement.textContent =
            "0";

        drawScoreElement.textContent =
            "0";

        computerScoreElement.textContent =
            "0";


        startNewGame();

    }
);



modeButtons.forEach(button => {

    button.addEventListener(
        "click",
        function() {

            modeButtons.forEach(
                btn =>
                    btn.classList.remove(
                        "active"
                    )
            );


            this.classList.add(
                "active"
            );


            gameMode =
                this.dataset.mode;


            startNewGame();

        }
    );

});


function loadTheme() {

    const savedTheme =
        localStorage.getItem(
            "gameverse-theme"
        );


    if (
        savedTheme === "light"
    ) {

        document.body.classList.add(
            "light"
        );

        themeBtn.textContent =
            "☀️";

    }

    else {

        themeBtn.textContent =
            "🌙";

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
            isLight
                ? "light"
                : "dark"
        );


        themeBtn.textContent =
            isLight
                ? "☀️"
                : "🌙";

    }
);


loadTheme();

startNewGame();