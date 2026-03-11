```javascript id="j7p0ta"
// Получаем canvas и контекст
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Размер canvas на весь экран
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Игроки и текущий ход
let players = [];
let difficulty = "normal";
let currentPlayer = 0;

// Карты
const maps = [
    "assets/images/maps/yard.png",
    "assets/images/maps/aul.png",
    "assets/images/maps/steppe.png",
    "assets/images/maps/mountain.png",
    "assets/images/maps/desert.png"
];

let mapImage = new Image();

// Старт игры
function startGame(p, d){

    players = p;
    difficulty = d;

    document.getElementById("setup").style.display = "none";

    loadRandomMap();

}

// Загрузка случайной карты
function loadRandomMap(){

    const map = maps[Math.floor(Math.random()*maps.length)];

    mapImage.src = map;

    mapImage.onload = () => {
        gameLoop();
    };

}

// Основной игровой цикл
function gameLoop(){

    updatePhysics(); // движение асыка
    draw();

    requestAnimationFrame(gameLoop);

}

// Отрисовка игры
function draw(){

    // Фон карты
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(mapImage, 0, 0, canvas.width, canvas.height);

    // Информация о ходе
    ctx.fillStyle = "white";
    ctx.font = "24px Arial";
    ctx.fillText("Ход: " + players[currentPlayer].name, 20, 40);

    // Отрисовка очков
    drawScores();

    // Отрисовка основного асыка (для теста)
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(asyk.x, asyk.y, 15, 0, Math.PI*2);
    ctx.fill();

}
```
