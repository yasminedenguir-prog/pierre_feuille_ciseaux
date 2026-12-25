// Les trois coups possibles : "bat" indique le coup que chacun bat
const coups = {
  pierre:  { emoji: "✊", nom: "Pierre",  bat: "ciseaux" },
  feuille: { emoji: "✋", nom: "Feuille", bat: "pierre" },
  ciseaux: { emoji: "✌️", nom: "Ciseaux", bat: "feuille" }
};
const SCORE_MAX = 5;

let scoreJoueur = 0;
let scoreOrdi = 0;
let manche = 0;

const boutons = document.querySelectorAll(".btn-choix");
const liste = document.querySelector("#liste");
const vide = document.querySelector("#vide");
const resultat = document.querySelector("#resultat");
const victoire = document.querySelector("#victoire");

// L'ordinateur tire un coup au hasard
function choixOrdinateur() {
  const noms = ["pierre", "feuille", "ciseaux"];
  const index = Math.floor(Math.random() * noms.length);
  return noms[index];
}

// Renvoie "egalite", "joueur" ou "ordi"
function trouverGagnant(joueur, ordi) {
  if (joueur === ordi) return "egalite";
  if (coups[joueur].bat === ordi) return "joueur";
  return "ordi";
}

// Relance une animation CSS, même si elle a déjà été jouée
function animer(element) {
  element.classList.remove("anime");
  void element.offsetWidth; // force le navigateur à actualiser
  element.classList.add("anime");
}

function afficherMain(qui, choix, aGagne) {
  const carte = document.querySelector("#carte-" + qui);
  document.querySelector("#emoji-" + qui).textContent = coups[choix].emoji;
  document.querySelector("#nom-" + qui).textContent = coups[choix].nom;
  carte.classList.toggle("gagnant", aGagne);
  animer(carte);
}

function afficherScores() {
  document.querySelector("#score-joueur").textContent = scoreJoueur;
  document.querySelector("#score-ordi").textContent = scoreOrdi;
}

function ajouterHistorique(joueur, ordi, gagnant) {
  const textes = { joueur: "🏆 Gagné", ordi: "🤖 Perdu", egalite: "🤝 Égalité" };
  const ligne = document.createElement("li");
  ligne.textContent = "Manche " + manche + " : vous " + coups[joueur].emoji +
    " contre ordinateur " + coups[ordi].emoji + " → " + textes[gagnant];
  ligne.classList.add("victoire-" + gagnant, "anime");
  liste.prepend(ligne); // ajoute en haut de la liste
  vide.textContent = "";
}

function activerBoutons(actif) {
  boutons.forEach(function (bouton) {
    bouton.disabled = !actif;
  });
}

function jouer(joueur) {
  // Sécurité : on ne joue plus si la partie est terminée
  if (scoreJoueur === SCORE_MAX || scoreOrdi === SCORE_MAX) return;

  const ordi = choixOrdinateur();
  const gagnant = trouverGagnant(joueur, ordi);
  manche++;

  if (gagnant === "joueur") {
    scoreJoueur++;
    resultat.textContent = "🏆 Félicitations ! Vous avez gagné !";
  } else if (gagnant === "ordi") {
    scoreOrdi++;
    resultat.textContent = "🤖 L'ordinateur a gagné ! Essayez encore !";
  } else {
    resultat.textContent = "🤝 Égalité ! Aucun point marqué.";
  }

  afficherMain("joueur", joueur, gagnant === "joueur");
  afficherMain("ordi", ordi, gagnant === "ordi");
  animer(resultat);
  afficherScores();
  ajouterHistorique(joueur, ordi, gagnant);

  if (scoreJoueur === SCORE_MAX || scoreOrdi === SCORE_MAX) {
    victoire.textContent = scoreJoueur === SCORE_MAX
      ? "🎉 Victoire ! Vous remportez la partie !"
      : "💻 L'ordinateur remporte la partie. Revanche ?";
    activerBoutons(false);
  }
}

function nouvellePartie() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  manche = 0;
  afficherScores();
  liste.textContent = "";
  victoire.textContent = "";
  vide.textContent = "Aucune manche jouée pour le moment.";
  resultat.textContent = "À vous de jouer !";

  ["joueur", "ordi"].forEach(function (qui) {
    document.querySelector("#emoji-" + qui).textContent = "❔";
    document.querySelector("#carte-" + qui).classList.remove("gagnant", "anime");
  });
  document.querySelector("#nom-joueur").textContent = "Votre coup";
  document.querySelector("#nom-ordi").textContent = "Ordinateur";
  activerBoutons(true);
}

boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    jouer(bouton.dataset.choix);
  });
});
document.querySelector("#reset").addEventListener("click", nouvellePartie);