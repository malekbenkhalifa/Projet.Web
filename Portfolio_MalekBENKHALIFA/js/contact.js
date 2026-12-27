// Mon adresse e-mail
const monEmail = "malekbenkhlifa04@gmail.com";

// À l'envoi du formulaire (les champs "required" sont déjà vérifiés par le navigateur)
document.getElementById("formulaire").addEventListener("submit", function (event) {
  event.preventDefault(); // empêche le rechargement de la page
  const nom = document.getElementById("nom").value.trim();
  const sujet = encodeURIComponent(document.getElementById("sujet").value.trim());
  const message = document.getElementById("message").value.trim();
  const corps = encodeURIComponent(message + "\n\n" + nom);
  // Ouvre Gmail dans un nouvel onglet avec le message préparé
  window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + monEmail + "&su=" + sujet + "&body=" + corps, "_blank");
});
