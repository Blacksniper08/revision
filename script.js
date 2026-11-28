
let xp = Number(localStorage.getItem("xp")) || 0;
let dejaRepondu = false;

const affichageXP = document.getElementById("xp");
const resultat = document.getElementById("resultat");

affichageXP.textContent = `⭐ ${xp} XP`;

function verifier(reponse) {
  if (dejaRepondu) return;

  dejaRepondu = true;

  if (reponse === 56) {
    xp += 10;
    resultat.textContent = "Bonne réponse ! +10 XP 🎉";
    localStorage.setItem("xp", xp);
    affichageXP.textContent = `⭐ ${xp} XP`;
  } else {
    resultat.textContent = "Mauvaise réponse. Réessaie au prochain quiz !";
  }
}
