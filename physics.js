```javascript id="t2xkfu"
// Объект основного асыка
let asyk = {
    x: 300,
    y: 400,
    vx: 0,
    vy: 0,
    radius: 15
};

// Переменные для броска
let dragging = false;
let startX = 0;
let startY = 0;

// События мыши
canvas.addEventListener("mousedown", startDrag);
canvas.addEventListener("mouseup", release);

// События касания для телефона
canvas.addEventListener("touchstart", startDrag);
canvas.addEventListener("touchend", release);

// Начало броска (зажатие)
function startDrag(e){
    dragging = true;

    startX = e.clientX || e.touches[0].clientX;
    startY = e.clientY || e.touches[0].clientY;
}

// Отпускание (асык летит)
function release(e){
    if(!dragging) return;

    const endX = e.clientX || e.changedTouches[0].clientX;
    const endY = e.clientY || e.changedTouches[0].clientY;

    // скорость пропорциональна растяжению
    asyk.vx = (startX - endX) * 0.2;
    asyk.vy = (startY - endY) * 0.2;

    dragging = false;
}

// Обновление физики (движение, трение)
function updatePhysics(){

    asyk.x += asyk.vx;
    asyk.y += asyk.vy;

    // трение
    asyk.vx *= 0.95;
    asyk.vy *= 0.95;

    // Можно добавить границы поля
    if(asyk.x < asyk.radius) { asyk.x = asyk.radius; asyk.vx *= -0.5; }
    if(asyk.x > canvas.width - asyk.radius) { asyk.x = canvas.width - asyk.radius; asyk.vx *= -0.5; }
    if(asyk.y < asyk.radius) { asyk.y = asyk.radius; asyk.vy *= -0.5; }
    if(asyk.y > canvas.height - asyk.radius) { asyk.y = canvas.height - asyk.radius; asyk.vy *= -0.5; }

}
```
