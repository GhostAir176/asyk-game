```javascript id="c1nbx7"
let turnIndex = 0;

// Переход к следующему игроку
function nextTurn(){

    turnIndex++;

    if(turnIndex >= players.length){
        turnIndex = 0;
    }

    currentPlayer = turnIndex;

}

// Добавление очков текущему игроку
function addScore(points){

    players[currentPlayer].score += points;

}

// Отрисовка очков всех игроков
function drawScores(){

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";

    for(let i = 0; i < players.length; i++){

        const y = 80 + i * 30;

        ctx.fillText(
            players[i].name + ": " + players[i].score,
            20,
            y
        );

    }

}
```
