
const classes = [
  "CP", "CE1", "CE2", "CM1", "CM2",
  "6e", "5e", "4e", "3e",
  "Seconde", "Première", "Terminale"
];

const matieres = [
  { nom: "Mathématiques", icone: "📐" },
  { nom: "Français", icone: "📚" },
  { nom: "Histoire-Géographie", icone: "🌍" },
  { nom: "Sciences", icone: "🔬" },
  { nom: "Anglais", icone: "🇬🇧" },
  { nom: "Informatique", icone: "💻" }
];

const chapitres = {
  "Mathématiques": [
    "Les nombres et les calculs",
    "Les fractions",
    "La géométrie",
    "Les équations",
    "Les fonctions"
  ],
  "Français": [
    "Grammaire",
    "Conjugaison",
    "Orthographe",
    "Vocabulaire",
    "Compréhension de texte"
  ],
  "Histoire-Géographie": [
    "Les grandes périodes historiques",
    "Les repères chronologiques",
    "Les continents et les océans",
    "Les paysages et les territoires"
  ],
  "Sciences": [
    "Le corps humain",
    "La matière",
    "L'énergie",
    "Les êtres vivants"
  ],
  "Anglais": [
    "Le vocabulaire",
    "Les verbes",
    "La grammaire",
    "La compréhension"
  ],
  "Informatique": [
    "Les bases de l'informatique",
    "Les systèmes d'exploitation",
    "Les réseaux",
    "La programmation"
  ]
};

// Questions de démonstration
const questions = {
  "Mathématiques": [
    {
      question: "Combien font 7 × 8 ?",
      reponses: ["54", "56", "64", "48"],
      correcte: 1,
      explication: "7 × 8 = 56."
    },
    {
      question: "Combien font 100 ÷ 4 ?",
      reponses: ["20", "25", "40", "50"],
      correcte: 1,
      explication: "100 ÷ 4 = 25."
    },
    {
      question: "Quelle fraction représente la moitié ?",
      reponses: ["1/3", "2/3", "1/2", "1/4"],
      correcte: 2,
      explication: "Une moitié correspond à 1/2."
    }
  ],

  "Français": [
    {
      question: "Quel est le verbe dans cette phrase : « Le chat dort » ?",
      reponses: ["Le", "chat", "dort", "aucun"],
      correcte: 2,
      explication: "« Dort » est le verbe de la phrase."
    },
    {
      question: "Quel est le pluriel de « cheval » ?",
      reponses: ["Chevals", "Chevaux", "Chevales", "Chevalx"],
      correcte: 1,
      explication: "Le pluriel de cheval est chevaux."
    }
  ],

  "Histoire-Géographie": [
    {
      question: "En quelle année commence la Révolution française ?",
      reponses: ["1789", "1815", "1914", "1492"],
      correcte: 0,
      explication: "La Révolution française commence en 1789."
    }
  ],

  "Sciences": [
    {
      question: "Quelle planète est la plus proche du Soleil ?",
      reponses: ["Vénus", "Mars", "Mercure", "Jupiter"],
      correcte: 2,
      explication: "Mercure est la planète la plus proche du Soleil."
    }
  ],

  "Anglais": [
    {
      question: "Que signifie le mot anglais « apple » ?",
      reponses: ["Poire", "Pomme", "Orange", "Banane"],
      correcte: 1,
      explication: "Apple signifie pomme en français."
    }
  ],

  "Informatique": [
    {
      question: "Que signifie le sigle CPU ?",
      reponses: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Utility",
        "Control Power Unit"
      ],
      correcte: 0,
      explication: "CPU signifie Central Processing Unit, ou processeur."
    }
  ]
};

// État du site
let classeChoisie = "";
let matiereChoisie = "";
let chapitreChoisi = "";
let quizActuel = [];
let questionActuelle = 0;
let bonnesReponses = 0;
let repondu = false;

// Sauvegarde des points
let xp = Number(localStorage.getItem("revision-xp")) || 0;

// Éléments HTML
const affichageXP = document.getElementById("xp");
const affichageNiveau = document.getElementById("niveau");
const affichageXPTotal = document.getElementById("xp-total");
const affichageNiveauCard = document.getElementById("niveau-card");
const progression = document.getElementById("progression");
const progressionTexte = document.getElementById("progression-texte");

const accueilPage = document.getElementById("accueil");
const revisionPage = document.getElementById("revision");

// Mise à jour des points et du niveau
function actualiserXP() {
  const niveau = Math.floor(xp / 100) + 1;
  const xpNiveau = xp % 100;

  affichageXP.textContent = xp;
  affichageXPTotal.textContent = `${xp} XP`;

  affichageNiveau.textContent = `Niveau ${niveau}`;
  affichageNiveauCard.textContent = `Niveau ${niveau}`;

  progression.style.width = `${xpNiveau}%`;

  const restant = 100 - xpNiveau;
  progressionTexte.textContent =
    `${restant} XP avant le niveau suivant`;

  localStorage.setItem("revision-xp", xp);
}

// Affichage des classes
function afficherClasses() {
  const conteneur = document.getElementById("classes");

  conteneur.innerHTML = "";

  classes.forEach(classe => {
    const bouton = document.createElement("button");

    bouton.className = "class-button";
    bouton.textContent = classe;

    bouton.addEventListener("click", () => {
      classeChoisie = classe;

      document.querySelectorAll(".class-button")
        .forEach(element => element.classList.remove("active"));

      bouton.classList.add("active");

      afficherMatieres();
    });

    conteneur.appendChild(bouton);
  });
}

// Affichage des matières
function afficherMatieres() {
  const conteneur = document.getElementById("matieres");

  conteneur.innerHTML = "";

  document.getElementById("chapitres-section").hidden = true;

  matieres.forEach(matiere => {
    const carte = document.createElement("button");

    carte.className = "subject-card";

    carte.innerHTML = `
      <span class="subject-icon">${matiere.icone}</span>
      <h3>${matiere.nom}</h3>
      <p>Découvrir les chapitres →</p>
    `;

    carte.addEventListener("click", () => {
      matiereChoisie = matiere.nom;
      afficherChapitres();
    });

    conteneur.appendChild(carte);
  });
}

// Affichage des chapitres
function afficherChapitres() {
  const section = document.getElementById("chapitres-section");
  const conteneur = document.getElementById("chapitres");

  section.hidden = false;
  conteneur.innerHTML = "";

  const liste = chapitres[matiereChoisie] || [];

  liste.forEach((chapitre, index) => {
    const carte = document.createElement("button");

    carte.className = "chapter-card";

    carte.innerHTML = `
      <div>
        <h3>${chapitre}</h3>
        <p>${classeChoisie} · ${matiereChoisie}</p>
      </div>
      <span class="chapter-arrow">→</span>
    `;

    carte.addEventListener("click", () => {
      chapitreChoisi = chapitre;
      lancerQuiz();
    });

    conteneur.appendChild(carte);
  });

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// Démarrage du quiz
function lancerQuiz() {
  const banque = questions[matiereChoisie] || [];

  if (banque.length === 0) {
    alert("Les questions de cette matière arrivent bientôt !");
    return;
  }

  quizActuel = [...banque];
  questionActuelle = 0;
  bonnesReponses = 0;

  accueilPage.hidden = true;
  revisionPage.hidden = false;

  document.getElementById("quiz-matiere").textContent =
    `${classeChoisie} · ${matiereChoisie}`;

  document.getElementById("quiz-titre").textContent =
    chapitreChoisi;

  afficherQuestion();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Affichage d'une question
function afficherQuestion() {
  repondu = false;

  const question = quizActuel[questionActuelle];

  document.getElementById("quiz-compteur").textContent =
    `Question ${questionActuelle + 1} / ${quizActuel.length}`;

  document.getElementById("quiz-progression").style.width =
    `${(questionActuelle / quizActuel.length) * 100}%`;

  document.getElementById("quiz-contenu").innerHTML = "";
  document.getElementById("quiz-resultat").textContent = "";

  document.getElementById("quiz-suivant").hidden = true;

  const conteneur = document.getElementById("quiz-contenu");

  question.reponses.forEach((reponse, index) => {
    const bouton = document.createElement("button");

    bouton.className = "answer-button";
    bouton.textContent = reponse;

    bouton.addEventListener("click", () => verifierReponse(index));

    conteneur.appendChild(bouton);
  });
}

// Vérification d'une réponse
function verifierReponse(index) {
  if (repondu) return;

  repondu = true;

  const question = quizActuel[questionActuelle];
  const boutons = document.querySelectorAll(".answer-button");
  const resultat = document.getElementById("quiz-resultat");

  boutons.forEach((bouton, i) => {
    bouton.disabled = true;

    if (i === question.correcte) {
      bouton.classList.add("correct");
    }
  });

  if (index === question.correcte) {
    bonnesReponses++;

    xp += 10;
    actualiserXP();

    resultat.textContent =
      `Bonne réponse ! +10 XP. ${question.explication}`;

    resultat.style.color = "#34d399";
  } else {
    resultat.textContent =
      `Pas tout à fait ! ${question.explication}`;

    resultat.style.color = "#f87171";

    boutons[index].classList.add("incorrect");
  }

  document.getElementById("quiz-suivant").hidden = false;

  if (questionActuelle === quizActuel.length - 1) {
    document.getElementById("quiz-suivant").textContent =
      "Voir mon résultat →";
  } else {
    document.getElementById("quiz-suivant").textContent =
      "Question suivante →";
  }
}

// Question suivante ou résultat final
function suivante() {
  if (questionActuelle < quizActuel.length - 1) {
    questionActuelle++;
    afficherQuestion();
  } else {
    afficherResultat();
  }
}

// Résultat du quiz
function afficherResultat() {
  const conteneur = document.getElementById("quiz-contenu");

  const pourcentage = Math.round(
    (bonnesReponses / quizActuel.length) * 100
  );

  document.getElementById("quiz-compteur").textContent =
    "Quiz terminé";

  document.getElementById("quiz-progression").style.width = "100%";

  document.getElementById("quiz-titre").textContent =
    "Bravo, tu as terminé !";

  conteneur.innerHTML = `
    <div class="result-card">
      <h2>${bonnesReponses} / ${quizActuel.length}</h2>
      <p>${pourcentage}% de bonnes réponses</p>
      <p>Tu as gagné ${bonnesReponses * 10} XP pendant ce quiz.</p>
    </div>
  `;

  document.getElementById("quiz-resultat").textContent =
    pourcentage >= 80
      ? "Excellent travail ! Continue comme ça."
      : "Continue à t'entraîner, tu vas progresser !";

  document.getElementById("quiz-suivant").textContent =
    "Revenir à l'accueil";

  document.getElementById("quiz-suivant").onclick = accueil;
}

// Retour à l'accueil
function accueil() {
  accueilPage.hidden = false;
  revisionPage.hidden = true;

  document.getElementById("quiz-suivant").onclick = suivante;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Initialisation
actualiserXP();
afficherClasses();
