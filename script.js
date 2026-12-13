
// COUNTDOWN
const birthdayDate = new Date("2026-12-15T00:00:00");

function updateCountdown(){
  let distance = Math.max(0, birthdayDate - new Date());

  if(distance === 0){
    document.getElementById("countdown-note").textContent =
      "Today is your special day, Bian. Happy Birthday! ♡";
  }

  document.getElementById("days").textContent =
    String(Math.floor(distance / 86400000)).padStart(2,"0");

  document.getElementById("hours").textContent =
    String(Math.floor(distance / 3600000) % 24).padStart(2,"0");

  document.getElementById("minutes").textContent =
    String(Math.floor(distance / 60000) % 60).padStart(2,"0");

  document.getElementById("seconds").textContent =
    String(Math.floor(distance / 1000) % 60).padStart(2,"0");
}

updateCountdown();
setInterval(updateCountdown,1000);


// NAVIGASI
function showSection(id){
  const section = document.getElementById(id);
  if(section){
    section.scrollIntoView({behavior:"smooth",block:"start"});
  }
}


// MUSIK
let musicHasStarted = false;

function startSurprise(){
  const music = document.getElementById("bgMusic");

  if(music && !musicHasStarted){
    music.volume = 0.8;

    music.play()
      .then(() => {
        musicHasStarted = true;
        console.log("Musik berhasil diputar");
      })
      .catch(error => {
        console.error("Musik gagal diputar:",error);
      });
  }

  showSection("gift");
}


// BINTANG
const starLayer = document.querySelector(".stars");

if(starLayer){
  for(let i=0;i<28;i++){
    const star = document.createElement("i");

    star.style.cssText = `
      position:absolute;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      width:2px;
      height:2px;
      border-radius:50%;
      background:#f4d78c;
      opacity:${.2+Math.random()*.5};
      animation:twinkle ${2+Math.random()*4}s ease-in-out infinite alternate
    `;

    starLayer.appendChild(star);
  }
}

const style = document.createElement("style");
style.textContent = "@keyframes twinkle{to{opacity:.08;transform:scale(.5)}}";
document.head.appendChild(style);


// EFEK HATI DAN BUNGA
function createRomanticParticles(){
  const symbols = ["❤️","💕","💗","💖","💘","🌸","🌷","🌹","🌺","🌼","✨","⭐","💫"];

  for(let i=0;i<65;i++){
    setTimeout(()=>{
      const particle = document.createElement("div");
      particle.className = "magic-particle";
      particle.textContent = symbols[Math.floor(Math.random()*symbols.length)];

      particle.style.left = Math.random()*100 + "vw";
      particle.style.fontSize = (16+Math.random()*25)+"px";
      particle.style.setProperty("--duration",(2.5+Math.random()*2)+"s");
      particle.style.setProperty("--drift",(Math.random()*180-90)+"px");
      particle.style.setProperty("--rotation",(Math.random()*720-360)+"deg");

      document.body.appendChild(particle);

      setTimeout(()=>particle.remove(),5000);
    },i*35);
  }
}


// CONFETTI
function createConfetti(){
  const colors = ["#ff91c8","#a8dfff","#ffe28a","#c6a8f4","#ffffff","#ffb6a3"];

  for(let i=0;i<100;i++){
    setTimeout(()=>{
      const piece = document.createElement("div");
      piece.className = "confetti";

      piece.style.left = Math.random()*100+"vw";
      piece.style.background = colors[Math.floor(Math.random()*colors.length)];
      piece.style.borderRadius = Math.random()>.5 ? "50%" : "2px";
      piece.style.setProperty("--duration",(2+Math.random()*3)+"s");

      document.body.appendChild(piece);

      setTimeout(()=>piece.remove(),5500);
    },i*15);
  }
}


// KILAUAN
function createSparkles(){
  const screens = document.querySelectorAll(".screen");

  screens.forEach(screen=>screen.classList.add("sparkling"));

  setTimeout(()=>{
    screens.forEach(screen=>screen.classList.remove("sparkling"));
  },5000);
}


// BUKA KADO
let giftOpened = false;

function openGift(){
  if(giftOpened) return;

  giftOpened = true;

  const gift = document.getElementById("giftBox");
  const button = document.getElementById("openGiftButton");

  if(gift){
    gift.classList.add("opening");
    gift.disabled = true;
  }

  if(button){
    button.disabled = true;
    button.textContent = "Opening your surprise... ♡";
  }

  createRomanticParticles();
  createConfetti();
  createSparkles();

  setTimeout(()=>{
    showSection("letter");
  },1800);
}
