```javascript id="mq9g7v"
// Список карт
const mapsList = [
    {
        name: "Двор",
        src: "assets/images/maps/yard.png"
    },
    {
        name: "Аул",
        src: "assets/images/maps/aul.png"
    },
    {
        name: "Степь",
        src: "assets/images/maps/steppe.png"
    },
    {
        name: "Гора",
        src: "assets/images/maps/mountain.png"
    },
    {
        name: "Пустыня",
        src: "assets/images/maps/desert.png"
    }
];

// Функция для случайной карты
function getRandomMap(){
    const index = Math.floor(Math.random() * mapsList.length);
    return mapsList[index];
}
```
