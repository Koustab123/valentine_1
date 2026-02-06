const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const finalYes = document.getElementById("finalYes");

const main = document.getElementById("main");
const please = document.getElementById("please");
const final = document.getElementById("final");
const buttonsBox = document.querySelector(".buttons");

let hoverCount = 0;
let yesSize = 18;
let noUnlocked = false;
let canTrigger = true;

// Move NO inside container
function moveNo() {
  const box = buttonsBox.getBoundingClientRect();
  const no = noBtn.getBoundingClientRect();

  const maxX = box.width - no.width;
  const maxY = box.height - no.height;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

// Hover logic (DESKTOP)
noBtn.addEventListener("mouseenter", () => {
  if (!canTrigger || hoverCount >= 5) return;

  canTrigger = false;
  hoverCount++;

  moveNo();

  // YES grows ONLY on hover
  yesSize += 10;
  yesBtn.style.fontSize = yesSize + "px";
  yesBtn.style.padding = yesSize / 2 + "px";

  if (hoverCount === 5) noUnlocked = true;
});

noBtn.addEventListener("mouseleave", () => {
  canTrigger = true;
});

// Touch logic (MOBILE)
noBtn.addEventListener("touchstart", (e) => {
  if (hoverCount < 5) {
    e.preventDefault();
    hoverCount++;
    moveNo();

    yesSize += 10;
    yesBtn.style.fontSize = yesSize + "px";
    yesBtn.style.padding = yesSize / 2 + "px";

    if (hoverCount === 5) noUnlocked = true;
  }
});

// NO click → switch screen
noBtn.addEventListener("click", () => {
  if (noUnlocked) {
    main.style.display = "none";
    please.style.display = "block";
  }
});

// Final YES
function finish() {
  please.style.display = "none";
  final.style.display = "block";
}

yesBtn.addEventListener("click", finish);
finalYes.addEventListener("click", finish);