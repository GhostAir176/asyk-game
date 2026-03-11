```javascript
const playBtn = document.getElementById("playBtn");
const menu = document.getElementById("menu");
const setup = document.getElementById("setup");
const playerNamesDiv = document.getElementById("playerNames");
const playerCountInput = document.getElementById("playerCount");
const startGameBtn = document.getElementById("startGame");

playBtn.onclick = () => {

    menu.style.display = "none";
    setup.style.display = "block";

    createNameInputs();

};

playerCountInput.onchange = createNameInputs;

function createNameInputs(){

    playerNamesDiv.innerHTML = "";

    const count = playerCountInput.value;

    for(let i = 1; i <= count; i++){

        const input = document.createElement("input");

        input.placeholder = "Имя игрока " + i;

        input.id = "player" + i;

        playerNamesDiv.appendChild(input);

        playerNamesDiv.appendChild(document.createElement("br"));

    }

}

startGameBtn.onclick = () => {

    const count = playerCountInput.value;

    const players = [];

    for(let i = 1; i <= count; i++){

        const name =
        document.getElementById("player"+i).value
        || ("Игрок " + i);

        players.push({
            name: name,
            score: 0
        });

    }

    const difficulty =
    document.getElementById("difficulty").value;

    startGame(players,difficulty);

};
```
