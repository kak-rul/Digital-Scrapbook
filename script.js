/* =========================================
    GIFT CLICK ANIMATION
   ========================================== */

/* =========================================
GIFT CLICK ANIMATION & AUDIO
========================================== */

const giftContainer = document.getElementById("giftContainer");
const giftBox = document.getElementById("giftBox");
const hero = document.getElementById("hero");
const flowerBurst = document.getElementById("flowerBurst");
const scrapbook = document.querySelector(".scrapbook");

// 1. TAMBAHKAN INI: Deklarasikan audio
// Ganti "/audio/lagu-kita.mp3" dengan lokasi dan nama file lagu kamu
const bgMusic = new Audio("/images/audio/perfect.mp3");
bgMusic.loop = false; // Membuat lagu berulang (loop) otomatis
bgMusic.volume = 0.6; // Mengatur volume (0.0 sampai 1.0) agar tidak terlalu kencang

scrapbook.style.display = "none";

giftBox.addEventListener("click", () => {

    createFlowerBurst();

    /* GIFT BOX HILANG */
    giftContainer.style.opacity = "0";
    giftContainer.style.transform = "scale(0.8)";

    setTimeout(() => {
        giftContainer.style.display = "none";
    }, 700);

    /* HERO TRANSITION */
    setTimeout(() => {
        hero.classList.add("hide-hero");
    }, 1000);

    /* REMOVE HERO & SHOW SCRAPBOOK */
    setTimeout(() => {
        hero.style.display = "none";
        scrapbook.style.display = "block";
        window.scrollTo(0, 0);
    }, 1800);
});

/* =========================================
   SPOTIFY PLAYER CONTROLS
   ========================================== */
const playPauseBtn = document.getElementById("playPauseBtn");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationTimeEl = document.getElementById("durationTime");

// Fungsi mengubah detik menjadi format menit:detik (contoh 02:30)
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

// 1. Tombol Play/Pause ditekan
playPauseBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play();
        playIcon.style.display = "none";
        pauseIcon.style.display = "block";
    } else {
        bgMusic.pause();
        playIcon.style.display = "block";
        pauseIcon.style.display = "none";
    }
});

// 2. Update Progress Bar dan Waktu Berjalan saat lagu diputar
bgMusic.addEventListener("timeupdate", () => {
    // Hitung persentase durasi
    const progressPercent = (bgMusic.currentTime / bgMusic.duration) * 100;

    // Update value slider
    progressBar.value = progressPercent || 0;

    // Update efek garis hijau pada CSS
    progressBar.style.setProperty('--progress', `${progressPercent}%`);

    // Update teks waktu
    currentTimeEl.textContent = formatTime(bgMusic.currentTime);
    if (bgMusic.currentTime >= bgMusic.duration) {
        playIcon.style.display = "block";
        pauseIcon.style.display = "none";
    }
});

// 3. Tampilkan total durasi lagu saat lagu selesai dimuat browser
bgMusic.addEventListener("loadedmetadata", () => {
    durationTimeEl.textContent = formatTime(bgMusic.duration);
});

// 4. Geser progress bar untuk mempercepat/memundurkan lagu
progressBar.addEventListener("input", (e) => {
    const seekTime = (e.target.value / 100) * bgMusic.duration;
    bgMusic.currentTime = seekTime;
});

function createFlowerBurst() {
    for (let i = 0; i < 210; i++) {
        const flower = document.createElement("img");

        /* =========================================
                 GANTI DENGAN PNG BUNGA KECIL TRANSPARAN
              ========================================== */
        flower.src = "/images/bouquet.png";

        flower.classList.add("flower");

        flower.style.left = "50%";
        flower.style.top = "50%";

        const randomX = (Math.random() - 0.5) * 1200 + "px";
        const randomY = (Math.random() - 0.5) * 1200 + "px";

        flower.style.setProperty("--x", randomX);
        flower.style.setProperty("--y", randomY);

        flower.style.animationDelay = Math.random() * 0.3 + "s";

        flowerBurst.appendChild(flower);

        setTimeout(() => {
            flower.remove();
        }, 3500);
    }
}

/* =========================================
     FADE IN ON SCROLL
  ========================================== */

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.2,
    },
);

const hiddenElements = document.querySelectorAll(".floating-item");
hiddenElements.forEach((el) => observer.observe(el));