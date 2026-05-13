const scene = document.querySelector(".scene");
const tulipsLayer = document.querySelector(".tulips");
const particlesLayer = document.querySelector(".particles");
const petalRainLayer = document.querySelector(".petal-rain");
const gardenField = document.querySelector(".garden-field");
const soundtrack = document.querySelector(".soundtrack");
const musicToggle = document.querySelector(".music-toggle");
const replayButton = document.querySelector(".replay");
let messageTimer;
let gardenTimer;

const tulips = [
  {
    x: -6,
    tilt: -2,
    stem: 296,
    delay: 1.05,
    z: 5,
    startX: 0,
    startY: 150,
    startR: 0,
    flower: "#ee7aa8",
    flowerDark: "#c65380",
  },
  {
    x: -72,
    tilt: -13,
    stem: 270,
    delay: 2.3,
    z: 4,
    startX: -210,
    startY: 80,
    startR: -28,
    flower: "#d96bd9",
    flowerDark: "#9f47b0",
  },
  {
    x: 68,
    tilt: 12,
    stem: 282,
    delay: 3,
    z: 4,
    startX: 215,
    startY: 90,
    startR: 28,
    flower: "#f5ebe0",
    flowerDark: "#d8b8ad",
  },
  {
    x: -34,
    tilt: -8,
    stem: 326,
    delay: 3.72,
    z: 2,
    startX: 24,
    startY: 128,
    startR: 4,
    flower: "#bc5b9d",
    flowerDark: "#773a7b",
  },
  {
    x: 30,
    tilt: 7,
    stem: 314,
    delay: 4.3,
    z: 3,
    startX: 70,
    startY: -170,
    startR: 16,
    flower: "#e94c68",
    flowerDark: "#a82e4b",
  },
  {
    x: -110,
    tilt: -18,
    stem: 246,
    delay: 4.88,
    z: 6,
    startX: -170,
    startY: -120,
    startR: -40,
    flower: "#ffd0dd",
    flowerDark: "#e391ab",
  },
  {
    x: 106,
    tilt: 17,
    stem: 252,
    delay: 5.28,
    z: 6,
    startX: 150,
    startY: -118,
    startR: 38,
    flower: "#ffb957",
    flowerDark: "#d1773f",
  },
];

function createTulip(config, index) {
  const tulip = document.createElement("article");
  tulip.className = "tulip";
  tulip.style.setProperty("--x", `${config.x}px`);
  tulip.style.setProperty("--mid-x", `${config.x * 0.92}px`);
  tulip.style.setProperty("--tilt", `${config.tilt}deg`);
  tulip.style.setProperty("--mid-tilt", `${config.tilt * 0.82}deg`);
  tulip.style.setProperty("--stem-h", `${config.stem}px`);
  tulip.style.setProperty("--delay", `${config.delay}s`);
  tulip.style.setProperty("--start-x", `${config.startX}px`);
  tulip.style.setProperty("--start-y", `${config.startY}px`);
  tulip.style.setProperty("--start-r", `${config.startR}deg`);
  tulip.style.setProperty("--flower", config.flower);
  tulip.style.setProperty("--flower-dark", config.flowerDark);
  tulip.style.zIndex = config.z;

  tulip.innerHTML = `
    <span class="stem"></span>
    <span class="leaf left" style="--leaf-y:${92 + (index % 3) * 24}px; --leaf-r:${-32 - index * 2}deg"></span>
    <span class="leaf right" style="--leaf-y:${138 + (index % 2) * 28}px; --leaf-r:${26 + index * 2}deg"></span>
    <span class="flower">
      <span class="petal back"></span>
      <span class="petal left"></span>
      <span class="petal right"></span>
      <span class="petal center"></span>
    </span>
  `;

  return tulip;
}

function createParticles() {
  particlesLayer.replaceChildren();

  for (let i = 0; i < 38; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.setProperty("--x", `${Math.random() * 100}%`);
    particle.style.setProperty("--y", `${Math.random() * 100}%`);
    particle.style.setProperty("--size", `${Math.random() * 5 + 2}px`);
    particle.style.setProperty("--float-x", `${Math.random() * 72 - 36}px`);
    particle.style.setProperty("--duration", `${Math.random() * 5 + 7}s`);
    particle.style.setProperty("--delay", `${Math.random() * -8}s`);
    particlesLayer.appendChild(particle);
  }
}

function createPetalRain() {
  const colors = [
    ["#ffb5ca", "#d95085"],
    ["#f5ebe0", "#d9b3aa"],
    ["#d96bd9", "#8f43a3"],
    ["#ffbb61", "#d66d4f"],
    ["#ef5e78", "#a72f50"],
  ];

  petalRainLayer.replaceChildren();

  for (let i = 0; i < 42; i += 1) {
    const [petalA, petalB] = colors[i % colors.length];
    const petal = document.createElement("span");
    const width = Math.random() * 12 + 10;
    const turn = Math.random() * 520 + 240;
    const drift = Math.random() * 180 - 90;
    petal.className = "falling-petal";
    petal.style.setProperty("--x", `${Math.random() * 104 - 2}%`);
    petal.style.setProperty("--w", `${width}px`);
    petal.style.setProperty("--h", `${width * 1.55}px`);
    petal.style.setProperty("--r", `${Math.random() * 180 - 90}deg`);
    petal.style.setProperty("--turn", `${turn}deg`);
    petal.style.setProperty("--turn-mid", `${turn * 0.55}deg`);
    petal.style.setProperty("--drift", `${drift}px`);
    petal.style.setProperty("--drift-end", `${drift * 1.7}px`);
    petal.style.setProperty("--duration", `${Math.random() * 6 + 7}s`);
    petal.style.setProperty("--delay", `${Math.random() * -10}s`);
    petal.style.setProperty("--petal-a", petalA);
    petal.style.setProperty("--petal-b", petalB);
    petalRainLayer.appendChild(petal);
  }
}

function createGarden() {
  const colors = [
    ["#ee7aa8", "#c65380"],
    ["#d96bd9", "#8f43a3"],
    ["#f5ebe0", "#cda59b"],
    ["#ffbb61", "#d1773f"],
    ["#e94c68", "#a82e4b"],
  ];

  gardenField.replaceChildren();

  const rows = 10;

  for (let row = 0; row < rows; row += 1) {
    const depth = row / (rows - 1);
    const rowElement = document.createElement("div");
    rowElement.className = "garden-row";
    rowElement.style.setProperty("--row-y", `${-12 + depth * 74}%`);
    rowElement.style.setProperty("--row-scale", `${1.2 - depth * 0.36}`);
    rowElement.style.setProperty("--row-opacity", `${0.95 - depth * 0.42}`);
    rowElement.style.setProperty("--row-shift", `${(row % 4 - 1.5) * 18}px`);
    rowElement.style.setProperty("--row-z", `${row + 1}`);

    const count = Math.round(34 + depth * 18);
    for (let i = 0; i < count; i += 1) {
      const [flower, dark] = colors[(i + row) % colors.length];
      const tulip = document.createElement("span");
      const tilt = Math.random() * 18 - 9;
      const size = 28 - depth * 14 + Math.random() * 10;
      const leafWidth = Math.max(8, size * (0.9 + Math.random() * 0.35));
      const leafHeight = Math.max(5, size * (0.32 + Math.random() * 0.16));
      tulip.className = "garden-tulip";
      tulip.style.setProperty("--g-size", `${size}px`);
      tulip.style.setProperty("--g-gap", `${Math.max(5, size * (0.62 + Math.random() * 0.22))}px`);
      tulip.style.setProperty("--g-height", `${size * (2.7 + depth * 1.15)}px`);
      tulip.style.setProperty("--g-stem-w", `${Math.max(2, size * 0.08)}px`);
      tulip.style.setProperty("--g-flower-h", `${size * 1.12}px`);
      tulip.style.setProperty("--g-stem-h", `${size * (2.05 + depth * 0.95)}px`);
      tulip.style.setProperty("--g-tilt", `${tilt}deg`);
      tulip.style.setProperty("--g-counter-tilt", `${tilt * -0.35}deg`);
      tulip.style.setProperty("--g-delay", `${Math.random() * -5}s`);
      tulip.style.setProperty("--g-flower", flower);
      tulip.style.setProperty("--g-dark", dark);
      tulip.style.setProperty("--leaf-w", `${leafWidth}px`);
      tulip.style.setProperty("--leaf-h", `${leafHeight}px`);
      tulip.style.setProperty("--leaf-bottom", `${size * (0.78 + Math.random() * 0.8)}px`);
      tulip.style.setProperty("--leaf-left-r", `${-38 - Math.random() * 22}deg`);
      tulip.style.setProperty("--leaf-right-r", `${30 + Math.random() * 24}deg`);
      tulip.innerHTML = '<span class="garden-leaf left"></span><span class="garden-leaf right"></span>';
      rowElement.appendChild(tulip);
    }

    gardenField.appendChild(rowElement);
  }
}

function scheduleSecondScene() {
  window.clearTimeout(messageTimer);
  window.clearTimeout(gardenTimer);
  scene.classList.remove("show-message", "garden-reveal");

  messageTimer = window.setTimeout(() => {
    scene.classList.add("show-message");
  }, 19000);

  gardenTimer = window.setTimeout(() => {
    scene.classList.add("garden-reveal");
  }, 24500);
}

function playMusic() {
  soundtrack.play()
    .then(() => {
      musicToggle.classList.add("playing");
      musicToggle.querySelector("span").textContent = "Sonando";
      musicToggle.setAttribute("aria-label", "Pausar musica");
    })
    .catch(() => {
      musicToggle.classList.remove("playing");
      musicToggle.querySelector("span").textContent = "Musica";
    });
}

function buildScene() {
  scene.classList.remove("ready");
  scheduleSecondScene();
  tulipsLayer.replaceChildren();
  tulips.forEach((tulip, index) => tulipsLayer.appendChild(createTulip(tulip, index)));

  requestAnimationFrame(() => {
    requestAnimationFrame(() => scene.classList.add("ready"));
  });
}

replayButton.addEventListener("click", () => {
  buildScene();
  if (soundtrack.paused) {
    playMusic();
  }
});
musicToggle.addEventListener("click", () => {
  if (soundtrack.paused) {
    playMusic();
  } else {
    soundtrack.pause();
    musicToggle.classList.remove("playing");
    musicToggle.querySelector("span").textContent = "Musica";
    musicToggle.setAttribute("aria-label", "Activar musica");
  }
});

createParticles();
createPetalRain();
createGarden();
buildScene();
