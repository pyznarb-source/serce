const container = document.getElementById("container");
const btn = document.getElementById("btnMessage");
const heartContainer = document.getElementById("heartContainer");
const bgMusic = document.getElementById("bgMusic");

btn.addEventListener("click", () => {
  bgMusic.volume = 0;

  bgMusic.play()
    .then(() => {
      fadeInMusic();
    })
    .catch(error => {
      console.log("Muzyka została zablokowana:", error);
    });

  heartContainer.classList.add("active");
  createHeart();
});

function fadeInMusic() {
  let volume = 0;
  const maxVolume = 0.7;

  const fade = setInterval(() => {
    volume += 0.01;

    if (volume >= maxVolume) {
      volume = maxVolume;
      clearInterval(fade);
    }

    bgMusic.volume = volume;
  }, 100);
}

btn.addEventListener("click", () => {
    container.classList.add("animationFadeOut");
});

btn.addEventListener("click", () => {
    heartContainer.classList.add("active");
    createHeart();
});

function createHeart() {
    heartContainer.querySelectorAll(".love-text").forEach(el => el.remove());

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const baseScale = Math.min(window.innerWidth, window.innerHeight) / 32;

    const hearts = [
        { scale: 1.10, amount: 220, fontSize: 15, ordered: false },
        { scale: 0.95, amount: 155, fontSize: 13.5, ordered: false },
        { scale: 0.80, amount: 135, fontSize: 12.5, ordered: false },
        { scale: 0.65, amount: 95, fontSize: 11.5, ordered: false },
        { scale: 0.50, amount: 75, fontSize: 10.5, ordered: false },
        { scale: 0.35, amount: 60, fontSize: 10.5, ordered: false },
        { scale: 0.20, amount: 45, fontSize: 10.5, ordered: false }
    ];

    hearts.forEach((heart, heartIndex) => {
        const points = generateHeartPoints({
            centerX,
            centerY,
            baseScale,
            heartScale: heart.scale,
            amount: heart.amount,
            fontSize: heart.fontSize
        });

        if (heart.ordered) {
            // pierwsze serce pojawia się ładnie po kolei po obwodzie
            points.sort((a, b) => a.t - b.t);
        } else {
            // pozostałe serca pojawiają się losowo
            shuffle(points);
        }

        points.forEach((point, i) => {
            const span = document.createElement("span");
            span.classList.add("love-text");
            span.textContent = "i love you";

            span.style.left = point.x + "px";
            span.style.top = point.y + "px";
            span.style.fontSize = heart.fontSize + "px";

            if (heartIndex === 0) {
                // największe serce: spokojnie po kolei
                span.style.animationDelay = i * 0.018 + "s";
            } else {
                // mniejsze serca: bardziej losowo
                span.style.animationDelay = 0.8 + Math.random() * 1.8 + "s";
            }

            heartContainer.appendChild(span);
        });
    });
}

function generateHeartPoints({ centerX, centerY, baseScale, heartScale, amount, fontSize }) {
    const points = [];
    const triesLimit = amount * 80;

    const finalScale = baseScale * heartScale;

    // minimalny odstęp między napisami w obrębie JEDNEGO serca
    const minDistanceX = fontSize * 3.2;
    const minDistanceY = fontSize * 1.7;

    let tries = 0;

    while (points.length < amount && tries < triesLimit) {
        tries++;

        const t = Math.random() * Math.PI * 2;

        const x = 16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t);

        const randomX = (Math.random() - 0.5) * 10;
        const randomY = (Math.random() - 0.5) * 8;

        const px = centerX + x * finalScale + randomX;
        const py = centerY - y * finalScale + randomY;

        const isTooClose = points.some(existingPoint => {
            const dx = Math.abs(existingPoint.x - px);
            const dy = Math.abs(existingPoint.y - py);

            return dx < minDistanceX && dy < minDistanceY;
        });

        if (!isTooClose) {
            points.push({
                x: px,
                y: py,
                t: t
            });
        }
    }

    return points;
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        const temp = array[i];
        array[i] = array[randomIndex];
        array[randomIndex] = temp;
    }

    return array;
}
