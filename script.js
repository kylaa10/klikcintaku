// Countdown menuju ulang tahun Bian: 15 Desember 2026 pukul 00.00
const birthdayDate = new Date("2026-12-15T00:00:00");

function updateCountdown(){
  const now = new Date();
  let distance = birthdayDate - now;
  const note = document.getElementById("countdown-note");
  if(distance <= 0){
    distance = 0;
    note.textContent = "Today is your special day, Bian. Happy Birthday! ♡";
  }
  const days = Math.floor(distance / (1000*60*60*24));
  const hours = Math.floor((distance / (1000*60*60)) % 24);
  const minutes = Math.floor((distance / (1000*60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);
  document.getElementById("days").textContent = String(days).padStart(2,"0");
  document.getElementById("hours").textContent = String(hours).padStart(2,"0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2,"0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown,1000);

function showSection(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

// Efek bintang kecil yang berkelap-kelip
const starLayer = document.querySelector(".stars");
for(let i=0;i<28;i++){
  const star=document.createElement("i");
  star.style.cssText=`position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;width:2px;height:2px;border-radius:50%;background:#f4d78c;opacity:${.2+Math.random()*.5};animation:twinkle ${2+Math.random()*4}s ease-in-out infinite alternate`;
  starLayer.appendChild(star);
}
const style=document.createElement("style");
style.textContent="@keyframes twinkle{to{opacity:.08;transform:scale(.5)}}";
document.head.appendChild(style);
