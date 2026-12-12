// 1. Opening Envelope Animation
const opening = document.getElementById("opening");
const openSeal = document.getElementById("openSeal");
const butterflies = document.querySelectorAll(".butterfly");

openSeal.addEventListener("click", function () {
    opening.classList.add("opened");
    document.body.classList.add("invitation-opened");

    setTimeout(function () {
        opening.classList.add("dismissed");
    }, 1600);

    // Subtle gentle side-drift after flying to the sides
    setTimeout(function () {
        butterflies.forEach((b, index) => {
            setInterval(() => {
                if (!document.body.classList.contains("invitation-opened")) return;
                const driftY = (Math.sin(Date.now() / 1200 + index) * 14);
                b.style.marginTop = `${driftY}px`;
            }, 80);
        });
    }, 1800);
});

// 2. Wedding Countdown (June 13, 2027 at 18:00)
const weddingDate = new Date("June 13, 2027 18:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        document.getElementById("timer").innerHTML = "<h3>Today is the big day!</h3>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 3. Scroll Reveal Animation
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.15 });

reveals.forEach((el) => observer.observe(el));

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
let isMusicPlaying = false;

function startMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.45;
    bgMusic.play().then(() => {
        isMusicPlaying = true;
        musicToggle.classList.add("playing");
        musicToggle.classList.remove("muted");
        musicIcon.textContent = "♪";
    }).catch(() => {
        isMusicPlaying = false;
        musicToggle.classList.remove("playing");
        musicToggle.classList.add("muted");
        musicIcon.textContent = "✕";
    });
}

function toggleMusic() {
    if (!bgMusic) return;
    if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
        musicToggle.classList.remove("playing");
        musicToggle.classList.add("muted");
        musicIcon.textContent = "✕";
    } else {
        startMusic();
    }
}

if (musicToggle) {
    musicToggle.addEventListener("click", toggleMusic);
}

// Start music automatically when tapping the wax seal
if (openSeal) {
    openSeal.addEventListener("click", function () {
        startMusic();
    });
}