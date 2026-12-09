const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");
const scoreDisplay = document.querySelector("#score");
const startButton = document.querySelector("#start-button");
const statusDisplay = document.querySelector("#status");

const cellCount = 15;
const cellSize = canvas.width / cellCount;

let snake = [];
let direction = { x: 1, y: 0 };
let food;
let gameTimer = null;

function randomFood() {
    let position;
    do {
        position = {
            x: Math.floor(Math.random() * cellCount),
            y: Math.floor(Math.random() * cellCount),
        };
    } while (snake.some((part) => part.x === position.x && part.y === position.y));

    return position;
}

function resetGame() {
    snake = [{ x: 7, y: 7 }];
    direction = { x: 1, y: 0 };
    food = randomFood();
    scoreDisplay.textContent = "0";
    draw();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    [food, ...snake].forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#f43f5e" : "#22c55e";
        ctx.fillRect(
            part.x * cellSize,
            part.y * cellSize,
            cellSize - 2,
            cellSize - 2,
        );
    });
}

function endGame() {
    window.clearInterval(gameTimer);
    gameTimer = null;
    startButton.disabled = false;
    startButton.textContent = "Play Again";
    statusDisplay.textContent = `Game over! Your score: ${snake.length - 1}. Press Play Again to restart.`;
    draw();

    ctx.fillStyle = "rgba(17, 24, 39, 0.82)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px Poppins, sans-serif";
    ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 12);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "16px Poppins, sans-serif";
    ctx.fillText(`Score: ${snake.length - 1}`, canvas.width / 2, canvas.height / 2 + 20);
}

function moveSnake() {
    const head = snake[0];
    const nextHead = {
        x: head.x + direction.x,
        y: head.y + direction.y,
    };

    const hitWall =
        nextHead.x < 0 ||
        nextHead.x >= cellCount ||
        nextHead.y < 0 ||
        nextHead.y >= cellCount;

    if (hitWall || snake.some((part) => part.x === nextHead.x && part.y === nextHead.y)) {
        endGame();
        return;
    }

    snake.unshift(nextHead);
    if (nextHead.x === food.x && nextHead.y === food.y) {
        food = randomFood();
        scoreDisplay.textContent = String(snake.length - 1);
    } else {
        snake.pop();
    }

    draw();
}

function startGame() {
    if (gameTimer) return;

    resetGame();
    statusDisplay.textContent = "Use the arrow keys to move.";
    startButton.disabled = true;
    startButton.textContent = "Playing...";
    gameTimer = window.setInterval(moveSnake, 150);
}

startButton.addEventListener("click", startGame);

window.addEventListener("keydown", (event) => {
    if (!gameTimer) return;

    const nextDirections = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
    };
    const nextDirection = nextDirections[event.key];

    if (!nextDirection) return;
    event.preventDefault();

    if (nextDirection.x !== -direction.x || nextDirection.y !== -direction.y) {
        direction = nextDirection;
    }
});

resetGame();
