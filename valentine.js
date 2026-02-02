const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const btnRow = document.getElementById("btnRow");
const fxLayer = document.getElementById("fx-layer");

const nextScreen = document.getElementById("nextScreen");
const continueBtn = document.getElementById("continueBtn");

let noScale = 1; // shrinks over time
const MIN_SCALE = 0.25;
const SHRINK_FACTOR = 0.85;

// --- Helper: clamp ---
function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

// --- NO button: move away when cursor is close ---
function moveNoButtonAway(mouseX, mouseY) {
  const rowRect = btnRow.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  // Current center of NO button
  const btnCenterX = btnRect.left + btnRect.width / 2;
  const btnCenterY = btnRect.top + btnRect.height / 2;

  // Distance from mouse to button center
  const dx = mouseX - btnCenterX;
  const dy = mouseY - btnCenterY;
  const dist = Math.hypot(dx, dy);

  // Trigger radius (bigger = more evasive)
  const triggerRadius = 120;

  if (dist < triggerRadius) {
    // shrink a bit each time it dodges
    noScale = clamp(noScale * SHRINK_FACTOR, MIN_SCALE, 1);
    noBtn.style.transform = `scale(${noScale})`;

    // choose a new random position within the row
    const padding = 10;
    const maxX = rowRect.width - btnRect.width * noScale - padding;
    const maxY = rowRect.height - btnRect.height * noScale - padding;

    const newLeft = clamp(
      Math.random() * maxX,
      padding,
      Math.max(padding, maxX)
    );
    const newTop = clamp(
      Math.random() * maxY,
      padding,
      Math.max(padding, maxY)
    );

    // position relative to btnRow
    noBtn.style.left = `${newLeft}px`;
    noBtn.style.top = `${newTop}px`;
    noBtn.style.right = "auto"; // important so left works
  }
}

// Track cursor over the button area
btnRow.addEventListener("mousemove", (e) => {
  moveNoButtonAway(e.clientX, e.clientY);
});

// Also dodge if user tries to hover the button directly (mobile-ish / fast mouse)
noBtn.addEventListener("mouseenter", () => {
  const fakeX = window.innerWidth / 2;
  const fakeY = window.innerHeight / 2;
  moveNoButtonAway(fakeX, fakeY);
});

// --- YES button: fireworks + transition ---
function spawnFireworksBurst(x, y, count = 28) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";

    // random directions
    const angle = Math.random() * Math.PI * 2;
    const power = 60 + Math.random() * 140;

    const dx = Math.cos(angle) * power;
    const dy = Math.sin(angle) * power;

    p.style.left = `${x}px`;
    p.style.top = `${y}px`;

    // random color
    const hue = Math.floor(Math.random() * 360);
    p.style.background = `hsl(${hue} 90% 60%)`;

    // pass motion via CSS vars
    p.style.setProperty("--dx", `${dx}px`);
    p.style.setProperty("--dy", `${dy}px`);

    fxLayer.appendChild(p);
    p.addEventListener("animationend", () => p.remove());
  }
}

yesBtn.addEventListener("click", (e) => {
  // fireworks from the button area
  const rect = yesBtn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  // multiple bursts for a “pop”
  spawnFireworksBurst(x, y, 34);
  setTimeout(() => spawnFireworksBurst(x + 80, y - 30, 26), 160);
  setTimeout(() => spawnFireworksBurst(x + 20, y + 60, 26), 320);

  // transition to next screen after fireworks
  setTimeout(() => {
    nextScreen.classList.add("show");
    nextScreen.setAttribute("aria-hidden", "false");
  }, 650);
});

// Continue button -> go to another page OR swap content
const dateScreen = document.getElementById("dateScreen");

continueBtn.addEventListener("click", () => {
  nextScreen.classList.remove("show");
  nextScreen.setAttribute("aria-hidden", "true");

  dateScreen.classList.add("show");
  dateScreen.setAttribute("aria-hidden", "false");
});
