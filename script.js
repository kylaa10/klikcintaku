
// ==================================
// COUNTDOWN ULANG TAHUN BIAN
// ==================================

const birthdayDate = new Date("2026-12-15T00:00:00");

function updateCountdown() {
  const now = new Date();
  let distance = birthdayDate - now;

  const note = document.getElementById("countdown-note");

  if (distance <= 0) {
    distance = 0;
    note.textContent =
      "Today is your special day, Bian. Happy Birthday! ♡";
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ==================================
// NAVIGASI HALAMAN
// ==================================

function showSection(id) {
  const section = document.getElementById(id);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


// ==================================
// MUSIK KASIH PUTIH
// ==================================

const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicToggle");

let musicStarted = false;

function updateMusicButton() {
  if (!musicButton) return;

  if (!music.paused) {
    musicButton.textContent = "♫ Music On";
    musicButton.classList.add("playing");
  } else {
    musicButton.textContent = "♫ Play Music";
    musicButton.classList.remove("playing");
  }
}

async function playMusic() {
  if (!music) return;

  try {
    music.volume = 0.5;
    await music.play();
    musicStarted = true;
    updateMusicButton();
  } catch (error) {
    console.log("Musik menunggu interaksi pengunjung.");
    updateMusicButton();
  }
}

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    await playMusic();
  } else {
    music.pause();
    updateMusicButton();
  }
});

// Coba autoplay ketika website dibuka.
// Jika browser menolak, musik bisa diputar melalui tombol.
window.addEventListener("load", () => {
  playMusic();
});

music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);
music.addEventListener("error", () => {
  musicButton.textContent = "Musik tidak ditemukan";
});


// ==================================
// EFEK BINTANG BERKELAP-KELIP
// ==================================

const starLayer = document.querySelector(".stars");

for (let i = 0; i < 28; i++) {
  const star = document.createElement("i");

  star.style.cssText = `
    position:absolute;
    left:${Math.random() * 100}%;
    top:${Math.random() * 100}%;
    width:2px;
    height:2px;
    border-radius:50%;
    background:#f4d78c;
    opacity:${.2 + Math.random() * .5};
    animation:twinkle ${2 + Math.random() * 4}s ease-in-out infinite alternate;
  `;

  starLayer.appendChild(star);
}

const starStyle = document.createElement("style");

starStyle.textContent = `
  @keyframes twinkle {
    to {
      opacity: .08;
      transform: scale(.5);
    }
  }
`;

document.head.appendChild(starStyle);


// ==================================
// EFEK HATI DAN BUNGA
// ==================================

function createRomanticParticles() {
  const symbols = [
    "❤️", "💕", "💗", "💖", "💘",
    "🌸", "🌷", "🌹", "🌺", "🌼",
    "✨", "⭐", "💫"
  ];

  for (let i = 0; i < 65; i++) {
    setTimeout(() => {
      const particle = document.createElement("div");

      particle.className = "magic-particle";

      particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      particle.style.left = Math.random() * 100 + "vw";
      particle.style.fontSize = (16 + Math.random() * 25) + "px";

      particle.style.setProperty(
        "--duration",
        (2.5 + Math.random() * 2) + "s"
      );

      particle.style.setProperty(
        "--drift",
        (Math.random() * 180 - 90) + "px"
      );

      particle.style.setProperty(
        "--rotation",
        (Math.random() * 720 - 360) + "deg"
      );

      document.body.appendChild(particle);

      setTimeout(() => particle.remove(), 5000);

    }, i * 35);
  }
}


// ==================================
// EFEK CONFETTI
// ==================================

function createConfetti() {
  const colors = [
    "#ff91c8",
    "#a8dfff",
    "#ffe28a",
    "#c6a8f4",
    "#ffffff",
    "#ffb6a3"
  ];

  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const piece = document.createElement("div");

      piece.className = "confetti";

      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background =
        colors[Math.floor(Math.random() * colors.length)];

      piece.style.borderRadius =
        Math.random() > .5 ? "50%" : "2px";

      piece.style.setProperty(
        "--duration",
        (2 + Math.random() * 3) + "s"
      );

      document.body.appendChild(piece);

      setTimeout(() => piece.remove(), 5500);

    }, i * 15);
  }
}


// ==================================
// EFEK KILAUAN
// ==================================

function createSparkles() {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.add("sparkling");
  });

  setTimeout(() => {
    document.querySelectorAll(".screen").forEach(screen => {
      screen.classList.remove("sparkling");
    });
  }, 5000);
}


// ==================================
// MEMBUKA KADO
// ==================================

let giftOpened = false;

async function openGift() {
  if (giftOpened) return;

  giftOpened = true;

  // Putar musik saat pengunjung menekan kado
  await playMusic();

  const gift = document.getElementById("giftBox");
  const button = document.getElementById("openGiftButton");

  gift.classList.add("opening");
  button.disabled = true;
  button.textContent = "Opening your surprise... ♡";

  // Jalankan semua efek bersamaan
  createRomanticParticles();
  createConfetti();
  createSparkles();

  // Berpindah ke surat setelah animasi
  setTimeout(() => {
    showSection("letter");
  }, 1800);
}
