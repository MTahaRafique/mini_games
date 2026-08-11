
// const canvas =
//     document.getElementById("snakeCanvas");

// const ctx =
//     canvas.getContext("2d");



// const scoreElement =
//     document.getElementById("snakeScore");

// const bestElement =
//     document.getElementById("snakeBest");

// const speedElement =
//     document.getElementById("snakeSpeed");

// const statusElement =
//     document.getElementById("gameStatus");

// const statusDot =
//     document.getElementById("gameStatusDot");

// const startButton =
//     document.getElementById("startGame");

// const pauseButton =
//     document.getElementById("pauseGame");

// const restartButton =
//     document.getElementById("restartSnake");

// const playAgainButton =
//     document.getElementById("playAgain");

// const startOverlay =
//     document.getElementById("snakeOverlay");

// const gameOverOverlay =
//     document.getElementById("gameOverOverlay");

// const finalScoreElement =
//     document.getElementById("finalScore");

// const gameOverMessage =
//     document.getElementById("gameOverMessage");

// const boardContainer =
//     document.querySelector(
//         ".snake-board-container"
//     );

// const touchButtons =
//     document.querySelectorAll(
//         ".direction-btn"
//     );


// const GRID_SIZE = 20;

// const CELL_SIZE =
//     canvas.width / GRID_SIZE;

// const INITIAL_SPEED = 150;

// const MIN_SPEED = 65;

// const SPEED_INCREMENT = 4;



// let snake = [];

// let food = {};

// let direction = {
//     x: 1,
//     y: 0
// };

// let nextDirection = {
//     x: 1,
//     y: 0
// };

// let score = 0;

// let bestScore = 0;

// let gameSpeed = INITIAL_SPEED;

// let gameTimer = null;

// let gameRunning = false;

// let gamePaused = false;

// let gameStarted = false;

// let canChangeDirection = true;



// const COLORS = {

//     background: "#090a12",

//     grid: "rgba(255,255,255,0.018)",

//     snakeHead: "#8b6cff",

//     snakeBody: "#6d52dc",

//     snakeGlow: "rgba(124,92,255,0.55)",

//     food: "#ff5f8f",

//     foodGlow: "rgba(255,95,143,0.65)"

// };



// function loadBestScore() {

//     const saved =
//         localStorage.getItem(
//             "gameverse-snake-best"
//         );

//     bestScore =
//         saved ? Number(saved) : 0;

//     updateBestScore();

// }



// function updateBestScore() {

//     bestElement.textContent =
//         bestScore;

// }


// function updateScore() {

//     scoreElement.textContent =
//         score;

// }


// function updateSpeedDisplay() {

//     const speedMultiplier =
//         INITIAL_SPEED / gameSpeed;

//     const rounded =
//         Math.max(
//             1,
//             speedMultiplier
//         ).toFixed(1);

//     speedElement.textContent =
//         `${rounded}x`;

// }



// function createInitialSnake() {

//     const center =
//         Math.floor(
//             GRID_SIZE / 2
//         );

//     snake = [

//         {
//             x: center,
//             y: center
//         },

//         {
//             x: center - 1,
//             y: center
//         },

//         {
//             x: center - 2,
//             y: center
//         },

//         {
//             x: center - 3,
//             y: center
//         }

//     ];

// }


// function generateFood() {

//     let validPosition = false;

//     let newFood = {
//         x: 0,
//         y: 0
//     };


//     while (!validPosition) {

//         newFood = {

//             x: Math.floor(
//                 Math.random() * GRID_SIZE
//             ),

//             y: Math.floor(
//                 Math.random() * GRID_SIZE
//             )

//         };


//         validPosition =
//             !snake.some(
//                 segment =>
//                     segment.x === newFood.x &&
//                     segment.y === newFood.y
//             );

//     }


//     food = newFood;

// }


// function drawGrid() {

//     ctx.save();

//     ctx.strokeStyle =
//         COLORS.grid;

//     ctx.lineWidth = 1;


//     for (
//         let x = 0;
//         x <= canvas.width;
//         x += CELL_SIZE
//     ) {

//         ctx.beginPath();

//         ctx.moveTo(
//             x,
//             0
//         );

//         ctx.lineTo(
//             x,
//             canvas.height
//         );

//         ctx.stroke();

//     }


//     for (
//         let y = 0;
//         y <= canvas.height;
//         y += CELL_SIZE
//     ) {

//         ctx.beginPath();

//         ctx.moveTo(
//             0,
//             y
//         );

//         ctx.lineTo(
//             canvas.width,
//             y
//         );

//         ctx.stroke();

//     }


//     ctx.restore();

// }



// function drawFood() {

//     const centerX =
//         food.x * CELL_SIZE +
//         CELL_SIZE / 2;

//     const centerY =
//         food.y * CELL_SIZE +
//         CELL_SIZE / 2;


//     const pulse =
//         Math.sin(
//             Date.now() / 180
//         ) * 1.5;


//     /* Glow */

//     ctx.save();

//     ctx.shadowColor =
//         COLORS.foodGlow;

//     ctx.shadowBlur =
//         20;


//     ctx.fillStyle =
//         COLORS.food;


//     ctx.beginPath();

//     ctx.arc(
//         centerX,
//         centerY,
//         CELL_SIZE * 0.27 + pulse,
//         0,
//         Math.PI * 2
//     );

//     ctx.fill();


//     /* Inner */

//     ctx.shadowBlur = 0;

//     ctx.fillStyle =
//         "#ffffff";

//     ctx.globalAlpha =
//         0.45;

//     ctx.beginPath();

//     ctx.arc(
//         centerX - 2,
//         centerY - 2,
//         2,
//         0,
//         Math.PI * 2
//     );

//     ctx.fill();


//     ctx.restore();

// }


// function drawSnake() {

//     snake.forEach(
//         (segment, index) => {

//             const x =
//                 segment.x *
//                 CELL_SIZE;

//             const y =
//                 segment.y *
//                 CELL_SIZE;


//             const padding =
//                 index === 0 ? 2 : 3;


//             const size =
//                 CELL_SIZE -
//                 padding * 2;


//             ctx.save();


//             /* Head */

//             if (index === 0) {

//                 ctx.shadowColor =
//                     COLORS.snakeGlow;

//                 ctx.shadowBlur =
//                     15;

//                 ctx.fillStyle =
//                     COLORS.snakeHead;

//             }


//             /* Body */

//             else {

//                 ctx.shadowBlur = 0;

//                 ctx.fillStyle =
//                     COLORS.snakeBody;

//             }


//             roundRect(
//                 ctx,
//                 x + padding,
//                 y + padding,
//                 size,
//                 size,
//                 index === 0 ? 6 : 5
//             );

//             ctx.fill();


//             /* Head eyes */

//             if (index === 0) {

//                 drawSnakeEyes(
//                     segment
//                 );

//             }


//             ctx.restore();

//         }
//     );

// }



// function roundRect(
//     context,
//     x,
//     y,
//     width,
//     height,
//     radius
// ) {

//     context.beginPath();

//     context.moveTo(
//         x + radius,
//         y
//     );

//     context.lineTo(
//         x + width - radius,
//         y
//     );

//     context.quadraticCurveTo(
//         x + width,
//         y,
//         x + width,
//         y + radius
//     );

//     context.lineTo(
//         x + width,
//         y + height - radius
//     );

//     context.quadraticCurveTo(
//         x + width,
//         y + height,
//         x + width - radius,
//         y + height
//     );

//     context.lineTo(
//         x + radius,
//         y + height
//     );

//     context.quadraticCurveTo(
//         x,
//         y + height,
//         x,
//         y + height - radius
//     );

//     context.lineTo(
//         x,
//         y + radius
//     );

//     context.quadraticCurveTo(
//         x,
//         y,
//         x + radius,
//         y
//     );

//     context.closePath();

// }



// function drawSnakeEyes(segment) {

//     const baseX =
//         segment.x *
//         CELL_SIZE;

//     const baseY =
//         segment.y *
//         CELL_SIZE;


//     let eye1;
//     let eye2;


//     const eyeSize = 2;


//     if (direction.x === 1) {

//         eye1 = {
//             x: baseX + 14,
//             y: baseY + 6
//         };

//         eye2 = {
//             x: baseX + 14,
//             y: baseY + 14
//         };

//     }


//     else if (direction.x === -1) {

//         eye1 = {
//             x: baseX + 6,
//             y: baseY + 6
//         };

//         eye2 = {
//             x: baseX + 6,
//             y: baseY + 14
//         };

//     }


//     else if (direction.y === -1) {

//         eye1 = {
//             x: baseX + 6,
//             y: baseY + 6
//         };

//         eye2 = {
//             x: baseX + 14,
//             y: baseY + 6
//         };

//     }


//     else {

//         eye1 = {
//             x: baseX + 6,
//             y: baseY + 14
//         };

//         eye2 = {
//             x: baseX + 14,
//             y: baseY + 14
//         };

//     }


//     ctx.fillStyle =
//         "#ffffff";


//     ctx.beginPath();

//     ctx.arc(
//         eye1.x,
//         eye1.y,
//         eyeSize,
//         0,
//         Math.PI * 2
//     );

//     ctx.fill();


//     ctx.beginPath();

//     ctx.arc(
//         eye2.x,
//         eye2.y,
//         eyeSize,
//         0,
//         Math.PI * 2
//     );

//     ctx.fill();

// }



// function drawGame() {

//     ctx.clearRect(
//         0,
//         0,
//         canvas.width,
//         canvas.height
//     );


//     /* Background */

//     ctx.fillStyle =
//         COLORS.background;

//     ctx.fillRect(
//         0,
//         0,
//         canvas.width,
//         canvas.height
//     );


//     drawGrid();

//     drawFood();

//     drawSnake();

// }



// function moveSnake() {

//     direction =
//         {
//             ...nextDirection
//         };


//     const head = {
//         x: snake[0].x + direction.x,

//         y: snake[0].y + direction.y
//     };



//     if (
//         head.x < 0 ||
//         head.x >= GRID_SIZE ||
//         head.y < 0 ||
//         head.y >= GRID_SIZE
//     ) {

//         endGame(
//             "You hit the wall. Stay inside the arena!"
//         );

//         return;

//     }



//     const hitSelf =
//         snake.some(
//             segment =>
//                 segment.x === head.x &&
//                 segment.y === head.y
//         );


//     if (hitSelf) {

//         endGame(
//             "Your snake collided with itself!"
//         );

//         return;

//     }


//     snake.unshift(
//         head
//     );


//     const ateFood =
//         head.x === food.x &&
//         head.y === food.y;


//     if (ateFood) {

//         score++;

//         updateScore();

//         generateFood();

//         increaseSpeed();

//         animateScoreCard();

//         checkBestScore();

//     }

//     else {

//         snake.pop();

//     }


//     canChangeDirection = true;

// }



// function increaseSpeed() {

//     gameSpeed =
//         Math.max(
//             MIN_SPEED,
//             INITIAL_SPEED -
//             score * SPEED_INCREMENT
//         );


//     updateSpeedDisplay();


//     restartTimer();

// }



// function checkBestScore() {

//     if (score > bestScore) {

//         bestScore =
//             score;

//         localStorage.setItem(
//             "gameverse-snake-best",
//             bestScore
//         );

//         updateBestScore();

//         bestElement.classList.add(
//             "score-up"
//         );


//         setTimeout(() => {

//             bestElement.classList.remove(
//                 "score-up"
//             );

//         }, 450);

//     }

// }



// function animateScoreCard() {

//     const card =
//         scoreElement.closest(
//             ".snake-stat-card"
//         );


//     if (!card) {
//         return;
//     }


//     card.classList.remove(
//         "score-up"
//     );


//     void card.offsetWidth;


//     card.classList.add(
//         "score-up"
//     );


//     setTimeout(() => {

//         card.classList.remove(
//             "score-up"
//         );

//     }, 450);

// }



// function gameLoop() {

//     if (
//         !gameRunning ||
//         gamePaused
//     ) {

//         return;

//     }


//     moveSnake();

//     drawGame();

// }



// function startTimer() {

//     clearInterval(
//         gameTimer
//     );


//     gameTimer =
//         setInterval(
//             gameLoop,
//             gameSpeed
//         );

// }



// function restartTimer() {

//     if (
//         !gameRunning ||
//         gamePaused
//     ) {

//         return;

//     }


//     clearInterval(
//         gameTimer
//     );


//     gameTimer =
//         setInterval(
//             gameLoop,
//             gameSpeed
//         );

// }



// function stopTimer() {

//     clearInterval(
//         gameTimer
//     );

//     gameTimer =
//         null;

// }



// function setStatus(
//     text,
//     type
// ) {

//     statusElement.textContent =
//         text;


//     statusDot.className =
//         "status-dot";


//     if (type) {

//         statusDot.classList.add(
//             type
//         );

//     }

// }



// function startGame() {

//     if (gameRunning) {

//         if (gamePaused) {

//             resumeGame();

//         }

//         return;

//     }


//     score = 0;

//     gameSpeed =
//         INITIAL_SPEED;


//     direction = {
//         x: 1,
//         y: 0
//     };


//     nextDirection = {
//         x: 1,
//         y: 0
//     };


//     canChangeDirection =
//         true;


//     createInitialSnake();

//     generateFood();


//     updateScore();

//     updateSpeedDisplay();


//     gameRunning = true;

//     gamePaused = false;

//     gameStarted = true;


//     startOverlay.classList.add(
//         "hidden"
//     );

//     gameOverOverlay.classList.add(
//         "hidden"
//     );


//     pauseButton.disabled =
//         false;

//     pauseButton.innerHTML = `
//         <span>⏸</span>
//         <span>Pause</span>
//     `;


//     boardContainer.classList.add(
//         "game-active"
//     );

//     boardContainer.classList.remove(
//         "game-paused",
//         "game-ended"
//     );


//     setStatus(
//         "PLAYING",
//         "playing"
//     );


//     drawGame();

//     startTimer();

// }


// function pauseGame() {

//     if (
//         !gameRunning ||
//         gamePaused
//     ) {

//         return;

//     }


//     gamePaused = true;


//     stopTimer();


//     pauseButton.innerHTML = `
//         <span>▶</span>
//         <span>Resume</span>
//     `;


//     boardContainer.classList.remove(
//         "game-active"
//     );

//     boardContainer.classList.add(
//         "game-paused"
//     );


//     setStatus(
//         "PAUSED",
//         "paused"
//     );


//     drawPauseOverlay();

// }

// function resumeGame() {

//     if (
//         !gameRunning ||
//         !gamePaused
//     ) {

//         return;

//     }


//     gamePaused = false;


//     pauseButton.innerHTML = `
//         <span>⏸</span>
//         <span>Pause</span>
//     `;


//     boardContainer.classList.remove(
//         "game-paused"
//     );

//     boardContainer.classList.add(
//         "game-active"
//     );


//     setStatus(
//         "PLAYING",
//         "playing"
//     );


//     drawGame();

//     startTimer();

// }


// function drawPauseOverlay() {

//     ctx.save();


//     ctx.fillStyle =
//         "rgba(5,6,12,0.55)";

//     ctx.fillRect(
//         0,
//         0,
//         canvas.width,
//         canvas.height
//     );


//     ctx.textAlign =
//         "center";

//     ctx.textBaseline =
//         "middle";


//     ctx.font =
//         "700 22px Orbitron, sans-serif";

//     ctx.fillStyle =
//         "#ffffff";


//     ctx.fillText(
//         "PAUSED",
//         canvas.width / 2,
//         canvas.height / 2 - 10
//     );


//     ctx.font =
//         "500 11px Inter, sans-serif";

//     ctx.fillStyle =
//         "rgba(255,255,255,0.55)";


//     ctx.fillText(
//         "Press Resume to continue",
//         canvas.width / 2,
//         canvas.height / 2 + 20
//     );


//     ctx.restore();

// }


// function endGame(message) {

//     gameRunning = false;

//     gamePaused = false;


//     stopTimer();


//     pauseButton.disabled =
//         true;


//     boardContainer.classList.remove(
//         "game-active",
//         "game-paused"
//     );


//     boardContainer.classList.add(
//         "game-ended"
//     );


//     setStatus(
//         "GAME OVER",
//         "game-over"
//     );


//     finalScoreElement.textContent =
//         score;


//     gameOverMessage.textContent =
//         message;


//     gameOverOverlay.classList.remove(
//         "hidden"
//     );


//     drawGame();


//     flashCanvas();

// }


// function flashCanvas() {

//     canvas.classList.add(
//         "canvas-flash"
//     );


//     setTimeout(() => {

//         canvas.classList.remove(
//             "canvas-flash"
//         );

//     }, 300);

// }



// function restartGame() {

//     stopTimer();


//     gameRunning = false;

//     gamePaused = false;

//     gameStarted = false;


//     score = 0;

//     gameSpeed =
//         INITIAL_SPEED;


//     direction = {
//         x: 1,
//         y: 0
//     };


//     nextDirection = {
//         x: 1,
//         y: 0
//     };


//     canChangeDirection =
//         true;


//     updateScore();

//     updateSpeedDisplay();


//     createInitialSnake();

//     generateFood();

//     drawGame();


//     startOverlay.classList.remove(
//         "hidden"
//     );

//     gameOverOverlay.classList.add(
//         "hidden"
//     );


//     pauseButton.disabled =
//         true;


//     pauseButton.innerHTML = `
//         <span>⏸</span>
//         <span>Pause</span>
//     `;


//     boardContainer.classList.remove(
//         "game-active",
//         "game-paused",
//         "game-ended"
//     );


//     setStatus(
//         "READY",
//         "ready"
//     );

// }



// function changeDirection(
//     newDirection
// ) {

//     if (
//         !gameRunning ||
//         gamePaused ||
//         !canChangeDirection
//     ) {

//         return;

//     }


//     const isOpposite =
//         newDirection.x === -direction.x &&
//         newDirection.y === -direction.y;


//     if (isOpposite) {

//         return;

//     }


//     nextDirection =
//         {
//             ...newDirection
//         };


//     canChangeDirection =
//         false;

// }



// document.addEventListener(
//     "keydown",
//     event => {

//         const key =
//             event.key.toLowerCase();


//         /* Arrow keys */

//         if (
//             key === "arrowup" ||
//             key === "w"
//         ) {

//             event.preventDefault();

//             changeDirection({
//                 x: 0,
//                 y: -1
//             });

//         }


//         else if (
//             key === "arrowdown" ||
//             key === "s"
//         ) {

//             event.preventDefault();

//             changeDirection({
//                 x: 0,
//                 y: 1
//             });

//         }


//         else if (
//             key === "arrowleft" ||
//             key === "a"
//         ) {

//             event.preventDefault();

//             changeDirection({
//                 x: -1,
//                 y: 0
//             });

//         }


//         else if (
//             key === "arrowright" ||
//             key === "d"
//         ) {

//             event.preventDefault();

//             changeDirection({
//                 x: 1,
//                 y: 0
//             });

//         }


//         /* Space = Pause */

//         else if (
//             key === " "
//         ) {

//             event.preventDefault();

//             if (gameRunning) {

//                 if (gamePaused) {

//                     resumeGame();

//                 }

//                 else {

//                     pauseGame();

//                 }

//             }

//         }


//         /* Enter = Start */

//         else if (
//             key === "enter"
//         ) {

//             if (!gameRunning) {

//                 startGame();

//             }

//         }

//     }
// );



// touchButtons.forEach(
//     button => {

//         button.addEventListener(
//             "pointerdown",
//             event => {

//                 event.preventDefault();


//                 const directionName =
//                     button.dataset.direction;


//                 if (
//                     directionName === "up"
//                 ) {

//                     changeDirection({
//                         x: 0,
//                         y: -1
//                     });

//                 }


//                 else if (
//                     directionName === "down"
//                 ) {

//                     changeDirection({
//                         x: 0,
//                         y: 1
//                     });

//                 }


//                 else if (
//                     directionName === "left"
//                 ) {

//                     changeDirection({
//                         x: -1,
//                         y: 0
//                     });

//                 }


//                 else if (
//                     directionName === "right"
//                 ) {

//                     changeDirection({
//                         x: 1,
//                         y: 0
//                     });

//                 }

//             }
//         );

//     }
// );



// startButton.addEventListener(
//     "click",
//     startGame
// );


// pauseButton.addEventListener(
//     "click",
//     () => {

//         if (!gameRunning) {

//             return;

//         }


//         if (gamePaused) {

//             resumeGame();

//         }

//         else {

//             pauseGame();

//         }

//     }
// );


// restartButton.addEventListener(
//     "click",
//     restartGame
// );


// playAgainButton.addEventListener(
//     "click",
//     startGame
// );


// document.addEventListener(
//     "dblclick",
//     event => {

//         if (
//             event.target.closest(
//                 ".direction-btn"
//             )
//         ) {

//             event.preventDefault();

//         }

//     }
// );



// function initializeSnake() {

//     loadBestScore();

//     createInitialSnake();

//     generateFood();

//     updateScore();

//     updateSpeedDisplay();

//     drawGame();

//     setStatus(
//         "READY",
//         "ready"
//     );

// }



// initializeSnake();



// console.log(
//     "%c🐍 GameVerse — Snake Rush",
//     "font-size:18px;font-weight:bold;color:#7c5cff;"
// );

// console.log(
//     "%cArrow Keys / WASD = Move | Space = Pause | Enter = Start",
//     "font-size:11px;color:#22d3ee;"
// );

































/* =========================================================
   GAMEVERSE — SNAKE RUSH
   Desktop + Mobile + Touch + Swipe Controls
   ========================================================= */

const canvas = document.getElementById("snakeCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("snakeScore");
const bestElement = document.getElementById("snakeBest");
const speedElement = document.getElementById("snakeSpeed");

const statusElement = document.getElementById("gameStatus");
const statusDot = document.getElementById("gameStatusDot");

const startButton = document.getElementById("startGame");
const pauseButton = document.getElementById("pauseGame");
const restartButton = document.getElementById("restartSnake");
const playAgainButton = document.getElementById("playAgain");

const startOverlay = document.getElementById("snakeOverlay");
const gameOverOverlay = document.getElementById("gameOverOverlay");

const finalScoreElement = document.getElementById("finalScore");
const gameOverMessage = document.getElementById("gameOverMessage");

const boardContainer =
    document.querySelector(".snake-board-container");

const touchButtons =
    document.querySelectorAll(".direction-btn");


/* =========================================================
   GAME SETTINGS
   ========================================================= */

const GRID_SIZE = 20;

const CELL_SIZE =
    canvas.width / GRID_SIZE;

/* Easier speed for mobile */
const INITIAL_SPEED = 180;

const MIN_SPEED = 85;

const SPEED_INCREMENT = 4;


/* =========================================================
   GAME VARIABLES
   ========================================================= */

let snake = [];

let food = {
    x: 0,
    y: 0
};

let direction = {
    x: 1,
    y: 0
};

let nextDirection = {
    x: 1,
    y: 0
};

let score = 0;

let bestScore = 0;

let gameSpeed = INITIAL_SPEED;

let gameTimer = null;

let gameRunning = false;

let gamePaused = false;

let gameStarted = false;

/*
 Prevent multiple direction changes
 during one game tick.
*/
let canChangeDirection = true;


/* =========================================================
   COLORS
   ========================================================= */

const COLORS = {

    background: "#090a12",

    grid: "rgba(255,255,255,0.018)",

    snakeHead: "#8b6cff",

    snakeBody: "#6d52dc",

    snakeGlow: "rgba(124,92,255,0.55)",

    food: "#ff5f8f",

    foodGlow: "rgba(255,95,143,0.65)"

};


/* =========================================================
   BEST SCORE
   ========================================================= */

function loadBestScore() {

    const saved =
        localStorage.getItem(
            "gameverse-snake-best"
        );

    bestScore =
        saved ? Number(saved) : 0;

    updateBestScore();
}


function updateBestScore() {

    if (bestElement) {

        bestElement.textContent =
            bestScore;

    }
}


/* =========================================================
   SCORE
   ========================================================= */

function updateScore() {

    if (scoreElement) {

        scoreElement.textContent =
            score;

    }
}


/* =========================================================
   SPEED
   ========================================================= */

function updateSpeedDisplay() {

    if (!speedElement) {
        return;
    }

    const speedMultiplier =
        INITIAL_SPEED / gameSpeed;

    const rounded =
        Math.max(
            1,
            speedMultiplier
        ).toFixed(1);

    speedElement.textContent =
        `${rounded}x`;
}


/* =========================================================
   CREATE INITIAL SNAKE
   ========================================================= */

function createInitialSnake() {

    const center =
        Math.floor(
            GRID_SIZE / 2
        );

    snake = [

        {
            x: center,
            y: center
        },

        {
            x: center - 1,
            y: center
        },

        {
            x: center - 2,
            y: center
        },

        {
            x: center - 3,
            y: center
        }

    ];
}


/* =========================================================
   GENERATE FOOD
   ========================================================= */

function generateFood() {

    let validPosition = false;

    let newFood = {
        x: 0,
        y: 0
    };

    while (!validPosition) {

        newFood = {

            x:
                Math.floor(
                    Math.random() *
                    GRID_SIZE
                ),

            y:
                Math.floor(
                    Math.random() *
                    GRID_SIZE
                )

        };

        validPosition =
            !snake.some(
                segment =>
                    segment.x === newFood.x &&
                    segment.y === newFood.y
            );
    }

    food = newFood;
}


/* =========================================================
   DRAW GRID
   ========================================================= */

function drawGrid() {

    ctx.save();

    ctx.strokeStyle =
        COLORS.grid;

    ctx.lineWidth = 1;


    for (
        let x = 0;
        x <= canvas.width;
        x += CELL_SIZE
    ) {

        ctx.beginPath();

        ctx.moveTo(
            x,
            0
        );

        ctx.lineTo(
            x,
            canvas.height
        );

        ctx.stroke();
    }


    for (
        let y = 0;
        y <= canvas.height;
        y += CELL_SIZE
    ) {

        ctx.beginPath();

        ctx.moveTo(
            0,
            y
        );

        ctx.lineTo(
            canvas.width,
            y
        );

        ctx.stroke();
    }


    ctx.restore();
}


/* =========================================================
   DRAW FOOD
   ========================================================= */

function drawFood() {

    const centerX =
        food.x * CELL_SIZE +
        CELL_SIZE / 2;

    const centerY =
        food.y * CELL_SIZE +
        CELL_SIZE / 2;


    const pulse =
        Math.sin(
            Date.now() / 180
        ) * 1.5;


    ctx.save();

    ctx.shadowColor =
        COLORS.foodGlow;

    ctx.shadowBlur =
        20;

    ctx.fillStyle =
        COLORS.food;


    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY,
        CELL_SIZE * 0.27 +
            pulse,
        0,
        Math.PI * 2
    );

    ctx.fill();


    ctx.shadowBlur = 0;

    ctx.fillStyle =
        "#ffffff";

    ctx.globalAlpha =
        0.45;


    ctx.beginPath();

    ctx.arc(
        centerX - 2,
        centerY - 2,
        2,
        0,
        Math.PI * 2
    );

    ctx.fill();


    ctx.restore();
}


/* =========================================================
   DRAW SNAKE
   ========================================================= */

function drawSnake() {

    snake.forEach(
        (segment, index) => {

            const x =
                segment.x *
                CELL_SIZE;

            const y =
                segment.y *
                CELL_SIZE;


            const padding =
                index === 0 ? 2 : 3;


            const size =
                CELL_SIZE -
                padding * 2;


            ctx.save();


            if (index === 0) {

                ctx.shadowColor =
                    COLORS.snakeGlow;

                ctx.shadowBlur =
                    15;

                ctx.fillStyle =
                    COLORS.snakeHead;

            }

            else {

                ctx.shadowBlur = 0;

                ctx.fillStyle =
                    COLORS.snakeBody;

            }


            roundRect(
                ctx,
                x + padding,
                y + padding,
                size,
                size,
                index === 0 ? 6 : 5
            );

            ctx.fill();


            if (index === 0) {

                drawSnakeEyes(
                    segment
                );

            }


            ctx.restore();

        }
    );
}


/* =========================================================
   ROUND RECTANGLE
   ========================================================= */

function roundRect(
    context,
    x,
    y,
    width,
    height,
    radius
) {

    context.beginPath();

    context.moveTo(
        x + radius,
        y
    );

    context.lineTo(
        x + width - radius,
        y
    );

    context.quadraticCurveTo(
        x + width,
        y,
        x + width,
        y + radius
    );

    context.lineTo(
        x + width,
        y + height - radius
    );

    context.quadraticCurveTo(
        x + width,
        y + height,
        x + width - radius,
        y + height
    );

    context.lineTo(
        x + radius,
        y + height
    );

    context.quadraticCurveTo(
        x,
        y + height,
        x,
        y + height - radius
    );

    context.lineTo(
        x,
        y + radius
    );

    context.quadraticCurveTo(
        x,
        y,
        x + radius,
        y
    );

    context.closePath();
}


/* =========================================================
   SNAKE EYES
   ========================================================= */

function drawSnakeEyes(segment) {

    const baseX =
        segment.x *
        CELL_SIZE;

    const baseY =
        segment.y *
        CELL_SIZE;


    let eye1;
    let eye2;

    const eyeSize = 2;


    if (direction.x === 1) {

        eye1 = {
            x: baseX + 14,
            y: baseY + 6
        };

        eye2 = {
            x: baseX + 14,
            y: baseY + 14
        };

    }

    else if (direction.x === -1) {

        eye1 = {
            x: baseX + 6,
            y: baseY + 6
        };

        eye2 = {
            x: baseX + 6,
            y: baseY + 14
        };

    }

    else if (direction.y === -1) {

        eye1 = {
            x: baseX + 6,
            y: baseY + 6
        };

        eye2 = {
            x: baseX + 14,
            y: baseY + 6
        };

    }

    else {

        eye1 = {
            x: baseX + 6,
            y: baseY + 14
        };

        eye2 = {
            x: baseX + 14,
            y: baseY + 14
        };

    }


    ctx.fillStyle =
        "#ffffff";


    ctx.beginPath();

    ctx.arc(
        eye1.x,
        eye1.y,
        eyeSize,
        0,
        Math.PI * 2
    );

    ctx.fill();


    ctx.beginPath();

    ctx.arc(
        eye2.x,
        eye2.y,
        eyeSize,
        0,
        Math.PI * 2
    );

    ctx.fill();
}


/* =========================================================
   DRAW GAME
   ========================================================= */

function drawGame() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.fillStyle =
        COLORS.background;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    drawGrid();

    drawFood();

    drawSnake();
}


/* =========================================================
   MOVE SNAKE
   ========================================================= */

function moveSnake() {

    direction = {
        ...nextDirection
    };


    const head = {

        x:
            snake[0].x +
            direction.x,

        y:
            snake[0].y +
            direction.y

    };


    /* Wall collision */

    if (

        head.x < 0 ||

        head.x >= GRID_SIZE ||

        head.y < 0 ||

        head.y >= GRID_SIZE

    ) {

        endGame(
            "You hit the wall. Stay inside the arena!"
        );

        return;
    }


    /*
     Self collision.
     The last tail segment is allowed
     because it moves away on normal moves.
    */

    const bodyToCheck =
        snake.slice(
            0,
            snake.length - 1
        );


    const hitSelf =
        bodyToCheck.some(
            segment =>
                segment.x === head.x &&
                segment.y === head.y
        );


    if (hitSelf) {

        endGame(
            "Your snake collided with itself!"
        );

        return;
    }


    snake.unshift(
        head
    );


    const ateFood =
        head.x === food.x &&
        head.y === food.y;


    if (ateFood) {

        score++;

        updateScore();

        generateFood();

        increaseSpeed();

        animateScoreCard();

        checkBestScore();

    }

    else {

        snake.pop();

    }


    canChangeDirection =
        true;
}


/* =========================================================
   SPEED INCREASE
   ========================================================= */

function increaseSpeed() {

    gameSpeed =
        Math.max(
            MIN_SPEED,
            INITIAL_SPEED -
                score *
                SPEED_INCREMENT
        );


    updateSpeedDisplay();

    restartTimer();
}


/* =========================================================
   CHECK BEST SCORE
   ========================================================= */

function checkBestScore() {

    if (score > bestScore) {

        bestScore =
            score;

        localStorage.setItem(
            "gameverse-snake-best",
            bestScore
        );

        updateBestScore();


        if (bestElement) {

            bestElement.classList.add(
                "score-up"
            );


            setTimeout(() => {

                bestElement.classList.remove(
                    "score-up"
                );

            }, 450);

        }
    }
}


/* =========================================================
   SCORE ANIMATION
   ========================================================= */

function animateScoreCard() {

    if (!scoreElement) {
        return;
    }


    const card =
        scoreElement.closest(
            ".snake-stat-card"
        );


    if (!card) {
        return;
    }


    card.classList.remove(
        "score-up"
    );


    void card.offsetWidth;


    card.classList.add(
        "score-up"
    );


    setTimeout(() => {

        card.classList.remove(
            "score-up"
        );

    }, 450);
}


/* =========================================================
   GAME LOOP
   ========================================================= */

function gameLoop() {

    if (
        !gameRunning ||
        gamePaused
    ) {

        return;

    }


    moveSnake();

    drawGame();
}


/* =========================================================
   TIMER
   ========================================================= */

function startTimer() {

    clearInterval(
        gameTimer
    );


    gameTimer =
        setInterval(
            gameLoop,
            gameSpeed
        );
}


function restartTimer() {

    if (
        !gameRunning ||
        gamePaused
    ) {

        return;

    }


    clearInterval(
        gameTimer
    );


    gameTimer =
        setInterval(
            gameLoop,
            gameSpeed
        );
}


function stopTimer() {

    clearInterval(
        gameTimer
    );

    gameTimer =
        null;
}


/* =========================================================
   STATUS
   ========================================================= */

function setStatus(
    text,
    type
) {

    if (statusElement) {

        statusElement.textContent =
            text;

    }


    if (statusDot) {

        statusDot.className =
            "status-dot";


        if (type) {

            statusDot.classList.add(
                type
            );

        }

    }
}


/* =========================================================
   START GAME
   ========================================================= */

function startGame() {

    if (gameRunning) {

        if (gamePaused) {

            resumeGame();

        }

        return;

    }


    score = 0;

    gameSpeed =
        INITIAL_SPEED;


    direction = {
        x: 1,
        y: 0
    };


    nextDirection = {
        x: 1,
        y: 0
    };


    canChangeDirection =
        true;


    createInitialSnake();

    generateFood();


    updateScore();

    updateSpeedDisplay();


    gameRunning = true;

    gamePaused = false;

    gameStarted = true;


    if (startOverlay) {

        startOverlay.classList.add(
            "hidden"
        );

    }


    if (gameOverOverlay) {

        gameOverOverlay.classList.add(
            "hidden"
        );

    }


    if (pauseButton) {

        pauseButton.disabled =
            false;

        pauseButton.innerHTML = `
            <span>⏸</span>
            <span>Pause</span>
        `;

    }


    if (boardContainer) {

        boardContainer.classList.add(
            "game-active"
        );

        boardContainer.classList.remove(
            "game-paused",
            "game-ended"
        );

    }


    setStatus(
        "PLAYING",
        "playing"
    );


    drawGame();

    startTimer();
}


/* =========================================================
   PAUSE
   ========================================================= */

function pauseGame() {

    if (
        !gameRunning ||
        gamePaused
    ) {

        return;

    }


    gamePaused = true;

    stopTimer();


    if (pauseButton) {

        pauseButton.innerHTML = `
            <span>▶</span>
            <span>Resume</span>
        `;

    }


    if (boardContainer) {

        boardContainer.classList.remove(
            "game-active"
        );

        boardContainer.classList.add(
            "game-paused"
        );

    }


    setStatus(
        "PAUSED",
        "paused"
    );


    drawPauseOverlay();
}


/* =========================================================
   RESUME
   ========================================================= */

function resumeGame() {

    if (
        !gameRunning ||
        !gamePaused
    ) {

        return;

    }


    gamePaused = false;


    if (pauseButton) {

        pauseButton.innerHTML = `
            <span>⏸</span>
            <span>Pause</span>
        `;

    }


    if (boardContainer) {

        boardContainer.classList.remove(
            "game-paused"
        );

        boardContainer.classList.add(
            "game-active"
        );

    }


    setStatus(
        "PLAYING",
        "playing"
    );


    drawGame();

    startTimer();
}


/* =========================================================
   PAUSE OVERLAY
   ========================================================= */

function drawPauseOverlay() {

    ctx.save();


    ctx.fillStyle =
        "rgba(5,6,12,0.55)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.textAlign =
        "center";

    ctx.textBaseline =
        "middle";


    ctx.font =
        "700 22px Orbitron, sans-serif";

    ctx.fillStyle =
        "#ffffff";


    ctx.fillText(
        "PAUSED",
        canvas.width / 2,
        canvas.height / 2 - 10
    );


    ctx.font =
        "500 11px Inter, sans-serif";

    ctx.fillStyle =
        "rgba(255,255,255,0.55)";


    ctx.fillText(
        "Press Resume to continue",
        canvas.width / 2,
        canvas.height / 2 + 20
    );


    ctx.restore();
}


/* =========================================================
   END GAME
   ========================================================= */

function endGame(message) {

    gameRunning = false;

    gamePaused = false;


    stopTimer();


    if (pauseButton) {

        pauseButton.disabled =
            true;

    }


    if (boardContainer) {

        boardContainer.classList.remove(
            "game-active",
            "game-paused"
        );

        boardContainer.classList.add(
            "game-ended"
        );

    }


    setStatus(
        "GAME OVER",
        "game-over"
    );


    if (finalScoreElement) {

        finalScoreElement.textContent =
            score;

    }


    if (gameOverMessage) {

        gameOverMessage.textContent =
            message;

    }


    if (gameOverOverlay) {

        gameOverOverlay.classList.remove(
            "hidden"
        );

    }


    drawGame();

    flashCanvas();
}


/* =========================================================
   FLASH CANVAS
   ========================================================= */

function flashCanvas() {

    canvas.classList.add(
        "canvas-flash"
    );


    setTimeout(() => {

        canvas.classList.remove(
            "canvas-flash"
        );

    }, 300);
}


/* =========================================================
   RESTART GAME
   ========================================================= */

function restartGame() {

    stopTimer();


    gameRunning = false;

    gamePaused = false;

    gameStarted = false;


    score = 0;

    gameSpeed =
        INITIAL_SPEED;


    direction = {
        x: 1,
        y: 0
    };


    nextDirection = {
        x: 1,
        y: 0
    };


    canChangeDirection =
        true;


    updateScore();

    updateSpeedDisplay();


    createInitialSnake();

    generateFood();

    drawGame();


    if (startOverlay) {

        startOverlay.classList.remove(
            "hidden"
        );

    }


    if (gameOverOverlay) {

        gameOverOverlay.classList.add(
            "hidden"
        );

    }


    if (pauseButton) {

        pauseButton.disabled =
            true;

        pauseButton.innerHTML = `
            <span>⏸</span>
            <span>Pause</span>
        `;

    }


    if (boardContainer) {

        boardContainer.classList.remove(
            "game-active",
            "game-paused",
            "game-ended"
        );

    }


    setStatus(
        "READY",
        "ready"
    );
}


/* =========================================================
   CHANGE DIRECTION
   ========================================================= */

function changeDirection(
    newDirection
) {

    if (
        !gameRunning ||
        gamePaused ||
        !canChangeDirection
    ) {

        return;

    }


    /*
     Don't allow 180° turns.
    */

    const isOpposite =
        newDirection.x === -direction.x &&
        newDirection.y === -direction.y;


    if (isOpposite) {

        return;

    }


    nextDirection = {
        ...newDirection
    };


    canChangeDirection =
        false;
}


/* =========================================================
   KEYBOARD CONTROLS
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        const key =
            event.key.toLowerCase();


        if (
            key === "arrowup" ||
            key === "w"
        ) {

            event.preventDefault();

            changeDirection({
                x: 0,
                y: -1
            });

        }


        else if (
            key === "arrowdown" ||
            key === "s"
        ) {

            event.preventDefault();

            changeDirection({
                x: 0,
                y: 1
            });

        }


        else if (
            key === "arrowleft" ||
            key === "a"
        ) {

            event.preventDefault();

            changeDirection({
                x: -1,
                y: 0
            });

        }


        else if (
            key === "arrowright" ||
            key === "d"
        ) {

            event.preventDefault();

            changeDirection({
                x: 1,
                y: 0
            });

        }


        /* SPACE = PAUSE */

        else if (
            key === " "
        ) {

            event.preventDefault();

            if (gameRunning) {

                if (gamePaused) {

                    resumeGame();

                }

                else {

                    pauseGame();

                }

            }

        }


        /* ENTER = START */

        else if (
            key === "enter"
        ) {

            if (!gameRunning) {

                startGame();

            }

        }

    }
);


/* =========================================================
   MOBILE / TOUCH BUTTON CONTROLS
   ========================================================= */

touchButtons.forEach(
    button => {

        const handleTouch =
            event => {

                event.preventDefault();

                const directionName =
                    button.dataset.direction;


                if (directionName === "up") {

                    changeDirection({
                        x: 0,
                        y: -1
                    });

                }


                else if (
                    directionName === "down"
                ) {

                    changeDirection({
                        x: 0,
                        y: 1
                    });

                }


                else if (
                    directionName === "left"
                ) {

                    changeDirection({
                        x: -1,
                        y: 0
                    });

                }


                else if (
                    directionName === "right"
                ) {

                    changeDirection({
                        x: 1,
                        y: 0
                    });

                }

            };


        /*
         Pointer works for:
         - Mobile touch
         - Tablet
         - Desktop mouse
        */

        button.addEventListener(
            "pointerdown",
            handleTouch,
            {
                passive: false
            }
        );


        /*
         Prevent accidental page scrolling
         */

        button.addEventListener(
            "touchstart",
            handleTouch,
            {
                passive: false
            }
        );

    }
);


/* =========================================================
   SWIPE CONTROLS
   ========================================================= */

let touchStartX = 0;

let touchStartY = 0;


canvas.addEventListener(
    "touchstart",
    event => {

        const touch =
            event.changedTouches[0];

        touchStartX =
            touch.clientX;

        touchStartY =
            touch.clientY;

    },
    {
        passive: true
    }
);


canvas.addEventListener(
    "touchend",
    event => {

        const touch =
            event.changedTouches[0];

        const deltaX =
            touch.clientX -
            touchStartX;

        const deltaY =
            touch.clientY -
            touchStartY;


        const minSwipeDistance =
            25;


        /*
         Ignore simple taps.
        */

        if (
            Math.abs(deltaX) <
                minSwipeDistance &&
            Math.abs(deltaY) <
                minSwipeDistance
        ) {

            return;

        }


        /*
         Horizontal swipe
        */

        if (
            Math.abs(deltaX) >
            Math.abs(deltaY)
        ) {

            if (deltaX > 0) {

                changeDirection({
                    x: 1,
                    y: 0
                });

            }

            else {

                changeDirection({
                    x: -1,
                    y: 0
                });

            }

        }


        /*
         Vertical swipe
        */

        else {

            if (deltaY > 0) {

                changeDirection({
                    x: 0,
                    y: 1
                });

            }

            else {

                changeDirection({
                    x: 0,
                    y: -1
                });

            }

        }

    },
    {
        passive: true
    }
);


/* =========================================================
   BUTTONS
   ========================================================= */

if (startButton) {

    startButton.addEventListener(
        "click",
        startGame
    );

}


if (pauseButton) {

    pauseButton.addEventListener(
        "click",
        () => {

            if (!gameRunning) {

                return;

            }


            if (gamePaused) {

                resumeGame();

            }

            else {

                pauseGame();

            }

        }
    );

}


if (restartButton) {

    restartButton.addEventListener(
        "click",
        restartGame
    );

}


if (playAgainButton) {

    playAgainButton.addEventListener(
        "click",
        startGame
    );

}


/* =========================================================
   PREVENT DOUBLE TAP ZOOM ON CONTROLS
   ========================================================= */

document.addEventListener(
    "dblclick",
    event => {

        if (
            event.target.closest(
                ".direction-btn"
            )
        ) {

            event.preventDefault();

        }

    }
);


/* =========================================================
   PREVENT MOBILE CANVAS SCROLL
   ========================================================= */

canvas.addEventListener(
    "touchmove",
    event => {

        event.preventDefault();

    },
    {
        passive: false
    }
);


/* =========================================================
   INITIALIZE GAME
   ========================================================= */

function initializeSnake() {

    loadBestScore();

    createInitialSnake();

    generateFood();

    updateScore();

    updateSpeedDisplay();

    drawGame();

    setStatus(
        "READY",
        "ready"
    );
}


initializeSnake();


/* =========================================================
   CONSOLE INFO
   ========================================================= */

console.log(
    "%c🐍 GameVerse — Snake Rush",
    "font-size:18px;font-weight:bold;color:#7c5cff;"
);

console.log(
    "%cArrow Keys / WASD = Move | Space = Pause | Enter = Start",
    "font-size:11px;color:#22d3ee;"
);

console.log(
    "%c📱 Mobile: Touch buttons + Swipe",
    "font-size:11px;color:#ff5f8f;"
);