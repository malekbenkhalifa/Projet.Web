// Les 10 questions : texte, choix et bonne réponse
// Les 10 questions : texte, choix et bonne réponse
const questions = [
  { q: "Quel est l’arbre le plus célèbre au Japon ?", choix: ["Le cerisier (sakura)", "L’olivier", "Le palmier"], bonne: "Le cerisier (sakura)" },
  { q: "Quelle est la capitale du Japon ?", choix: ["Séoul", "Tokyo", "Pékin"], bonne: "Tokyo" },
  { q: "Quelle est la capitale de la Grèce ?", choix: ["Rome", "Madrid", "Athènes"], bonne: "Athènes" },
  { q: "Quelle couleur obtient-on avec du bleu et du jaune ?", choix: ["Le vert", "Le violet", "L’orange"], bonne: "Le vert" },
  { q: "Quelle couleur obtient-on avec du rouge et du blanc ?", choix: ["Le gris", "Le rose", "Le marron"], bonne: "Le rose" },
  { q: "De quelle couleur est le ciel par une belle journée ?", choix: ["Vert", "Rouge", "Bleu"], bonne: "Bleu" },
  { q: "Quel animal voit-on sur un des tableaux de Malek ?", choix: ["Un cheval", "Un lion", "Un éléphant"], bonne: "Un cheval" },
  { q: "Sur quoi pratique-t-on le spinning ?", choix: ["Un trampoline", "Un vélo d’intérieur", "Un tapis de yoga"], bonne: "Un vélo d’intérieur" },
  { q: "Dans quelle ville de Tunisie se trouve l’IIT de ce portfolio ?", choix: ["Sousse", "Bizerte", "Sfax"], bonne: "Sfax" },
  { q: "À quoi sert React ?", choix: ["Créer des interfaces web", "Gérer une base de données", "Retoucher des photos"], bonne: "Créer des interfaces web" }
];

const quizZone = document.getElementById("quiz");
const quizForm = document.getElementById("quizForm");
const resultZone = document.getElementById("resultat");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

function afficherQuestions() {
  questions.forEach((question, index) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "quiz-question";

    const legend = document.createElement("legend");
    legend.textContent = `${index + 1}. ${question.q}`;
    fieldset.appendChild(legend);

    question.choix.forEach((choice) => {
      const label = document.createElement("label");
      label.className = "quiz-option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `question-${index}`;
      radio.value = choice;
      radio.addEventListener("change", actualiserProgression);

      const text = document.createElement("span");
      text.textContent = choice;
      label.append(radio, text);
      fieldset.appendChild(label);
    });

    quizZone.appendChild(fieldset);
  });
}

function actualiserProgression() {
  const answered = questions.filter((_, index) =>
    document.querySelector(`input[name="question-${index}"]:checked`)
  ).length;
  progressText.textContent = `${answered} / ${questions.length} réponses`;
  progressBar.style.width = `${(answered / questions.length) * 100}%`;
}

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let score = 0;
  const answerList = document.createElement("ol");
  answerList.className = "answer-list";

  questions.forEach((question, index) => {
    const selected = document.querySelector(`input[name="question-${index}"]:checked`);
    if (selected && selected.value === question.bonne) score++;

    const item = document.createElement("li");
    item.textContent = `${question.q} Réponse correcte : ${question.bonne}.`;
    answerList.appendChild(item);
  });

  const resultCard = document.createElement("div");
  resultCard.className = "result-card";
  const title = document.createElement("h2");
  title.textContent = `Votre score : ${score} / ${questions.length}`;
  const description = document.createElement("p");
  description.textContent = score === questions.length
    ? "Excellent ! Toutes les réponses sont correctes."
    : "Consultez les réponses correctes ci-dessous pour revoir les notions.";
  const subtitle = document.createElement("strong");
  subtitle.textContent = "Correction du quiz";
  resultCard.append(title, description, subtitle, answerList);
  resultZone.replaceChildren(resultCard);
  resultZone.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("recommencer").addEventListener("click", () => {
  quizForm.reset();
  resultZone.replaceChildren();
  actualiserProgression();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

afficherQuestions();
actualiserProgression();
