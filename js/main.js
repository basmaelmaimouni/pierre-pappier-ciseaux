import { Player } from "./player.js";
import Computer from "./computer.js";
import { Game } from "./game.js";
import {
  loadIcons,
  displayResult,
  displayChoices,
  highlightWinner,
  displayScore,
  displayRounds,
  setShaking,
} from "./interface.js";

const player = new Player("Joueur");
const computer = new Computer();
const game = new Game(player, computer);

const messages = {
  player:   { text: "Vous avez gagné ! 🎉",       type: "win"  },
  computer: { text: "L'ordinateur a gagné ! 🤖",  type: "lose" },
  draw:     { text: "Égalité ! 🤝",               type: "draw" },
};

const buttons = document.querySelectorAll(".choice");
const resetBtn = document.querySelector("#resetBtn");
let busy = false; // empêche de cliquer pendant l'animation

loadIcons();

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (busy) return;
    busy = true;

    const choice = button.dataset.choice;
    displayChoices("", "");
    highlightWinner("");
    displayResult("Chi-fu-mi...", "");
    setShaking(true);

    setTimeout(() => {
      const result = game.playRound(choice);

      setShaking(false);
      displayChoices(player.choice, computer.choice);
      highlightWinner(result);
      displayResult(messages[result].text, messages[result].type);
      displayScore(player, computer);
      displayRounds(game.rounds);
      busy = false;
    }, 700);
  });
});

resetBtn.addEventListener("click", () => {
  if (busy) return;
  game.resetGame();
  displayChoices("", "");
  highlightWinner("");
  displayResult("En attente de votre choix...", "");
  displayScore(player, computer);
  displayRounds(game.rounds);
});