const animal = document.getElementById("animal");
const gameArea = document.getElementById("gameArea");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

const animals = ["🐶", "🐱", "🐭", "🐰", "🦊", "🐼", "🐸", "🐵"];

let score = 0;
let timeLeft = 30;
let gameInterval;
let timerInterval;

function moveAnimal() {
    const maxX = gameArea.clientWidth - 60;
    const maxY = gameArea.clientHeight - 60;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    animal.style.left = randomX + "px";
    animal.style.top = randomY + "px";

    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
    animal.textContent = randomAnimal;
}

animal.addEventListener("click", () => {
    score++;
    scoreText.textContent = score;
    moveAnimal();
});

function startGame() {
    score = 0;
    timeLeft = 30;

    scoreText.textContent = score;
    timeText.textContent = timeLeft;

    moveAnimal();

    gameInterval = setInterval(moveAnimal, 1000);

    timerInterval = setInterval(() => {
        timeLeft--;
        timeText.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(gameInterval);
            clearInterval(timerInterval);

            alert("Game Over! Your Score: " + score);
        }
    }, 1000);
}

startBtn.addEventListener("click", startGame);