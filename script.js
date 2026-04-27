document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // SCROLL ANIMATION
    // =========================
    const scrollElements = document.querySelectorAll(".scroll");

    const handleScroll = () => {
        scrollElements.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) {
                el.classList.add("show");
            }
        });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // trigger saat pertama load

    const canvas = document.getElementById("waterCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let waves = [];

for (let i = 0; i < 3; i++) {
    waves.push({
        y: canvas.height / 2 + i * 30,
        length: 0.01 + i * 0.005,
        amplitude: 20 + i * 10,
        speed: 0.02 + i * 0.01,
        offset: 0
    });
}

function animateWaves() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    waves.forEach(wave => {
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x++) {
            let y = wave.y + Math.sin(x * wave.length + wave.offset) * wave.amplitude;
            ctx.lineTo(x, y);
        }

        ctx.strokeStyle = "rgba(255,255,255,0.2)";
        ctx.stroke();

        wave.offset += wave.speed;
    });

    requestAnimationFrame(animateWaves);
}

animateWaves();


document.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth;

    waves.forEach(wave => {
        wave.amplitude = 20 + x * 50;
    });
});

let bubbles = [];

function createBubble() {
    bubbles.push({
        x: Math.random() * canvas.width,
        y: canvas.height,
        size: Math.random() * 5 + 2,
        speed: Math.random() * 2 + 1
    });
}

function drawBubbles() {
    bubbles.forEach((b, i) => {
        b.y -= b.speed;

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.fill();

        if (b.y < 0) bubbles.splice(i, 1);
    });
}

setInterval(createBubble, 200);

function animateAll() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    animateWaves();
    drawBubbles();

    requestAnimationFrame(animateAll);
}

animateAll();

window.addEventListener("scroll", () => {
    const parallax = document.querySelector(".parallax");
    let offset = window.pageYOffset;

    if (parallax) {
        parallax.style.backgroundPositionY = offset * 0.5 + "px";
    }
});


    // =========================
    // SIKLUS AIR INTERAKTIF
    // =========================
    const steps = document.querySelectorAll(".cycle-step");
    const info = document.getElementById("cycleInfo");

    if (!info) {
        console.error("cycleInfo tidak ditemukan di HTML");
        return;
    }

    steps.forEach(step => {
        step.addEventListener("click", () => {

            steps.forEach(s => s.classList.remove("active"));
            step.classList.add("active");

            const type = step.getAttribute("data-type");

            let text = "";

            switch (type) {
                case "evaporasi":
                    text = "☀️ Evaporasi: air berubah jadi uap karena panas matahari.";
                    break;

                case "kondensasi":
                    text = "☁️ Kondensasi: uap air menjadi awan.";
                    break;

                case "presipitasi":
                    text = "🌧️ Presipitasi: air turun sebagai hujan.";
                    break;
            }

            info.innerHTML = text;
        });
    });

});