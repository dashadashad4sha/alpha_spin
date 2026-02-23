const cats = [
    "img/cat1.png",
    "img/cat2.png"
];
const rewards = [50, 100, 150, 300, 1000];

let angle = 0;
const totalSlots = 12; // теперь 12 слотов
const slotAngles = Array.from({length: totalSlots}, (_, i) => i * (360 / totalSlots)); // [0,30,60,...,330]

function spin() {
    const wheel = document.getElementById("wheel");
    const catImage = document.querySelector("#cat img");
    const points = document.getElementById("points");
    
    // Выбираем случайный слот (0-11)
    const targetSlotIndex = Math.floor(Math.random() * totalSlots);
    
    // Углы слотов
    const targetAngle = slotAngles[targetSlotIndex];
    
    // Текущий угол
    const currentAngle = angle % 360;
    
    // Угол до нужного слота
    let deltaAngle = (360 - currentAngle + targetAngle) % 360;
    
    // Добавляем несколько полных оборотов для красивой анимации
    const fullRotations = 2 * 360; // 2 полных оборота
    angle += deltaAngle + fullRotations + Math.random() * 180; // немного случайного смещения для динамики
    
    // Применяем поворот
    wheel.style.transition = "transform 2s cubic-bezier(.17,.67,.12,.99)";
    wheel.style.transform = `rotate(${angle}deg)`;
    
    // Выбираем случайного кота и награду
    const randomCat = cats[Math.floor(Math.random() * cats.length)];
    const randomReward = rewards[Math.floor(Math.random() * rewards.length)];

    // Показываем награду через 2 секунды (после окончания анимации)
    setTimeout(() => {
        catImage.src = randomCat;
        catImage.style.transform = "scale(1.2)";
        points.textContent = `+${randomReward}`;
        setTimeout(() => {
            catImage.style.transform = "scale(1)";
        }, 300);
    }, 2100); // чуть больше времени вращения
}