const root = document.getElementById("root");
const body = document.body;
const colorCodeEl = document.getElementById("color-code");
const customColorInput = document.getElementById("custom-color");
const randomBtn = document.getElementById("random-btn");
const resetBtn = document.getElementById("reset-btn");
const swatchButtons = root.querySelectorAll("button");

const DEFAULT_COLOR = "#111827";

function applyColor(color, activeBtn = null) {
  body.style.backgroundColor = color;
  colorCodeEl.textContent = color.toUpperCase();
  if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
    customColorInput.value = color;
  }

  swatchButtons.forEach((btn) => btn.classList.remove("active"));
  if (activeBtn) {
    activeBtn.classList.add("active");
  }
}

// Event delegation on #root (optimized version of your commented-out loop)
root.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const chosenColor = button.dataset.color || button.id;
  applyColor(chosenColor, button);
});

// Custom color picker
customColorInput.addEventListener("input", (event) => {
  applyColor(event.target.value);
});

// Random hex color generator
randomBtn.addEventListener("click", () => {
  const randomHex =
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");
  applyColor(randomHex);
});

// Reset to default background
resetBtn.addEventListener("click", () => {
  applyColor(DEFAULT_COLOR);
});
