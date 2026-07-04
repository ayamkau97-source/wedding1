// LOADER
window.addEventListener("load", function () {
  document.getElementById("loader").style.display = "none";
});

// POPUP
function openInvite() {
  document.getElementById("popup").style.display = "none";

  document.getElementById("music").play();
}

// COUNTDOWN
const targetDate = new Date("Dec 20, 2026 08:00:00").getTime();

setInterval(function () {
  const now = new Date().getTime();

  const distance = targetDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );

  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days;

  document.getElementById("hours").innerHTML = hours;

  document.getElementById("minutes").innerHTML = minutes;

  document.getElementById("seconds").innerHTML = seconds;
}, 1000);

// NAMA TAMU
const urlParams = new URLSearchParams(window.location.search);

const nama = urlParams.get("to");

if (nama) {
  document.getElementById("guest").innerHTML = "Kepada Yth. " + nama;
}

// BUNGA JATUH
function createFlower() {
  const flower = document.createElement("div");

  flower.innerHTML = "🌸";

  flower.style.position = "fixed";

  flower.style.left = Math.random() * window.innerWidth + "px";

  flower.style.top = "-20px";

  flower.style.fontSize = Math.random() * 20 + 15 + "px";

  flower.style.animation = "fall 7s linear forwards";

  document.body.appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, 7000);
}

setInterval(createFlower, 500);

// SCROLL ANIMATION
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;

    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
});
// PARTIKEL BINTANG

for (let i = 0; i < 40; i++) {
  const star = document.createElement("div");

  star.classList.add("star");

  star.style.left = Math.random() * 100 + "vw";

  star.style.top = Math.random() * 100 + "vh";

  star.style.animationDuration = Math.random() * 3 + 2 + "s";

  document.body.appendChild(star);
}
