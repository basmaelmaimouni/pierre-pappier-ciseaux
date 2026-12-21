export class Game {
  constructor(player, computer) {
    this.player = player;
    this.computer = computer;
    this.rounds = 0;
  }

  determineWinner() {
    const p = this.player.choice;
    const c = this.computer.choice;

    if (p === c) return "draw";

    if (
      (p === "pierre" && c === "ciseaux") ||
      (p === "ciseaux" && c === "feuille") ||
      (p === "feuille" && c === "pierre")
    ) {
      return "player";
    }

    return "computer";
  }

  playRound(choice) {
    this.player.play(choice);
    this.computer.play();

    const result = this.determineWinner();

    if (result === "player") this.player.incrementScore();
    else if (result === "computer") this.computer.incrementScore();

    this.rounds++;
    return result;
  }

  resetGame() {
    this.player.score = 0;
    this.computer.score = 0;
    this.player.choice = "";
    this.computer.choice = "";
    this.rounds = 0;
  }
}