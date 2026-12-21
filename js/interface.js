export const ICONS = {
  pierre: `<svg viewBox="0 0 64 64">
    <path d="M10 40 L16 22 L30 12 L48 16 L56 32 L50 50 L30 56 L14 52 Z"
          fill="#9aa5b1" stroke="#5c6773" stroke-width="3" stroke-linejoin="round"/>
    <path d="M30 56 L32 40 L50 50 L30 56Z" fill="#7d8894"/>
    <path d="M20 26 L30 20 L40 24" fill="none" stroke="#d5dbe1"
          stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  feuille: `<svg viewBox="0 0 64 64">
    <path d="M14 6 H42 L54 18 V58 H14 Z" fill="#ffffff"
          stroke="#5c6773" stroke-width="3" stroke-linejoin="round"/>
    <path d="M42 6 V18 H54" fill="#dfe6ee" stroke="#5c6773"
          stroke-width="3" stroke-linejoin="round"/>
    <path d="M22 30 H46 M22 38 H46 M22 46 H38" stroke="#8fa3b8"
          stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  ciseaux: `<svg viewBox="0 0 64 64">
    <path d="M22 41 L44 6" stroke="#cfd6dd" stroke-width="5" stroke-linecap="round"/>
    <path d="M42 41 L20 6" stroke="#9aa5b1" stroke-width="5" stroke-linecap="round"/>
    <circle cx="18" cy="48" r="8" fill="none" stroke="#ef4444" stroke-width="4"/>
    <circle cx="46" cy="48" r="8" fill="none" stroke="#ef4444" stroke-width="4"/>
    <circle cx="32" cy="26" r="3" fill="#5c6773"/>
  </svg>`,
};

// Met les dessins dans les boutons
export function loadIcons() {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = ICONS[el.dataset.icon];
  });
}

export function displayResult(message, type = "") {
  const box = document.querySelector("#result");
  box.textContent = message;
  box.className = type; // "win", "lose", "draw" ou ""
}

export function displayChoices(playerChoice, computerChoice) {
  const pairs = [
    [document.querySelector("#playerChoice"), playerChoice],
    [document.querySelector("#computerChoice"), computerChoice],
  ];
  pairs.forEach(([el, choice]) => {
    el.innerHTML = choice ? ICONS[choice] : "?";
    el.classList.remove("pop");
    void el.offsetWidth; // relance l'animation
    el.classList.add("pop");
  });
}

export function highlightWinner(result) {
  const p = document.querySelector("#playerCard");
  const c = document.querySelector("#computerCard");
  p.className = "card";
  c.className = "card";
  if (result === "player") { p.classList.add("winner"); c.classList.add("loser"); }
  if (result === "computer") { c.classList.add("winner"); p.classList.add("loser"); }
}

export function displayScore(player, computer) {
  const p = document.querySelector("#playerScore");
  const c = document.querySelector("#computerScore");
  [[p, player.score], [c, computer.score]].forEach(([el, value]) => {
    if (el.textContent !== String(value)) {
      el.classList.remove("bump");
      void el.offsetWidth;
      el.classList.add("bump");
    }
    el.textContent = value;
  });
}

export function displayRounds(rounds) {
  document.querySelector("#rounds").textContent = rounds;
}

export function setShaking(isShaking) {
  document.querySelector("#arena").classList.toggle("shaking", isShaking);
}